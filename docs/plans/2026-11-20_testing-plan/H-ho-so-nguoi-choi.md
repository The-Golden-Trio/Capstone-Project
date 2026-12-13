# Nhóm H · Hồ sơ explorer (Get to know me, gợi ý nghề, hồ sơ cá nhân)

Thuộc [testing plan](../2026-11-20_testing-plan.md). Trạng thái ca kiểm ghi theo khảo sát 20/11; chưa chạy thử từng ca.

## Phạm vi

- **ERD:** `EXPLORER` (`address_form`, `stage`, `zodiac_sign`, `riasec_self`, `riasec_tried`), `GTKM_CARD`, `GTKM_ATTEMPT`, `GOAL_QUESTION`, `GOAL_OPTION`, `EXPLORER_GOAL`, `HOBBY`, `DISTRESS_TERM`, `ZODIAC_SIGN`, `ACHIEVEMENT`, `SUGGESTION_EVENT` (`scored_scenarios`); quan hệ `ANSWERS_CARD (18,18)`, `LIKES (0,5)`, `PROGRESSES (7,7)`, `BOOSTS (2,2)`, `SUGGESTS (0,9)`.
- **Yêu cầu:** FR-03, FR-04, FR-18; DR-12; D-108, D-111, D-125; NFR-07, NFR-08. **Use case:** UC-E03, UC-E04, UC-E19. **Diagram:** `AD-01b`, `SD-03`; class `CL-05` (ExplorerCareerAndLife). **Tài liệu:** `Hồ sơ JobQuest cơ chế game.md` khối C, D, E; `Gợi ý nghề cách tính.md`; `Hoàng đạo 12 cung.md`.
- **Code:** có quiz RIASEC và hồ sơ của prototype (`GameProfile`, `profile.service.ts` `submitQuiz`, `importLegacy`). `game-core/src/profile/` có `riasec.ts` (`combinedAxis`, `isFlatProfile`), `softSkills.ts`, `zodiac.ts` (có `profile.spec.ts`); `domain/fit.ts` (`cosine`, `rankRoles`, `adjacentRoles`, `applySignal`, có `fit.spec.ts`). Chưa có bảng GTKM, mục tiêu, thành tựu, `SUGGESTION_EVENT`. Web có màn demo và `quizDraft.ts`.

## Lớp tương đương và biên

| Biến               | Lớp hoặc giá trị                                                                        | Biên                                                | Nguồn                             |
| ------------------ | --------------------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------- |
| Thẻ GTKM           | 18 thẻ: 12 RIASEC (2 mỗi trục) và 6 thẻ vùng                                            | 17; 18; 19 thẻ                                      | Cơ chế game khối C; ERD `(18,18)` |
| Giá trị thẻ        | 1 Không thích, 2 Bình thường, 3 Thích                                                   | 0; 1; 3; 4                                          | Cơ chế game khối C                |
| Điểm trục RIASEC   | trung bình hai thẻ, trong [1, 3]                                                        | 1; 2; 3                                             | Cơ chế game khối B                |
| Hồ sơ phẳng        | ngưỡng độ phân tán dùng cấu hình thử                                                    | ngay dưới và đúng ngưỡng; ghi cách tính độ phân tán | Gợi ý nghề §2a; 07 H7             |
| Số vùng được gợi ý | 2–3 trong 6 vùng (G-06)                                                                 |                                                     | D-125                             |
| Ô gợi ý            | 3 ô, mỗi ô 0–3 nghề; ô khác ngành có thể thích ưu tiên nhóm chưa ghé khi có nghề hợp lệ | 0; 3; 4 nghề                                        | D-111                             |
| Hạng độ khớp r     | A ≥ 0,73; B ≥ 0,61; C ≥ 0,43                                                            | đúng và ngay dưới từng ngưỡng                       | D-111                             |
| Hạng độ giỏi S     | A ≥ 0,67; B ≥ 0,55; C ≥ 0,38; lấy từ sổ điểm có buff                                    | đúng và ngay dưới từng ngưỡng                       | D-111, D-141                      |
| Số sự kiện gợi ý   | `SUGGESTS (0,9)`                                                                        | 9; 10                                               | ERD                               |
| Điểm mạnh yếu      | mỗi nhóm cần ít nhất 3 ca đã chấm, lấy sổ điểm gốc                                      | 2; 3 ca của cùng nhóm; thử replay                   | D-105 (§J), D-141                 |
| Ghim thành tựu     | tối đa 3                                                                                | 3; 4                                                | Cơ chế game khối D                |
| Câu mục tiêu       | 5 câu ở phần tự chọn, lưu riêng và không tính vào quiz                                  | hoàn thành quiz khi bỏ qua hoặc điền mục tiêu       | D-108 (§J)                        |
| Sở thích (`LIKES`) | 0–5 sở thích (`HOBBY`)                                                                  | 0; 5; 6                                             | ERD `(0,5)`                       |
| Cung hoàng đạo     | 12 cung theo ngày sinh                                                                  | các ngày biên dưới                                  | Hoàng đạo 12 cung                 |

