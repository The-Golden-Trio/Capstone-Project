"""Lịch dịp của năm chơi đầu: ngày, thứ, tuần, ngày nghỉ lễ, nghề áp dụng, nhiệm vụ phụ gợi ý, huy hiệu.

Chạy từ gốc repo:  python -I "research/research_notes/Kinh tế và sức khoẻ/lich_dip.py"
Ghi lich_dip.csv cạnh file này và in hai bảng Markdown (lịch dịp, huy hiệu Dịp).

Luật lịch (bản 2, 12/11): một cấp là một tuần. Người chơi đến nơi ở mới thứ Bảy 9/4, đi làm từ thứ Hai 11/4.
UI chỉ hiện ngày và tháng. Code dùng năm ẩn 2016–2017 (năm 2016 có 9/4 là thứ Bảy) để biết thứ và ngày âm;
năm chơi thứ hai dùng 2017–2018, cứ thế.

Bản 2.2 (18/11): lọc còn 27 dịp, chỉ giữ dịp phần đông người Việt đều biết; bỏ nhóm Ngày của nghề, giữ
Quốc tế Lao động cho mọi nghề; tách 30/4 và 1/5 thành hai ngày lễ (Điều 112), các ngày nghỉ không đổi.

Âm lịch theo thuật toán của Hồ Ngọc Đức (múi giờ +7), kiểm bằng các ngày Tết đã biết ở check().
"""
import csv, datetime as dt, math, sys

sys.stdout.reconfigure(encoding='utf-8')
NOTES = 'research/research_notes/Kinh tế và sức khoẻ/'
YEAR = 2016
START = dt.date(YEAR, 4, 11)   # thứ Hai của tuần 1
TZ = 7.0
THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']


# ---- âm lịch ----
def jd_from_date(d, m, y):
    a = (14 - m) // 12
    y2, m2 = y + 4800 - a, m + 12 * a - 3
    jd = d + (153 * m2 + 2) // 5 + 365 * y2 + y2 // 4 - y2 // 100 + y2 // 400 - 32045
    return jd if jd >= 2299161 else d + (153 * m2 + 2) // 5 + 365 * y2 + y2 // 4 - 32083


def jd_to_date(jd):
    a = jd + 32044
    b = (4 * a + 3) // 146097
    c = a - (b * 146097) // 4
    d = (4 * c + 3) // 1461
    e = c - (1461 * d) // 4
    m = (5 * e + 2) // 153
    return dt.date(b * 100 + d - 4800 + m // 10, m + 3 - 12 * (m // 10), e - (153 * m + 2) // 5 + 1)


def new_moon(k):
    T = k / 1236.85; T2 = T * T; T3 = T2 * T; dr = math.pi / 180
    jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3
    jd1 += 0.00033 * math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr)
    M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3
    Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3
    F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3
    s = math.sin
    c1 = (0.1734 - 0.000393 * T) * s(M * dr) + 0.0021 * s(2 * dr * M)
    c1 -= 0.4068 * s(Mp * dr) + 0.0161 * s(dr * 2 * Mp)
    c1 -= 0.0004 * s(dr * 3 * Mp)
    c1 += 0.0104 * s(dr * 2 * F) - 0.0051 * s(dr * (M + Mp))
    c1 -= 0.0074 * s(dr * (M - Mp)) + 0.0004 * s(dr * (2 * F + M))
    c1 -= 0.0004 * s(dr * (2 * F - M)) - 0.0006 * s(dr * (2 * F + Mp))
    c1 += 0.0010 * s(dr * (2 * F - Mp)) + 0.0005 * s(dr * (2 * Mp + M))
    dlt = (0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3) if T < -11 \
        else (-0.000278 + 0.000265 * T + 0.000262 * T2)
    return jd1 + c1 - dlt


def new_moon_day(k):
    return int(new_moon(k) + 0.5 + TZ / 24)


