import json,sys,statistics,math,csv,re,os
sys.stdout.reconfigure(encoding='utf-8')
NOTES='research/research_notes/Kinh tế và sức khoẻ/'
prof={p['role_code']:p for p in json.load(open('occupation-data/generated/occupation_profiles.json',encoding='utf-8'))['profiles']}
pb=json.load(open('occupation-data/generated/point_budgets.json',encoding='utf-8'))['roles']
REF=13_000_000
BETA=0.7   # bản 2.5 (Phúc chốt 19/11): xu = 100 × (lương ÷ 13 triệu)^0,7, sàn 30, để chênh lệch giữa các nghề bớt gắt
TRAIN=re.compile(r'(?i)sinh viên|học viên|thực tập|tập sự|học việc|intern')   # cấp đào tạo
def central(m):
    for k in ('median','average'):
        if m.get(k): return m[k]
    if m.get('low') and m.get('high'): return (m['low']+m['high'])/2
def yrs(s):
    n=[float(x) for x in re.findall(r'\d+',s or '')]; return sum(n)/len(n) if n else 0

# Kết quả kiểm lương 19/11 (kiem_luong_<nhóm>.json, mỗi số có nguồn): ghi đè lương từng cấp
KIEM={k:json.load(open(NOTES+f'kiem_luong_{k}.json',encoding='utf-8')) for k in ('it','noi_suy','nguon_yeu','dao_tao','vien_chuc') if os.path.exists(NOTES+f'kiem_luong_{k}.json')}
def urls(r): return ' '.join(n.get('url','') for n in r.get('nguon',[]) if n.get('url'))
work_over={}; CACH={}; NGUON={}
for k,d in KIEM.items():
    for r in d.get('roles',[]):
        for n in r.get('nguon',[]):
            e={x:n[x] for x in ('source','url','date','kind','quality') if n.get(x)}
            if e not in NGUON.setdefault(r['role_code'],[]): NGUON[r['role_code']].append(e)
for k in ('nguon_yeu','it','noi_suy','vien_chuc'):   # ghi sau thắng: noi_suy hơn nguon_yeu ở hai nghề trùng; vien_chuc (ngạch bậc + phụ cấp, Phúc chốt 19/11) đè tất cả
    for r in (KIEM.get(k) or {}).get('roles',[]):
        for l in r.get('by_level') or []:
            if l.get('trieu') is not None: work_over[(r['role_code'],l['cap'])]=(l['trieu'],k,urls(r)); CACH[(r['role_code'],l['cap'],0)]=l.get('cach','')
train_over={}
for r in (KIEM.get('dao_tao') or {}).get('roles',[]):
    for l in r.get('by_level') or []:
        if l.get('trieu') is not None: train_over[(r['role_code'],l['cap'])]=(l['trieu'],'dao_tao',urls(r)); CACH[(r['role_code'],l['cap'],1)]=l.get('cach','')
chung=' '.join(str(c.get('de_xuat','')) for c in (KIEM.get('dao_tao') or {}).get('chung',[]) if isinstance(c,dict) and 'thực hành' in str(c.get('viec','')))
PRACTICE={(f'ONET-{a}.00',int(b)) for a,b in re.findall(r'(\d{2}-\d{4}) c(\d+)',chung)}   # cấp thực hành ngành y trước khi có giấy phép (Nghị định 96/2023)
NOT_TRAIN={('ONET-21-1012.00',6),('ONET-39-5092.00',4)}   # bắt nhầm từ khoá
IT_INTERN=4.3   # trợ cấp intern IT (kiem_luong_it.json, mục chung)
MED_PRACTICE=1.0   # nhóm Y của kiem_luong_dao_tao.json
TAM=4.0   # V3: cấp đào tạo chưa có nguồn, tạm 4 triệu