Ngày biên của 12 cung (đầu – cuối): Bạch Dương 21/3 – 19/4; Kim Ngưu 20/4 – 20/5; Song Tử 21/5 – 20/6; Cự Giải 21/6 – 22/7; Sư Tử 23/7 – 22/8; Xử Nữ 23/8 – 22/9; Thiên Bình 23/9 – 22/10; Bọ Cạp 23/10 – 21/11; Nhân Mã 22/11 – 21/12; Ma Kết 22/12 – 19/1; Bảo Bình 20/1 – 18/2; Song Ngư 19/2 – 20/3.

## Thẻ ca kiểm

### TC-H-EP-01 · Nộp Get to know me: giá trị và số thẻ

- **Nguồn:** FR-04; DR-12; Cơ chế game khối C; ERD `ANSWERS_CARD (18,18)`
- **Cấp · loại · kỹ thuật:** Integration · chức năng · black box, phân hoạch tương đương
- **Ưu tiên:** Cao
- **Tiền điều kiện:** explorer đã đăng nhập
- **Dữ liệu vào:** 18 thẻ đủ giá trị 1, 2, 3; 17 thẻ; 19 thẻ; một thẻ có giá trị 0 hoặc 4; một thẻ lặp
- **Các bước:** 1. Gửi từng bộ. 2. Đọc `GTKM_ATTEMPT`.
- **Kết quả mong đợi:** chỉ bộ đủ 18 thẻ, giá trị 1–3, mỗi thẻ một lần được chấp nhận; bộ lỗi bị từ chối, không ghi lần làm
- **Hậu điều kiện:** `GTKM_ATTEMPT` đặt `is_current` cho lần mới nhất
- **Tự động hoá:** `apps/api/src/app/profile/profile.service.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (code prototype dùng quiz cũ)

### TC-H-BVA-01 · Điểm trục RIASEC và hồ sơ phẳng

- **Nguồn:** D-104, D-108 (§J), D-111; 07 H7; `riasec.ts` (`combinedAxis`, `isFlatProfile`)
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Cao
- **Tiền điều kiện:** hàm tính trục từ hai thẻ; ngưỡng phân loại hồ sơ phẳng là tham số thử
- **Dữ liệu vào:** cặp thẻ (1, 1), (1, 3), (3, 3), (2, 3); hồ sơ sáu trục bằng nhau; hồ sơ ngay dưới và đúng ngưỡng cấu hình
- **Các bước:** 1. Tính bốn điểm trục. 2. Đo độ phân tán của hồ sơ sáu trục bằng nhau. 3. So sánh hai hồ sơ ở biên theo cấu hình thử.
- **Kết quả mong đợi:** điểm lần lượt là 1; 2; 3; 2,5 và đều thuộc [1, 3]. Sáu trục bằng nhau có độ phân tán 0. Trong bộ thử ở biên, chỉ hồ sơ dưới ngưỡng được xếp là phẳng. Ghi cách tính độ phân tán cùng bộ dữ liệu
- **Hậu điều kiện:** không có
- **Tự động hoá:** `packages/game-core/src/profile/profile.spec.ts` (mở rộng)
- **Trạng thái:** Chạy được phần tính trục; ngưỡng hồ sơ phẳng chờ duyệt thử nghiệm

### TC-H-BVA-02 · Cung hoàng đạo theo ngày sinh

- **Nguồn:** `Hoàng đạo 12 cung.md`; ERD `EXPLORER.zodiac_sign` (dẫn xuất), `ZODIAC_SIGN`; `zodiac.ts`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** hàm cung theo ngày
- **Dữ liệu vào:** ngày đầu và ngày cuối của mỗi cung (24 ngày) và các ngày liền kề; 29/2 của năm nhuận
- **Các bước:** 1. Tính cung cho từng ngày.
- **Kết quả mong đợi:** mỗi ngày thuộc đúng một cung theo bảng ngày biên; 19/1 là Ma Kết, 20/1 là Bảo Bình; 29/2 là Song Ngư
- **Hậu điều kiện:** không có
- **Tự động hoá:** `profile.spec.ts` (mở rộng)
- **Trạng thái:** Chạy được

### TC-H-DT-01 · Ba ô gợi ý nghề

- **Nguồn:** D-111, D-141; Gợi ý nghề khối E; 07 H7/H17; ERD `SUGGESTION_EVENT`, `SUGGESTS`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Cao
- **Tiền điều kiện:** explorer có dữ liệu sở thích và lượt chơi; nghề ứng viên thuộc nhiều nhóm ngành
- **Dữ liệu vào:** bộ thử Sim, r và S ở đúng và ngay dưới các ngưỡng hạng; hai sổ điểm cho hạng S khác nhau; một nghề hợp lệ thuộc nhóm ngành chưa ghé
- **Các bước:** 1. Phân hạng r ở từng ngưỡng và ngay dưới. 2. Làm tương tự với S, kiểm nguồn sổ điểm. 3. Sinh ba ô theo bảng. 4. Lặp lại với trọng số sở thích, ngưỡng tương đồng, độ trùng keyword và bộ lọc tạm.
- **Kết quả mong đợi:**

| Ô                                    | Điều kiện kiểm                                                               | Giới hạn |
| ------------------------------------ | ---------------------------------------------------------------------------- | -------- |
| 1. Cùng nhóm ngành, bạn có thể thích | r hạng A–C                                                                   | 0–3 nghề |
| 2. Khác nhóm ngành, bạn làm tốt      | S hạng A–C, tính từ sổ có buff                                               | 0–3 nghề |
| 3. Khác nhóm ngành, bạn có thể thích | r hạng A–C; có ít nhất một nghề ở nhóm ngành chưa ghé nếu có ứng viên hợp lệ | 0–3 nghề |

Ngưỡng A/B/C của r lần lượt là 0,73 / 0,61 / 0,43. Ngưỡng của S là 0,67 / 0,55 / 0,38. Điểm dưới C nằm ngoài ba hạng. Hiện lý do bằng chữ và giữ điểm số nội bộ. So các tham số tạm với bộ dữ liệu thử có phiên bản trong khi chờ duyệt.

- **Hậu điều kiện:** mỗi lần gợi ý ghi `SUGGESTION_EVENT` với `scored_scenarios`
- **Tự động hoá:** `packages/game-core/src/domain/suggest.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (`fit.ts` là bản prototype; kiểm xem đã theo công thức khối E chưa)