def sun_longitude(jdn):
    T = (jdn - 2451545.0) / 36525; T2 = T * T; dr = math.pi / 180
    M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2
    L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2
    DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * math.sin(dr * M)
    DL += (0.019993 - 0.000101 * T) * math.sin(dr * 2 * M) + 0.000290 * math.sin(dr * 3 * M)
    L = (L0 + DL) * dr
    return L - math.pi * 2 * int(L / (math.pi * 2))


def sun_sector(day):
    return int(sun_longitude(day - 0.5 - TZ / 24) / math.pi * 6)


def month11(y):
    k = int((jd_from_date(31, 12, y) - 2415021) / 29.530588853)
    nm = new_moon_day(k)
    return new_moon_day(k - 1) if sun_sector(nm) >= 9 else nm


def leap_offset(a11):
    k = int((a11 - 2415021.076998695) / 29.530588853 + 0.5)
    i, arc = 1, sun_sector(new_moon_day(k + 1))
    while True:
        last = arc; i += 1
        arc = sun_sector(new_moon_day(k + i))
        if arc == last or i >= 14:
            return i - 1


def lunar_to_solar(d, m, y, leap=False):
    a11, b11 = (month11(y - 1), month11(y)) if m < 11 else (month11(y), month11(y + 1))
    k = int(0.5 + (a11 - 2415021.076998695) / 29.530588853)
    off = (m - 11) % 12
    if b11 - a11 > 365:
        lo = leap_offset(a11)
        lm = (lo - 2) % 12
        if leap and m != lm:
            return None
        if leap or off >= lo:
            off += 1
    return jd_to_date(new_moon_day(k + off) + d - 1)


def check():
    known = {2016: dt.date(2016, 2, 8), 2017: dt.date(2017, 1, 28), 2024: dt.date(2024, 2, 10), 2025: dt.date(2025, 1, 29)}
    for y, d in known.items():
        assert lunar_to_solar(1, 1, y) == d, (y, lunar_to_solar(1, 1, y))
    assert lunar_to_solar(15, 8, 2016) == dt.date(2016, 9, 15)


