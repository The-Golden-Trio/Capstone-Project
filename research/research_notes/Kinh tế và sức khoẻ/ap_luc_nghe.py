"""Chỉ số áp lực a của từng nghề (từ O*NET Work Context) và tương quan của a, k với lương (18/11/2026, bản 2.3).

Chạy từ gốc repo:
  python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/ap_luc_nghe.py"
Ghi ap_luc_nghe.csv cùng thư mục và in các bảng tương quan. Không sửa số nào của luong_quy_xu.csv.

a = trung bình có trọng số của 5 mục Work Context, mỗi mục chuẩn hoá theo phân vị 5–95 trên mọi nghề O*NET (cách tính k ở
occupation-data/scripts/build_point_budgets.py), a thuộc [0, 1]. Nghề ánh xạ qua mã O*NET trong point_budgets.json (trung bình các mã có dữ liệu).
- Time Pressure 4.C.3.d.1 (CX 1–5), Consequence of Error 4.C.3.a.1 (CX 1–5), Conflict Situations 4.C.1.d.1 (CX 1–5).
- Duration of Typical Work Week 4.C.3.d.8 và Work Schedules 4.C.3.d.4 không có thang CX mà có thang CT (trung bình hạng 1–3):
  hạng 1 = dưới 40 giờ / lịch đều, 2 = 40 giờ / không đều (đổi theo thời tiết, sản xuất, hợp đồng), 3 = trên 40 giờ / theo mùa (trang O*NET OnLine).
"""
import csv, json, math, re, statistics as st, sys
from collections import defaultdict

sys.stdout.reconfigure(encoding='utf-8')
EXT = 'occupation-data/external/onet_31_0/'
NOTES = 'research/research_notes/Kinh tế và sức khoẻ/'
ITEMS = {  # id: (tên, thang)
    '4.C.3.d.1': ('time_pressure', 'CX'), '4.C.3.d.8': ('hours', 'CT'), '4.C.3.d.4': ('schedule', 'CT'),
    '4.C.3.a.1': ('error', 'CX'), '4.C.1.d.1': ('conflict', 'CX'),
}
ORDER = ['time_pressure', 'hours', 'schedule', 'error', 'conflict']
W_PICK = {'time_pressure': 2, 'hours': 2, 'schedule': 1, 'error': 1, 'conflict': 1}
SCHEMES = {'đều (1:1:1:1:1)': {n: 1 for n in ORDER}, 'chọn (2:2:1:1:1)': W_PICK,
           'chỉ 3 mục CX': {'time_pressure': 1, 'error': 1, 'conflict': 1, 'hours': 0, 'schedule': 0},
           'chỉ giờ làm và áp lực giờ': {'time_pressure': 1, 'hours': 1, 'schedule': 0, 'error': 0, 'conflict': 0}}
RATIO_FLAG = 4.0
TRAIN = re.compile(r'(?i)sinh viên|học viên|thực tập|tập sự|học việc|intern')


def ranks(a):
    o = sorted(range(len(a)), key=lambda i: a[i]); r = [0.0] * len(a); i = 0
    while i < len(o):
        j = i
        while j + 1 < len(o) and a[o[j + 1]] == a[o[i]]:
            j += 1
        for t in range(i, j + 1):
            r[o[t]] = (i + j) / 2
        i = j + 1
    return r


def spearman(x, y):
    return st.correlation(ranks(x), ranks(y))


def load_items():
    raw = defaultdict(dict)
    for r in csv.DictReader(open(EXT + 'work_context.csv', encoding='utf-8-sig')):
        e = ITEMS.get(r['Element ID'])
        if e and r['Scale ID'] == e[1]:
            raw[e[0]][r['O*NET-SOC Code']] = float(r['Data Value'])
    norm = {}
    for n in ORDER:
        v = sorted(raw[n].values()); p5, p95 = v[int(0.05 * len(v))], v[int(0.95 * len(v))]
        norm[n] = {c: min(1.0, max(0.0, (x - p5) / (p95 - p5))) for c, x in raw[n].items()}
        print(f'{n}: {len(v)} nghề O*NET, p5 = {p5:.2f}, p95 = {p95:.2f}')
    return norm


