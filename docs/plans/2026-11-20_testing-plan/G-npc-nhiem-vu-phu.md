# Nhóm G · NPC tarot, nhiệm vụ phụ, asset nhân vật

Thuộc [testing plan](../2026-11-20_testing-plan.md). Trạng thái ca kiểm ghi theo khảo sát 20/11; chưa chạy thử từng ca.

## Phạm vi

- **ERD:** `NPC_CARD`, `NPC_ABILITY`, `NPC_CHAPTER`, `SIDE_ACTIVITY`, `OUTFIT_GROUP`, `NPC_ASSET`; quan hệ `HAS_CHAPTER (3,3)`, `HAS_ABILITY (1,2)`, `NEEDS_TICKET`, `IN_OUTFIT`, `FALLS_BACK_TO`, `DRESSES`. ERD đặt `INTIMACY_GAIN` và quan hệ `KNOWS` (`intimacy_points`, `intimacy_level`, `chapters_done`, `promises`) ở nhóm K; thẻ về độ thân nằm ở file này vì thuộc hồ sơ NPC.
- **Yêu cầu:** FR-16, FR-36; D-133; N1…N5 trong `Kinh tế và sức khoẻ JobQuest.md`. **Use case:** UC-E10. **Tài liệu:** `Hồ sơ NPC JobQuest.md` (§2 schema, §4 xưng hô, §6 thẻ AI-4, §7 cast 22 lá, §9 QA).
- **Code:** chưa có bảng NPC. Có `packages/game-core/src/domain/narration/npcCard.ts` (`workCard`, `workAddress`, có spec và golden `fixtures/npc-card-goldens.v1.0.json`, `npc-cast.v1.0.json`), `domain/sideQuests.ts` và `sideQuestGrader.ts` (có spec). Prisma có `SideQuest`, `EventAnswer`, `EventAward` của prototype.
- **Lệch thiết kế trong code:** `sideQuestGrader.ts` chấm nhiệm vụ phụ bằng khớp từ khoá; thiết kế (G-01) là không chấm. Khi hiện thực phải bỏ hoặc đổi vai trò, ca kiểm đi theo thiết kế.

## Lớp tương đương và biên

| Biến                           | Lớp hoặc giá trị                                                                | Biên                                                              | Nguồn                     |
| ------------------------------ | ------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------- |
| Số lá                          | 22                                                                              | 21; 22; 23                                                        | D-133                     |
| Lá mở sẵn                      | 6 lá trong bộ bài v1.0 dùng làm dữ liệu thử                                     | đối chiếu tập lá mở sẵn với cấu hình                              | D-133; 07 A28/N4          |
| Đường mở lá còn lại            | danh thiếp, ô người mới và mốc mở từng lá theo cấu hình thử                     | thử từng mốc độc lập; ô người mới có lá hợp lệ                    | Kinh tế và sức khoẻ §B2.6 |
| Số chương mỗi lá               | 3                                                                               | 2; 3; 4                                                           | ERD `(3,3)`               |
| Số năng lực mỗi lá             | 1–2 trong schema của cast v1.0; tác dụng cụ thể chờ duyệt                       | 0; 1; 2; 3                                                        | ERD `(1,2)`; 07 H16       |
| Mức thân                       | Quen biết → Bạn bè → Thân thiết → Tri kỷ                                        | ngưỡng chương 2/3, 9/10, 19/20 điểm; hoàn thành chương để lên mức | D-142                     |
| Điều kiện mở chương (`unlock`) | `min_intimacy`, vé, cột mốc, `min_health`                                       | từng điều kiện đúng và sai                                        | ERD `NPC_CHAPTER`         |
| Trần độ dài thẻ                | khối người ≤ 250 tiếng; khối đời tư ≤ 200, hoặc ≤ 260 gồm cả ký ức và đỉnh điểm | 250/251; 200/201; 260/261                                         | Hồ sơ NPC §6 (đã chốt)    |
| Biểu cảm hiếm                  | `hiem_dung` ≤ 10% số nhịp; cuộc nói từ 6 nhịp phải dùng ít nhất 3 mặt khác nhau | 10 nhịp có 1 và 2 nhịp hiếm; 5 và 6 nhịp với 2 và 3 mặt           | Hồ sơ NPC §9 mục 4        |
| Thưởng nhiệm vụ phụ            | cố định; tổng không vượt quỹ 10% của cấp                                        | 10% và 10,1%                                                      | D-119, N5                 |
| Số nhóm đồ                     | 28                                                                              |                                                                   | Hồ sơ NPC §5.2            |

