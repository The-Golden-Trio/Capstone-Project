"""Mô phỏng cân bằng xu, buff và sức khoẻ qua cả một nghề (bản 2.3, 18/11: cách B, chơi lại kiểu cỗ máy thời gian, hệ số áp lực;
bản 2.3b, 19/11: màn hình chuẩn bị trước lượt chơi lại, đối số `may_an`).

Chạy từ gốc repo:
  python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" [giá] [lương] [trần] [lưới] [lễ] [tuần bắt đầu] [chơi lại] [α] [nghề thêm] [chấm lại] [mức]
    giá:   chung (mặc định, một bảng giá xu cho mọi nghề) | rieng (bản 1: món tiến độ theo xu một màn của nghề)
    lương: tuyen (mặc định, xu tỉ lệ thẳng với lương, sàn 30) | can (bản 1: căn bậc hai, sàn 60, trần 250)
           | nen (bản 2.5, Phúc chốt 19/11: lương đã kiểm nguồn, xu = 100 × (lương ÷ 13 triệu)^0,7, sàn 30; cột xu_ban25)
    trần:  khong (mặc định bản 2.2, mỗi nhóm một món mỗi màn, không trần chung) | co (bản 1: một ô mỗi màn, trần chung +50%)
           | bac (bản 2.3, cách B: mỗi màn tối đa một món nhẹ, một vừa, một mạnh, mỗi món một nhóm khác nhau)
           | bac_van (như bac, thêm lá Vận may +50% 150 xu cho kiểu cày OT và tiêu hết từ cấp 3; giả định, xem LUCK_FROM)
    lưới:  co (mặc định bản 2.2: từ lần chơi lại thứ 3 ở một cấp, người kèm tặng một buff vừa cho nhóm thấp nhất) | khong (Phúc chốt 18/11: bỏ lưới đỡ; mọi cấu hình bản 2.3 đặt khong)
    lễ:    co (mặc định, bản 2.2: các lễ có ngày nghỉ của lich_dip.csv và thưởng Tết) | khong (bản 2.1, lịch không có lễ)
    tuần bắt đầu: tuần toàn cục (1–52) của tuần đầu tiên của nghề; mặc định 1. Quá tuần 52 thì quay lại tuần 1
    chơi lại: tuan (mặc định bản 2.2: chưa đủ điểm thì ở lại cấp thêm tuần, mỗi ngày làm chơi lại một màn, có hao sức, có lương)
              | may_khoe (biến thể thử: như may nhưng mỗi lượt chơi lại có ngân sách của mức Khoẻ, dù lần đầu chơi lúc Mệt)
              | may_an (Phúc chốt 19/11, V14: như may; trước mỗi lượt chơi lại có màn hình hiện sức khoẻ lúc chơi lần đầu,
                người chơi mua đồ hồi sức như mua buff, trả bằng ví HIỆN TẠI; mục tiêu sức khoẻ theo kiểu chơi như tối Chủ nhật)
              | may (bản 2.3, cỗ máy thời gian, Phúc chốt 18/11: hết tuần chưa đủ điểm thì quay về chơi lại màn của cấp; lịch đứng yên, không lương;
                mỗi lượt khôi phục sức khoẻ lúc chơi lần đầu, không hao sức, không OT, không tốn xu, mất buff lượt trước, mua lại bằng ví HIỆN TẠI)
    α:     hệ số áp lực, mặc định 0 (tắt). Hao sức một ngày làm nhân với (1 + α·a), a từ ap_luc_nghe.csv
    nghề thêm: khong (mặc định) | lech (thêm hai nghề lệch: bán dẫn k thấp lương cao, hộ sinh áp lực cao lương thấp)
    chấm lại: nhom (mặc định bản 2.2: chơi lại lấy max từng nhóm) | luot (bản 2.3, Q3: lấy nguyên lượt có tổng điểm cao nhất)
    mức:   ba (mặc định: Khoẻ ≥ 70 +10%, Mệt, Kiệt sức) | bon (bản 2.4, Phúc chốt 19/11: Khoẻ mạnh ≥ 85 +10%, Bình thường 70–84 0%, Mệt, Kiệt sức)
Mọi tham số là số tạm. Kết quả in ra bảng Markdown. `chung tuyen khong co khong 1` tái hiện đúng bản 2.1; mọi tuỳ chọn bản 2.3 ở mặc định
tái hiện từng số của bản 2.2 (`chung tuyen khong co co 1`).

Bản 2.3 đổi so với bản 2.2 (18/11):
- Cách B (Phúc chốt 18/11, Q1): trần = bac. Mỗi nhóm một món nên một nhóm nhận tối đa một món mỗi màn; kiểu chơi gán bậc theo thứ tự nhóm yếu nhất.
- Chấm lại = luot (Q3): điểm của màn lấy theo lượt có điểm cao nhất (lượt có tổng điểm có buff cao nhất); sổ điểm gốc lấy lượt có tổng điểm gốc cao nhất, độc lập (đề xuất).
- Chơi lại = may (Phúc chốt 18/11, thay "tuần ở lại" của D-137): xem mô tả ở đối số [chơi lại]. Chơi lại tối đa REPLAY_CAP lần mỗi cấp; chạm trần thì tính là kẹt.
  Thử lại cùng ngày chỉ còn là một trường hợp của cỗ máy thời gian (bỏ hai biến thể hao sức, đã chạy lúc đầu ngày 18/11 rồi bỏ).
- Lưới đỡ: Phúc chốt 18/11 bỏ hẳn; mọi cấu hình bản 2.3 đặt lưới = khong. Bản 2.2 (lưới co) giữ làm mốc.
- α (đề xuất): hao sức một ngày làm nhân (1 + α·a). Nghề thêm: hai nghề lệch.
- Hồi tưởng (Q4) không có buff; mô phỏng không có hồi tưởng nên không đổi.

Bản 2.2 đổi so với bản 2.1 (12/11):
- Ngày nghỉ lễ tính theo ngày tuyệt đối (ngày 0 = 11/4/2016), đọc từ lich_dip.csv, nhóm "Lễ có ngày nghỉ".
  Tết Nguyên đán nghỉ từ một ngày trước mùng 1 (1 ngày cuối năm + 4 ngày đầu năm, Điều 112).
- Lễ rơi vào ngày làm thì ngày đó thành ngày nghỉ (ban ngày là ô rảnh). Lễ rơi vào ngày nghỉ hằng tuần thì nghỉ bù vào
  ngày làm kế tiếp, có thể sang tuần sau (Điều 111). Nơi làm theo ca hoặc theo lịch: mỗi lễ rơi vào ngày làm có
  xác suất HOLIDAY_WORK vẫn đi làm, không nghỉ, không bù, thêm 200% lương ngày (tổng 300%, Điều 98).
- Số màn của tuần = min(số màn của cấp, số ngày làm thực trong tuần); dư thì gộp keyword (quỹ điểm không đổi).
  Lương tuần giữ nguyên (ngày lễ trả nguyên lương). Tuần không có ngày làm: chỉ có ô rảnh, cấp dời sang tuần sau.
  Màn chơi lại giữ cách gộp keyword của tuần đầu (quỹ mỗi màn = quỹ cấp / số màn đã chia); mỗi ngày làm của tuần ở lại
  chơi lại một màn, nên số lần chơi lại bằng số ngày làm thực.
- Thưởng Tết: tối Chủ nhật tuần 42, cộng TET_BONUS × xu × số màn của cấp đang chơi (V9).
- Tham số tuần bắt đầu của nghề; lịch quá tuần 52 thì quay lại tuần 1.
- Các lần bốc "đi làm ngày lễ" dùng một random.Random riêng, nên luồng rng chính không đổi.

Bản 2.1 đổi so với bản 2 (11/11):
- Một cấp là một tuần lịch: các màn của cấp rải vào các ngày làm trong tuần; ngày làm không có màn vẫn hao sức.
  Số màn tối đa bằng số ngày làm của nơi làm; dư thì gộp keyword (tổng quỹ điểm không đổi).
- Ô rảnh như một tuần ngoài đời: mọi buổi tối, cộng ban ngày của ngày nghỉ (8–9 ô mỗi tuần).
- Ngủ sau mỗi ngày. Không còn tua, không còn +15 khi tua, không còn nâng lên 70 khi vào cấp mới.
- Lương trả tối Chủ nhật: xu một màn × số màn của cấp, cộng tiền OT. Tuần ở lại cấp cũ vẫn có đủ lương.
- Chưa đủ điểm lên cấp thì tuần sau vẫn ở cấp đó; mỗi ngày làm chơi lại màn đang yếu nhất.
  Kẹt = sau 2 tuần ở lại vẫn chưa đủ điểm (bản 2: sau 8 lần chơi lại).
- Bỏ khoản thưởng 0,5 xu một màn khi vào cấp mới; thưởng Tết và lương tháng 13 đi theo lịch (tuần 42),
  một nghề chơi từ tuần 1 không tới (bản 2.1 không tính; bản 2.2 tính thưởng Tết).
"""
import csv, datetime, json, random, statistics, sys
from collections import defaultdict

