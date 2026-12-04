"""Kiểm nguồn và mức lương của từng cấp (19/11, ý 9 góp ý cô 7/11).

Chạy từ gốc repo:
  python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/kiem_luong.py"
Đọc occupation_profiles.json, luong_quy_xu.csv, lfs_2024.json; ghi kiem_luong.csv (một dòng một nghề, các cờ) và in bảng Markdown.
kiem_luong.csv và kiem_luong.md đang lưu là bản trước khi kiểm (19/11); hồ sơ nghề nay đã có pay.by_level, chạy lại không đối số sẽ ra khác.
Đối số `sau`: kiểm lương đã gộp kết quả kiểm (cột luong_kiem_trieu, cap_dao_tao_kiem của luong_quy_xu.csv, bản 2.5); ghi kiem_luong_sau.csv.
Khi đó cờ nguồn (nguon_yeu, tb_nhom_nganh, noi_suy_lech) chỉ còn nếu phiên kiểm chưa kết luận (chua_ro hoặc chưa xét) và mọi cấp làm việc vẫn giữ số cũ.

Cờ:
  chua_co_luong   nghề không có lương
  nguon_yeu       quality = yeu (số mô hình, 1–2 tin, số của ngành rộng hơn, bài không ghi ngày)
  tb_nhom_nganh   lương là thu nhập bình quân của cả nhóm nghề cấp 1 (LFS 2024), không riêng nghề
  noi_suy_lech    nội suy đều thấp → cao với high/low ≥ 4: các cấp giữa dễ cao hơn khung theo năm của nguồn
  dao_tao_cao     có cấp đào tạo (sinh viên, học viên, thực tập, tập sự, học việc, intern) lương trên 12 triệu
  ngoai_le        có cấp lương trên 100 triệu hoặc dưới SAN_THAP
  nam_cu          số liệu trước 2022 hoặc không ghi năm
  phang           từ 3 cấp làm việc trở lên mà mọi cấp cùng một mức lương
  giam_cap        lên một cấp làm việc mà lương giảm
  lech_lfs        trung vị nghề so với thu nhập bình quân nhóm nghề cấp 1 (LFS 2024) ngoài [0,5; 3]
"""
import csv
import os
import json
import re
import statistics

NOTES = 'research/research_notes/Kinh tế và sức khoẻ/'
SAN_THAP = 3.45   # triệu: lương tối thiểu vùng IV 2024 (Nghị định 74/2024/NĐ-CP)
import sys
SAU = len(sys.argv) > 1 and sys.argv[1] == 'sau'
if SAU:
    SAN_THAP = 3.70   # lương tối thiểu vùng IV 2026 (Nghị định 293/2025/NĐ-CP, kiem_luong_dao_tao.json)
COL, TCOL = ('luong_kiem_trieu', 'cap_dao_tao_kiem') if SAU else ('luong_cap_trieu', 'cap_dao_tao')
prof = {p['role_code']: p for p in json.load(open('occupation-data/generated/occupation_profiles.json', encoding='utf-8'))['profiles']}
lfs = json.load(open('occupation-data/datasets/vn/lfs_2024.json', encoding='utf-8'))['income_by_occupation_group']['groups']
rows = list(csv.DictReader(open(NOTES + 'luong_quy_xu.csv', encoding='utf-8')))
# nghề mà phiên kiểm 19/11 đã kết luận sửa hoặc giữ (có nguồn đối chiếu); chua_ro vẫn giữ cờ
checked = {r['role_code'] for k in ('it', 'noi_suy', 'nguon_yeu', 'dao_tao', 'vien_chuc') if os.path.exists(NOTES + f'kiem_luong_{k}.json')
           for r in json.load(open(NOTES + f'kiem_luong_{k}.json', encoding='utf-8'))['roles'] if r.get('ket_luan') in ('sua', 'giu') and k != 'dao_tao'}
by_role = {}
for r in rows:
    by_role.setdefault(r['role_code'], []).append(r)