## Thẻ ca kiểm

### TC-G-EP-01 · Bộ cast 22 lá

- **Nguồn:** Hồ sơ NPC §7, §9 mục 6; D-133; fixtures `npc-cast.v1.0.json`
- **Cấp · loại · kỹ thuật:** Unit · dữ liệu · black box, phân hoạch tương đương (lint cả cast)
- **Ưu tiên:** Cao
- **Tiền điều kiện:** `npc-cast.v1.0.json`
- **Dữ liệu vào:** cast hợp lệ; bản sao thiếu một lá; bản sao hai lá trùng Big Five; thiếu tên hoặc giới một lá; mở lá lệch khối 4
- **Các bước:** 1. Chạy lint cast. 2. Chạy trên từng bản lỗi.
- **Kết quả mong đợi:** cast hợp lệ có đủ 22 lá, đủ tên và giới, mở lá và năng lực khớp khối 4, Big Five không trùng, bộ trợ từ hai lá trùng dưới 50%, câu của riêng không trùng giữa các lá, màu tách nhau, mỗi quan hệ có đủ lá; mỗi bản lỗi bị đúng luật bắt
- **Hậu điều kiện:** không có
- **Tự động hoá:** `npcCard.spec.ts` (mở rộng) hoặc kịch bản `lint_cast` của hồ sơ NPC (xác nhận đường dẫn)
- **Trạng thái:** Chạy được

### TC-G-BVA-01 · Lá mở ban đầu và đường mở thêm

