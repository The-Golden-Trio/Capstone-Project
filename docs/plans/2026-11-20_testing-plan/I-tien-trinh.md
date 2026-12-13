# Nhóm I · Tiến trình

Thuộc [testing plan](../2026-11-20_testing-plan.md). Trạng thái ca kiểm ghi theo khảo sát 20/11; chưa chạy thử từng ca.

## Phạm vi

- **ERD:** `LEVEL_ENROLMENT` (`status`, `entry_route`, `round_no`, `onboard_kind`), `SCENARIO_BEST`; các quan hệ ghi nhận điểm theo nhóm soft skill (`PROGRESSES (7,7)`, ở nhóm H) và theo keyword (`TRAINS`, ở nhóm C).
- **Yêu cầu:** FR-06, FR-07, FR-08, FR-15; D-37, D-114, D-118, D-119, D-121, D-122, D-124; BR-11. **Use case:** UC-E07, UC-E08, UC-E18. **Diagram:** `AD-01c`; class `CL-05` (ExplorerCareerAndLife).
- **Code:** Prisma có `Enrollment`, `UserBandSkill` (prototype, không khớp `LEVEL_ENROLMENT`). `game-core` có `domain/bands.ts` (`isBandOpen`, `nextBand`, `previousBand`, có `bands.spec.ts`) và `profile/softSkills.ts`. `progress/progress.service.ts` (`isUnlocked`, `enroll`, `summary`) của prototype chưa có spec. FR-07 hoãn (07 A27).
- **Cách đọc FR-07 (G-08):** luật vào nghề kề tính **theo từng người chơi** trong `game-core` (D-122, D-124); bảng `occupation_adjacency` tĩnh nếu còn giữ chỉ là cache theo cặp nghề (suy ra, cần nhóm xác nhận).

## Lớp tương đương và biên

| Biến                                  | Lớp hoặc giá trị                                                                                     | Biên                                                            | Nguồn                       |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------- |
| Mức vào cấp                           | Đủ mức keyword và đủ bậc của mọi nhóm soft skill (`required_tier`, suy từ mốc 60% quỹ các cấp trước) | Thiếu một keyword hoặc một bậc                                  | D-114, `TC-I-DT-01`         |
| Độ phủ keyword                        | Σ min(đang có, cần) ÷ Σ cần; ≥ 50% (≥ 30% nếu độ giống nghề ≥ 1,2)                                   | 0,4999; 0,5; 0,2999; 0,3; độ giống 1,19 và 1,2                  | D-122, D-124                |
| Trạng thái mỗi keyword khi giải thích | đủ ✅, gần giống ◐ (tính 0,5 hoặc 0,25, ghi keyword được dùng), thiếu ❌                             |                                                                 | D-124                       |
| Chơi lại                              | Mỗi sổ điểm lấy nguyên lượt có tổng cao nhất. Khi đổi lượt, tính chênh theo nhóm.                    | Tổng thấp hơn, bằng, cao hơn. Lượt thắng khác nhau giữa hai sổ. | D-119, D-139, D-141, BR-11  |
| Lương tuần và chơi lại                | Trả lương một lần tối Chủ nhật theo ca được tính lương. Chơi lại không thêm lương.                   | Thêm nhiều lượt chơi lại trong tuần                             | D-137, D-139                |
| `entry_route`                         | vào thẳng, nghề kề, vào nghề cấp cao                                                                 |                                                                 | ERD                         |
| `onboard_kind`                        | Vào cấp mới: công ty mới hoặc vị trí mới. Chơi lại: khôi phục công ty của ca gốc.                    | Cùng công ty, khác công ty, chơi lại                            | D-139, Seed scenario khối G |

## Thẻ ca kiểm

### TC-I-DT-01 · Lên cấp trong nghề và vào cấp từ nghề khác

- **Nguồn:** D-114, D-118, D-122, D-124 (đã chốt); Cơ chế game khối G; FR-08
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Cao
- **Tiền điều kiện:** mỗi cấp có mức keyword và bậc cho mọi nhóm soft skill. Hiện thực FR-07 đang hoãn.
- **Dữ liệu vào:** lên cấp trong cùng nghề. Vào cấp từ nghề khác ở biên độ phủ 30% và 50%, độ giống dưới hoặc bằng 1,2.
- **Các bước:** 1. Thử lên cấp với đủ yêu cầu. Lặp lại khi thiếu một keyword rồi khi thiếu một bậc. 2. Thử vào cấp từ nghề khác với đủ bậc và độ phủ từ 50%. 3. Với độ phủ từ 30% đến dưới 50% và đủ bậc, thử độ giống dưới và bằng 1,2. 4. Thử độ phủ dưới 30%. Sau đó thử độ phủ 50% nhưng thiếu bậc.
- **Kết quả mong đợi:** Trong cùng nghề, đủ cả keyword và bậc mới mở cấp kế tiếp. Khi vào từ nghề khác, chọn cấp cao nhất đủ điều kiện theo bảng.