sys.stdout.reconfigure(encoding='utf-8')
NOTES = 'research/research_notes/Kinh tế và sức khoẻ/'
RUNS = 300
PRICE = sys.argv[1] if len(sys.argv) > 1 else 'chung'
PAY = sys.argv[2] if len(sys.argv) > 2 else 'tuyen'
CAP = sys.argv[3] if len(sys.argv) > 3 else 'khong'
NET = sys.argv[4] if len(sys.argv) > 4 else 'co'   # lưới đỡ khi chơi lại nhiều lần
HOLIDAY = (sys.argv[5] if len(sys.argv) > 5 else 'co') == 'co'
START_WEEK = int(sys.argv[6]) if len(sys.argv) > 6 else 1
REPLAY = sys.argv[7] if len(sys.argv) > 7 else 'tuan'
ALPHA = float(sys.argv[8]) if len(sys.argv) > 8 else 0.0
EXTRA = sys.argv[9] if len(sys.argv) > 9 else 'khong'
GRADE = sys.argv[10] if len(sys.argv) > 10 else 'nhom'
LEVELS = sys.argv[11] if len(sys.argv) > 11 else 'ba'
BAC = CAP in ('bac', 'bac_van')
NEW_OPTIONS = BAC or REPLAY != 'tuan' or ALPHA != 0 or EXTRA != 'khong' or GRADE != 'nhom' or LEVELS != 'ba'
NET_AFTER = 3
REPLAY_CAP = 40                           # chơi lại tối đa mỗi cấp ở kiểu may; chạm trần = kẹt
REPLAY_LONG = 10                          # ngưỡng 'cần nhiều lần chơi lại' ở kiểu may (≈ 2 tuần ở lại của bản 2.2)
GROUPS = ['giao_tiep_hop_tac', 'tri_tue_cam_xuc', 'lanh_dao_kinh_doanh', 'tu_duy_giai_quyet_van_de',
          'tu_quan_ly_ap_luc', 'thich_ung_hoc_hoi', 'dao_duc_chuyen_nghiep']
JOBS = {
    'Lao động trồng trọt': 'ONET-45-2092.00',
    'Nhân viên phục vụ nhà hàng': 'ONET-35-3031.00',
    'Điều dưỡng': 'ONET-29-1141.00',
    'Bác sĩ': 'ONET-29-1215.00',
    'Lập trình viên Back-end': 'SWE_BACKEND',
}
if EXTRA == 'lech':
    JOBS['Kỹ thuật viên bán dẫn (k thấp, lương cao)'] = 'ONET-51-9141.00'
    JOBS['Hộ sinh (áp lực cao, lương thấp)'] = 'ONET-29-1161.00'
SKILL = {'yếu': (0.55, 0.35), 'trung bình': (0.70, 0.20), 'giỏi': (0.85, 0.05)}
SIGN = ('giao_tiep_hop_tac', 'thich_ung_hoc_hoi')

# ---- màn và lượt ----
N_ACT, BUFFER = 8, 2                      # hoạt động mỗi màn, phần dư (ngân sách = 10 đơn vị)
TIER = [(70, 1.0), (35, -1.0), (0, -2.5)]  # (ngưỡng, đổi ngân sách): Khoẻ +10%, Mệt −10%, Kiệt sức −25%
if LEVELS == 'bon':
    TIER = [(85, 1.0), (70, 0.0), (35, -1.0), (0, -2.5)]   # Khoẻ mạnh +10%, Bình thường 0%, Mệt −10%, Kiệt sức −25%
SHIFT_END_SHARE = 0.5                     # tỉ lệ màn có hạn chót trùng giờ tan ca: chỉ màn này mới có "ở lại làm nốt"
OT_TURNS = [2, 1]                         # +20% rồi +10% ngân sách
# ---- sức khoẻ theo buổi (số nội bộ; UI chỉ hiện thanh) ----
SLEEP = {'nghỉ': 14, 'nhẹ': 10, 'OT': 6}  # hồi đêm sau buổi tối: tối nghỉ, tối có nhiệm vụ phụ, tối OT
OT_COST = [10, 14]                        # OT tối lần 1, lần 2
OT_WEEKEND = 16                           # OT cả ngày nghỉ
DAY_OFF_REST = 12                         # ban ngày của một ngày nghỉ ở nhà
EXHAUSTED_REST = 35                       # nghỉ một buổi khi Kiệt sức
SIDE_EVE, SIDE_DAY = 4, 6                 # nhiệm vụ phụ buổi tối, cả ngày
START_H = 80
# (ngày làm, ngày nghỉ, làm sáng thứ Bảy): ô rảnh = 7 buổi tối + ban ngày của ngày nghỉ (+ chiều thứ Bảy)
WEEK = {'nghi': (5, 2, False), 'sang_thu_7': (6, 1, True), 'xoay_ca_ca_tuan': (5, 2, False),
        'thu_7': (6, 1, False), 'theo_lich': (6, 1, False), 'theo_viec': (6, 1, False)}