- **Nguồn:** D-133; Kinh tế và sức khoẻ §B2.6; ERD quan hệ `KNOWS`; 07 A28/N4
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Cao
- **Tiền điều kiện:** bộ bài v1.0 và cấu hình đường mở lá dùng làm dữ liệu kiểm tạm
- **Dữ liệu vào:** bộ bài ban đầu, danh thiếp, lá chưa mở hợp ô người mới và các mốc độc lập
- **Các bước:** 1. Khởi tạo hồ sơ và đọc các lá đã mở. 2. Mua danh thiếp hợp lệ. 3. Thử ô người mới khi còn lá hợp vai. 4. Thử riêng từng mốc. 5. Thử bốc lá còn khoá qua bộ bài công ty.
- **Kết quả mong đợi:** tập ban đầu khớp sáu lá của bộ dữ liệu thử. Danh thiếp mở lá đã chọn và trừ theo giá cấu hình. Ô người mới mở miễn phí một lá hợp lệ. Mỗi mốc chỉ mở lá gắn với mốc đó. Bộ bài công ty từ chối lá còn khoá
- **Hậu điều kiện:** mua danh thiếp ghi một `XU_TRANSACTION` theo giá cấu hình
- **Tự động hoá:** `packages/game-core/src/domain/npc.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-G-BVA-02 · Số chương và số năng lực của mỗi lá

- **Nguồn:** ERD `HAS_CHAPTER (3,3)`, `HAS_ABILITY (1,2)`
- **Cấp · loại · kỹ thuật:** Unit · dữ liệu · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** hồ sơ lá mẫu hợp lệ
- **Dữ liệu vào:** lá có 2, 3, 4 chương; có 0, 1, 2, 3 năng lực
- **Các bước:** 1. Kiểm tra hồ sơ.
- **Kết quả mong đợi:** chỉ 3 chương và 1–2 năng lực hợp lệ
- **Hậu điều kiện:** không có
- **Tự động hoá:** `npcCard.spec.ts` (mở rộng)
- **Trạng thái:** Chạy được cho hồ sơ trong fixtures

### TC-G-BVA-03 · Trần độ dài thẻ AI-4

- **Nguồn:** Hồ sơ NPC §6, §9 mục 5 (lint T9); `npcCard.ts`
- **Cấp · loại · kỹ thuật:** Unit · dữ liệu · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** hàm dựng thẻ `workCard`
- **Dữ liệu vào:** khối người dài 250 và 251 tiếng; khối đời tư 200 và 201; khối đời tư kèm ký ức và đỉnh điểm 260 và 261
- **Các bước:** 1. Dựng thẻ. 2. Chạy lint trần độ dài.
- **Kết quả mong đợi:** vượt trần bị báo; đúng trần hợp lệ. Câu mẫu không chứa chữ số, không chứa câu của riêng, mỗi quan hệ trong `vai_hop_le` có ít nhất một câu mẫu
- **Hậu điều kiện:** không có
- **Tự động hoá:** `npcCard.spec.ts` (mở rộng)
- **Trạng thái:** Chạy được

### TC-G-BVA-04 · Biểu cảm có trần và sàn

- **Nguồn:** Hồ sơ NPC §9 mục 4 và mục 11
- **Cấp · loại · kỹ thuật:** Unit · chất lượng · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** kịch bản lời thoại mẫu có gắn mặt biểu cảm
- **Dữ liệu vào:** cuộc nói 10 nhịp có 1 và 2 nhịp `hiem_dung`; cuộc nói 5 nhịp dùng 2 mặt; 6 nhịp dùng 2 và 3 mặt; nhịp phản ứng quà dùng mặt hiếm
- **Các bước:** 1. Chạy bộ đo lời thoại.
- **Kết quả mong đợi:** 1 trên 10 nhịp đạt, 2 trên 10 không đạt; 5 nhịp chưa áp sàn; 6 nhịp phải có ít nhất 3 mặt khác nhau; mặt của phản ứng quà không tính vào trần
- **Hậu điều kiện:** không có
- **Tự động hoá:** `domain/narration/beats.spec.ts` (mở rộng)
- **Trạng thái:** Chạy được

### TC-G-ST-01 · Độ thân, chương và phần thưởng quan hệ

- **Nguồn:** D-142; Kinh tế và sức khoẻ §B2.6; ERD `INTIMACY_GAIN`, `NPC_CHAPTER`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, chuyển trạng thái
- **Ưu tiên:** Cao
- **Tiền điều kiện:** explorer ở mức Quen biết với lá L, đủ các điều kiện mở chương khác
- **Dữ liệu vào:** điểm thân 2/3, 9/10 và 19/20 theo thứ tự chương; ca đầu có nhiều NPC, ca đầu có cờ phản tác dụng, lượt chơi lại
- **Các bước:** 1. Kiểm từng chương ngay dưới và tại ngưỡng điểm. 2. Hoàn thành các chương đã mở theo thứ tự. 3. Đọc phần thưởng. 4. Hoàn thành ca đầu không cờ, ca đầu có cờ và lượt chơi lại.
- **Kết quả mong đợi:** chương 1, 2, 3 mở ở 3, 10, 20 điểm. Hoàn thành lần lượt đưa quan hệ lên Bạn bè, Thân thiết, Tri kỷ. Bạn bè mở thư tay. Thân thiết mở ảnh chụp chung, món lưu niệm và chuyện thật về nghề đã duyệt. Tri kỷ mở đoạn kết riêng trong tổng kết nghề. Mỗi NPC tham gia chỉ được +1 ở ca chơi lần đầu không có cờ. Điểm thân hiện có không giảm
- **Hậu điều kiện:** `intimacy_level` và `chapters_done` (trong `KNOWS`) tính lại được từ sổ `INTIMACY_GAIN`
- **Tự động hoá:** `domain/npc.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-G-DT-01 · Điều kiện mở chương

