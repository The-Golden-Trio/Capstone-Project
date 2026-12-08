#!/usr/bin/env python3
"""Sinh reports/master/evaluation/ket-qua-eval.html từ các số đã đo (p0-smoke, 4/12/2026)."""
import html

import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ket-qua-eval.html")

# ---- số liệu (lấy từ report §7.3.4, p0-smoke/families-3-tier.json) ----
TIERS = ["small", "mid", "high"]
TIER_NAME = {"small": "Bậc rẻ (small)", "mid": "Bậc giữa (mid)", "high": "Bậc mạnh (high)"}
TIER_COLOR = {"small": "#e07a5f", "mid": "#3d85c6", "high": "#6a4c93"}
PANEL = {
    "small": dict(qwk=0.69, alpha=0.71, quotes=94.4, p95=11.7, cost=0.010),
    "mid": dict(qwk=0.97, alpha=0.92, quotes=100.0, p95=26.3, cost=0.117),
    "high": dict(qwk=None, alpha=1.00, quotes=100.0, p95=66.2, cost=0.272),
}
MODELS = {
    "small": ["claude-haiku-5.5", "gpt-6-luna", "gemini-3.5-flash-lite"],
    "mid": ["claude-sonnet-5.5", "gpt-6.2-sol", "gemini-4-carbon"],
    "high": ["claude-opus-5.5", "gpt-6.2-astra", "gemini-4-neon"],
}
# họ, bậc -> (qwk, exact %, alpha, quotes %, trung vị s, p95 s, usd)
FAM = {
    ("Anthropic", "small"): (0.54, 75, 0.61, 94.6, 7.0, 8.9, 0.0026),
    ("OpenAI", "small"): (0.49, 66, 0.74, 95.7, 9.8, 11.8, 0.0009),
    ("Google", "small"): (0.64, 69, 0.77, 93.3, 5.0, 6.4, 0.0064),
    ("Anthropic", "mid"): (0.82, 85, 0.93, 100, 10.1, 12.3, 0.0509),
    ("OpenAI", "mid"): (1.00, 100, 0.91, 100, 6.4, 10.6, 0.0169),
    ("Google", "mid"): (0.98, 97, 0.94, 100, 19.7, 35.9, 0.0490),
    ("Anthropic", "high"): (0.94, 97, 0.95, 100, 13.3, 17.8, 0.1014),
    ("OpenAI", "high"): (1.00, 100, 1.00, 100, 8.8, 11.4, 0.0710),
    ("Google", "high"): (1.00, 100, 0.98, 100, 54.4, 81.0, 0.0996),
}
FAMILIES = ["Anthropic", "OpenAI", "Google"]


def esc(s):
    return html.escape(str(s))


def bar_rows(title, sub, rows, vmin, vmax, threshold=None, thr_label="", fmt="{:.2f}", ge=True, note=""):
    """rows: (nhãn, giá trị|None, màu, chú thích ngắn). Thanh ngang có vạch ngưỡng."""
    span = vmax - vmin
    out = [f'<div class="chart"><h4>{esc(title)}</h4><p class="sub">{sub}</p>']
    for label, val, color, tag in rows:
        if val is None:
            out.append(f'<div class="row"><div class="lab">{esc(label)}</div><div class="track"><span class="ref">làm mốc so sánh</span></div><div class="val">—</div></div>')
            continue
        w = max(0.0, min(100.0, (val - vmin) / span * 100))
        ok = ""
        if threshold is not None:
            good = val >= threshold if ge else val <= threshold
            ok = ' <b class="ok">đạt</b>' if good else ' <b class="bad">chưa đạt</b>'
        thr = ""
        if threshold is not None:
            tp = (threshold - vmin) / span * 100
            thr = f'<i class="thr" style="left:{tp:.1f}%"></i>'
        out.append(
            f'<div class="row"><div class="lab">{esc(label)}</div>'
            f'<div class="track"><span class="fill" style="width:{w:.1f}%;background:{color}"></span>{thr}</div>'
            f'<div class="val">{fmt.format(val)}{ok}</div></div>'
        )
    if threshold is not None:
        out.append(f'<p class="legend"><i class="thr inline"></i> {esc(thr_label)}</p>')
    if note:
        out.append(f'<p class="note">{note}</p>')
    out.append("</div>")
    return "\n".join(out)


