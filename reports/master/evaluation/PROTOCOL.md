# Giao thức đánh giá AI (report §7.3)

Soạn 3/12/2026, **chưa chạy model thật nào theo giao thức này**. Commit file này trước lần chạy live đầu tiên để ngày commit làm bằng chứng ngưỡng được chốt trước khi thấy kết quả (rủi ro R3 của kế hoạch capstone: không hạ ngưỡng sau khi chạy). Sửa file sau lần chạy live đầu thì ghi rõ ngày và lý do ở cuối file, không xoá bản cũ.

Trạng thái: các điểm lệch D-47, D-93, D-94 được đề xuất ở D-134, D-135 (💡), **chưa được nhóm và cô duyệt**.

## Câu hỏi và ngưỡng

Giữ nguyên bảng §7.3.2 của `reports/master/report.md`. Các ngưỡng mà `analyze.py` đã mã hoá (hằng `THRESHOLDS`): QWK ≥ 0,70; |SMD| ≤ 0,15; Krippendorff alpha ≥ 0,80 qua 3 lần lặp; trích dẫn thật ≥ 99%; p95 một lượt gọi panel ≤ 7,6 s. Các dòng còn lại của bảng (bám từng mục con, bias, injection, so với từng ghế, tier, RP-1, luật R1–R4, failover) chưa có mã đo; làm khi có dữ liệu tương ứng.

## Đơn vị chấm

Cặp (mục con, đoạn bằng chứng) của một lượt chơi ca làm, thang 0/1/2 (D-116), `null` là không xét. Mục hết giờ (`fixed: timed_out`) là luật engine nên loại khỏi mẫu đo. Cờ phản tác dụng là nhãn riêng, báo precision/recall riêng, không trộn vào QWK.

## Dữ liệu

- Tình huống: mỗi seed ca làm (`occupation-data/seeds/<ROLE>/<Ln.mX>.json`) là một cụm. Hiện **chỉ có `SWE_BACKEND.L3.m2`**; 15 tình huống của §7.3.1 cần thêm seed.
- Lượt chơi: kịch bản JSON của `ai-lab` (`ai-lab/playthroughs/`), chơi tay (`--play=interactive`), persona (`--play=persona`, báo thành tầng riêng).
- Đóng băng: chạy AI-4 một lần, xuất snapshot bằng `--play=ai5-eval` (file `snapshot.json`, có sha256 của input và rubric). Mọi lần chấm đọc snapshot, không chạy lại AI-4.
- Chia dev/test **theo seed**; biến thể cùng một bản gốc cùng split. Tập test chỉ chạy một lần, sau khi khoá cấu hình (commit có tag).

## Nhãn

Nhãn theo `label-guide.md`. Giai đoạn A (đề xuất D-134): frontier AI, hai rater khác họ, rater thứ ba phân xử; một thành viên gán mù khoảng 15% mẫu phân tầng. **Nhãn AI không thay chuyên gia**: kết luận RP-2 chờ DE chấm mù (Giai đoạn B).

Bản tạm hiện có: nhãn lấy từ panel bậc `mid` chạy bằng chính prompt `judge-v2` (`eval-batch --tier=mid`). Cách này **không độc lập** với judge (cùng prompt, cùng họ model); chỉ dùng để thử pipeline, không dùng làm nhãn trong chương 7.

## Dữ liệu đã lưu

Dữ liệu thô của pilot 3–4/12/2026 (snapshot, kết quả từng lần chấm, nhật ký AI-4, mẫu nhãn cho DE) nằm ở `data/2026-12-04_l3m2/`, đọc `README.md` ở đó để đo lại khi có nhãn DE.

## Cách chạy

```sh
# 1. snapshot từ từng kịch bản (fake để thử đường chạy; live tốn tiền, cần apps/api/.env)
pnpm exec nx run @datn/api:ai-lab -- --mode=live --play=ai5-eval --fixture=lam-tot --out=<thư mục>/snap --budget=0.25
# 2. chấm lặp 3 lần
pnpm exec nx run @datn/api:ai-lab -- --mode=live --play=eval-batch --cases=<thư mục>/snap --repeat=3 --tier=small --out=<thư mục>/run --budget=2
# 3. tính thước đo
python3 reports/master/evaluation/analyze.py --pred <thư mục>/run/predictions.jsonl --calls <thư mục>/run/calls.jsonl --labels <labels.jsonl> --out <thư mục>/results.json
python3 reports/master/evaluation/analyze.py --self-test
```

`--mode=fake` chỉ kiểm đường chạy: mức do model giả sinh, mọi con số in ra không nói gì về chất lượng.

## Ghi lại cho mỗi lần chạy

Commit code, hash `manifest.json`, phiên bản prompt (`judge-v2`, `narrator.v3`), model và bậc từng ghế (có trong `predictions.jsonl`), số lần lặp, trần chi phí, lượt không chấm được. Chi phí và độ trễ lấy từ `calls.jsonl`; độ trễ đo từ máy chạy lab, ghi nơi chạy.

## Chưa làm (cố ý)

Bảng eval trong Prisma, ghi `usage_cost` cho narrator và checker của luồng ca làm, giao diện xem kết quả; rater độc lập khác họ (cần chọn model, giá và host ZDR); đo RP-1 (cần danh sách dữ kiện bắt buộc, 07 dòng 101) và luật R1–R4 trên 180 lượt có kịch bản.
