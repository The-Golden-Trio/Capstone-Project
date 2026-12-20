# Kế hoạch sửa báo cáo Chương 4–5 (20/12/2026)

Trạng thái: **đã duyệt và đã sửa trong `report.md` ngày 20/12**, trừ mục F (sơ đồ, để phase sau) và mục G (chờ nhóm chốt). Chỗ làm khác kế hoạch ghi ở mục I. Nguồn sửa: `reports/master/report.md`. Số dòng theo bản trên nhánh `docs/report-ch1-3-rut-gon`.

## A. Tài liệu tham khảo: 190 → 146

Chương 4–5 đang trích 94 nguồn, 76 nguồn chỉ dùng ở hai chương này. Bỏ 44 nguồn; đã kiểm bằng script là không chương nào khác trích chúng.

| Nhóm bỏ | Số | Mã | Lý do |
|---|---|---|---|
| Trang chủ của công nghệ **không chọn** | 24 | 140–150, 152, 153, 155–160, 162, 164, 165, 168, 169 | Chỉ để "có link", không đỡ luận điểm nào. Tên công nghệ vẫn giữ trong bảng so sánh |
| Trang giới thiệu của công nghệ **đã chọn** | 15 | 106, 107, 109, 112, 113, 114, 116–119, 123, 124, 129, 161, 163 | Mô tả tính năng hiển nhiên. 163 thay bằng 177 (tài liệu ZDR của OpenRouter) |
| Nguồn yếu | 5 | 68, 105, 131, 132, 133 | Báo, khảo sát độ phổ biến, bình luận luật khi đã trích thẳng văn bản luật |

Giữ: luật và chính sách (67, 69, 71, 72, 130, 176, 178–182), bảo mật (126–128), kiến trúc (121, 134–136), nghiên cứu (21, 31, 42, 52, 70, 88, 91, 92, 94, 99, 101, 103), ràng buộc kỹ thuật quyết định lựa chọn (110, 111, 115, 120, 122, 125, 151, 154, 166, 167, 170–172, 177), công cụ đánh giá (100), giá (104), tải (108, 138), AI-native (102).

Trích sai chỗ:

- L818: câu về fine-tuning trích [91][92], hai bài không nói về fine-tuning. Bỏ ở câu này, giữ ở L827.
- L819: "a fine-tuned scoring model [96]". Abstract của [96] chỉ dùng prompt, không fine-tune. Bỏ ở đây (Appendix vẫn dùng).
- L819: [88] "only weakly". Abstract ghi AUC trung bình 0,668 cho model tốt nhất. Ghi con số thay cho nhận định.
- OP-5 nhắc luật AI nhưng không trích: thêm [178][179].

Xoá xong thì đánh số lại toàn văn bằng script, gồm cả `\cite{rN}`, rồi đối chiếu từng trích dẫn trước/sau.

## B. Ba bậc model Google

| Bậc | Hiện tại trong báo cáo | Sau khi sửa | Giá vào / ra (USD / 1M token) |
|---|---|---|---|
| Cheaper | gemini-3.5-flash-lite | **gemini-4-hydrogen** | 1,50 / 7,50 |
| Middle | gemini-4-neon | gemini-4-neon | 3 / 15 |
| Stronger | gemini-4-carbon | gemini-4-carbon | 4 / 20 |

Nguồn giá: <https://aistudio.google.com/docs/pricing>, <https://aistudio.google.com/docs/models>, đọc 20/12.

1. **Cấu hình đề xuất** (§5.2.3, bảng bậc §7.3.2): đổi sang Hydrogen. Trần giá của bậc rẻ đổi từ 0,30 / 2,50 thành 1,50 / 7,50, vẫn dưới sàn 2 / 10. Viết lại tiêu chí "vị trí" vì Google mô tả Hydrogen cho việc hằng ngày, đang trùng định nghĩa bậc giữa.
2. **Số liệu pilot** (§7.3.4): giữ nguyên tên gemini-3.5-flash-lite, vì đó là model đã đo. Thêm câu: ghế rẻ của Google đã đổi sang Hydrogen sau pilot và chưa đo. Không đổi nhãn số liệu cũ thành Hydrogen.
3. **Chi phí §5.3.6** (tính lại với 3 lượt chấm mỗi ghế, suy ra từ số trong báo cáo): 0,054 USD của bậc giữa là giá tính theo Gemini 3.8 Flash cũ; với Neon khoảng 0,078. Bậc rẻ với Hydrogen khoảng 0,022 thay vì 0,010. Câu "gấp khoảng ba lần ước tính" ở §7.3.4 thành khoảng hai lần.
4. Ô SEA-HELM của Hydrogen: kiểm bảng xếp hạng rồi mới điền; không có thì ghi "no score yet".
5. **Hub:** thêm một dòng quyết định mới, vì D-149 và D-153 (✅) còn ghi Gemini 3.8 Flash, D-136 (💡) ghi Carbon ở bậc giữa.
6. **Không làm trong đợt này:** code `models.ts` (đang để Carbon ở bậc giữa, Neon ở bậc cao). Pilot đo Neon trung vị 54 s mỗi lượt, vượt giới hạn 30 s của sản phẩm, nên đổi code phải đi cùng chỉnh giới hạn. Đo Hydrogen bằng model thật cũng tách riêng vì tốn tiền.