# ---- dịp ----
# (mã, tên, nhóm, cách tính, ngày nghỉ lễ, áp dụng, nhiệm vụ phụ gợi ý, huy hiệu)
# cách tính: ('d', ngày, tháng, năm lệch) dương lịch · ('a', ngày, tháng, năm âm lệch) âm lịch ·
#            ('truoc_tet', số ngày) thứ Bảy gần nhất trước Tết, lùi số ngày đó
ALL = 'mọi nghề'
DIP = [
    # Lễ có ngày nghỉ (Điều 112 BLLĐ 2019)
    ('L01', 'Giỗ Tổ Hùng Vương', 'Lễ có ngày nghỉ', ('a', 10, 3, 0), 1, ALL, 'Đi lễ đền với em (lá XIX), hoặc cả xóm trọ góp nấu bữa trưa', 'Uống nước nhớ nguồn'),
    ('L02', 'Ngày Giải phóng miền Nam 30/4', 'Lễ có ngày nghỉ', ('d', 30, 4, 0), 1, ALL, 'Hội bạn rủ đi biển dịp 30/4 – 1/5; vé xe cháy sạch, phải đi sớm', 'Kỳ nghỉ dài đầu tiên'),
    ('L06', 'Quốc tế Lao động 1/5', 'Lễ có ngày nghỉ', ('d', 1, 5, 0), 1, ALL, 'Công đoàn tặng quà, công ty liên hoan; hoặc ngủ bù cả ngày', 'Ngày của người lao động'),
    ('L03', 'Quốc khánh 2/9', 'Lễ có ngày nghỉ', ('d', 2, 9, 0), 2, ALL, 'Xem pháo hoa, treo cờ ở phòng trọ; chuyến đi xa hai ngày', 'Cờ đỏ sao vàng'),
    ('L04', 'Tết Dương lịch', 'Lễ có ngày nghỉ', ('d', 1, 1, 1), 1, ALL, 'Đếm ngược đêm 31/12 ở phố đi bộ với bạn thân (lá VI)', 'Đếm ngược'),
    ('L05', 'Tết Nguyên đán', 'Lễ có ngày nghỉ', ('a', 1, 1, 1), 5, ALL, 'Về quê ăn Tết, hoặc đi du lịch mùng 1–2; lì xì em', 'Tết sum vầy'),
    # Lễ truyền thống theo âm lịch
    ('A01', 'Lễ Phật đản', 'Âm lịch', ('a', 15, 4, 0), 0, ALL, 'Đi chùa thả hoa đăng, ăn chay một bữa với Tiết Độ (lá XIV)', 'Hoa đăng'),
    ('A02', 'Tết Đoan Ngọ', 'Âm lịch', ('a', 5, 5, 0), 0, ALL, 'Ăn rượu nếp, trái cây sáng sớm "giết sâu bọ" với cô chủ quán (lá III)', 'Giết sâu bọ'),
    ('A03', 'Lễ Vu Lan', 'Âm lịch', ('a', 15, 7, 0), 0, ALL, 'Cài hoa hồng, gọi về cho bố mẹ hoặc về thăm nhà', 'Bông hồng cài áo'),
    ('A04', 'Tết Trung thu', 'Âm lịch', ('a', 15, 8, 0), 0, ALL, 'Rước đèn với em; mua bánh làm quà cho một NPC', 'Rước đèn'),
    ('A05', 'Ông Công ông Táo', 'Âm lịch', ('a', 23, 12, 0), 0, ALL, 'Dọn phòng cuối năm, ra hồ thả cá chép', 'Tiễn ông Táo'),
    ('A06', 'Tất niên', 'Âm lịch', ('truoc_tet', 7), 0, ALL, 'Tiệc tất niên của công ty hoặc của hội bạn; bốc thăm quà', 'Tất niên'),
    ('A07', 'Rằm tháng Giêng', 'Âm lịch', ('a', 15, 1, 1), 0, ALL, 'Đi chùa đầu năm, xin chữ', 'Khai xuân'),
    # Ngày kỷ niệm và ngày xã hội
    ('X01', 'Quốc tế Thiếu nhi', 'Kỷ niệm', ('d', 1, 6, 0), 0, ALL, 'Mua quà cho em, dẫn em đi khu vui chơi', 'Anh chị của em'),
    ('X03', 'Mùa thi tốt nghiệp THPT', 'Kỷ niệm', ('d', 27, 6, 0), 0, ALL, 'Đưa em đi thi, hoặc làm tình nguyện tiếp sức mùa thi', 'Tiếp sức mùa thi'),
    ('X04', 'Ngày khai giảng', 'Kỷ niệm', ('d', 5, 9, 0), 0, ALL, 'Mua đồ dùng học tập cho em, đưa em tới trường', 'Ngày tựu trường'),
    ('X05', 'Ngày Phụ nữ Việt Nam', 'Kỷ niệm', ('d', 20, 10, 0), 0, ALL, 'Tặng hoa đồng nghiệp nữ, gọi về cho mẹ', 'Hoa 20/10'),
    ('X07', 'Ngày Nhà giáo Việt Nam', 'Kỷ niệm', ('d', 20, 11, 0), 0, ALL, 'Về thăm thầy cũ (lá V)', 'Tri ân thầy cô'),
    ('X09', 'Giáng sinh', 'Kỷ niệm', ('d', 24, 12, 0), 0, ALL, 'Đi phố nhà thờ đêm Noel, trao quà bí mật ở công ty', 'Đêm Noel'),
    ('X10', 'Valentine', 'Kỷ niệm', ('d', 14, 2, 1), 0, ALL, 'Hẹn hò nếu có người yêu; không thì đi ăn với bạn thân', 'Ngày của thương'),
    ('X11', 'Quốc tế Phụ nữ', 'Kỷ niệm', ('d', 8, 3, 1), 0, ALL, 'Hoa cho mẹ, cho đồng nghiệp', 'Hoa 8/3'),
    # Mùa: kéo dài nhiều tuần, đổi lời mời và giá
    ('M02', 'Tháng cô hồn (tháng 7 âm)', 'Mùa', ('a', 1, 7, 0), 0, ALL, 'NPC kiêng chuyển nhà, mua xe; chuyện ma ở nhiệm vụ phụ buổi tối', ''),
    ('M03', 'Mùa mưa bão miền Trung', 'Mùa', ('d', 1, 10, 0), 0, ALL, 'Quyên góp, đi cứu trợ cùng nhóm thiện nguyện', 'Chung tay mùa lũ'),
    ('M04', 'Mùa cưới', 'Mùa', ('d', 15, 10, 0), 0, ALL, 'NPC mời cưới: phong bì, đi tỉnh xa', 'Đi ăn cưới'),
    # Cá nhân
    ('C01', 'Ngày đầu đi làm', 'Cá nhân', ('d', 11, 4, 0), 0, ALL, 'Tối đầu tiên ở phòng trọ, bạn cùng đợt (lá 0) rủ đi ăn', ''),
    ('C02', 'Sinh nhật người chơi', 'Cá nhân', None, 0, ALL, 'NPC đã Thân gửi lời chúc; bạn thân rủ đi ăn', 'Ngày của mình'),
    ('C03', 'Sinh nhật NPC', 'Cá nhân', None, 0, ALL, 'Tặng quà đúng gu; NPC Thân thiết mời dự tiệc', ''),
]