| Bậc soft skill ở mốc 60% | Độ phủ keyword   | Độ giống nghề | Vào được |
| ------------------------ | ---------------- | ------------- | -------- |
| đạt                      | ≥ 0,5            | bất kỳ        | có       |
| đạt                      | 0,3 đến dưới 0,5 | ≥ 1,2         | có       |
| đạt                      | 0,3 đến dưới 0,5 | < 1,2         | không    |
| đạt                      | dưới 0,3         | ≥ 1,2         | không    |
| không đạt                | ≥ 0,5            | bất kỳ        | không    |

Ngưỡng là tham số (G2 giữ tạm): đổi cấu hình thì biên dịch theo.

- **Hậu điều kiện:** màn giải thích liệt kê từng keyword nghề đích cần
- **Tự động hoá:** `packages/game-core/src/domain/bands.spec.ts` (mở rộng)
- **Trạng thái:** Chờ hiện thực (FR-07 hoãn)

### TC-I-BVA-01 · Công thức độ phủ keyword

- **Nguồn:** D-122; Cơ chế game khối G
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Cao
- **Tiền điều kiện:** hàm độ phủ nhận mức đang có và mức cần của từng keyword nghề đích
- **Dữ liệu vào:** cần {a: 2, b: 3}; đang có {a: 3, b: 1} (ví dụ cho độ phủ 3 ÷ 5 = 0,6); đang có {} (0); đang có đúng bằng cần (1); keyword thừa không thuộc nghề đích; keyword thuộc nhóm ESCO gần giống (credit 0,5 hoặc 0,25, theo `TC-C-DT-01`)
- **Các bước:** 1. Tính độ phủ.
- **Kết quả mong đợi:** 0,6; 0; 1; keyword thừa không làm độ phủ tăng; keyword gần giống đóng góp theo credit và được ghi vào lời giải thích
- **Hậu điều kiện:** không có
- **Tự động hoá:** `packages/game-core/src/domain/coverage.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-I-DT-02 · Chơi lại một màn

- **Nguồn:** D-114, D-119, D-139, D-141, BR-11, DR-06 và ERD `SCENARIO_BEST`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Cao
- **Tiền điều kiện:** cấp hiện tại cho chơi lại kiểu cỗ máy thời gian. Mẫu có hai nhóm điểm, mỗi nhóm trần 100. Lượt đang ghi nhận có điểm (50, 50).
- **Dữ liệu vào:** lượt có tổng thấp hơn hoặc bằng lượt đang ghi nhận, lượt (70, 40), lượt thắng khác nhau ở sổ điểm thô và sổ có buff, nhiều lượt chơi lại, có hoặc không mua đồ chuẩn bị
- **Các bước:** 1. Chơi lại với tổng thấp hơn, rồi bằng tổng cũ nhưng điểm từng nhóm khác. 2. Chơi lại với điểm (70, 40). 3. Dùng mẫu mới: lượt A có điểm thô và có buff đều (110, 30). Lượt B có điểm thô (90, 45), điểm có buff (90, 67,5). 4. Chơi lại nhiều lần. 5. Thử mở lượt chơi lại có và không mua đồ chuẩn bị.
- **Kết quả mong đợi:** Tổng thấp hơn hoặc bằng thì giữ (50, 50). Với lượt (70, 40), lấy nguyên lượt mới: chênh từng nhóm +20 và −10, tổng từ 100 lên 110. Trong mẫu mới, sổ điểm thô lấy nguyên A và sổ có buff lấy nguyên B (D-141). Điểm nhóm của lượt ghi nhận không vượt trần ca. Điểm tích luỹ từng nhóm không vượt 10.000. Mỗi lượt chơi lại khôi phục sức khoẻ, ngày, giờ và tình huống lần đầu. Lịch đứng yên, không có ô rảnh hoặc lương mới. Chơi lại không hao sức khoẻ hay xu. Đồ mua tuỳ chọn dùng ví hiện tại và chỉ có hiệu lực trong lượt đó.
- **Hậu điều kiện:** giữ nguyên kết quả từng lượt để đối chiếu. Mỗi sổ điểm ghi nhận nguyên lượt thắng của sổ đó.
- **Tự động hoá:** `game-core` spec (dự kiến), `progress.service.spec.ts`
- **Trạng thái:** Chờ hiện thực

### TC-I-DT-03 · Loại onboard của lần vào cấp

- **Nguồn:** D-139, Seed scenario khối G và ERD `LEVEL_ENROLMENT.onboard_kind`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** explorer vào cấp mới và có bản trạng thái ca gốc đã lưu
- **Dữ liệu vào:** vào cấp mới ở cùng công ty hoặc công ty khác. Chơi lại ca gốc.
- **Các bước:** 1. Rút đúng công ty hiện tại khi vào cấp mới. 2. Rút công ty khác khi vào cấp mới. 3. Chơi lại ca gốc.
- **Kết quả mong đợi:** Cùng công ty thì onboard "vị trí mới". Khác công ty thì onboard "công ty mới". Khi chơi lại, khôi phục công ty, tình huống, ngày, giờ và sức khoẻ đầu ca gốc. Không rút công ty mới. Lịch đứng yên.
- **Hậu điều kiện:** không có
- **Tự động hoá:** `game-core` spec (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-I-ST-01 · Vòng đời đăng ký cấp

- **Nguồn:** FR-08, FR-19, D-114, D-139 và ERD `LEVEL_ENROLMENT`
- **Cấp · loại · kỹ thuật:** Integration · chức năng · black box, chuyển trạng thái
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** explorer đủ điều kiện vào cấp và đã biết bộ keyword đầu ra của cấp
- **Dữ liệu vào:** xong mọi ca chính nhưng còn một nhóm thiếu bậc. Lượt chơi lại bù đủ bậc. Một cấp đủ điều kiện và một cấp chưa đủ điều kiện.
- **Các bước:** 1. Vào cấp. 2. Chơi hết các ca chính và tới cuối tuần khi còn thiếu bậc. 3. Chơi lại tới khi đủ bậc. 4. Vào cấp kế tiếp khi đủ bậc và keyword. 5. Thử vào cấp còn thiếu bậc hoặc keyword.
- **Kết quả mong đợi:** Đăng ký cấp thành công và `entry_route` đúng. Cuối tuần, các ca đã hoàn tất nhưng cấp vẫn mở để chơi lại và chưa cấp keyword đầu ra. Đủ bậc thì đánh dấu xong cấp và cấp keyword đầu ra. Cấp đã xong được tính vào điều kiện đánh giá nghề (FR-19). Vào cấp kế tiếp khi đủ điều kiện. Thiếu điều kiện thì từ chối kèm lý do.
- **Hậu điều kiện:** tiến độ dựng lại được từ các bản ghi đã lưu (DR-06)
- **Tự động hoá:** `progress.service.spec.ts` (dự kiến)
- **Trạng thái:** Chạy được cho `Enrollment` prototype; Chờ hiện thực cho `LEVEL_ENROLMENT`

### TC-I-EG-01 · Không dùng hồ sơ nền ẩn

- **Nguồn:** D-124 ("nhảy nghề chỉ dựa trên thứ người chơi thấy được")
- **Cấp · loại · kỹ thuật:** Unit · công bằng · đoán lỗi (metamorphic)
- **Ưu tiên:** Cao
- **Tiền điều kiện:** hai explorer có cùng mức keyword đã đạt, bậc soft skill, sổ điểm và nghề nguồn
- **Dữ liệu vào:** đổi hồ sơ RIASEC, ngày sinh, cung hoàng đạo và `address_form` giữa hai explorer
- **Các bước:** 1. Tính cấp được phép vào trong cùng một nghề đích cho cả hai.
- **Kết quả mong đợi:** Cấp được phép vào và phần giải thích độ phủ giống nhau. Tính theo keyword đã đạt, độ giống nghề và bậc yêu cầu.
- **Hậu điều kiện:** không có
- **Tự động hoá:** `game-core` spec (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-I-EG-02 · Hồi quy số liệu kiểm định luật nhảy nghề

- **Nguồn:** D-124; Cơ chế game khối G ("Kiểm định trên 221 nghề")
- **Cấp · loại · kỹ thuật:** Static · dữ liệu · đoán lỗi
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** bản có phiên bản của danh mục 221 nghề, script chuyển đổi keyword và hai bộ tham chiếu ISCO, O\*NET
- **Dữ liệu vào:** bản chụp ISCO-08 nhóm 3 chữ số có 774 cặp nghề liên quan, các cặp còn lại làm đối chứng. Bộ O\*NET Related Occupations riêng có 836 cặp liên quan có hướng.
- **Các bước:** 1. Chạy lại hồi quy ISCO khi đổi dữ liệu hoặc ngưỡng. 2. Đánh giá chuyển đổi ESCO riêng trên bộ O\*NET Related Occupations.
- **Kết quả mong đợi:** Mốc ISCO: 67,4% cặp liên quan vào được cấp cuối, so với 2,4% cặp khác. AUC độ phủ khoảng 0,909. Rà lại khi lệch đáng kể. Nhóm ISCO từng được dùng để chọn keyword, nên đây là kiểm tra dữ liệu. Báo AUC và phiên bản bộ O\*NET riêng.
- **Hậu điều kiện:** không có
- **Tự động hoá:** script (dự kiến)
- **Trạng thái:** Chạy được nếu script có sẵn; xác nhận khi viết

### TC-I-UC-01 · UC-E07, UC-E08: vào nghề kề và chọn màn

- **Nguồn:** FR-06, FR-07; `AD-01c`
- **Cấp · loại · kỹ thuật:** E2E · chức năng · use case
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** explorer đã xong một nghề nguồn
- **Dữ liệu vào:** luồng chính: chọn nghề kề → xem màn giải thích từng keyword (✅ ◐ ❌) → vào cấp được phép; luồng lỗi: chọn cấp cao hơn cấp được phép
- **Các bước:** 1. Chạy luồng chính. 2. Thử cấp quá cao.
- **Kết quả mong đợi:** màn giải thích nêu độ phủ, ngưỡng (50% hoặc 30% nếu rất giống) và cấp vào được; cấp quá cao bị chặn
- **Hậu điều kiện:** `entry_route` = nghề kề
- **Tự động hoá:** Playwright (đề xuất)
- **Trạng thái:** Chờ hiện thực (FR-07 hoãn)

### TC-I-DU-01 · Lương tuần và `onboard_kind` tính lại được

- **Nguồn:** D-137, D-139 và ERD `LEVEL_ENROLMENT.onboard_kind`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · white box, luồng dữ liệu (def-use)
- **Ưu tiên:** Thấp
- **Tiền điều kiện:** lịch sử chơi mẫu có phiếu lương tối Chủ nhật
- **Dữ liệu vào:** các ca được tính lương trong tuần, các lượt chơi lại, công ty hiện tại và công ty trước ở lần vào cấp mới
- **Các bước:** 1. Tính lương tuần từ các ca được tính lương. Tính `onboard_kind` bằng cách so công ty ở lần vào cấp mới với công ty trước đó. 2. So kết quả với giá trị lưu và sổ giao dịch.
- **Kết quả mong đợi:** Lương các ca hợp lệ trả một lần tối Chủ nhật. Lượt chơi lại không thêm lương. `onboard_kind` khớp cách so công ty. Phiếu lương và giá trị onboard khớp bản lưu. Sổ không có mục lương trùng hay mục lương cho lượt chơi lại.
- **Hậu điều kiện:** không có
- **Tự động hoá:** `game-core` spec (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-I-BLK-01 · Vai NPC cố định theo cấp

- **Nguồn:** ERD `[VANG]` `CASTS`, đề xuất N4 còn mở
- **Trạng thái:** Chặn – chờ nhóm duyệt N4. Mục tiêu: kiểm vai cố định và vai thay đổi của cấp theo quy tắc phân vai đã duyệt.

## Mục tiêu white box

### WB-I-01 · `packages/game-core/src/domain/bands.ts`

- **Tiêu chí phủ:** MC/DC cho điều kiện mở band
- **Nhánh cần phủ:** `isBandOpen` với từng điều kiện đổi một mình; `nextBand`, `previousBand` ở band đầu và cuối (L1, L9)
- **Hiện có:** `bands.spec.ts`
- **Trạng thái:** Chạy được

### WB-I-02 · `apps/api/src/app/progress/progress.service.ts`

- **Tiêu chí phủ:** phủ nhánh
- **Nhánh cần phủ:** `isUnlocked`, `enroll`, `summary`; cấp chưa mở, đã mở, đã xong
- **Hiện có:** chưa có spec; code prototype lệch `LEVEL_ENROLMENT`
- **Trạng thái:** Chạy được
