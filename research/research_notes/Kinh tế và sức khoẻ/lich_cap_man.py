"""Thời lượng mỗi cấp, số màn và khoảng cách giữa hai màn cho 221 nghề.

Chạy từ gốc repo:  python -I "research/research_notes/Kinh tế và sức khoẻ/lich_cap_man.py"
Ghi lich_cap_man.csv cạnh file này và in bảng tóm tắt Markdown.

Thời lượng cấp i = mốc năm kinh nghiệm đầu của cấp i+1 trừ mốc đầu của cấp i.
Cấp có hiệu bằng 0 (thực tập, mới vào) tính 6 tháng; cấp cuối không có cấp sau, tính 12 tháng.
Số màn = số keyword đầu ra được nâng mức + 1 (D-119), như mo_phong_can_bang.py.
"""
import csv, json, re, statistics, sys

sys.stdout.reconfigure(encoding='utf-8')
NOTES = 'research/research_notes/Kinh tế và sức khoẻ/'
MIN_MONTHS, LAST_MONTHS = 6, 12


def lower_years(s):
    s = (s or '').strip().replace(',', '.')
    if s.startswith('<'):
        return 0.0
    m = re.match(r'(\d+(?:\.\d+)?)', s)
    return float(m.group(1)) if m else None


def load_years():
    years = {}
    for p in json.load(open('occupation-data/generated/occupation_profiles.json', encoding='utf-8'))['profiles']:
        lv = (p.get('career') or {}).get('levels')
        if lv:
            years[p['role_code']] = [lower_years(l.get('years')) for l in lv]
    for r in json.load(open('occupation-data/generated/levels_non_it.json', encoding='utf-8'))['roles']:
        years[r['role_code']] = [lower_years(l.get('years_experience')) for l in r['levels']]
    return years


def main():
    years = load_years()
    km = {c['role_code']: c for c in json.load(open('occupation-data/generated/keyword_map.json', encoding='utf-8'))['careers']}
    rows = []
    for rc, c in km.items():
        ys = years.get(rc)
        if not ys or len(ys) != len(c['levels']):
            continue
        for i, k in enumerate(c['levels']):
            m = sum(1 for kk, v in k['output'].items() if v > k.get('entry', {}).get(kk, 0)) + 1
            if i + 1 < len(ys) and ys[i] is not None and ys[i + 1] is not None:
                months = max(MIN_MONTHS, round((ys[i + 1] - ys[i]) * 12))
            else:
                months = LAST_MONTHS
            rows.append(dict(role_code=rc, ten_nghe=c['name_vn'], cap=i + 1, so_cap=len(ys), band=k['band'],
                             ten_cap=k['title_vn'], thang=months, so_man=m,
                             tuan_giua_hai_man=round(months * 4.345 / m, 1)))
    with open(NOTES + 'lich_cap_man.csv', 'w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader(); w.writerows(rows)

    def q(v, p):
        v = sorted(v)
        return v[min(len(v) - 1, int(p * len(v)))]

    roles = {r['role_code'] for r in rows}
    print(f'{len(roles)} nghề, {len(rows)} cấp\n')
    print('| Đại lượng | Thấp nhất | P10 | Trung vị | P90 | Cao nhất |')
    print('|---|---|---|---|---|---|')
    for key, label in [('thang', 'Tháng mỗi cấp'), ('so_man', 'Số màn mỗi cấp'), ('tuan_giua_hai_man', 'Tuần giữa hai màn')]:
        v = [r[key] for r in rows]
        print(f'| {label} | {min(v)} | {q(v, .1)} | {statistics.median(v)} | {q(v, .9)} | {max(v)} |')
    per_role = {}
    for r in rows:
        per_role.setdefault(r['ten_nghe'], 0)
        per_role[r['ten_nghe']] += r['thang']
    v = list(per_role.values())
    print(f'| Năm cả nghề | {min(v) / 12:.1f} | {q(v, .1) / 12:.1f} | {statistics.median(v) / 12:.1f} | {q(v, .9) / 12:.1f} | {max(v) / 12:.1f} |')
    print('\n| Khoảng giữa hai màn | Số cấp |')
    print('|---|---|')
    bins = [(0, 4, '≤ 4 tuần'), (4, 9, '1–2 tháng'), (9, 18, '2–4 tháng'), (18, 35, '4–8 tháng'), (35, 999, 'trên 8 tháng')]
    for lo, hi, lab in bins:
        print(f'| {lab} | {sum(1 for r in rows if lo < r["tuan_giua_hai_man"] <= hi) if lo else sum(1 for r in rows if r["tuan_giua_hai_man"] <= hi)} |')
    print('\n| Nghề | Cấp | Tháng | Màn | Tuần giữa hai màn |')
    print('|---|---|---|---|---|')
    for name in ['Lập trình viên Back-end', 'Điều dưỡng', 'Lao động trồng trọt', 'Nhân viên phục vụ nhà hàng']:
        for r in rows:
            if r['ten_nghe'] == name:
                print(f"| {name} | {r['cap']} · {r['ten_cap']} | {r['thang']} | {r['so_man']} | {r['tuan_giua_hai_man']} |")


if __name__ == '__main__':
    main()