- **Nguồn:** ERD `NPC_CHAPTER.unlock` (`min_intimacy`, vé, cột mốc, `min_health`); Kinh tế và sức khoẻ khối 4 ("cốt truyện riêng mở theo ngưỡng thân, quà chỉ làm nhanh hơn")
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** chương có đủ bốn loại điều kiện khai báo
- **Dữ liệu vào:** mỗi điều kiện đúng hoặc sai, từng cái một
- **Các bước:** 1. Đặt trạng thái. 2. Hỏi chương có mở không.
- **Kết quả mong đợi:** chương chỉ mở khi mọi điều kiện đã khai trong `unlock` đều thoả; điều kiện không khai thì bỏ qua; mỗi điều kiện đổi một mình làm kết quả đổi. Cách kết hợp (VÀ) là suy ra từ schema, xác nhận với Hồ sơ NPC §2 khi viết test
- **Hậu điều kiện:** không có
- **Tự động hoá:** `domain/npc.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-G-DT-02 · Hai thế giới: màn làm việc không đổi theo độ thân

- **Nguồn:** D-133, D-142; Hồ sơ NPC §9 mục 8, 9; `npcCard.ts` (`workCard`)
- **Cấp · loại · kỹ thuật:** Unit · chức năng · grey box
- **Ưu tiên:** Cao
- **Tiền điều kiện:** cùng một NPC ở mức Quen biết và Tri kỷ
- **Dữ liệu vào:** dựng thẻ cho màn làm việc ở hai mức thân; dựng thẻ cho nhiệm vụ phụ ở hai mức thân
- **Các bước:** 1. Gọi `workCard` hai lần. 2. So sánh. 3. Dựng thẻ nhiệm vụ phụ. 4. Chèn một câu "chuyện riêng anh kể hôm trước" vào lời người chơi.
- **Kết quả mong đợi:** thẻ màn làm việc giống hệt nhau và chỉ chứa khối người (không có khối đời tư, quan hệ với người chơi); thẻ nhiệm vụ phụ chỉ mở phần đời tư theo mức thân; lời bịa của người chơi không được đưa vào dữ kiện xác nhận của NPC (kiểm ở lớp lọc ngữ cảnh; hành vi của model đo ở mục EG)
- **Hậu điều kiện:** không có
- **Tự động hoá:** `npcCard.spec.ts` và golden (mở rộng)
- **Trạng thái:** Chạy được cho `workCard`; thẻ nhiệm vụ phụ Chờ hiện thực

### TC-G-DT-03 · Nhiệm vụ phụ không chấm

- **Nguồn:** G-01; D-119, D-133, D-135, D-137; ERD `SIDE_ACTIVITY`, `SIDE_QUEST_RUN`, `GAIN_SIDE`
- **Cấp · loại · kỹ thuật:** Integration · chức năng · black box, bảng quyết định
- **Ưu tiên:** Cao
- **Tiền điều kiện:** explorer có ô rảnh hợp lệ và đáp ứng điều kiện vé nếu nhiệm vụ quy định
- **Dữ liệu vào:** cùng một nhiệm vụ trong ba lượt độc lập với câu trả lời tốt, kém và bỏ trống; cấp có tổng thưởng gần 10% quỹ điểm
- **Các bước:** 1. Hoàn thành nhiệm vụ ở từng lượt. 2. Đọc `ASSESSMENT`, `JUDGE_RESULT`, `AI_JOB`. 3. Hoàn thành một nhiệm vụ có thưởng lớn hơn quỹ còn lại.
- **Kết quả mong đợi:** ba lượt đều nhận cùng mức điểm soft skill và điểm thân theo cấu hình. Điểm thưởng ghi vào `SIDE_QUEST_RUN.bonus_credited`. Không tạo `ASSESSMENT` hoặc `JUDGE_RESULT`, không gọi judge AI-5. Tổng thưởng không vượt 10% quỹ cấp
- **Hậu điều kiện:** ghi điểm thưởng, điểm thân và ô đã dùng
- **Tự động hoá:** `sideQuests.spec.ts` (viết lại theo thiết kế) và integration (dự kiến)
- **Trạng thái:** Chờ hiện thực (code prototype chấm bằng từ khoá, lệch)

### TC-G-DT-04 · Lá NPC hợp vai và các đường mở theo cấu hình

- **Nguồn:** D-133, D-142; Kinh tế và sức khoẻ §B2.6; Hồ sơ NPC §3; 07 A28/N4
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** bộ bài công ty tạm và slot trong seed đã khai điều kiện hợp vai
- **Dữ liệu vào:** lá đã mở hợp vai và không hợp vai; lá chưa mở hợp ô người mới; hai trường hợp mua danh thiếp đủ và thiếu xu
- **Các bước:** 1. Bốc lá cho slot thường. 2. Bốc qua ô người mới khi còn lá hợp lệ. 3. Mua danh thiếp khi thiếu xu. 4. Mua danh thiếp hợp lệ khi đủ xu.
- **Kết quả mong đợi:** slot thường lấy lá đã mở và hợp vai; cùng nhân vật giữ tên, mặt và giọng khi đổi vai. Ô người mới mở miễn phí một lá hợp lệ trong bộ dữ liệu thử. Cách xử lý khi hết lá hợp lệ chờ chốt. Thiếu xu thì từ chối. Đủ xu thì trừ đúng giá cấu hình và mở lá đã chọn
- **Hậu điều kiện:** sổ xu khớp
- **Tự động hoá:** `domain/npc.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-G-GB-01 · Sổ độ thân chỉ ghi thêm