out = []
for code, p in prof.items():
    pay = p.get('pay') or {}
    lv = by_role.get(code, [])
    sal = [float(r[COL]) for r in lv if r[COL] and r[TCOL] == '0']
    work = sal
    fixed = SAU and (code in checked or any(r['cach_kiem'] not in ('giu',) for r in lv if r[TCOL] == '0'))
    m = pay.get('monthly_vnd') or {}
    flags = []
    if not pay and not fixed:
        flags.append('chua_co_luong')
    if pay.get('quality') == 'yeu' and not fixed:
        flags.append('nguon_yeu')
    if pay.get('basis') == 'group_average' and not fixed:
        flags.append('tb_nhom_nganh')
    ratio = m['high'] / m['low'] if m.get('low') and m.get('high') else None
    if lv and lv[0]['cach_uoc'] == 'noi_suy_thap_cao' and ratio and ratio >= 4 and not fixed:
        flags.append('noi_suy_lech')
    train_hi = [r for r in lv if r[TCOL] == '1' and r[COL] and float(r[COL]) > 12]
    if train_hi:
        flags.append('dao_tao_cao')
    if len(work) >= 3 and len(set(work)) == 1:
        flags.append('phang')
    if any(b < a - 0.05 for a, b in zip(work, work[1:])):
        flags.append('giam_cap')
    if any(s > 100 or s < SAN_THAP for s in sal):
        flags.append('ngoai_le')
    yr = re.findall(r'\d{4}', str(pay.get('data_year', '')))
    if pay and (not yr or max(map(int, yr)) < 2022):
        flags.append('nam_cu')
    vsco = ((p.get('codes') or {}).get('vsco') or {}).get('code', '')
    g = lfs.get(vsco[:1]) if vsco else None
    med = statistics.median(work) if work else None
    lr = med / (g['all'] / 1000) if med and g else None
    if lr and not 0.5 <= lr <= 3:
        flags.append('lech_lfs')
    out.append(dict(role_code=code, ten_nghe=p.get('role_name_vn') or '', nguon=pay.get('source', ''), url=pay.get('url', ''),
                    cach=pay.get('basis') or '', chat_luong=pay.get('quality') or '', nam=pay.get('data_year', ''),
                    so_cap=len(lv), cap_dao_tao=sum(r[TCOL] == '1' for r in lv),
                    luong_min=min(sal) if sal else '', luong_trung_vi=round(med, 1) if med else '', luong_max=max(sal) if sal else '',
                    high_tren_low=round(ratio, 1) if ratio else '', nhom_lfs=g['name'] if g else '', so_voi_lfs=round(lr, 2) if lr else '',
                    by_experience=pay.get('by_experience', ''), co=' '.join(flags)))

with open(NOTES + ('kiem_luong_sau.csv' if SAU else 'kiem_luong.csv'), 'w', encoding='utf-8', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(out[0]))
    w.writeheader()
    w.writerows(out)

FL = ['chua_co_luong', 'nguon_yeu', 'tb_nhom_nganh', 'noi_suy_lech', 'dao_tao_cao', 'ngoai_le', 'nam_cu', 'phang', 'giam_cap', 'lech_lfs']
print(f'{len(out)} nghề, {len(rows)} cấp. Nghề có ít nhất một cờ: {sum(bool(o["co"]) for o in out)}.\n')
print('| Cờ | Số nghề |\n|---|---|')
for fl in FL:
    print(f'| `{fl}` | {sum(fl in o["co"].split() for o in out)} |')
for fl in FL:
    hit = [o for o in out if fl in o['co'].split()]
    if not hit:
        continue
    print(f'\n### `{fl}` ({len(hit)})\n')
    print('| Mã | Nghề | Cách | Chất lượng | Năm | Lương min · trung vị · max (triệu) | high/low | So với LFS | Nguồn |')
    print('|---|---|---|---|---|---|---|---|---|')
    for o in sorted(hit, key=lambda o: o['role_code']):
        print(f"| {o['role_code']} | {o['ten_nghe']} | {o['cach']} | {o['chat_luong']} | {o['nam']} | {o['luong_min']} · {o['luong_trung_vi']} · {o['luong_max']} | "
              f"{o['high_tren_low']} | {o['so_voi_lfs']} | {o['nguon'][:60]} |")