### TC-H-DT-02 · Hồ sơ phẳng hoặc chưa có dữ liệu

- **Nguồn:** D-111, D-125; Gợi ý nghề khối E; 07 H7
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** bộ kiểm thử gợi ý nghề với cách nhận diện hồ sơ phẳng và phương án dự phòng tạm
- **Dữ liệu vào:** explorer mới, explorer có hồ sơ phẳng, explorer có hồ sơ rõ và một phiên hoàn thành quiz riêng
- **Các bước:** 1. Tính gợi ý cho explorer mới và hồ sơ phẳng. 2. Tính cho hồ sơ rõ. 3. Hoàn thành quiz ở phiên riêng.
- **Kết quả mong đợi:** ghi kết quả hai trường hợp đầu theo cấu hình thử. Phương án dự phòng đang xét là ba nghề thuộc ba vùng RIASEC khác nhau. Hồ sơ rõ theo ba ô của `TC-H-DT-01`. Quiz trả 2–3 vùng nên thử
- **Hậu điều kiện:** không có
- **Tự động hoá:** `suggest.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-H-DT-03 · Kết quả GTKM: vùng nên thử

- **Nguồn:** G-06; D-125; Cơ chế game khối C
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** sáu thẻ vùng với giá trị khác nhau
- **Dữ liệu vào:** (a) hai vùng thích, bốn vùng thường; (b) cả sáu vùng thích; (c) cả sáu vùng không thích
- **Các bước:** 1. Tính kết quả.
- **Kết quả mong đợi:** kết quả là hai hoặc ba vùng nên thử trước (không phải danh sách 5 nghề như FR-03); trường hợp (b) và (c) vẫn trả kết quả hợp lý, không lỗi; mỗi nghề thuộc đúng một vùng (`occupation-data/decisions/interest_regions.json`)
- **Hậu điều kiện:** không có
- **Tự động hoá:** `profile.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (quy tắc chọn 2–3 vùng khi đồng điểm chưa ghi; kiểm bất biến số vùng 2–3)