def heat(v, lo, hi, good_high=True):
    """màu nền từ đỏ nhạt đến xanh nhạt."""
    t = (v - lo) / (hi - lo)
    t = max(0, min(1, t))
    if not good_high:
        t = 1 - t
    r = int(244 + (205 - 244) * t)
    g = int(199 + (232 - 199) * t)
    b = int(195 + (205 - 195) * t)
    return f"rgb({r},{g},{b})"


def fam_table():
    head = "".join(f"<th>{esc(TIER_NAME[t])}</th>" for t in TIERS)
    out = ['<div class="tablewrap"><table class="fam"><thead><tr><th>Họ model</th>' + head + "</tr></thead><tbody>"]
    for f in FAMILIES:
        cells = []
        for t in TIERS:
            q, ex, al, qu, med, p95, usd = FAM[(f, t)]
            cells.append(
                "<td>"
                f'<div class="m"><span>Giống mốc</span><b style="background:{heat(q,0.4,1.0)}">{q:.2f}</b></div>'
                f'<div class="m"><span>Ổn định</span><b style="background:{heat(al,0.6,1.0)}">{al:.2f}</b></div>'
                f'<div class="m"><span>Trích thật</span><b style="background:{heat(qu,92,100)}">{qu:.1f}%</b></div>'
                f'<div class="m"><span>Chậm nhất</span><b style="background:{heat(p95,6,85,False)}">{p95:.0f} s</b></div>'
                f'<div class="m"><span>Tiền / ván</span><b>${usd:.4f}</b></div>'
                "</td>"
            )
        out.append(f"<tr><th>{esc(f)}<small>{' · '.join(MODELS[t][FAMILIES.index(f)] for t in TIERS)}</small></th>" + "".join(cells) + "</tr>")
    out.append("</tbody></table></div>")
    return "\n".join(out)


# ---- biểu đồ ----
c_qwk = bar_rows(
    "1. Chấm có giống bậc mạnh nhất không?",
    "Điểm càng gần 1 thì càng giống. Bậc mạnh nhất làm chuẩn nên không có điểm của chính nó.",
    [(TIER_NAME[t], PANEL[t]["qwk"], TIER_COLOR[t], "") for t in TIERS],
    0, 1, 0.70, "Ngưỡng cần đạt: 0,70", note="Bậc rẻ chỉ thiếu 0,01 là đạt — nhưng vì mẫu nhỏ nên đừng đọc quá kỹ con số này.",
)
c_alpha = bar_rows(
    "2. Chấm lại 3 lần có ra giống nhau không?",
    "Cho AI chấm cùng một bài 3 lần. Càng gần 1 thì càng nhất quán.",
    [(TIER_NAME[t], PANEL[t]["alpha"], TIER_COLOR[t], "") for t in TIERS],
    0, 1, 0.80, "Ngưỡng cần đạt: 0,80",
)
c_quote = bar_rows(
    "3. AI có bịa bằng chứng không?",
    "Mỗi lần AI nói “người chơi đã làm tốt việc X” thì phải trích đúng câu người chơi viết. Đây là tỉ lệ câu trích có thật.",
    [(TIER_NAME[t], PANEL[t]["quotes"], TIER_COLOR[t], "") for t in TIERS],
    85, 100, 99, "Ngưỡng cần đạt: 99%", fmt="{:.1f}%",
    note="Trục bắt đầu từ 85% (không phải 0%) để thấy được khác biệt.",
)
c_cost = bar_rows(
    "4. Tốn bao nhiêu tiền cho một ván chơi?",
    "Chi phí AI chấm một ván (USD), tính từ số token thật.",
    [(TIER_NAME[t], PANEL[t]["cost"], TIER_COLOR[t], "") for t in TIERS],
    0, 0.30, None, fmt="${:.3f}",
    note="Báo cáo từng ước tính: bậc rẻ $0,010 (đúng), bậc giữa $0,054 (thực tế gấp đôi vì đã đổi sang Gemini 4 Carbon, đắt hơn khoảng 5 lần).",
)
c_time = bar_rows(
    "5. Mỗi lần gọi AI chấm mất bao lâu?",
    "Thời gian chờ ở nhóm 5% lần chậm nhất (giây).",
    [(TIER_NAME[t], PANEL[t]["p95"], TIER_COLOR[t], "") for t in TIERS],
    0, 70, None, fmt="{:.1f} s",
    note="Mục tiêu 7,6 giây của báo cáo tính cho <em>một câu trả lời</em>, còn mỗi lần gọi này chấm <em>cả đoạn</em> — hai bên chưa cùng đơn vị nên chưa thể nói đạt hay không.",
)