def date_of(rule):
    if rule is None:
        return None
    k = rule[0]
    if k == 'd':
        return dt.date(YEAR + rule[3], rule[2], rule[1])
    if k == 'a':
        return lunar_to_solar(rule[1], rule[2], YEAR + rule[3])
    if k == 'truoc_tet':
        tet = lunar_to_solar(1, 1, YEAR + 1)
        d = tet - dt.timedelta(days=rule[1])
        return d - dt.timedelta(days=(d.weekday() - 5) % 7)   # thứ Bảy gần nhất trước đó
    raise ValueError(rule)


def week_of(d):
    return (d - START).days // 7 + 1


def careers(w):
    """Số nghề cần đi qua để tới tuần w, với trung vị 6 cấp một nghề và mỗi cấp một tuần."""
    return math.ceil(w / 6)


def difficulty(w):
    return 'Dễ' if w <= 6 else 'Vừa' if w <= 18 else 'Khó' if w <= 36 else 'Rất khó'


def main():
    check()
    rows = []
    for code, name, group, rule, off, apply, side, badge in DIP:
        d = date_of(rule)
        rows.append(dict(ma=code, ten=name, nhom=group, ngay=d.strftime('%d/%m') if d else 'theo hồ sơ',
                         thu=THU[d.weekday()] if d else '', tuan=week_of(d) if d else '', nghe_toi_thieu=careers(week_of(d)) if d else '',
                         ngay_nghi_le=off, ap_dung=apply, nhiem_vu_phu=side, huy_hieu=badge))
    rows.sort(key=lambda r: (r['tuan'] == '', r['tuan'] or 0, r['ma']))
    with open(NOTES + 'lich_dip.csv', 'w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader(); w.writerows(rows)
    print(f'{len(rows)} dịp; Tết Nguyên đán {date_of(("a", 1, 1, 1)):%d/%m}, tuần {week_of(date_of(("a", 1, 1, 1)))}\n')
    print('| Tuần | Ngày | Dịp | Nhóm | Nghỉ lễ | Áp dụng | Nhiệm vụ phụ gợi ý |')
    print('|---|---|---|---|---|---|---|')
    for r in rows:
        print(f"| {r['tuan'] or '—'} | {r['thu']} {r['ngay']} | {r['ten']} | {r['nhom']} | {r['ngay_nghi_le'] or ''} | {r['ap_dung']} | {r['nhiem_vu_phu']} |")
    print('\nHuy hiệu Dịp (một huy hiệu cho mỗi dịp có tên huy hiệu):\n')
    print('| Tên | Dịp | Tuần | Độ khó |')
    print('|---|---|---|---|')
    for r in rows:
        if r['huy_hieu']:
            print(f"| {r['huy_hieu']} | {r['ten']} | {r['tuan'] or '—'} | {difficulty(r['tuan']) if r['tuan'] else 'Vừa'} |")


if __name__ == '__main__':
    main()