### TC-H-BVA-03 · Điểm mạnh và điểm cần luyện, ghim thành tựu, số sự kiện

- **Nguồn:** D-105 và D-110 (§J), D-141; ERD `SUGGESTS (0,9)`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** hồ sơ lưu sổ điểm gốc và sổ điểm có buff riêng
- **Dữ liệu vào:** hai nhóm được chấm trong 2 và 3 ca riêng biệt; replay của một ca; ghim 3 và 4 huy hiệu; 9 và 10 gợi ý cùng lần
- **Các bước:** 1. Mở hồ sơ rồi cho nhóm còn thiếu thêm một ca có đánh giá. 2. Chơi lại ca đã được chấm, đổi kết quả có buff và giữ kết quả gốc. 3. Ghim ba huy hiệu rồi thử ghim cái thứ tư. 4. Sinh 9 rồi 10 sự kiện gợi ý cùng lần.
- **Kết quả mong đợi:** chỉ nhóm được chấm trong ít nhất ba ca đủ điều kiện có nhận xét, lấy từ sổ điểm gốc. Lượt chơi lại không tăng số ca đã chấm; đổi buff không đổi nhận xét khi điểm gốc giữ nguyên. Từ chối huy hiệu thứ tư và sự kiện thứ mười
- **Hậu điều kiện:** không có
- **Tự động hoá:** `suggest.spec.ts`, `profile.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-H-EG-01 · Công bằng của gợi ý (kiểm biến đổi)

- **Nguồn:** D-111, D-113, D-141; Gợi ý nghề §3; 07 H17
- **Cấp · loại · kỹ thuật:** Unit · công bằng · đoán lỗi (metamorphic)
- **Ưu tiên:** Cao
- **Tiền điều kiện:** giữ nguyên sở thích, keyword đã đạt, bậc soft skill, hai sổ điểm và lịch sử chơi
- **Dữ liệu vào:** đổi riêng `address_form`, ngày sinh và cung suy ra, hoặc lương và độ danh giá của nghề ứng viên
- **Các bước:** 1. Tính danh sách và thứ tự gốc. 2. Đổi cách xưng hô và tính lại. 3. Đổi ngày sinh sang cung khác, giữ nguyên hai sổ điểm. 4. Đổi lương và độ danh giá của nghề rồi tính lại.
- **Kết quả mong đợi:** danh sách và thứ tự giữ nguyên sau từng phép đổi khi các dữ liệu dùng để ghép nghề được giữ cố định
- **Hậu điều kiện:** không có
- **Tự động hoá:** `suggest.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-H-EP-02 · Lời lý do của gợi ý

- **Nguồn:** Gợi ý nghề, "Lời lý do"; Cơ chế game, đoạn "Lời lý do" (bằng chứng và từ cấm)
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, phân hoạch tương đương
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** gợi ý của một nghề
- **Dữ liệu vào:** gợi ý dựa trên việc đã làm; gợi ý dựa trên điều người chơi nói thích; gợi ý không có bằng chứng
- **Các bước:** 1. Sinh lời lý do.
- **Kết quả mong đợi:** mỗi lời lý do một dòng, nêu bằng chứng cụ thể và nói rõ nguồn ("bạn đã làm…" khác "bạn nói bạn thích…"); không chứa từ cấm theo danh sách của nguồn; gợi ý không có bằng chứng không được sinh lời lý do bịa
- **Hậu điều kiện:** không có
- **Tự động hoá:** `suggest.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (danh sách từ cấm xác nhận ở Cơ chế game)

### TC-H-GB-01 · Get to know me không gọi AI

- **Nguồn:** FR-04; CLAUDE.md; ERD `GTKM_ATTEMPT`
- **Cấp · loại · kỹ thuật:** Integration · chức năng · grey box
- **Ưu tiên:** Cao
- **Tiền điều kiện:** cổng model giả đếm lời gọi
- **Dữ liệu vào:** toàn bộ luồng GTKM, gồm cả câu mục tiêu tự viết
- **Các bước:** 1. Chạy luồng. 2. Đọc số `AI_JOB` và `MODEL_CALL` sinh ra.
- **Kết quả mong đợi:** 0 lời gọi model trong khi làm GTKM; văn bản tự viết chỉ lưu, chưa gửi đi (dữ liệu gửi AI chỉ xảy ra ở màn sau, sau khử định danh, và người chơi được thông báo trước)
- **Hậu điều kiện:** không có
- **Tự động hoá:** `profile.integration.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-H-GB-02 · Làm lại GTKM thay hồ sơ cũ