## C. Lỗi nội dung Chương 4

| Chỗ | Vấn đề | Sửa |
|---|---|---|
| UR-E19, FR-16 | "bonus points" trái D-135 | Điểm soft skill cố định và điểm thân, tốn một buổi và sức khoẻ, không chấm bằng AI |
| UR-D09, FR-24 | Đáp án mẫu có điểm dễ hiểu là đưa cho judge, trái D-91 | Ghi rõ dùng để đánh giá, không đưa cho judge |
| §4.1.2 | Cộng điểm và mở cấp đọc như đã chạy | Thêm câu: đây là thiết kế; prototype chưa tính điểm số và chưa cộng (khớp Ch.6, L2) |
| §4.1.2 | Chơi lại "at no cost in coins" | Thêm: buff và đồ hồi sức vẫn mua bằng ví (D-139) |
| §4.4.1 | Gợi ý nghề (D-111) và lớp đời sống không có FR | Thêm một câu nêu khoảng trống, chờ nhóm; không tự đặt FR mới |
| FR-07 | Lý do hoãn chưa đủ nguồn | Ghi D-124 và vấn đề mở A27 |
| FR-12 ↔ FR-22, DR-04, FR-35, UR-D01 | Còn chữ của luồng activity; FR-22 không nhắc canon event | Đổi sang node, canon event, checklist; giữ nguyên ID |
| UR-E07 | "small cost to my best possible score" là cách nói trước D-86 | "counts for less as evidence" |
| §4.1.1, §4.2.1, RP-2, §4.2.3 | Dẫn lại Ch.1–2 mạnh hơn bản Ch.1–2 đã rút gọn | Hạ giọng: "dominated", "most associated", "among the strongest", "systematically optimistic" |
| Chung | "tier" vừa là bậc kỹ năng vừa là bậc model; "effectiveness key" chưa định nghĩa | Thống nhất "skill tier" và "model tier"; định nghĩa một lần |

## D. Lỗi nội dung Chương 5

| Chỗ | Vấn đề | Sửa |
|---|---|---|
| L780, Appendix 3 L4048 | Nói mỗi hành tinh SVG là phần tử focus được. Code để cả bản đồ là một `role="application"` và hướng người dùng bàn phím sang danh sách | Chế độ danh sách là bản tương đương hiện có; từng hành tinh focus được là mục tiêu |
| L806 | Ghi Nghị định 333/2026 hiệu lực từ 1/7/2026 | Luật An ninh mạng từ 1/7, Nghị định từ 19/8/2026 |
| §5.3.2, §5.3.7 | FR-42 và AD-05c: admin lưu cấu hình model; §5.3.7: cấu hình lấy từ deployment; SITE-04 không có màn này | Ghi rõ: FR-42 là đích, hiện đặt qua deployment, chưa có màn và API |
| §5.3.4 | "API and worker load the same modules" trái `worker.module.ts` và nhãn CL-00 | Cùng codebase, mỗi process nạp module nó cần |
| §5.3.7 | Mã lỗi 409 viết như hợp đồng, nhưng `compact/openapi.yaml` chưa khai báo 409 | Ghi là hành vi prototype, chưa đưa vào hợp đồng |
| L1179 | Bảng ●/◐/○ không có chú giải; Appendix 3 L3517 trỏ về §3.3.2, nay không còn chú giải đó | Đặt chú giải ngay dưới bảng, sửa câu trỏ |
| L831, L838 | Giá DeepSeek trong code ghi `verified: false`, nguồn mâu thuẫn; ngày đọc giá lệch giữa các chỗ | Đánh dấu giá chưa xác minh; thống nhất ngày |
| L821 | "strict on the judges' providers" | Nói theo từng hãng như bảng model |
| L922 | Phép tính 5.000 người đồng thời khó theo dõi | Viết rõ "twenty peak hours per week" |
| Chung | e-mail/email, judgement/judgment | Thống nhất "email", "judgment"; giải thích SEA-HELM lần đầu |