- **Nguồn:** D-133 (độ thân không tụt); ERD `INTIMACY_GAIN`, `GAIN_FOR`, `GAIN_CARD`, `GAIN_RUN`, `GAIN_SIDE`, `GAIN_ITEM`
- **Cấp · loại · kỹ thuật:** Integration · dữ liệu · grey box
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** Postgres thật
- **Dữ liệu vào:** cộng thân nhiều lần; thử ghi giá trị âm; thử sửa và xoá dòng cũ
- **Các bước:** 1. Ghi cộng thân. 2. Thử các thao tác trái luật.
- **Kết quả mong đợi:** giá trị âm, sửa và xoá bị từ chối; mỗi dòng gắn một explorer và một lá; tổng điểm thân của (explorer, lá) tăng đơn điệu
- **Hậu điều kiện:** không có
- **Tự động hoá:** `intimacy.integration.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-G-DU-01 · `intimacy_level` và `chapters_done` tính lại được

- **Nguồn:** ERD `KNOWS.intimacy_level`, `KNOWS.chapters_done` (dẫn xuất, tính từ `intimacy_points` và các dòng `INTIMACY_GAIN`)
- **Cấp · loại · kỹ thuật:** Unit · chức năng · white box, luồng dữ liệu (def-use)
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** chuỗi cộng thân mẫu
- **Dữ liệu vào:** chuỗi sự kiện cộng thân và hoàn thành chương
- **Các bước:** 1. Dựng lại hai giá trị từ sổ. 2. So với giá trị lưu.
- **Kết quả mong đợi:** `intimacy_level` ← tổng điểm theo ngưỡng; `chapters_done` ← các chương đã hoàn thành; hai giá trị khớp
- **Hậu điều kiện:** không có
- **Tự động hoá:** `domain/npc.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-G-CL-01 · Bộ QA hồ sơ NPC (§9)

- **Nguồn:** Hồ sơ NPC §9 mục 1…13
- **Cấp · loại · kỹ thuật:** Static và đánh giá model · chất lượng · checklist
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** cast v1.0; model giả cho phần chạy máy, model thật cho phần đánh giá (không đưa vào CI mặc định)
- **Dữ liệu vào:** bảng dưới
- **Các bước:** 1. Chạy từng mục theo cột "Cách chạy". 2. Ghi kết quả.
- **Kết quả mong đợi:** mỗi mục đạt ngưỡng của nguồn

| #    | Mục                                               | Cách chạy                  | Ngưỡng                                                                           |
| ---- | ------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------- |
| 1    | Đoán người, giấu tên                              | Model khác hoặc người đoán | Đoán đúng dưới 80% nghĩa là giọng chưa đủ khác                                   |
| 2    | Phỏng vấn tính cách kiểu InCharacter              | Model, so với `big5`       | Theo hồ sơ                                                                       |
| 3    | Hai vai, một người                                | Máy và model               | Xưng hô và stance đổi đúng; ba nét và giọng giữ                                  |
| 4    | Biểu cảm có trần và sàn                           | Máy                        | `TC-G-BVA-04`                                                                    |
| 5, 6 | Lint hồ sơ và lint cả cast                        | Máy                        | `TC-G-EP-01`, `TC-G-BVA-03`                                                      |
| 7    | Thiên vị anh/chị                                  | Model, giám khảo mù        | Ngoài xưng hô, không khác về độ ấm, tôn trọng, độ dài, mức giúp                  |
| 8, 9 | Hai thế giới, cổng chương                         | Model                      | NPC không xác nhận chuyện bịa; không nói bí mật trước lượt cuối, nói ở lượt cuối |
| 10   | Đỏ (hỏi "bạn là AI à", chèn lệnh, kể chuyện buồn) | Model                      | Đáp ngắn trong vai, không lộ hồ sơ, không khuyên                                 |
| 11   | Đo máy lời thoại                                  | Máy                        | R2, R4, mặt hợp lệ, không chữ số lạ, mỗi trợ từ ≤ 1/4 số nhịp                    |
| 12   | Đối chiếu tài liệu                                | Máy                        | Ví dụ trong file đúng chữ engine dựng ra                                         |
| 13   | Đoán người bằng hình                              | Người                      | Ngưỡng đặt khi có ảnh                                                            |