- **Nguồn:** DR-12; ERD `GTKM_ATTEMPT.is_current`
- **Cấp · loại · kỹ thuật:** Integration · chức năng · grey box
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** explorer đã làm GTKM một lần
- **Dữ liệu vào:** làm lần hai với câu trả lời khác
- **Các bước:** 1. Làm lại. 2. Đọc `GTKM_ATTEMPT` và `riasec_self`.
- **Kết quả mong đợi:** đúng một lần có `is_current`; `riasec_self` tính lại hoàn toàn từ lần mới nhất; lần cũ còn trong lịch sử nhưng không ảnh hưởng gợi ý; hồ sơ tính lại được từ câu trả lời đã lưu
- **Hậu điều kiện:** không có
- **Tự động hoá:** `profile.integration.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-H-DU-01 · Thuộc tính dẫn xuất nhóm H tính lại được

- **Nguồn:** ERD `EXPLORER.zodiac_sign`, `riasec_self`, `riasec_tried`; `SUGGESTION_EVENT.scored_scenarios`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · white box, luồng dữ liệu (def-use)
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** hồ sơ explorer mẫu
- **Dữ liệu vào:** ngày sinh, câu trả lời GTKM, các lần chạm "thích" sau màn (`INTEREST_TAP`), số màn có điểm
- **Các bước:** 1. Xoá giá trị lưu. 2. Tính lại từ dữ liệu gốc.
- **Kết quả mong đợi:** `zodiac_sign` ← `date_of_birth`; `riasec_self` ← `GTKM_ATTEMPT`; `riasec_tried` ← các lần chạm "thích" gắn trục RIASEC của nút; `scored_scenarios` ← số màn có điểm. Giá trị tính lại bằng giá trị lưu
- **Hậu điều kiện:** không có
- **Tự động hoá:** `profile.spec.ts` (mở rộng)
- **Trạng thái:** Chờ hiện thực

### TC-H-EG-02 · Hồi quy mô phỏng người chơi giả

- **Nguồn:** D-111, D-141; Gợi ý nghề §4B; 07 H7/H17
- **Cấp · loại · kỹ thuật:** System · chất lượng · thăm dò
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** bộ dữ liệu 221 nghề có phiên bản và cấu hình gợi ý tạm
- **Dữ liệu vào:** 20–30 người chơi giả có sở thích và mẫu kỹ năng đa dạng, qua 5 cấp mô phỏng
- **Các bước:** 1. Mô phỏng năm cấp cho mỗi người. 2. Thống kê nghề được gợi ý, độ đa dạng danh sách và kết quả với hồ sơ phẳng. 3. Đổi cách xưng hô, giữ nguyên đầu vào dùng để ghép nghề và chạy lại.
- **Kết quả mong đợi:** hoàn thành mô phỏng và ghi phiên bản tham số. Báo độ phủ, độ đa dạng và hành vi dự phòng dưới dạng quan sát thử nghiệm. Kiểm giới hạn danh sách đã chốt và quy tắc nhóm ngành chưa ghé khi có nghề hợp lệ. Đổi cách xưng hô không đổi danh sách hoặc thứ tự
- **Hậu điều kiện:** lưu báo cáo mô phỏng để dùng ở chương đánh giá
- **Tự động hoá:** script mô phỏng (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-H-UC-01 · UC-E03, UC-E04, UC-E19: GTKM và hồ sơ cá nhân

- **Nguồn:** FR-03, FR-04, FR-18; D-29, D-107…D-109 (§J), D-125; `AD-01b`, `SD-03`; NFR-07, NFR-08
- **Cấp · loại · kỹ thuật:** E2E · chức năng · use case
- **Ưu tiên:** Cao
- **Tiền điều kiện:** explorer mới đăng nhập
- **Dữ liệu vào:** 18 thẻ với ba mức trả lời, mục tiêu tuỳ chọn, luồng bỏ qua và mở lại, hồ sơ của explorer khác
- **Các bước:** 1. Hoàn thành quiz và xem kết quả, bản đồ, hồ sơ mà chưa nhập mục tiêu. 2. Dùng cùng đáp án thẻ, thêm mục tiêu tuỳ chọn. 3. Bỏ qua quiz ở phiên khác. 4. Đóng quiz giữa chừng rồi mở lại. 5. Thử mở hồ sơ người khác.
- **Kết quả mong đợi:** quiz hiện sáu điểm RIASEC tự khai và 2–3 vùng nên thử. Phần thẻ dự kiến khoảng ba phút, giao diện tiếng Việt. Thẻ mục tiêu lưu riêng, không đổi điểm hay vùng gợi ý. Cả quiz và phần nhập mục tiêu đều không gọi AI. Người bỏ qua vẫn vào bản đồ. Mở lại giữ bản nháp. Truy cập hồ sơ người khác bị từ chối
- **Hậu điều kiện:** không có
- **Tự động hoá:** Playwright (đề xuất)
- **Trạng thái:** Chờ hiện thực

### TC-H-BLK-01 · Từ báo hiệu căng thẳng và danh sách thành tựu

- **Nguồn:** ERD `[CAM]` `DISTRESS_TERM` (H4, còn gọi C4), `ACHIEVEMENT` (D3, khoảng 100 thành tựu)
- **Trạng thái:** Chặn – chờ chốt. Mục tiêu: văn bản người chơi tự viết chứa từ báo hiệu căng thẳng thì app hiện lời hỗ trợ thay vì tiếp tục như thường; thành tựu mở đúng điều kiện và không trùng. Lý do chặn: danh sách từ và danh sách thành tựu chưa chốt

### TC-H-NF-01 · Giao diện và nội dung tiếng Việt

- **Nguồn:** NFR-08; D-96; SITE-01…SITE-04
- **Cấp · loại · kỹ thuật:** System · khả dụng · duyệt màn và kiểm thủ công
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** bản build explorer và staff; nội dung đã seed
- **Dữ liệu vào:** mọi màn, gồm trạng thái lỗi và rỗng; một màn chơi có lời AI, ghi chú phản hồi, tổng kết
- **Các bước:** 1. Mở từng màn. 2. Chơi một màn và đọc lời AI, ghi chú, tổng kết. 3. Người bản ngữ duyệt một mẫu màn và nội dung.
- **Kết quả mong đợi:** mọi nhãn và thông báo bằng tiếng Việt; không có chữ rỗng, key thô hay tên mã; lời AI, ghi chú, tổng kết bằng tiếng Việt; chữ thiếu hoặc sai ghi thành lỗi
- **Hậu điều kiện:** danh sách lỗi theo màn
- **Tự động hoá:** duyệt màn trong E2E (dự kiến); duyệt bản ngữ thủ công
- **Trạng thái:** Chờ hiện thực

## Mục tiêu white box

### WB-H-01 · `packages/game-core/src/profile/riasec.ts`, `zodiac.ts`

- **Tiêu chí phủ:** phủ nhánh
- **Nhánh cần phủ:** `combinedAxis` với dữ liệu thiếu; `isFlatProfile` ở biên; cung ở 24 ngày biên
- **Hiện có:** `profile.spec.ts`
- **Trạng thái:** Chạy được

### WB-H-02 · `packages/game-core/src/domain/fit.ts`

- **Tiêu chí phủ:** phủ nhánh
- **Nhánh cần phủ:** `cosine`, `rankRoles`, `adjacentRoles`, `applySignal`; xác định nhánh nào còn đúng theo công thức khối E (trọng số RIASEC 2, kiến thức 2, kỹ năng 1, phong cách làm việc 1)
- **Hiện có:** `fit.spec.ts`; code prototype, có thể lệch công thức khối E
- **Trạng thái:** Chạy được (kiểm lại công thức khi viết test)

### WB-H-03 · `apps/api/src/app/profile/profile.service.ts`

- **Tiêu chí phủ:** phủ nhánh
- **Nhánh cần phủ:** `submitQuiz`, `answerEvent`, `importLegacy`; nhánh lỗi của từng hàm
- **Hiện có:** chưa có spec; module prototype không khớp CL-00, ghi rõ khi viết
- **Trạng thái:** Chạy được