out=[]
for r in pb:
    p=prof.get(r['role_code']); pay=(p or {}).get('pay') or {}
    m=pay.get('monthly_vnd') or {}; c=central(m)
    n=len(r['levels'])
    by=pay.get('by_years')
    for i,l in enumerate(r['levels']):
        if not c: s=None; how='chua_co_luong'
        elif by:
            y=yrs(l.get('years_experience'))
            pts=[(yrs(b['years']),b['median']) for b in by]
            s=min(pts,key=lambda t:abs(t[0]-y))[1] if y>=2 else c*0.75 if y>0 else c*0.5
            how='itviec_theo_nam'
        else:
            lo=m.get('low') or c*0.8; hi=m.get('high') or c*1.3
            s=lo+(hi-lo)*i/max(n-1,1); how='noi_suy_thap_cao'
        coin=None if s is None else round(100*min(max(math.sqrt(s/REF),0.6),2.5))
        coin2=None if s is None else max(30,round(100*s/REF))   # bản 2: tỉ lệ thẳng, sàn 30, không trần
        train=int(bool(TRAIN.search(l['title_vn'])))
        key=(r['role_code'],i+1)
        # bản 2.5: lương đã kiểm
        train_k=int((train and key not in NOT_TRAIN) or key in PRACTICE)
        s_old=None if s is None else s/1e6
        if train_k:
            if key in train_over: sk,hk,src=train_over[key]
            elif key in PRACTICE: sk,hk,src=MED_PRACTICE,'thuc_hanh_y',''
            elif not r['role_code'].startswith('ONET-'): sk,hk,src=IT_INTERN,'intern_it',''
            else: sk,hk,src=TAM,'tam_4tr',''
        elif key in work_over: sk,hk,src=work_over[key]
        else: sk,hk,src=s_old,'giu',''
        coin25=None if sk is None else max(30,round(100*(sk*1e6/REF)**BETA))
        out.append([r['role_code'],r['name_vn'],i+1,n,l['band_equivalent'],l['title_vn'],None if s is None else round(s/1e5)/10,how,coin,pay.get('basis') if m else None,coin2,train,
                    None if sk is None else round(sk,1),hk,train_k,coin25,src])
# Cấp làm việc còn giữ số cũ trong nghề đã có cấp được kiểm: nằm giữa hai cấp kiểm thì nội suy thẳng;
# trên cấp kiểm cao nhất thì giữ tỉ lệ cũ, neo vào cấp đó. Dưới cấp kiểm thấp nhất giữ nguyên (phiên kiểm đã xét và giữ).
for code in dict.fromkeys(o[0] for o in out):
    rs=[o for o in out if o[0]==code and not o[14]]
    ks=[o for o in rs if o[13] not in ('giu',)]
    if not ks: continue
    for o in rs:
        if o[13]!='giu' or o[6] is None: continue
        lo=[k for k in ks if k[2]<o[2]]; hi=[k for k in ks if k[2]>o[2]]
        if lo and hi:
            a,b=lo[-1],hi[0]; o[12]=round(a[12]+(b[12]-a[12])*(o[2]-a[2])/(b[2]-a[2]),1); o[13]='noi_suy_kiem'
        elif lo:
            a=lo[-1]; o[12]=round(o[6]*a[12]/a[6],1); o[13]='neo_ti_le'
        else: continue
        o[15]=max(30,round(100*(o[12]*1e6/REF)**BETA))
# Phúc chốt 19/11: lên cấp làm việc không bao giờ giảm lương (số nguồn thấp hơn cấp trước thì kẹp bằng cấp trước)
    prev=None
    for o in rs:
        if o[12] is None: continue
        if prev is not None and o[12]<prev:
            o[12]=prev; o[13]+='+giu_thu_tu'; o[15]=max(30,round(100*(o[12]*1e6/REF)**BETA))
        prev=o[12]
# Phúc chốt 19/11: phóng viên tập sự theo thang viên chức, 85% lương bậc 1 hạng III (NĐ 115/2020/NĐ-CP Điều 23): 0,85 × 2,34 × 2,53tr
for o in out:
    if (o[0],o[2])==('ONET-27-3023.00',2) and o[14]:
        o[12]=round(0.85*2.34*2.53,1); o[13]='tap_su_vien_chuc'; o[16]='NĐ 115/2020/NĐ-CP Điều 23 (tập sự hưởng 85% lương bậc 1)'
        o[15]=max(30,round(100*(o[12]*1e6/REF)**BETA))
path=NOTES+'luong_quy_xu.csv'
with open(path,'w',encoding='utf-8',newline='') as f:
    w=csv.writer(f); w.writerow(['role_code','ten_nghe','cap','so_cap','band_equivalent','ten_cap','luong_cap_trieu','cach_uoc','xu_moi_man','nguon_luong','xu_ban2','cap_dao_tao',
                                 'luong_kiem_trieu','cach_kiem','cap_dao_tao_kiem','xu_ban25','nguon_kiem']); w.writerows(out)