def a_of(item_vals, w):
    return sum(w[n] * item_vals[n] for n in ORDER if w[n]) / sum(w.values())


def main():
    norm = load_items()
    roles = json.load(open('occupation-data/generated/point_budgets.json', encoding='utf-8'))['roles']
    prof = {p['role_code']: p for p in json.load(open('occupation-data/generated/occupation_profiles.json', encoding='utf-8'))['profiles']}
    sal, how = defaultdict(list), defaultdict(set)
    for r in csv.DictReader(open(NOTES + 'luong_quy_xu.csv', encoding='utf-8')):
        if r['cap_dao_tao'] != '1' and r['luong_cap_trieu']:
            sal[r['role_code']].append(float(r['luong_cap_trieu'])); how[r['role_code']].add(r['cach_uoc'])
    rows = []
    for r in roles:
        if r['role_code'] not in sal:
            continue
        codes = [c for c in r['onet'] if all(c in norm[n] for n in ORDER)]
        if not codes:
            continue
        vals = {n: st.mean(norm[n][c] for c in codes) for n in ORDER}
        pay = prof[r['role_code']].get('pay') or {}
        m = pay.get('monthly_vnd') or {}
        rows.append(dict(code=r['role_code'], name=r['name_vn'], k=r['k'], tier=r['tier'], vals=vals,
                         wage=st.median(sal[r['role_code']]), entry=sal[r['role_code']][0], wmin=min(sal[r['role_code']]), wmax=max(sal[r['role_code']]),
                         how='+'.join(sorted(how[r['role_code']])), basis=pay.get('basis'), stat=pay.get('stat'), q=pay.get('quality'),
                         lo=m.get('low'), hi=m.get('high'), n=len(r['levels'])))
    for x in rows:
        x['ratio'] = x['hi'] / x['lo'] if x['lo'] and x['hi'] else None
        x['flag'] = 'noi_suy' in x['how'] and bool(x['ratio'] and x['ratio'] >= RATIO_FLAG)
    k, wage = [x['k'] for x in rows], [x['wage'] for x in rows]
    print(f'\n{len(rows)} nghề có lương và có đủ dữ liệu O*NET (bỏ cấp đào tạo khi lấy trung vị lương).')
    print(f'Spearman k–lương (trung vị các cấp không phải đào tạo) = {spearman(k, wage):.2f}; Pearson k–log lương = {st.correlation(k, [math.log(w) for w in wage]):.2f}')
    print(f'Spearman k–lương cấp đầu không phải đào tạo = {spearman(k, [x["entry"] for x in rows]):.2f}')
    ok = [x for x in rows if not x['flag']]
    print(f'Bỏ {len(rows) - len(ok)} nghề nội suy có hi/lo ≥ {RATIO_FLAG}: Spearman k–lương trung vị = {spearman([x["k"] for x in ok], [x["wage"] for x in ok]):.2f}, '
          f'cấp đầu = {spearman([x["k"] for x in ok], [x["entry"] for x in ok]):.2f}')
    r_all = [x['ratio'] for x in rows if x['ratio'] and 'noi_suy' in x['how']]
    print(f'hi/lo của {len(r_all)} nghề nội suy: P25 {st.quantiles(r_all, n=4)[0]:.1f}, trung vị {st.median(r_all):.1f}, '
          f'P75 {st.quantiles(r_all, n=4)[2]:.1f}, P90 {st.quantiles(r_all, n=10)[-1]:.1f}, max {max(r_all):.1f}')
    print('\nTương quan hạng (Spearman) theo cách đặt trọng số của a:')
    print('| Trọng số (Time Pressure : giờ làm : lịch : sai sót : xung đột) | a–lương | a–k | a(đều)–a |')
    base = None
    for name, w in SCHEMES.items():
        a = [a_of(x['vals'], w) for x in rows]
        if base is None:
            base = a
        print(f'| {name} | {spearman(a, wage):.2f} | {spearman(a, k):.2f} | {spearman(a, [a_of(x["vals"], W_PICK) for x in rows]):.2f} |')
    print('\nTừng mục: Spearman với lương, với k, với a(chọn):')
    ap = [a_of(x['vals'], W_PICK) for x in rows]
    for n in ORDER:
        v = [x['vals'][n] for x in rows]
        print(f'| {n} | {spearman(v, wage):.2f} | {spearman(v, k):.2f} | {spearman(v, ap):.2f} |')
    print('\nTương quan giữa các mục:', {f'{p}-{q}': round(spearman([x['vals'][p] for x in rows], [x['vals'][q] for x in rows]), 2)
                                       for i, p in enumerate(ORDER) for q in ORDER[i + 1:]})
    a = ap
    print(f'\na(chọn): trung vị {st.median(a):.2f}, P10 {st.quantiles(a, n=10)[0]:.2f}, P90 {st.quantiles(a, n=10)[-1]:.2f}, min {min(a):.2f}, max {max(a):.2f}')
    # độ lệch: hạng phần trăm của lương trừ hạng phần trăm của k
    pk, pw, pa = [r / (len(rows) - 1) for r in ranks(k)], [r / (len(rows) - 1) for r in ranks(wage)], [r / (len(rows) - 1) for r in ranks(a)]
    for x, p, w_, aa in zip(rows, pk, pw, pa):
        x['gap'], x['a'], x['pa'] = w_ - p, a[rows.index(x)], aa
    with open(NOTES + 'ap_luc_nghe.csv', 'w', encoding='utf-8', newline='') as f:
        w = csv.writer(f)
        w.writerow(['role_code', 'ten_nghe', 'k', 'hang_k', 'a', 'luong_trung_vi_trieu', 'cach_uoc', 'nguon_luong', 'chat_luong', 'hi_tren_lo', 'nghi_loi_noi_suy', 'lech_hang_luong_tru_k'] + ORDER)
        for x in sorted(rows, key=lambda x: x['code']):
            w.writerow([x['code'], x['name'], x['k'], x['tier'], f"{x['a']:.3f}", x['wage'], x['how'], x['basis'] or '', x['q'] or '', f"{x['ratio']:.1f}" if x['ratio'] else '', int(x['flag']), f"{x['gap']:.2f}"]
                       + [f"{x['vals'][n]:.3f}" for n in ORDER])
    for title, key in (('LƯƠNG CAO HƠN HẠNG k (gap lớn)', lambda x: -x['gap']), ('LƯƠNG THẤP HƠN HẠNG k (gap âm sâu)', lambda x: x['gap'])):
        print(f'\n{title}:')
        for x in sorted(rows, key=key)[:16]:
            print(f"| {x['name']} ({x['code']}) | k {x['k']:.2f} {x['tier']} | a {x['a']:.2f} | lương {x['wage']:.1f} ({x['wmin']:.1f}–{x['wmax']:.1f}) | gap {x['gap']:+.2f} | "
                  f"{x['how']} · {x['basis']}/{x['stat']}/{x['q']} · khoảng {x['lo']}–{x['hi']} · hi/lo {x['ratio'] and round(x['ratio'],1)} · cờ {int(x['flag'])} · {x['n']} cấp |")
    print('\nTheo hạng k: k trung bình, a trung bình, lương trung vị')
    for t in ('dễ', 'vừa', 'khó', 'rất khó'):
        g = [x for x in rows if x['tier'] == t]
        print(f"| {t} | {len(g)} | a {st.mean(x['a'] for x in g):.2f} | lương {st.median(x['wage'] for x in g):.1f} |")
    for name in ('Điều dưỡng', 'Bác sĩ', 'Lập trình viên Back-end', 'Lao động trồng trọt', 'Nhân viên phục vụ nhà hàng'):
        for x in rows:
            if x['name'] == name:
                print(f"{name}: k {x['k']:.2f}, a {x['a']:.2f}, lương {x['wage']:.1f}, " + ', '.join(f"{n} {x['vals'][n]:.2f}" for n in ORDER))


if __name__ == '__main__':
    main()