MAX_REPEAT_WEEKS = 2                      # kẹt: chưa đủ điểm lên cấp sau 2 tuần ở lại (5–12 lần chơi lại)
# ---- ngày nghỉ lễ (bản 2.2) ----
START_DAY = datetime.date(2016, 4, 11)    # ngày 0 của lịch: thứ Hai 11/4/2016, tuần 1
SHIFT_WEEKENDS = ('xoay_ca_ca_tuan', 'theo_lich', 'theo_viec')   # nơi làm theo ca hoặc theo lịch
HOLIDAY_WORK = 0.5                        # nơi làm theo ca: xác suất vẫn đi làm một ngày lễ rơi vào ngày làm
HOLIDAY_PAY = 2.0                         # lương thêm cho ngày lễ đi làm: +200% lương ngày (tổng 300%, Điều 98)
TET_WEEK, TET_BONUS = 42, 4.3             # thưởng Tết tối Chủ nhật tuần 42: 4,3 tuần lương (một tháng lương, V9)
# ---- buff ----
CONST, PERM = 0.12, 0.05
ITEM = {'nhẹ': (0.10, 25), 'vừa': (0.20, 50), 'mạnh': (0.30, 90), 'vận may': (0.50, 150)}   # (hệ số, giá xu ở bảng giá chung)
LUCK_FROM = 2                             # bac_van: lá Vận may dùng được từ cấp 3 (chỉ số 2); giả định, mở lá cần NPC Bánh Xe Số Phận đã thân (B2.6)
# ---- nhiệm vụ phụ ----
SIDE_SHARE, SIDE_CAP = 0.025, 0.10        # thưởng cố định mỗi nhiệm vụ phụ, trần mỗi cấp
TICKET = 30                               # vé hoặc bữa ăn của nhiệm vụ phụ có tốn tiền
FREE_SIDE = 0.5                           # tỉ lệ nhiệm vụ phụ không tốn xu (đi bộ, ăn cơm nhà, giúp chuyển nhà)
# ---- tiền ----
UNLOCK = 0.60
OT_PAY = {'tra_them': 0.15, 'theo_san_pham': 0.10, 'phu_cap_co_dinh': 0.0, 'luong_tron_goi': 0.0,
          'ap_luc_khong_luong': 0.0, 'nghi_bu': 0.0, 'khong_ap_dung': 0.0}
OT_ASK = {'it': 0.10, 'theo_dot': 0.35, 'thuong_xuyen': 0.80}
FOOD = [(5, 5), (10, 8), (50, 25)]        # (giá xu, hồi): nước dừa, phở, massage
GYM = (30, 5)                             # +5 mỗi sáng thứ Hai, 4 tuần
CHECKUP = 80
MILESTONES = {                            # giá xu một lần ở bảng giá chung
    'phòng riêng':   dict(price=300, from_lv=2, perm='tu_quan_ly_ap_luc'),
    'báo hiếu':      dict(price=100, from_lv=2, perm='dao_duc_chuyen_nghiep'),
    'xe máy':        dict(price=400, from_lv=1),
    'CLB công ty':   dict(price=0, from_lv=2, perm='giao_tiep_hop_tac', slots=3),
    'company trip':  dict(price=100, from_lv=2, perm='thich_ung_hoc_hoi'),
    'chứng chỉ':     dict(price=400, from_lv=2, perm='giao_tiep_hop_tac'),
    'portfolio':     dict(price=0, from_lv=2, perm='tu_duy_giai_quyet_van_de', slots=3),
    'thú cưng':      dict(price=200, from_lv=2, perm='tri_tue_cam_xuc', needs='phòng riêng'),
    'mentor':        dict(price=0, from_lv=4, perm='lanh_dao_kinh_doanh', slots=2),
    'nước ngoài':    dict(price=600, from_lv=3, perm='thich_ung_hoc_hoi'),
    'quỹ dự phòng':  dict(price=600, from_lv=2),
    'sổ tiết kiệm':  dict(price=600, from_lv=3, needs='quỹ dự phòng'),
    'căn hộ':        dict(price=800, from_lv=4, needs='phòng riêng'),
}


def coin(row):
    return int(row['xu_moi_man'] if PAY == 'can' else row['xu_ban25'] if PAY == 'nen' else row['xu_ban2'])


def load():
    budgets = {r['role_code']: r for r in json.load(open('occupation-data/generated/point_budgets.json', encoding='utf-8'))['roles']}
    coins = defaultdict(dict)
    for r in csv.DictReader(open(NOTES + 'luong_quy_xu.csv', encoding='utf-8')):
        if r['xu_ban25' if PAY == 'nen' else 'xu_moi_man']:
            coins[r['role_code']][int(r['cap'])] = coin(r)
    km = {c['role_code']: c for c in json.load(open('occupation-data/generated/keyword_map.json', encoding='utf-8'))['careers']}
    envs = {e['id']: e for e in json.load(open('occupation-data/datasets/work_environments.json', encoding='utf-8'))['environments']}
    weights = {r['role_code']: [(p.split(':')[0], int(p.split(':')[1])) for p in r['environments'].split(';')]
               for r in csv.DictReader(open('occupation-data/decisions/occupation_work_environments.csv', encoding='utf-8'))}
    pressure = {r['role_code']: float(r['a']) for r in csv.DictReader(open(NOTES + 'ap_luc_nghe.csv', encoding='utf-8'))}
    jobs = {}
    for name, rc in JOBS.items():
        levels = []
        for i, lv in enumerate(budgets[rc]['levels']):
            k = km[rc]['levels'][i]
            raised = sum(1 for kk, v in k['output'].items() if v > k.get('entry', {}).get(kk, 0))
            levels.append(dict(budget=lv['budget'], m=raised + 1, xu=coins[rc][i + 1]))
        jobs[name] = dict(levels=levels, envs=[(envs[e], w) for e, w in weights[rc]], a=pressure[rc])
    return jobs