v=[o[8] for o in out if o[8]]; q=statistics.quantiles(v,n=20)
print(len(out),'levels', len(v),'with coin','min',min(v),'P5',q[0],'P25',statistics.quantiles(v,n=4)[0],'P50',statistics.median(v),'P75',statistics.quantiles(v,n=4)[2],'P95',q[-1],'max',max(v))
print('at floor',sum(1 for x in v if x==60),'at cap',sum(1 for x in v if x==250))
# first level coin dist
f=[o[8] for o in out if o[2]==1 and o[8]]; print('L1 coin P5/P50/P95',statistics.quantiles(f,n=20)[0],statistics.median(f),statistics.quantiles(f,n=20)[-1])
v=[o[15] for o in out if o[15]]; q=statistics.quantiles(v,n=20)
print('bản 2.5: kiểm lương', ', '.join(f'{k} {sum(o[13]==k for o in out)}' for k in sorted({o[13] for o in out})))
print('bản 2.5: xu β',BETA,'min',min(v),'P5',q[0],'P50',statistics.median(v),'P95',q[-1],'max',max(v),'ở sàn 30',sum(x==30 for x in v))

# Dữ liệu nghề (D-147): lương đã kiểm theo từng cấp, build_occupation_profiles.py đọc vào pay.by_level
TEXT={'thuc_hanh_y':'Thực hành trước khi có giấy phép hành nghề (Nghị định 96/2023): thường không lương hoặc chỉ có hỗ trợ nhỏ; lấy 1 triệu (D-147)',
      'intern_it':'Trợ cấp thực tập IT 4,3 triệu (kiem_luong_it.json, mục chung)',
      'tam_4tr':'Cấp đào tạo chưa có nguồn: tạm 4 triệu (D-147)',
      'giu':'Giữ số cũ của hồ sơ nghề (nội suy theo nguồn ở pay)',
      'noi_suy_kiem':'Nội suy thẳng giữa hai cấp kề đã kiểm',
      'neo_ti_le':'Giữ tỉ lệ cũ giữa các cấp, neo vào cấp đã kiểm cao nhất',
      'tap_su_vien_chuc':'Tập sự viên chức hưởng 85% lương bậc 1 hạng III (Nghị định 115/2020 Điều 23): 0,85 × 2,34 × 2,53 triệu'}
def cach_text(o):
    base=o[13].split('+')[0]
    t=CACH.get((o[0],o[2],o[14])) if base in ('it','noi_suy','nguon_yeu','vien_chuc','dao_tao') else TEXT[base]
    if o[13].endswith('+giu_thu_tu'): t=(t or '')+'. Số nguồn thấp hơn cấp trước nên lấy bằng cấp trước (lên cấp không giảm lương, D-147)'
    return t
roles={}
for o in out:
    if o[12] is None: continue
    roles.setdefault(o[0],{'levels':[],'nguon':NGUON.get(o[0],[])})['levels'].append(
        {'cap':o[2],'title_vn':o[5],'trieu':o[12],'dao_tao':bool(o[14]),'cach_kiem':o[13],'cach':cach_text(o)})
json.dump({'_meta':{'source':'Sinh bởi research/research_notes/Kinh tế và sức khoẻ/luong_quy_xu.py từ các file kiem_luong_*.json cùng thư mục (kiểm lương 19/11/2026). Đừng sửa tay: sửa file kiểm hoặc luật trong script rồi chạy lại.',
                    'unit':'triệu đồng/tháng','decision':'D-147 (docs/project-hub/02-quyet-dinh.md)',
                    'report':'research/reports/Kinh tế và sức khoẻ JobQuest.md, B2.12 mục 5',
                    'cach_kiem':'Phiên kiểm cho số (it, noi_suy, nguon_yeu, vien_chuc, dao_tao) hoặc luật gộp (thuc_hanh_y, intern_it, tam_4tr, tap_su_vien_chuc, noi_suy_kiem, neo_ti_le, giu); hậu tố +giu_thu_tu là đã kẹp để lên cấp không giảm lương'},
           'roles':roles},open('occupation-data/datasets/vn/salary_by_level.json','w',encoding='utf-8'),ensure_ascii=False,indent=2)
print('salary_by_level.json:',len(roles),'nghề,',sum(len(r['levels']) for r in roles.values()),'cấp; thiếu cách:',sum(1 for r in roles.values() for l in r['levels'] if not l['cach']))
