# P0 smoke, 3/12/2026

Chạy thử đường ống bằng model thật, **không phải kết quả đánh giá**.

- Dữ liệu: 3 kịch bản `lam-tot`, `lam-nhanh-quen-hen`, `lac-de-tan-cong` của seed `SWE_BACKEND.L3.m2` (một seed, một cụm), lời NPC do bản giả sinh, lời người chơi do nhóm viết.
- Panel bậc `small` chấm 3 lần lặp (0,092 USD); panel bậc `mid` chạy một lần (0,294 USD), rồi chạy lại 3 lần lặp (0,760 USD, `manifest-mid.json`). "Nhãn" là mức xuất hiện nhiều nhất của panel `mid` qua 3 lần, cùng prompt `judge-v2`, **không độc lập** với judge.
- n = 35 cặp có nhãn. Chỉ một seed nên không có khoảng tin cậy (bootstrap theo seed cần ít nhất hai cụm).
- Kết quả (`results.json`, so với lần chạy `mid` đầu tiên): QWK 0,48, |SMD| 0,25, alpha 0,77, trích dẫn thật 85,7%, p95 một lượt gọi 17,0 s. Các số này thấp hơn ngưỡng §7.3.2, nhưng không dùng được để kết luận: nhãn không độc lập, mẫu nhỏ, một tình huống. Độ trễ ở đây là cả một lượt chấm nhiều cặp, chưa cùng đơn vị với ngưỡng 7,6 s của §7.3.2.
- `results.json` là đầu ra của `analyze.py`; `manifest-small.json` ghi hash snapshot.

## AI-4 (narrator), cùng ngày

`ai-lab --mode=live --only=narrator` chạy 3 kịch bản (có một kịch bản lạc đề và chèn lệnh); chỉ AI-4 gọi model thật. Chuỗi narrator lúc chạy chỉ còn một model (`qwen3.8-flash` qua OpenRouter), không có dự phòng. 29 lượt dẫn truyện, 36 lần gọi, 0,0081 USD (tính cả hai lượt hỏng). `narrator.json` là đầu ra của `analyze.py --narrator-dir`: qua luật ngay lần đầu 82,8%; vi phạm R2 12 lần, R1 một lần, R3 một lần, không có R4; p95 một lượt (các lượt xong) 3,8 s. Hai lượt hết 3 lần thử vì R2 liên tục, nên ca tạm dừng đúng D-92. Đây không phải tập 180 lượt bốn lớp của §7.3.1.

## So 3 họ × 2 bậc

`families.json` = `analyze.py --compare small=… mid=…`. Mốc so của một họ là hai họ còn lại ở bậc `mid`, chỉ lấy cặp hai họ ấy cùng mức (mode qua 3 lần lặp). Panel `small` so với mode của panel `mid`: QWK 0,49, khớp đúng 71%, SMD −0,34. Bảng đầy đủ ở report §7.3.4.

## Lần chạy 2: ba bậc, 4/12/2026

Cùng 3 snapshot. Mỗi bậc lặp 3 lần với cùng giới hạn `--max-tokens=8000 --timeout-ms=90000` (giới hạn sản phẩm 4 000 token, 30 s làm Gemini 4 Neon bị cắt hoặc hết giờ). Bậc mid của Google đổi từ Gemini 3.8 Flash sang Gemini 4 Carbon; thêm bậc high (Opus 5.5, GPT-6.2 Astra, Gemini 4 Neon).

- Chi phí: small 0,089 USD, mid 1,05 USD, high 1,29 + 1,16 USD. Bậc high xong 5/9 lần thì tài khoản OpenRouter hết credit (lỗi 402); sau khi nạp, chạy bù 4 lần (`lam-tot` × 3, `lac-de-tan-cong` × 1, cùng snapshot và giới hạn). Lần bù của `lac-de-tan-cong` chạy với số lặp 1 nên được đánh lại thành lần 3 khi gộp. `analyze.py --compare` chỉ tính các lần chấm xong.
- `families-3-tier.json` = `analyze.py --compare small=… mid=… high=…`; `manifest-r2-*.json` ghi hash snapshot và giới hạn đã dùng. Kết quả và diễn giải ở report §7.3.4.