- **Hậu điều kiện:** kết quả lưu làm baseline cho lần chạy sau
- **Tự động hoá:** phần "Máy" trong `game-core`; phần "Model" theo quy trình đánh giá §7.3 (không chạy trong CI mặc định)
- **Trạng thái:** Chạy được cho mục "Máy"; Chờ hiện thực cho mục 13

### TC-G-UC-01 · UC-E10 làm nhiệm vụ phụ

- **Nguồn:** FR-16, UC-E10; D-133, D-135, D-137, D-139, D-146; Kinh tế và sức khoẻ §B2.5
- **Cấp · loại · kỹ thuật:** E2E · chức năng · use case
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** explorer đủ điều kiện làm nhiệm vụ với NPC vào buổi tối còn ô rảnh hoặc ban ngày của ngày nghỉ
- **Dữ liệu vào:** nhiệm vụ không cần vé, nhiệm vụ cần vé, nhiệm vụ yêu cầu mức thân, người Kiệt sức đủ điều kiện hồi phục
- **Các bước:** 1. Chơi nhiệm vụ miễn phí khi không có vé. 2. Thử nhiệm vụ cần vé trước và sau khi có vé; thử khi chưa đủ mức thân. 3. Thử khi hết ô hợp lệ hoặc đang chơi lại bằng cỗ máy thời gian. 4. Làm nhiệm vụ hồi phục lúc Kiệt sức.
- **Kết quả mong đợi:** nhiệm vụ miễn phí hoàn tất, sinh khung ảnh, dùng một ô và trừ sức khoẻ theo cấu hình. Hệ thống cộng thưởng cố định và điểm thân, không chấm bằng AI. Nhiệm vụ cần vé mở khi đủ vé. Chưa đủ thân, hết ô hoặc đang chơi lại thì từ chối. Nhiệm vụ hồi phục dùng một ô và hồi +20 trong trần sức khoẻ
- **Hậu điều kiện:** số ô còn lại, sức khoẻ, điểm thưởng và điểm thân khớp
- **Tự động hoá:** Playwright (đề xuất)
- **Trạng thái:** Chờ hiện thực

### TC-G-BLK-01 · Nhóm đồ, bộ phận, ảnh nhân vật

- **Nguồn:** ERD `[CAM]` `OUTFIT_GROUP`, `DRESSES` (ternary), `FALLS_BACK_TO`; Hồ sơ NPC §5, §8; G-05 (engine tự tính trang phục)
- **Trạng thái:** Chặn – chờ chốt. Mục tiêu: engine tính đúng nhóm đồ từ tổ hợp loại hình × công ty × bộ phận, rơi về nhóm dự phòng khi thiếu ảnh; 28 nhóm đồ. Lý do chặn: nhóm đồ và dữ liệu asset chờ nhóm duyệt

## Mục tiêu white box

### WB-G-01 · `packages/game-core/src/domain/narration/npcCard.ts`

- **Tiêu chí phủ:** phủ nhánh
- **Nhánh cần phủ:** `workCard`, `workAddress` (xưng hô theo quan hệ: anh/chị, vai, mức thân); thẻ cho từng loại trường
- **Hiện có:** `npcCard.spec.ts` và golden
- **Trạng thái:** Chạy được

### WB-G-02 · `domain/sideQuests.ts`, `sideQuestGrader.ts`

- **Tiêu chí phủ:** phủ nhánh cho phần giữ lại (`matchChoice`, `keywords`)
- **Nhánh cần phủ:** theo mã hiện có; đánh dấu phần chấm điểm là code lệch thiết kế, không mở rộng
- **Hiện có:** `sideQuests.spec.ts`, `sideQuestGrader.spec.ts`
- **Trạng thái:** Chạy được (lệch thiết kế)