def load_holidays():
    """Các ngày nghỉ lễ theo ngày tuyệt đối từ lich_dip.csv. Trả (danh sách (mã, tên, [ngày tuyệt đối]),
    {tuần 1–52: tập ngày 0–6 trong tuần})."""
    holidays, by_week = [], defaultdict(set)
    for r in csv.DictReader(open(NOTES + 'lich_dip.csv', encoding='utf-8')):
        if r['nhom'] != 'Lễ có ngày nghỉ':
            continue
        d, m = map(int, r['ngay'].split('/'))
        first = (datetime.date(2016 if m >= 4 else 2017, m, d) - START_DAY).days
        if 'Nguyên đán' in r['ten']:   # mùng 1 là ngày thứ hai của kỳ nghỉ: có thêm một ngày cuối năm
            first -= 1
        days = [first + i for i in range(int(r['ngay_nghi_le']))]
        holidays.append((r['ma'], r['ten'], days))
        for a in days:
            by_week[a // 7 + 1].add(a % 7)
    return holidays, dict(by_week)


HOLIDAYS, HOLIDAY_WEEKS = load_holidays() if HOLIDAY else ([], {})


def holiday_days(week):
    return HOLIDAY_WEEKS.get((week - 1) % 52 + 1, set())


def day_cost(env):
    """Hao tổn một ngày làm việc 8 giờ."""
    L = env['levels']
    d = 6
    d += {'truc': 3, 'ca_xoay': 3, 'theo_chuyen': 3, 'hanh_chinh_khung_dem': 3}.get(L.get('schedule_type'), 0)
    d += {'vua': 3, 'cao': 6}.get(L.get('physical_risk'), 0)
    d += {'vua': 1, 'cao': 3}.get(L.get('customer_contact'), 0)
    return d


def tier(h):
    return 'khoẻ' if h >= 70 else 'mệt' if h >= 35 else 'kiệt'


def tier_turns(h):
    return next(t for lim, t in TIER if h >= lim)


class Player:
    def __init__(self, skill, strat, rng):
        self.q0, self.slow = SKILL[skill]
        self.strat, self.rng = strat, rng
        self.cash, self.h, self.hmax = 0.0, 80, 100
        self.owned, self.perm = set(), set()
        self.debuff, self.ot_streak, self.gym = False, 0, 0
        self.log = defaultdict(float)
        self.bought_at = {}
        self.exp_bud = defaultdict(float)
        self.net = 0   # số lần chơi lại liên tiếp chưa qua cấp


def mult(p, g, items):
    extra = (CONST if g in SIGN else 0) + (PERM if g in p.perm else 0) + items.get(g, 0)
    return 1 + (min(extra, CAP_MULT) if CAP == 'co' else extra)


def price(p, base):
    """Giá xu của một món tiến độ. Bảng giá chung: số cố định. Bản 1: theo xu một màn của nghề."""
    return base if PRICE == 'chung' else base / 100 * p.lv_xu


def ratio(p, g, cum_pts):
    return cum_pts[g] / p.exp_bud[g] if p.exp_bud[g] else 1


def buy_buffs(p, cum_pts):
    s = p.strat
    order = sorted(GROUPS, key=lambda g: ratio(p, g, cum_pts))
    plan = {}
    if CAP == 'co':   # bản 1: một ô mỗi màn
        bn = order[0]; r = ratio(p, bn, cum_pts)
        pick = {'cày OT': 'mạnh', 'tiêu hết': 'mạnh'}.get(s) or ('vừa' if s == 'cân bằng' and r < 0.70 else
                                                              'nhẹ' if s == 'tiết kiệm' and r < 0.63 else None)
        if pick:
            plan[bn] = pick
    elif BAC:         # bản 2.3, cách B: mỗi bậc tối đa một món, mỗi món một nhóm khác nhau, gán theo thứ tự nhóm yếu nhất
        net = NET == 'co' and p.net >= NET_AFTER
        held = {order[0]} if net else set()   # lưới đỡ chiếm ô bậc vừa, đặt vào nhóm thấp nhất
        rules = {
            'tiêu hết': [('vận may', 1.1), ('mạnh', 1.1), ('vừa', 1.1), ('nhẹ', 1.1)],
            'cày OT': [('vận may', 1.1), ('mạnh', 1.1), ('vừa', 0.75)],
            'cân bằng': [('vừa', 0.70), ('nhẹ', 0.70)],
            'tiết kiệm': [('nhẹ', 0.63)],
        }[s]
        for tier_name, limit in rules:
            if tier_name == 'vận may' and not (CAP == 'bac_van' and p.lvl_idx >= LUCK_FROM):
                continue
            if tier_name == 'vừa' and net:
                continue
            g = next((g for g in order if g not in held and g not in plan), None)
            if g is not None and ratio(p, g, cum_pts) < limit:
                plan[g] = tier_name
    else:             # bản 2: mỗi nhóm một món
        for i, g in enumerate(order):
            r = ratio(p, g, cum_pts)
            if s == 'tiêu hết':
                plan[g] = 'mạnh'
            elif s == 'cày OT':
                plan[g] = 'mạnh' if i == 0 else 'vừa' if r < 0.75 else None
            elif s == 'cân bằng' and r < 0.70:
                plan[g] = 'vừa'
            elif s == 'tiết kiệm' and i == 0 and r < 0.63:
                plan[g] = 'nhẹ'
    items = {}
    if NET == 'co' and p.net >= NET_AFTER:
        items[order[0]] = ITEM['vừa'][0]; p.log['lưới đỡ'] += 1
    reserve = {'cân bằng': 50, 'tiết kiệm': 100}.get(s, 0)
    for g in order:
        pick = plan.get(g)
        if not pick:
            continue
        k, base = ITEM[pick]
        c = price(p, base)
        if p.cash - c >= reserve:
            p.cash -= c; p.log['xu buff'] += c
            items[g] = k
    return items


def side_quest(p, lv, cum_pts, side_left, cost, work_tomorrow):
    """Một nhiệm vụ phụ có điểm nếu còn quỹ, đủ xu và đủ sức theo kiểu chơi. Trả True nếu đã làm.
    Kiểu cân bằng và tiết kiệm không làm nhiệm vụ phụ buổi tối nếu sáng mai đi làm mà sẽ tụt khỏi mức Khoẻ."""
    s = p.strat
    want_h = {'cày OT': 40, 'cân bằng': 60, 'tiết kiệm': 50, 'tiêu hết': 55}[s]
    max_side = 4   # bằng trần 4 nhiệm vụ phụ có điểm mỗi cấp; kiểu chơi khác nhau ở ngưỡng sức khoẻ
    if side_left[0] < SIDE_SHARE / 2 or p.week_sides >= max_side or p.h - cost < want_h or tier(p.h) == 'kiệt':
        return False
    if work_tomorrow and s in ('cân bằng', 'tiết kiệm') and p.h - cost + SLEEP['nhẹ'] < 70:
        return False
    disc = 0.8 if 'xe máy' in p.owned else 1
    tk = 0 if p.rng.random() < FREE_SIDE else price(p, TICKET) * disc
    if p.cash < tk:
        return False
    p.cash -= tk; p.log['xu nhiệm vụ phụ'] += tk
    g = min(GROUPS, key=lambda g: ratio(p, g, cum_pts))
    p.side_pts[g] = p.side_pts.get(g, 0) + SIDE_SHARE * lv['budget'][g]
    side_left[0] -= SIDE_SHARE; p.week_sides += 1
    p.h -= cost
    return True


def life_slot(p, lvl_idx, want_h):
    """Một suất của món đời sống không tốn xu (portfolio, CLB công ty, mentor): buổi tối hay ngày nghỉ, −2 sức khoẻ."""
    if p.strat not in ('cân bằng', 'tiết kiệm') or p.h < want_h:
        return False
    m = next((m for m in ('portfolio', 'CLB công ty', 'mentor') if m not in p.owned
              and lvl_idx + 1 >= MILESTONES[m]['from_lv']), None)
    if not m:
        return False
    p.log[f'suất {m}'] += 1; p.h -= 2
    if p.log[f'suất {m}'] >= MILESTONES[m]['slots']:
        p.owned.add(m); p.bought_at[m] = lvl_idx + 1; p.perm.add(MILESTONES[m]['perm'])
    return True


def play_match(p, lv, m_eff, cum_pts, asked):
    """Một màn chính trong ngày làm; trả điểm có buff, điểm gốc và số lần OT tối hôm đó."""
    s = p.strat
    trần = {g: lv['budget'][g] / m_eff for g in GROUPS}
    need = N_ACT * (1 + p.slow)
    t = tier(p.h)
    p.log['màn'] += 1
    p.log['màn mệt'] += t == 'mệt'
    p.log['màn kiệt'] += t == 'kiệt'
    p.log['màn khoẻ mạnh'] += p.h >= 85
    turns = N_ACT + BUFFER + tier_turns(p.h)
    p.turns_base = turns   # ngân sách lượt lúc chơi lần đầu, để cỗ máy thời gian khôi phục
    p.h_base = p.h         # sức khoẻ lúc chơi lần đầu (may_an)
    items = buy_buffs(p, cum_pts)
    p.h -= p.day_cost
    n_ot = 0
    shift_end = p.rng.random() < SHIFT_END_SHARE
    q = 0.8 if 'quỹ dự phòng' in p.owned else 1
    if t != 'kiệt':
        for i, cost in enumerate(OT_COST):
            short = shift_end and turns < need
            take = {
                'cày OT': short or (asked and i == 0),
                'cân bằng': (short and p.h >= 50) or (asked and i == 0 and p.ot_pay_k > 0 and p.h >= 70),
                'tiết kiệm': (short and turns < need * 0.9) or (asked and i == 0 and p.ot_pay_k > 0 and p.h >= 50),
                'tiêu hết': short and p.h >= 45,
            }[s]
            if not take or p.h < 35:
                break
            if short:
                turns += OT_TURNS[i]
            p.h -= cost * q
            n_ot += 1
    c = min(1.0, turns / need)
    pts, raw = {}, {}
    for g in GROUPS:
        qg = min(1, max(0, p.rng.gauss(p.q0, 0.10)))
        r = trần[g] * qg * c
        raw[g] = r
        pts[g] = min(trần[g] * c, r * mult(p, g, items))
    return pts, raw, n_ot


def replay_food(p, h):
    """may_an: màn hình trước lượt chơi lại hiện sức khoẻ lúc chơi lần đầu; mua đồ hồi bằng ví hiện tại tới mục tiêu của kiểu chơi."""
    disc = 0.8 if 'xe máy' in p.owned else 1
    want_h = {'cày OT': 40, 'cân bằng': 70, 'tiết kiệm': 45, 'tiêu hết': 75}[p.strat]
    for base, hp in FOOD:
        while h < want_h and p.cash >= price(p, base) * disc:
            c = price(p, base) * disc
            p.cash -= c; p.log['xu sức khoẻ'] += c; p.log['xu hồi chơi lại'] += c; h = min(p.hmax, h + hp)
    return h


def replay_match(p, lv, m_eff, cum_pts, turns_base, h_base=None):
    """Một lượt chơi lại kiểu cỗ máy thời gian (bản 2.3, Phúc chốt 18/11): khôi phục trạng thái lúc chơi màn lần đầu
    (ngân sách lượt `turns_base`, gồm cả mức sức khoẻ lúc đó), không hao sức, không OT, không tốn xu, không nhận lương.
    Buff của lượt trước mất; kiểu chơi quyết định mua lại bằng ví xu HIỆN TẠI (ví không được khôi phục). Trả (điểm có buff, điểm gốc)."""
    trần = {g: lv['budget'][g] / m_eff for g in GROUPS}
    if REPLAY == 'may_khoe':   # biến thể thử: lượt chơi lại luôn có ngân sách của mức Khoẻ, dù lần đầu chơi lúc Mệt
        turns_base = N_ACT + BUFFER + TIER[0][1]
    elif REPLAY == 'may_an':
        h = replay_food(p, h_base)
        p.log['lượt chơi lại'] += 1
        p.log['lượt chơi lại mệt'] += tier(h) != 'khoẻ'
        turns_base = N_ACT + BUFFER + tier_turns(h)
    c = min(1.0, turns_base / (N_ACT * (1 + p.slow)))
    items = buy_buffs(p, cum_pts)
    pts, raw = {}, {}
    for g in GROUPS:
        qg = min(1, max(0, p.rng.gauss(p.q0, 0.10)))
        r = trần[g] * qg * c
        raw[g] = r
        pts[g] = min(trần[g] * c, r * mult(p, g, items))
    return pts, raw


def week_calendar(p, week, work, shifts):
    """Lịch thực của tuần toàn cục `week`: (ngày làm bị nghỉ, số ngày lễ vẫn đi làm, Chủ nhật này sang thứ Hai có nghỉ không).
    Cập nhật p.carry: số ngày nghỉ bù còn nợ sang tuần sau."""
    hol = holiday_days(week)
    carry_in, carry_out, off, worked = p.carry, 0, set(), 0
    for d in sorted(hol):
        if d >= work:
            carry_out += 1
        elif shifts and p.hrng.random() < HOLIDAY_WORK:
            worked += 1
        else:
            off.add(d)
    free = [d for d in range(work) if d not in hol]
    off.update(free[:carry_in])
    carry_out += max(0, carry_in - len(free))
    p.carry = carry_out
    return off, worked, 0 in holiday_days(week + 1) or carry_out > 0


def play_week(p, lv, env, cum_pts, lvl_idx, side_left, week, first_week=False, replay=None, m_ref=None):
    """Một tuần lịch (tuần toàn cục `week`). Tuần đầu của cấp chơi lần lượt mọi màn (số màn = min(số màn của cấp,
    số ngày làm thực)); tuần ở lại gọi replay() mỗi ngày làm: chọn màn đang yếu nhất, chơi lại và ghi kết quả ngay.
    m_ref: số màn đã chia ở tuần đầu của cấp. Màn chơi lại giữ cách gộp keyword đó (quỹ mỗi màn = quỹ cấp / m_ref);
    nếu tính lại theo số ngày làm của tuần ở lại thì điểm chơi lại khác thang với màn gốc và không bao giờ thắng được.
    Trả ({chỉ số màn: (điểm có buff, điểm gốc)} của tuần đầu, số màn đã chơi trong tuần)."""
    s = p.strat
    if first_week:
        p.tb = {}
        p.hb = {}
    p.lv_xu = lv['xu']
    L = env['levels']
    work, off, half_sat = WEEK.get(L.get('weekend'), (6, 1, False))
    off_days, worked_hol, next_mon_off = week_calendar(p, week, work, L.get('weekend') in SHIFT_WEEKENDS)
    work_days = [d for d in range(work) if d not in off_days]
    m_eff = m_ref or min(lv['m'], len(work_days))
    matches = len(work_days) if replay else m_eff
    p.log['ngày nghỉ lễ'] += len(off_days)
    p.log['ngày lễ đi làm'] += worked_hol
    p.day_cost = day_cost(env) * (1 + ALPHA * p.a) if ALPHA else day_cost(env)
    p.lvl_idx = lvl_idx
    p.ot_pay_k = OT_PAY.get(L.get('overtime_pay'), 0)
    p.week_sides = 0
    p.side_pts = {}
    q = 0.8 if 'quỹ dự phòng' in p.owned else 1
    want_h = {'cày OT': 40, 'cân bằng': 60, 'tiết kiệm': 50, 'tiêu hết': 55}[s]
    # sáng thứ Hai: căn hộ, gym
    p.h = min(p.hmax, p.h + (5 if 'căn hộ' in p.owned else 0) + (GYM[1] if p.gym > 0 else 0))
    p.gym = max(0, p.gym - 1)
    match_days = {work_days[round(i * len(work_days) / matches)]: i for i in range(matches)} if matches else {}
    results, n_ot_week, weekend_ot = {}, 0, False
    asked_week = p.rng.random() < OT_ASK[L.get('overtime_level')]
    for day in range(7):
        evening = 'nghỉ'
        tomorrow_work = (day + 1) in work_days if day < 6 else not next_mon_off
        if day in work_days:
            if day in match_days:
                k = replay() if replay else match_days[day]
                if first_week:
                    for g in GROUPS:
                        p.exp_bud[g] += lv['budget'][g] / m_eff
                else:
                    p.net += 1   # đếm lần chơi lại ở cấp này: lưới đỡ từ lần thứ NET_AFTER
                pts, raw, n_ot = play_match(p, lv, m_eff, cum_pts, asked_week and p.rng.random() < 0.5)
                if first_week:
                    p.tb[k] = p.turns_base
                    p.hb[k] = p.h_base
                if replay:
                    replay(k, pts, raw)
                else:
                    results[k] = (pts, raw)
                n_ot_week += n_ot
                if n_ot:
                    evening = 'OT'
            else:
                p.h -= p.day_cost * (0.5 if half_sat and day == 5 else 1)
            if half_sat and day == 5 and evening != 'OT':   # chiều thứ Bảy rảnh
                if not side_quest(p, lv, cum_pts, side_left, SIDE_EVE, False):
                    p.h += DAY_OFF_REST / 2
        else:
            # ban ngày của ngày nghỉ: OT cuối tuần, việc tốn suất của món đời sống, nhiệm vụ phụ, hoặc nghỉ
            if asked_week and s == 'cày OT' and tier(p.h) != 'kiệt' and p.h >= 35 and not weekend_ot:
                p.h -= OT_WEEKEND * q; n_ot_week += 1; weekend_ot = True
            elif not side_quest(p, lv, cum_pts, side_left, SIDE_DAY, False):   # ngày nghỉ, kể cả ngày lễ và ngày nghỉ bù
                if not life_slot(p, lvl_idx, want_h):
                    rest = EXHAUSTED_REST if tier(p.h) == 'kiệt' else DAY_OFF_REST
                    p.h += rest * (0.5 if p.debuff else 1)
        p.h = min(max(p.h, 0), p.hmax)
        if evening != 'OT' and (side_quest(p, lv, cum_pts, side_left, SIDE_EVE, tomorrow_work)
                                or (not tomorrow_work or p.h >= 70) and life_slot(p, lvl_idx, want_h)):
            evening = 'nhẹ'
        p.h = min(max(p.h + SLEEP[evening], 0), p.hmax)
    p.log['OT'] += n_ot_week
    p.log['nhiệm vụ phụ'] += p.week_sides
    p.log['tuần'] += 1
    p.ot_streak = p.ot_streak + 1 if n_ot_week else 0
    if p.ot_streak >= 3:
        p.debuff = True
    # tối Chủ nhật: lương tuần
    income = lv['xu'] * lv['m'] * (1 + 0.03 * ('sổ tiết kiệm' in p.owned)) + lv['xu'] * p.ot_pay_k * n_ot_week
    holiday_pay = HOLIDAY_PAY * lv['xu'] * lv['m'] / work * worked_hol
    tet = TET_BONUS * lv['xu'] * lv['m'] if HOLIDAY and (week - 1) % 52 + 1 == TET_WEEK else 0
    p.log['xu lễ đi làm'] += holiday_pay; p.log['xu thưởng Tết'] += tet
    income += holiday_pay + tet
    p.cash += income; p.log['xu kiếm'] += income
    sunday_shop(p, lvl_idx)
    return results, matches


def sunday_shop(p, lvl_idx):
    """Tối Chủ nhật, sau khi nhận lương: khám, đồ hồi, gym, cột mốc."""
    s = p.strat
    disc = 0.8 if 'xe máy' in p.owned else 1
    want_h = {'cày OT': 40, 'cân bằng': 70, 'tiết kiệm': 45, 'tiêu hết': 75}[s]
    if p.debuff and p.cash >= price(p, CHECKUP) * disc and s != 'tiết kiệm':
        c = price(p, CHECKUP) * disc
        p.cash -= c; p.log['xu sức khoẻ'] += c; p.debuff = False; p.h = min(p.hmax, p.h + 15)
    if p.debuff and p.ot_streak == 0:
        p.debuff = False
    for base, hp in FOOD:
        while p.h < want_h and p.cash >= price(p, base) * disc:
            c = price(p, base) * disc
            p.cash -= c; p.log['xu sức khoẻ'] += c; p.h = min(p.hmax, p.h + hp)
    if s == 'cân bằng' and p.gym == 0 and p.h < 75 and p.cash >= price(p, GYM[0]) * 4 * disc + 100:
        c = price(p, GYM[0]) * 4 * disc
        p.cash -= c; p.log['xu sức khoẻ'] += c; p.gym = 4
    order = {
        'cân bằng': ['báo hiếu', 'phòng riêng', 'xe máy', 'thú cưng', 'company trip', 'chứng chỉ', 'quỹ dự phòng', 'căn hộ', 'nước ngoài'],
        'tiết kiệm': ['phòng riêng', 'quỹ dự phòng', 'xe máy', 'căn hộ', 'sổ tiết kiệm', 'báo hiếu', 'thú cưng', 'company trip'],
        'cày OT': ['xe máy', 'quỹ dự phòng', 'phòng riêng'],
        'tiêu hết': [],
    }[s]
    reserve = {'cân bằng': 50, 'tiết kiệm': 0, 'cày OT': 200}.get(s, 0)
    for m in order:
        spec = MILESTONES[m]
        if m in p.owned or lvl_idx + 1 < spec['from_lv'] or (spec.get('needs') and spec['needs'] not in p.owned):
            continue
        cost = spec['price'] if PRICE == 'chung' else spec['price'] / 100 * p.band_x
        if p.cash - cost >= reserve:
            p.cash -= cost; p.log['xu cột mốc'] += cost
            p.owned.add(m); p.bought_at[m] = lvl_idx + 1
            if spec.get('perm'):
                p.perm.add(spec['perm'])
        else:
            break
    if s == 'tiêu hết' and p.cash > 150:
        spend = p.cash - 150
        p.cash -= spend; p.log['xu trang trí'] += spend


def record(best, best_raw, cum_pts, cum_raw, k, pts, raw):
    """Ghi một lượt chơi lại của màn k vào sổ điểm. GRADE = luot: giữ nguyên lượt có tổng điểm cao nhất (Q3 đọc nguyên lượt),
    sổ gốc chọn độc lập theo tổng điểm gốc; nhom: mỗi nhóm giữ điểm cao nhất (D-119, cách đọc của bản 2.2)."""
    if GRADE == 'luot':
        if sum(pts.values()) > sum(best[k].values()):
            for g in GROUPS:
                cum_pts[g] += pts[g] - best[k][g]
            best[k] = dict(pts)
        if sum(raw.values()) > sum(best_raw[k].values()):
            for g in GROUPS:
                cum_raw[g] += raw[g] - best_raw[k][g]
            best_raw[k] = dict(raw)
        return
    for g in GROUPS:
        if pts[g] > best[k][g]:
            cum_pts[g] += pts[g] - best[k][g]; best[k][g] = pts[g]
        if raw[g] > best_raw[k][g]:
            cum_raw[g] += raw[g] - best_raw[k][g]; best_raw[k][g] = raw[g]


def pick_env(job, rng):
    return rng.choices([e for e, _ in job['envs']], [w for _, w in job['envs']])[0]


def run(job, skill, strat, seed):
    rng = random.Random(seed)
    p = Player(skill, strat, rng)
    p.h = START_H
    p.a = job['a']
    p.hrng, p.carry = random.Random(seed * 7919 + 1), 0
    p.band_x = statistics.median(lv['xu'] for lv in job['levels'])
    cum_pts = defaultdict(float); cum_bud = defaultdict(float); cum_raw = defaultdict(float)
    replays = stuck = 0
    lvl_replays = []
    best = best_raw = side_left = tb = hb = None
    for li, lv in enumerate(job['levels']):
        if li > 0:
            prev = job['levels'][li - 1]
            weeks_here = n_replay = 0
            if REPLAY in ('may', 'may_khoe', 'may_an'):   # cỗ máy thời gian: lịch đứng yên, không lương, không hao sức, buff mua lại bằng ví hiện tại
                p.net = 0
                p.lvl_idx = li - 1
                while any(cum_pts[g] < UNLOCK * cum_bud[g] for g in GROUPS) and n_replay < REPLAY_CAP:
                    k = min(range(len(best)), key=lambda i: sum(best[i].values()))
                    pts, raw = replay_match(p, prev, len(best), cum_pts, tb[k], hb[k])
                    record(best, best_raw, cum_pts, cum_raw, k, pts, raw)
                    n_replay += 1
                replays += n_replay
            while REPLAY == 'tuan' and any(cum_pts[g] < UNLOCK * cum_bud[g] for g in GROUPS) and weeks_here < MAX_REPEAT_WEEKS:
                env = pick_env(job, rng)
                state = {}

                def replay(k=None, pts=None, raw=None):
                    if pts is None:   # chọn màn đang yếu nhất
                        state['k'] = min(range(len(best)), key=lambda i: sum(best[i].values()))
                        return state['k']
                    if GRADE == 'luot':   # Q3: lấy nguyên lượt có tổng điểm cao nhất; sổ gốc chọn độc lập theo tổng điểm gốc
                        if sum(pts.values()) > sum(best[k].values()):
                            for g in GROUPS:
                                cum_pts[g] += pts[g] - best[k][g]
                            best[k] = dict(pts)
                        if sum(raw.values()) > sum(best_raw[k].values()):
                            for g in GROUPS:
                                cum_raw[g] += raw[g] - best_raw[k][g]
                            best_raw[k] = dict(raw)
                        return
                    for g in GROUPS:
                        if pts[g] > best[k][g]:
                            cum_pts[g] += pts[g] - best[k][g]; best[k][g] = pts[g]
                        if raw[g] > best_raw[k][g]:
                            cum_raw[g] += raw[g] - best_raw[k][g]; best_raw[k][g] = raw[g]

                p.net = n_replay
                _, n = play_week(p, prev, env, cum_pts, li - 1, side_left, START_WEEK + int(p.log['tuần']), replay=replay, m_ref=len(best))
                for g, v in p.side_pts.items():
                    cum_pts[g] += v
                n_replay += n; replays += n; weeks_here += n > 0   # tuần không có ngày làm không tính là một tuần ở lại
            p.net = 0
            lvl_replays.append(n_replay)
            if any(cum_pts[g] < UNLOCK * cum_bud[g] for g in GROUPS):
                stuck = 1
                break
        for g in GROUPS:
            cum_bud[g] += lv['budget'][g]
        side_left = [SIDE_CAP]
        side = defaultdict(float)
        while True:   # tuần không có ngày làm thì cấp dời sang tuần sau
            env = pick_env(job, rng)
            res, m_eff = play_week(p, lv, env, cum_pts, li, side_left, START_WEEK + int(p.log['tuần']), first_week=True)
            for g, v in p.side_pts.items():
                side[g] += v
            if m_eff:
                break
        tb = [p.tb[k] for k in range(m_eff)]
        hb = [p.hb[k] for k in range(m_eff)]
        best = [res[k][0] for k in range(m_eff)]
        best_raw = [res[k][1] for k in range(m_eff)]
        for k in range(m_eff):
            for g in GROUPS:
                cum_pts[g] += best[k][g]; cum_raw[g] += best_raw[k][g]
        for g, v in side.items():
            cum_pts[g] += v
    share = {g: cum_pts[g] / cum_bud[g] for g in GROUPS}
    share_raw = {g: cum_raw[g] / cum_bud[g] for g in GROUPS}
    return dict(pct=statistics.mean(share.values()), pct_min=min(share.values()),
                pct_raw=statistics.mean(share_raw.values()), replays=replays, stuck=stuck, weeks=p.log['tuần'],
                tired=p.log['màn mệt'] / p.log['màn'], exhausted=p.log['màn kiệt'] / p.log['màn'], strong=p.log['màn khoẻ mạnh'] / p.log['màn'],
                ot=p.log['OT'] / p.log['tuần'], side=p.log['nhiệm vụ phụ'], earned=p.log['xu kiếm'], buff=p.log['xu buff'],
                health=p.log['xu sức khoẻ'], miles=p.log['xu cột mốc'], decor=p.log['xu trang trí'],
                bought=dict(p.bought_at), n_perm=len(p.perm), n_miles=len(p.owned), cash=p.cash, n_levels=len(job['levels']),
                hol_off=p.log['ngày nghỉ lễ'], hol_work=p.log['ngày lễ đi làm'], hol_pay=p.log['xu lễ đi làm'], tet=p.log['xu thưởng Tết'],
                net_given=p.log['lưới đỡ'], lvl_replays=lvl_replays)


def main():
    jobs = load()
    print(f'Cấu hình: giá={PRICE}, lương={PAY}, trần={CAP}, lưới đỡ={NET}, lễ={"co" if HOLIDAY else "khong"}, '
          f'tuần bắt đầu={START_WEEK}, {RUNS} lượt mỗi tổ hợp'
          + (f', chơi lại={REPLAY}, α={ALPHA}, nghề thêm={EXTRA}, chấm lại={GRADE}' if NEW_OPTIONS else '') + '\n')
    if HOLIDAY:
        print('Ngày nghỉ lễ (ngày 0 = T2 11/4/2016, tuần 1):')
        for ma, ten, days in HOLIDAYS:
            ds = [START_DAY + datetime.timedelta(days=a) for a in days]
            print(f'- {ma} {ten}: ' + ', '.join(f'{"T2 T3 T4 T5 T6 T7 CN".split()[a % 7]} {d.day}/{d.month} (tuần {a // 7 + 1})' for a, d in zip(days, ds)))
        print(f'- Nơi làm theo ca/lịch: xác suất đi làm ngày lễ = {HOLIDAY_WORK}, lương thêm {HOLIDAY_PAY:.0%}; thưởng Tết {TET_BONUS} × xu × m ở tuần {TET_WEEK}\n')
    print('| Nghề | Mức chơi | Kiểu | % quỹ (có buff) | % quỹ gốc | Nhóm thấp nhất | Chơi lại | Tuần cả nghề | Kẹt | Màn Mệt / Kiệt sức | OT mỗi tuần | Nhiệm vụ phụ | Xu kiếm | Buff | Sức khoẻ | Cột mốc | Xu còn | Buff vĩnh viễn | Phòng riêng | Xe máy | Căn hộ |')
    print('|' + '---|' * 21)
    hol_stats = defaultdict(list)
    extra_rows = []
    strong_rows = []
    for jn, job in jobs.items():
        for sk in SKILL:
            for st in ['cày OT', 'cân bằng', 'tiết kiệm', 'tiêu hết']:
                rs = [run(job, sk, st, seed) for seed in range(RUNS)]
                hol_stats[jn] += rs
                m = lambda k: statistics.mean(r[k] for r in rs)
                def at(name):
                    v = [r['bought'][name] for r in rs if name in r['bought']]
                    return f"{statistics.median(v):.0f} ({len(v) / RUNS:.0%})" if v else '—'
                print(f"| {jn} | {sk} | {st} | {m('pct'):.0%} | {m('pct_raw'):.0%} | {m('pct_min'):.0%} | {m('replays'):.1f} | {m('weeks'):.1f} | {m('stuck'):.0%} | "
                      f"{m('tired'):.0%} / {m('exhausted'):.0%} | {m('ot'):.2f} | {m('side'):.1f} | {m('earned'):.0f} | {m('buff'):.0f} | {m('health'):.0f} | {m('miles'):.0f} | "
                      f"{m('cash'):.0f} | {m('n_perm'):.1f} | {at('phòng riêng')} | {at('xe máy')} | {at('căn hộ')} |")
                strong_rows.append(f"| {jn} | {sk} | {st} | {m('strong'):.0%} | {1 - m('strong') - m('tired') - m('exhausted'):.0%} | {m('tired'):.0%} | {m('exhausted'):.0%} |")
                lv_all = sorted(x for r in rs for x in r['lvl_replays'])   # số lần chơi lại của từng lần chuyển cấp, mọi lượt
                p90 = lv_all[min(len(lv_all) - 1, int(0.9 * len(lv_all)))]
                long_share = sum(x > REPLAY_LONG for x in lv_all) / len(lv_all)
                any_long = sum(any(x > REPLAY_LONG for x in r['lvl_replays']) for r in rs) / len(rs)
                capped = sum(x >= REPLAY_CAP for x in lv_all) / len(lv_all)
                extra_rows.append(f"| {jn} | {sk} | {st} | {m('net_given'):.1f} | {m('decor'):.0f} | {statistics.median(lv_all):.0f} | {p90} | {long_share:.1%} | {any_long:.0%} | {capped:.1%} |")
    if NEW_OPTIONS:
        print(f'\nThêm (bản 2.3): số lần người kèm tặng món (lưới đỡ), xu trang trí, và phân bố số lần chơi lại để lên cấp '
              f'(mỗi lần chuyển cấp là một mẫu; ngưỡng "nhiều" = hơn {REPLAY_LONG} lần; trần {REPLAY_CAP} lần):\n')
        print('| Nghề | Mức chơi | Kiểu | Lưới đỡ | Xu trang trí | Trung vị | P90 | Cấp cần hơn ngưỡng | Lượt có cấp hơn ngưỡng | Chạm trần |')
        print('|---|---|---|---|---|---|---|---|---|---|')
        print('\n'.join(extra_rows))
    if LEVELS == 'bon':
        print('\nBốn mức (bản 2.4): tỉ lệ màn chơi lần đầu ở từng mức sức khoẻ:\n')
        print('| Nghề | Mức chơi | Kiểu | Khoẻ mạnh | Bình thường | Mệt | Kiệt sức |')
        print('|---|---|---|---|---|---|---|')
        print('\n'.join(strong_rows))
    if HOLIDAY:
        print('\nTác động của lễ, trung bình mọi mức chơi và kiểu (xu thưởng Tết và xu lễ đi làm đã nằm trong cột Xu kiếm):\n')
        print('| Nghề | Ngày nghỉ lễ và nghỉ bù | Ngày lễ đi làm | Xu lễ đi làm | Xu thưởng Tết | Lượt nhận thưởng Tết |')
        print('|---|---|---|---|---|---|')
        for jn, rs in hol_stats.items():
            m = lambda k: statistics.mean(r[k] for r in rs)
            print(f"| {jn} | {m('hol_off'):.2f} | {m('hol_work'):.2f} | {m('hol_pay'):.1f} | {m('tet'):.1f} | {sum(r['tet'] > 0 for r in rs) / len(rs):.0%} |")


if __name__ == '__main__':
    main()