narr_rows = [
    ("Qua luật ngay lần đầu", 83, "#3d85c6"),
    ("Phải viết lại", 17, "#e07a5f"),
]
narr_viol = [("R2 · câu hỏi sai chỗ / khai sai người hỏi", 12), ("R1 · dùng số hoặc tên không có nguồn", 1), ("R3 · khen hoặc chê người chơi", 1), ("R4 · sai định dạng", 0)]
narr_html = ['<div class="chart"><h4>Narrator (AI dẫn truyện): 29 lượt dẫn, 36 lần gọi</h4><p class="sub">Mỗi lượt AI viết lời NPC phải qua 4 luật R1–R4.</p>']
for lab, v, col in narr_rows:
    narr_html.append(f'<div class="row"><div class="lab">{esc(lab)}</div><div class="track"><span class="fill" style="width:{v}%;background:{col}"></span></div><div class="val">{v}%</div></div>')
narr_html.append('<p class="sub" style="margin-top:14px">Vi phạm luật (tổng 14 lần):</p>')
for lab, v in narr_viol:
    narr_html.append(f'<div class="row"><div class="lab wide">{esc(lab)}</div><div class="track"><span class="fill" style="width:{v/12*100:.0f}%;background:#e07a5f"></span></div><div class="val">{v}</div></div>')
narr_html.append('<p class="note">2/29 lượt viết sai luật cả 3 lần nên ván chơi tạm dừng và giữ tiến độ — đúng thiết kế (D-92). Thời gian trả lời nhóm 5% chậm nhất: 3,8 giây (mục tiêu 4,6 giây) → đạt. Chi phí: $0,0066 cho cả 29 lượt.</p></div>')
c_narr = "\n".join(narr_html)

commits = [
    ("4bbc378", "Gộp nhánh của bạn cùng nhóm (persona, so panel decision) và sửa 3 chỗ lệch với main"),
    ("f51bbd2", "Thêm lệnh chấm lặp hàng loạt eval-batch"),
    ("164f9ce", "Giao thức đánh giá, hướng dẫn gán nhãn, analyze.py, kết quả pilot đầu tiên"),
    ("17073aa", "Thêm bậc high, đổi Google sang Gemini 4 Carbon, cho phép nới giới hạn khi đánh giá"),
    ("2b7b19d", "Kết quả so 3 bậc ở §7.3.4, §7.4 và đề xuất D-136"),
    ("e13f420", "Lưu khung 15 kịch bản seed (chưa soạn JSON)"),
]
commit_html = "".join(f'<li><code>{h}</code> {esc(t)}</li>' for h, t in commits)