Rút lại sau khi kiểm lần hai: câu §5.3.7 "re-run has no operation in either" là **đúng** (nói về hợp đồng hiện hành và prototype); chỉ hợp đồng cũ 11/11 có route này.

## E. Rút gọn: khoảng 29.800 → 25.500 từ (ước lượng)

| Mục | Từ hiện tại | Cách rút |
|---|---|---|
| 4.1.2 | 1.509 | Gộp hai đoạn dài về tính điểm và lớp đời sống; chi tiết số để Ch.5 và Appendix |
| 4.2.1–4.2.3 | 2.641 | Bỏ phần lặp Ch.2; giữ cấu trúc Problem / Approach |
| 4.5, 5.4 | 735 | Bỏ liệt kê số lượng, giữ ý chính và bảng coverage |
| 5.2.1, 5.2.2 | 2.428 | Giữ bảng so sánh (cô yêu cầu); đoạn Decision chỉ giữ ý bảng chưa có |
| 5.2.3 ↔ 5.3.6 | 5.290 | Hai mục cùng giới thiệu AI-1…AI-5, failover, guard model: 5.2.3 chỉ chọn gì và vì sao, 5.3.6 chạy thế nào |
| 5.3.1 ↔ 5.3.6, 5.3.8 | – | Retry, recovery, waiting state nói một lần rồi trỏ |
| 5.3.10 | 2.070 | Bỏ phần lặp 4.1.4 và 5.3.1; giữ bảng nghĩa vụ và điều kiện |

Không cắt: ID, bảng yêu cầu, số liệu, giới hạn đã nêu, bảng so sánh công nghệ.

## F. Sơ đồ: để phase sau

1. SITE-04: thiếu màn cấu hình model (FR-42, AD-05c).
2. CL-00: `AiModule` ghi chỉ chạy ở `api`, trong khi module chạy ở worker dùng nó.
3. SM-01: chưa có chuyển trạng thái rút màn khi sửa seed (BR-14, A33(8)); cần nhóm chốt luật trước.
4. ERD: `LIFE_MILESTONE` có trước D-136; chưa có entity cho văn bản chân dung (DR-12).
5. SD-03, SD-05 chờ vẽ lại (A28).

## G. Chờ nhóm chốt, không tự sửa

- FR-04, DR-12: chân dung và chỉ số xã hội (A33(9)).
- BR-14 hay SM-01 đúng (A33(8)).
- Có thêm FR cho gợi ý nghề và lớp đời sống không.

## H. Thứ tự làm và kiểm

1. Sửa nội dung C, D. 2. Bậc Google B. 3. Rút gọn E. 4. Bỏ nguồn và đánh số lại A. 5. Sinh lại `.tex`, build PDF.
6. Kiểm: mọi ID trước/sau còn đủ, số liệu không đổi ngoài phần B, trích dẫn trỏ đúng nguồn, không có `undefined` hay `Missing character`. 7. Soạn commit để người dùng tự ký.

## I. Kết quả và chỗ làm khác kế hoạch (20/12)

- **Rút gọn được ít hơn ước lượng:** Chương 4–5 từ khoảng 29.800 còn khoảng 28.200 từ. Bảng chiếm khoảng 9.000 từ và được giữ nguyên; phần văn xuôi còn lại chủ yếu là quyết định, giới hạn đã nêu và điều kiện pháp lý, cắt tiếp sẽ mất ý.
- **[88]:** không đưa số AUC vào thân bài như kế hoạch, chỉ ghi độ tự tin của một judge tách đúng/sai yếu. Số trong phụ lục 3 giữ nguyên.
- **FR-22, FR-35:** giữ "allowed task types" vì dạng trả lời còn chờ ở 07 A28.
- **SEA-HELM:** bảng xếp hạng (bản 24/11) đã có Gemini 4 Hydrogen 80,72 và Carbon 80,27; Neon chưa có. Báo cáo trước đó ghi Carbon chưa có điểm.
- **Giá judge bậc rẻ tăng:** ước lượng một lượt chơi 0,022 USD với Hydrogen, so với 0,010 USD với `gemini-3.5-flash-lite`; bậc giữa 0,078 USD với Neon, so với 0,054 USD.
- **Còn lại cho code:** `models.ts` chưa theo D-154; Hydrogen chưa đo trong pilot.