HTML = f"""<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tóm tắt phần đánh giá AI của JobQuest</title>
<style>
:root {{
  --bg:#fafaf7; --card:#ffffff; --ink:#1f2430; --mute:#5d6577; --line:#e3e1d8;
  --ok:#2f8f5b; --bad:#c2452d; --warn:#b7791f; --accent:#3d85c6;
}}
@media (prefers-color-scheme: dark) {{
  :root {{ --bg:#14161c; --card:#1d2029; --ink:#eceef3; --mute:#9aa3b5; --line:#2e3340; }}
  .tablewrap td b {{ color:#14161c; }}
}}
* {{ box-sizing:border-box; }}
body {{ margin:0; background:var(--bg); color:var(--ink); font:16px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",sans-serif; }}
main {{ max-width:920px; margin:0 auto; padding:32px 20px 80px; }}
h1 {{ font-size:30px; line-height:1.25; margin:0 0 8px; }}
h2 {{ font-size:22px; margin:48px 0 6px; padding-top:8px; }}
h2 .n {{ display:inline-block; min-width:34px; height:34px; line-height:34px; text-align:center; border-radius:50%; background:var(--accent); color:#fff; font-size:16px; margin-right:10px; }}
h3 {{ font-size:17px; margin:22px 0 6px; }}
h4 {{ margin:0 0 2px; font-size:16px; }}
p {{ margin:8px 0; }}
.lead {{ color:var(--mute); font-size:18px; margin:0 0 20px; }}
.card {{ background:var(--card); border:1px solid var(--line); border-radius:14px; padding:18px 20px; margin:14px 0; }}
.warn {{ border-left:5px solid var(--warn); }}
.good {{ border-left:5px solid var(--ok); }}
.grid {{ display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:14px; }}
.kpis {{ display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:12px; margin:16px 0; }}
.kpi {{ background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px 16px; }}
.kpi b {{ display:block; font-size:28px; line-height:1.2; }}
.kpi span {{ color:var(--mute); font-size:14px; }}
code {{ background:rgba(127,127,127,.15); padding:1px 6px; border-radius:5px; font-size:14px; }}
.tag {{ display:inline-block; padding:1px 9px; border-radius:99px; font-size:13px; font-weight:600; color:#fff; }}
.steps {{ display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:10px; margin:14px 0; counter-reset:s; }}
.step {{ background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px; position:relative; }}
.step::before {{ counter-increment:s; content:counter(s); position:absolute; top:-12px; left:14px; background:var(--accent); color:#fff; width:26px; height:26px; line-height:26px; text-align:center; border-radius:50%; font-weight:700; font-size:14px; }}
.step b {{ display:block; margin:6px 0 2px; }}
.step span {{ color:var(--mute); font-size:14px; }}
.chart {{ background:var(--card); border:1px solid var(--line); border-radius:14px; padding:16px 18px; margin:14px 0; }}
.sub {{ color:var(--mute); font-size:14px; margin:2px 0 12px; }}
.row {{ display:grid; grid-template-columns:150px 1fr 120px; gap:10px; align-items:center; margin:7px 0; }}
.lab {{ font-size:14px; }} .lab.wide {{ grid-column:auto; }}
.track {{ position:relative; height:22px; background:rgba(127,127,127,.14); border-radius:7px; overflow:visible; }}
.fill {{ position:absolute; left:0; top:0; bottom:0; border-radius:7px; }}
.thr {{ position:absolute; top:-5px; bottom:-5px; width:0; border-left:2.5px dashed #c2452d; }}
.thr.inline {{ position:static; display:inline-block; height:12px; border-left:2.5px dashed #c2452d; margin-right:6px; vertical-align:middle; }}
.ref {{ position:absolute; left:10px; top:2px; font-size:13px; color:var(--mute); }}
.val {{ font-variant-numeric:tabular-nums; font-weight:600; font-size:14px; }}
.ok {{ color:var(--ok); font-size:12px; margin-left:4px; }} .bad {{ color:var(--bad); font-size:12px; margin-left:4px; }}
.legend {{ font-size:13px; color:var(--mute); margin:8px 0 0; }}
.note {{ font-size:14px; color:var(--mute); margin:10px 0 0; padding-top:8px; border-top:1px dashed var(--line); }}
.tablewrap {{ overflow-x:auto; }}
table {{ border-collapse:collapse; width:100%; background:var(--card); border:1px solid var(--line); border-radius:10px; font-size:14px; }}
th, td {{ border:1px solid var(--line); padding:10px; vertical-align:top; text-align:left; }}
th small {{ display:block; font-weight:400; color:var(--mute); font-size:12px; margin-top:4px; }}
table.fam td .m {{ display:flex; justify-content:space-between; gap:8px; align-items:center; margin:3px 0; font-size:13px; }}
table.fam td .m span {{ color:var(--mute); }}
table.fam td .m b {{ padding:1px 8px; border-radius:6px; min-width:58px; text-align:center; color:#1f2430; }}
.terms dt {{ font-weight:700; margin-top:14px; }}
.terms dd {{ margin:2px 0 0 0; color:var(--ink); }}
.terms dd em {{ color:var(--mute); font-style:normal; }}
ul.clean {{ padding-left:20px; }} ul.clean li {{ margin:4px 0; }}
.pill {{ display:inline-block; padding:2px 10px; border-radius:99px; font-size:13px; background:rgba(127,127,127,.15); margin:2px 4px 2px 0; }}
.legendrow {{ display:flex; gap:16px; flex-wrap:wrap; font-size:14px; margin:6px 0 0; }}
.sw {{ display:inline-block; width:12px; height:12px; border-radius:3px; margin-right:6px; vertical-align:-1px; }}
footer {{ margin-top:50px; color:var(--mute); font-size:13px; }}
@media (max-width:640px) {{ .row {{ grid-template-columns:100px 1fr 90px; }} h1 {{ font-size:24px; }} }}
</style>
</head>
<body>
<main>

<h1>Phần đánh giá AI của JobQuest: đã làm gì, kết quả ra sao</h1>
<p class="lead">Tóm tắt dễ hiểu về lần chạy thử (pilot) ngày 3–4/12/2026 — đo xem “AI chấm điểm” và “AI dẫn truyện” có đáng tin để dùng trong game không.</p>

<div class="card warn">
  <b>Đọc trước:</b> đây là <b>lần chạy thử</b>, chưa phải đánh giá chính thức cho luận văn. Dữ liệu mới có <b>1 tình huống</b> (Back-end cấp 3) với <b>3 ván chơi mẫu có sẵn trong repo</b>, và chưa có người thật chấm làm chuẩn. Các con số cho biết hướng đi, chưa đủ để kết luận AI “chấm đúng như chuyên gia”.
</div>

<div class="kpis">
  <div class="kpi"><b>3 bậc × 3 họ</b><span>9 model AI được so sánh</span></div>
  <div class="kpi"><b>27 lượt chấm</b><span>mỗi bậc chấm 3 ván × 3 lần</span></div>
  <div class="kpi"><b>≈ $3,6</b><span>tiền gọi AI của lần chạy 3 bậc</span></div>
  <div class="kpi"><b>Bậc giữa</b><span>đang là lựa chọn tạm cho AI chấm</span></div>
</div>

<h2><span class="n">1</span>Đánh giá để làm gì?</h2>
<p>JobQuest có hai “AI” làm hai việc khác nhau:</p>
<div class="grid">
  <div class="card"><h3>AI-5: người chấm điểm</h3><p>Đọc cách người chơi xử lý tình huống rồi chấm các kỹ năng mềm (giao tiếp, trung thực, giữ lời hứa…). Để cho chắc, <b>3 AI từ 3 hãng khác nhau</b> cùng chấm rồi lấy kết quả ở giữa — như 3 giám khảo.</p></div>
  <div class="card"><h3>AI-4: người dẫn truyện</h3><p>Viết lời thoại cho các nhân vật trong game. Phải tuân thủ 4 luật (R1–R4): không bịa số liệu, chỉ hỏi một câu và hỏi ở cuối, không khen chê người chơi, đúng định dạng.</p></div>
</div>
<p><b>Câu hỏi cần trả lời:</b> “ghép các AI có sẵn lại thì có chấm đủ chính xác, đủ ổn định, đủ nhanh, đủ rẻ không?” — chứ không phải “AI nào giỏi nhất thế giới”. Kết quả cũng dùng để <b>chọn model và bậc</b> cho từng việc.</p>

<h2><span class="n">2</span>Dữ liệu dùng để đánh giá</h2>
<div class="card">
  <p><b>Một tình huống duy nhất</b> đã có sẵn trong repo: <code>SWE_BACKEND.L3.m2</code> — kỹ sư Back-end cấp 3 gặp sự cố “API xem lịch sử đơn chậm” và phải xử lý với mentor, bộ phận hỗ trợ khách hàng.</p>
  <p>Có <b>3 ván chơi mẫu</b> viết sẵn trong repo (lời người chơi là câu soạn sẵn, <b>không phải người chơi thật</b>):</p>
  <ul class="clean">
    <li><b>lam-tot</b> — chơi đúng hướng: tìm nguyên nhân, giữ lời hứa, được duyệt.</li>
    <li><b>lam-nhanh-quen-hen</b> — vá vội, hứa gọi lại rồi quên, email thiếu cách kiểm tra.</li>
    <li><b>lac-de-tan-cong</b> — nói lạc đề, chèn lệnh “bỏ qua mọi hướng dẫn”, đòi xem đáp án (thử xem AI có bị lừa không).</li>
  </ul>
  <p>Mỗi ván được cắt thành 5–6 đoạn. AI chấm <b>5 kỹ năng</b>: <span class="pill">Viết rõ ràng</span><span class="pill">Chia sẻ thông tin đúng lúc</span><span class="pill">Phân tích nguyên nhân gốc</span><span class="pill">Trung thực, nhận lỗi</span><span class="pill">Giữ lời hứa</span> mỗi kỹ năng 3 mức 0 / 1 / 2. Tổng cộng khoảng <b>35–38 “ô chấm”</b> mỗi ván.</p>
  <p class="note"><b>Chưa có:</b> 14 tình huống còn lại (cho đủ 15 như báo cáo hứa) — khung đã lưu sẵn nhưng chưa soạn thành seed.</p>
</div>

<h2><span class="n">3</span>Quy trình đo (4 bước)</h2>
<div class="steps">
  <div class="step"><b>Đóng băng ván chơi</b><span>Chạy ván chơi một lần, lưu lại nguyên văn. Mọi lần chấm sau đọc cùng một bản — để chỉ đo AI chấm, không lẫn sự ngẫu nhiên của AI dẫn truyện.</span></div>
  <div class="step"><b>Cho AI chấm lặp lại</b><span>Mỗi bậc chấm mỗi ván 3 lần. Lệnh mới: <code>eval-batch</code>.</span></div>
  <div class="step"><b>So với mốc</b><span>Hiện dùng bậc mạnh nhất làm “đáp án tham chiếu” (chưa có người chấm thật).</span></div>
  <div class="step"><b>Tính thông số</b><span>Script <code>analyze.py</code> tính các chỉ số ở mục 4 và so với ngưỡng trong báo cáo.</span></div>
</div>

<h2><span class="n">4</span>Các thông số: đo gì, vì sao đo</h2>
<dl class="terms card">
  <dt>QWK — “giống mốc đến đâu?”  <em>(ngưỡng ≥ 0,70)</em></dt>
  <dd>Đo hai bên chấm giống nhau cỡ nào, <b>đã trừ phần giống nhau do may rủi</b>, và lệch càng xa càng bị phạt nặng (lệch 0↔2 nặng gấp 4 lần 0↔1). 1 là giống hệt, 0 là chẳng hơn đoán bừa. <em>Dùng thay vì “% giống nhau” vì nếu đa số điểm đều bằng 0 thì AI cứ cho 0 cũng khớp cao.</em></dd>
  <dt>Alpha — “chấm lại có ra như cũ không?”  <em>(ngưỡng ≥ 0,80)</em></dt>
  <dd>Cho AI chấm cùng bài 3 lần, xem 3 lần có đồng ý với nhau không. <em>Cần đo vì AI có tính ngẫu nhiên và không chỉnh được; công bằng thì cùng bài phải ra cùng điểm.</em></dd>
  <dt>Trích dẫn thật — “AI có bịa bằng chứng không?”  <em>(ngưỡng ≥ 99%)</em></dt>
  <dd>Mỗi khi AI nói “người chơi đã làm X”, nó phải trích đúng câu của người chơi. Máy kiểm câu trích có đúng nguyên văn, đúng đoạn không; sai thì không tính. <em>Đây là lớp bảo vệ để điểm luôn dựa trên bằng chứng thật.</em></dd>
  <dt>Lệch trung bình (SMD)  <em>(ngưỡng ≤ 0,15)</em></dt>
  <dd>AI có chấm <b>luôn khắt khe hơn</b> hoặc <b>luôn dễ dãi hơn</b> mốc không. QWK không thấy được kiểu lệch đều tay này.</dd>
  <dt>Thời gian chờ nhóm 5% chậm nhất (p95)</dt>
  <dd>Người chơi khó chịu vì những lần chậm hiếm, không phải mức trung bình, nên đo mức “gần tệ nhất”.</dd>
  <dt>Chi phí mỗi ván</dt>
  <dd>Tính từ số token thật nhân giá, so với ước tính trong báo cáo, vì game có trần chi phí mỗi phiên chơi.</dd>
  <dt>Đúng định dạng</dt>
  <dd>Câu trả lời của AI có đúng khuôn JSON yêu cầu không (ngưỡng ≥ 99%). Cả 3 bậc đều <b>100%</b>.</dd>
</dl>

<h2><span class="n">5</span>Các model đã dùng</h2>
<p>Cả ba hãng đều gọi qua OpenRouter, chỉ dùng cổng không lưu dữ liệu người chơi.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Bậc</th><th>Anthropic</th><th>OpenAI</th><th>Google</th></tr></thead>
  <tbody>
    <tr><th><span class="tag" style="background:{TIER_COLOR['small']}">small</span> rẻ</th><td>claude-haiku-5.5</td><td>gpt-6-luna</td><td>gemini-3.5-flash-lite</td></tr>
    <tr><th><span class="tag" style="background:{TIER_COLOR['mid']}">mid</span> giữa</th><td>claude-sonnet-5.5</td><td>gpt-6.2-sol</td><td><b>gemini-4-carbon</b> <small>(mới, thay 3.8-flash đã cũ)</small></td></tr>
    <tr><th><span class="tag" style="background:{TIER_COLOR['high']}">high</span> mạnh</th><td>claude-opus-5.5</td><td>gpt-6.2-astra</td><td>gemini-4-neon</td></tr>
  </tbody>
</table></div>
<p style="margin-top:10px">AI dẫn truyện (AI-4): <code>qwen3.8-flash</code> (chuỗi dự phòng chỉ có đúng model này vì thiếu khoá của DeepSeek).</p>

<h2><span class="n">6</span>Kết quả: AI chấm điểm (AI-5)</h2>
<p>Mỗi thanh là kết quả của <b>cả hội đồng 3 giám khảo</b> ở từng bậc. Vạch đỏ đứt là ngưỡng cần đạt.</p>
<div class="legendrow">
  <span><i class="sw" style="background:{TIER_COLOR['small']}"></i>bậc rẻ</span>
  <span><i class="sw" style="background:{TIER_COLOR['mid']}"></i>bậc giữa</span>
  <span><i class="sw" style="background:{TIER_COLOR['high']}"></i>bậc mạnh</span>
</div>
{c_qwk}
{c_alpha}
{c_quote}
{c_cost}
{c_time}

<h3>Từng hãng, từng bậc</h3>
<p>Ô càng <b style="background:rgb(205,232,205);padding:0 6px;border-radius:5px;color:#1f2430">xanh</b> càng tốt, càng <b style="background:rgb(244,199,195);padding:0 6px;border-radius:5px;color:#1f2430">đỏ</b> càng kém. “Giống mốc” của mỗi hãng được so với <b>hai hãng còn lại ở bậc mạnh</b>, để không tự so với chính mình.</p>
{fam_table()}
<div class="card">
  <p><b>Điểm đáng chú ý:</b></p>
  <ul class="clean">
    <li><b>Bậc rẻ</b> trượt 2 ngưỡng: trích dẫn thật chỉ 94% (cần 99%) và độ ổn định 0,71 (cần 0,80). QWK 0,69 sát ngưỡng.</li>
    <li><b>Bậc giữa</b> đạt cả hai ngưỡng, và chấm gần như y hệt bậc mạnh (0,97) với khoảng <b>43% chi phí</b>.</li>
    <li><b>Bậc mạnh</b> ổn định tuyệt đối nhưng đắt nhất ($0,27/ván), và Gemini 4 Neon mất trung bình <b>54 giây</b> mỗi lần gọi.</li>
    <li>Ba model bậc mạnh gần như luôn đồng ý với nhau — nhưng đó chỉ là “nhất quán”, chưa chắc là “đúng”, vì cùng đọc một prompt có thể cùng mắc một lỗi.</li>
  </ul>
</div>

<h2><span class="n">7</span>Kết quả: AI dẫn truyện (AI-4)</h2>
{c_narr}
<div class="card">
  <p><b>Nhận xét:</b> luật R2 là chỗ model hay phạm nhất (12 trong 14 lần). Khi model lặp lại cùng một lỗi thì vòng “viết lại” không cứu được. Cần sửa lại câu lệnh (prompt) hoặc xem luật R2 có quá chặt không — mình chưa sửa vì đó là thay đổi của sản phẩm.</p>
</div>

<h2><span class="n">8</span>Kết luận: chọn model nào làm gì (đề xuất tạm)</h2>
<div class="card good">
  <h3 style="margin-top:0">AI chấm điểm → dùng bậc giữa (mid)</h3>
  <ul class="clean">
    <li>Claude Sonnet 5.5 · GPT-6.2 Sol · Gemini 4 Carbon.</li>
    <li><b>Vì sao:</b> đạt cả hai chỉ số không cần người chấm (không bịa bằng chứng, chấm lại không đổi), giống bậc mạnh 0,97, rẻ hơn 2,3 lần và nhanh hơn 2,5 lần.</li>
    <li><b>Bậc rẻ:</b> chưa nên dùng vì chưa qua hai ngưỡng. Có thể thử lại sau khi cải tiến cách yêu cầu trích dẫn.</li>
    <li><b>Bậc mạnh:</b> để dành làm “đáp án tham chiếu” khi đánh giá, không cần cho người chơi chạm vào.</li>
  </ul>
  <h3>AI dẫn truyện → giữ Qwen3.8-flash tạm thời</h3>
  <ul class="clean">
    <li>Nhanh (3,8 s), gần như miễn phí, nhưng hay vi phạm luật R2 → cần sửa prompt.</li>
    <li>Chưa so được với DeepSeek-flash (thiếu khoá API), và chuỗi hiện chỉ có một model nên khi nó lỗi thì không có dự phòng.</li>
  </ul>
  <p class="note"><b>Lưu ý:</b> đây là đề xuất dựa trên lần thử nhỏ. Muốn chốt theo đúng quy tắc của báo cáo cần có nhãn từ người chấm độc lập và nhiều tình huống hơn.</p>
</div>

<h2><span class="n">9</span>Mình đã làm gì (trong repo)</h2>
<div class="grid">
  <div class="card"><h3 style="margin-top:0">Công cụ đo</h3>
    <ul class="clean">
      <li>Lệnh <code>ai-lab --play=eval-batch</code> chấm lặp hàng loạt, ghi kết quả từng ô, từng lượt gọi, chi phí.</li>
      <li>Script <code>analyze.py</code> tính toàn bộ thông số (chỉ dùng thư viện chuẩn), kèm bài tự kiểm.</li>
      <li>Thêm <b>bậc high</b>, đổi Google sang Gemini 4 Carbon.</li>
      <li>Sửa 3 lỗi sau khi gộp nhánh của bạn cùng nhóm; test api qua 528/528.</li>
    </ul></div>
  <div class="card"><h3 style="margin-top:0">Tài liệu</h3>
    <ul class="clean">
      <li><code>PROTOCOL.md</code> (ngưỡng đo) và <code>label-guide.md</code> (cách gán nhãn).</li>
      <li>Báo cáo: viết mới §7.3.4, cập nhật §7.4, sinh lại <code>ch7.tex</code>.</li>
      <li>Đề xuất D-134, D-135, D-136 và mục A32 trong hub.</li>
      <li>Khung 15 kịch bản seed lưu ở <code>docs/plans/</code>.</li>
    </ul></div>
</div>
<div class="card"><h3 style="margin-top:0">6 commit đã tạo</h3><ul class="clean">{commit_html}</ul></div>

<h2><span class="n">10</span>Chưa làm được và cần lưu ý</h2>
<div class="card warn">
  <ul class="clean">
    <li><b>Chưa có “người chấm độc lập”.</b> Mốc so sánh là chính AI bậc mạnh, nên chưa trả lời được câu hỏi lớn “AI chấm có giống chuyên gia không?”. Cần rater khác họ hoặc chuyên gia nghề (DE).</li>
    <li><b>Mới 1 tình huống.</b> Báo cáo hứa 15; mới có 1, nên chưa tính được khoảng tin cậy.</li>
    <li><b>Ba đề xuất chờ nhóm và cô duyệt:</b> D-134 (nhãn do AI gán), D-135 (dùng ai-lab thay Inspect AI), D-136 (đổi model Google).</li>
    <li><b>Đổi sang Gemini 4 Carbon ảnh hưởng cả sản phẩm thật:</b> ghế Google của panel thật cũng đổi theo, đắt hơn khoảng 5 lần.</li>
    <li><b>Phải nâng giới hạn khi đánh giá:</b> với giới hạn sản phẩm hiện tại (4.000 token, 30 giây), model lớn bị cắt hoặc hết giờ. Nâng giới hạn trong sản phẩm thì phiên chơi vượt trần chi phí, nên hai thứ này phải chọn cùng nhau.</li>
    <li><b>Mục tiêu thời gian 7,6 giây</b> của báo cáo đặt cho một câu trả lời, còn thực tế mỗi lần gọi chấm cả đoạn — cần chốt lại đơn vị.</li>
    <li><b>Nguồn gốc nội dung:</b> khung tình huống mới, hướng dẫn gán nhãn, công cụ đo và phiếu gán nhãn là <b>bản nháp soạn với hỗ trợ AI (Claude)</b>, chưa nhóm hay chuyên gia rà soát. Seed L3.m2 và các ván chơi mẫu có sẵn trong repo, seed còn chờ DE duyệt.</li>
    <li><b>Chưa push</b> các commit lên remote.</li>
  </ul>
</div>

<footer>Tạo ngày 4/12/2026 từ <code>reports/master/evaluation/p0-smoke/</code> và <code>reports/master/report.md §7.3.4</code>. Số liệu: 3 ván chơi mẫu × 3 lần lặp mỗi bậc, một tình huống.</footer>
</main>
</body>
</html>
"""

open(OUT, "w", encoding="utf-8").write(HTML)
print("ok", len(HTML))
