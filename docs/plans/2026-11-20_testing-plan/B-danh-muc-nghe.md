# Nhóm B · Danh mục nghề, hồ sơ nghề, môi trường làm việc

Thuộc [testing plan](../2026-11-20_testing-plan.md). Trạng thái ca kiểm ghi theo khảo sát 20/11; chưa chạy thử từng ca.

## Phạm vi

- **ERD:** `INTEREST_REGION`, `OCCUPATION_GROUP`, `OCCUPATION` (`difficulty_k`, `difficulty_tier`, `is_senior_entry`), `OCCUPATION_LEVEL` (`xu_per_mission`, `main_mission_count`, `side_quest_budget`), `BAND`, `LEVEL_TASK`, `SKILL_TIER`, `WORK_ENVIRONMENT`, `DEPARTMENT`, `COMPANY_TYPE`, `COMPANY`; quan hệ `REQUIRES_PRIOR` (`kind`, `reason`, `min_band`), `SIMILAR_TO`, `WORKS_IN`, `HAS_DEPARTMENT`.
- **Yêu cầu:** FR-05, FR-17, FR-21, FR-30; DR-15; BR-16; NFR-10. **Use case:** UC-C01, UC-D11, UC-E05, UC-E06, UC-E09, UC-E18. **Diagram:** `AD-02b`, `AD-03d`; class `CL-02`.
- **Code:** Prisma có `Domain`, `Occupation`, `OccupationLevel`, `Task`, `Downside`; `CatalogueModule` rút gọn (`catalogue.service.ts` chưa có spec). Chưa có `difficulty_k`, các thuộc tính dẫn xuất, `BAND`, `COMPANY`, `DEPARTMENT`. Explorer chạy chế độ `hybrid` với dữ liệu mẫu.

## Lớp tương đương và biên

| Biến                 | Giá trị hoặc lớp                                                                | Biên cần kiểm                                                                                           | Nguồn        |
| -------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------ |
| `difficulty_k`       | [1, 2]                                                                          | 0,99; 1; 2; 2,01                                                                                        | D-115        |
| `difficulty_tier`    | dễ: k < 1,4; vừa: < 1,75; khó: < 1,9; rất khó: còn lại                          | 1,39 / 1,4 / 1,74 / 1,75 / 1,89 / 1,9                                                                   | D-115        |
| `xu_per_mission`     | `max(30, round(100 × (lương tháng / 13)^0,7))`; lương tính theo triệu đồng      | 1; 4; 4,68; 13; 81,25; 100 triệu → 30; 44; 49; 100; 361; 417 xu                                         | D-147        |
| `main_mission_count` | số keyword đầu ra + 1, kẹp trong [3, 6]; số màn xếp lịch không vượt số ngày làm | 0, 1, 2, 3, 5 keyword → 3, 3, 3, 4, 6 màn dự kiến; 6 màn dự kiến trong tuần 5/6 ngày → 5/6 màn thực xếp | D-119, D-137 |
| `side_quest_budget`  | ≤ 10% quỹ của cấp; quỹ = base × 0,746 × k^1,4                                   | k = 1 và 2 ở L1 (base 300): khoảng 223,8 và 590,6; ngân sách phụ ≤ 22,4 và ≤ 59,1                       | D-114, D-119 |
| Số cấp nghề ngoài IT | 4–7                                                                             | 3; 4; 7; 8                                                                                              | D-117        |
| `evidence_grade`     | A, B, C                                                                         | giá trị khác                                                                                            | D-117        |
| `OCCUPATION.status`  | nháp → xuất bản → ngừng                                                         | chuyển ngược                                                                                            | FR-30, BR-16 |
| Vùng quan tâm        | đúng 1 vùng mỗi nghề; 6 vùng; 221 nghề (50 + 33 + 48 + 38 + 17 + 35)            | nghề không vùng; nghề hai vùng                                                                          | D-125        |

## Thẻ ca kiểm

### TC-B-BVA-01 · Hệ số khó và bậc khó

- **Nguồn:** D-115; ERD `OCCUPATION.difficulty_k`, `difficulty_tier`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Cao
- **Tiền điều kiện:** hàm tính bậc khó nhận `k`
- **Dữ liệu vào:** 0,99; 1; 1,39; 1,4; 1,74; 1,75; 1,89; 1,9; 2; 2,01
- **Các bước:** 1. Gọi hàm với từng giá trị.
- **Kết quả mong đợi:** 0,99 và 2,01 bị từ chối; 1 và 1,39 → dễ; 1,4 và 1,74 → vừa; 1,75 và 1,89 → khó; 1,9 và 2 → rất khó
- **Hậu điều kiện:** hàm thuần, không đổi trạng thái
- **Tự động hoá:** `packages/game-core/src/domain/difficulty.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-B-BVA-02 · Xu mỗi màn quy từ lương

- **Nguồn:** D-147; Kinh tế và sức khoẻ §B2.4; ERD `OCCUPATION_LEVEL.xu_per_mission`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên (kèm property-based)
- **Ưu tiên:** Cao
- **Tiền điều kiện:** lương tháng của cấp đã kiểm nguồn
- **Dữ liệu vào:** lương tháng chính xác theo triệu đồng: 1; 4; 4,68; 13; 81,25; 100
- **Các bước:** 1. Tính `max(30, round(100 × (lương / 13)^0,7))` cho từng mức. 2. Tăng dần lương dương và tính lại.
- **Kết quả mong đợi:** lần lượt 30, 44, 49, 100, 361 và 417 xu/màn. Đơn giá từ 30 trở lên, không giảm khi lương tăng và không có trần
- **Hậu điều kiện:** không có
- **Tự động hoá:** `packages/game-core/src/domain/economy.spec.ts` (dự kiến, thêm property-based)
- **Trạng thái:** Chờ hiện thực

### TC-B-BVA-03 · Số màn chính mỗi cấp

- **Nguồn:** D-119, D-137; Kinh tế và sức khoẻ §B2.1; ERD `main_mission_count`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** có số keyword đầu ra của cấp và lịch ngày làm trong tuần
- **Dữ liệu vào:** 0, 1, 2, 3, 5 keyword đầu ra; tuần làm 5 và 6 ngày
- **Các bước:** 1. Tính số màn dự kiến: số keyword + 1, kẹp trong [3, 6]. 2. Xếp 6 màn dự kiến vào tuần làm 5 và 6 ngày.
- **Kết quả mong đợi:** số màn dự kiến lần lượt là 3, 3, 3, 4, 6. Tuần 5 ngày xếp 5 màn, tuần 6 ngày xếp 6 màn, tối đa một màn mỗi ngày làm. Gộp lượt nâng keyword khi cần và giữ quỹ điểm của cấp
- **Hậu điều kiện:** không có
- **Tự động hoá:** `packages/game-core/src/domain/levels.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-B-BVA-04 · Quỹ nhiệm vụ phụ

- **Nguồn:** D-114, D-119; ERD `side_quest_budget`, `BAND.base_budget`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** bảng `BAND.base_budget` (L1 300 … L9 2.700)
- **Dữ liệu vào:** L1 với k = 1 và k = 2; L9 với k = 1
- **Các bước:** 1. Tính quỹ cấp = base × 0,746 × k^1,4. 2. Tính trần nhiệm vụ phụ = 10% quỹ.
- **Kết quả mong đợi:** quỹ L1 khoảng 223,8 (k = 1) và 590,6 (k = 2); `side_quest_budget` ≤ 10% quỹ; luật làm tròn theo nguồn chưa nêu nên kiểm bất biến 0 ≤ ngân sách ≤ 10% quỹ
- **Hậu điều kiện:** không có
- **Tự động hoá:** `levels.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-B-EP-01 · Số cấp của nghề ngoài IT

- **Nguồn:** D-117; ERD `HAS_LEVEL`
- **Cấp · loại · kỹ thuật:** Integration · chức năng · black box, phân hoạch tương đương
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** hồ sơ nghề ngoài IT, nghề IT có số cấp riêng (ví dụ Trưởng nhóm kỹ thuật có 2 cấp)
- **Dữ liệu vào:** nghề ngoài IT có 3, 4, 7, 8 cấp
- **Các bước:** 1. Nhập nghề. 2. Kiểm tra hợp lệ.
- **Kết quả mong đợi:** 4 và 7 hợp lệ; 3 và 8 bị từ chối; nghề IT không áp khoảng 4–7
- **Hậu điều kiện:** nghề bị từ chối không được xuất bản
- **Tự động hoá:** `apps/api/src/app/catalogue/catalogue.service.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-B-EP-02 · Cấp độ bằng chứng và loại tăng ca

- **Nguồn:** D-117; Kinh tế và sức khoẻ, khối 1 "thưởng và OT ra xu"; ERD `evidence_grade`, `WORK_ENVIRONMENT.overtime_pay`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, phân hoạch tương đương
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** không có
- **Dữ liệu vào:** `evidence_grade` ∈ {A, B, C, D}; từng giá trị `overtime_pay` theo bảng nguồn
- **Các bước:** 1. Nhập giá trị. 2. Tính xu OT hoặc hiệu ứng sức khoẻ.
- **Kết quả mong đợi:** D bị từ chối; mỗi loại `overtime_pay` cho đúng hệ số trong bảng của nguồn (xem dòng 120 của file Kinh tế và sức khoẻ)
- **Hậu điều kiện:** không có
- **Tự động hoá:** `economy.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-B-DT-01 · Vào nghề cấp cao (D-121)

- **Nguồn:** D-114, D-121; ERD `OCCUPATION.is_senior_entry`, `REQUIRES_PRIOR`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Cao
- **Tiền điều kiện:** nghề đích có `is_senior_entry` = đúng (12 nghề không có cấp vào tự do)
- **Dữ liệu vào:** band của cấp đã hoàn thành ở nghề đi trước, ngay dưới và đúng ngưỡng; bậc từng nhóm theo mốc tham chiếu 60% quỹ điểm
- **Các bước:** 1. Dựng người chơi theo từng hàng. 2. Kiểm quyền vào nghề và mức keyword khởi tạo.
- **Kết quả mong đợi:**

| Đã xong cấp ở nghề đi trước được chỉ định với band ≥ (band vào − 1) | Đủ bậc từng nhóm theo người chơi tham chiếu đạt 60% quỹ ở mốc đó | Kết quả                                            |
| ------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------- |
| có                                                                  | có                                                               | Vào được. Keyword nghề đích bắt đầu ở mức Làm quen |
| có                                                                  | không                                                            | Từ chối                                            |
| không                                                               | có                                                               | Từ chối                                            |
| không                                                               | không                                                            | Từ chối                                            |

Kiểm band đúng bằng (band vào − 1), band thấp hơn và nghề đi trước không được chỉ định.

- **Hậu điều kiện:** màn giải thích nêu điều kiện còn thiếu
- **Tự động hoá:** `packages/game-core/src/domain/bands.spec.ts` (mở rộng)
- **Trạng thái:** Chờ hiện thực

### TC-B-ST-01 · Vòng đời nghề: nháp, xuất bản, ngừng

- **Nguồn:** FR-30; BR-16; DR-15; UC-C01
- **Cấp · loại · kỹ thuật:** Integration · chức năng · black box, chuyển trạng thái
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** nghề ở trạng thái nháp, thiếu mô tả một cấp
- **Dữ liệu vào:** hành động xuất bản; bổ sung mô tả rồi xuất bản; ngừng; xuất bản lại nghề đã ngừng
- **Các bước:** 1. Xuất bản. 2. Bổ sung đủ trường. 3. Xuất bản. 4. Ngừng. 5. Xuất bản lại.
- **Kết quả mong đợi:** bước 1 bị từ chối vì thiếu trường bắt buộc hoặc mô tả cấp; bước 3 thành công; bước 4 gỡ nghề khỏi explorer; bước 5 bị từ chối
- **Hậu điều kiện:** nghề đã ngừng không xuất hiện cho explorer nhưng dữ liệu cũ giữ nguyên
- **Tự động hoá:** `catalogue.service.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (chưa có xuất bản FR-37, theo 07 A26(3))

### TC-B-GB-01 · Mỗi nghề đúng một vùng quan tâm; 221 nghề

- **Nguồn:** D-125; `occupation-data/decisions/interest_regions.json`; ERD `IN_REGION`
- **Cấp · loại · kỹ thuật:** Integration · dữ liệu · grey box
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** DB đã seed danh mục
- **Dữ liệu vào:** không có
- **Các bước:** 1. Đếm nghề theo vùng. 2. Đếm nghề không vùng và nghề hai vùng.
- **Kết quả mong đợi:** 6 vùng; số nghề 50, 33, 48, 38, 17, 35 (tổng 221); không nghề nào thiếu hoặc thừa vùng
- **Hậu điều kiện:** không có
- **Tự động hoá:** `apps/api/src/scripts/seed-content.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-B-GB-02 · Nghề xuất bản có đủ trường và mô tả mọi cấp

- **Nguồn:** DR-15; FR-21
- **Cấp · loại · kỹ thuật:** Integration · dữ liệu · grey box
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** có nghề xuất bản
- **Dữ liệu vào:** không có
- **Các bước:** 1. Truy vấn nghề xuất bản thiếu trường bắt buộc. 2. Truy vấn cấp thiếu mô tả.
- **Kết quả mong đợi:** cả hai truy vấn trả về rỗng
- **Hậu điều kiện:** không có
- **Tự động hoá:** test truy vấn toàn vẹn (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-B-DU-01 · Thuộc tính dẫn xuất nhóm B tính lại được

- **Nguồn:** ERD nhóm B; mục 6 file chiến lược; D-119, D-121, D-137, D-147
- **Cấp · loại · kỹ thuật:** Unit · chức năng · white box, luồng dữ liệu (def-use)
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** bộ dữ liệu nghề có phiên bản, lịch ngày làm và lương đã kiểm nguồn ở độ chính xác dùng để tính
- **Dữ liệu vào:** như `TC-B-BVA-01…04` và `TC-B-DT-01`, có một mức lương chỉ được làm tròn khi hiển thị
- **Các bước:** 1. Xoá từng giá trị dẫn xuất đã lưu. 2. Tính lại các thuộc tính. 3. So với giá trị lưu của cùng phiên bản dữ liệu.
- **Kết quả mong đợi:** tính `difficulty_tier` từ `difficulty_k`; `is_senior_entry` và `min_band` từ hồ sơ nghề đi trước; `side_quest_budget` từ `BAND` và `difficulty_k`; `xu_per_mission` từ lương đầy đủ độ chính xác, theo cùng quy tắc làm tròn; `main_mission_count` từ `TRAINS` và lịch ngày làm. Số màn không vượt số ngày làm. Các giá trị tính lại khớp giá trị lưu
- **Hậu điều kiện:** không có
- **Tự động hoá:** `game-core` spec, mỗi thuộc tính một dòng kiểm (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-B-EG-01 · Nghề mới không cần sửa code

- **Nguồn:** NFR-10; UC-C01
- **Cấp · loại · kỹ thuật:** Acceptance · bảo trì · thăm dò
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** CA đăng nhập staff app; không có thay đổi code nào đang chờ triển khai
- **Dữ liệu vào:** một nghề thử với hồ sơ đủ
- **Các bước:** 1. CA tạo nghề qua giao diện. 2. DE thêm hồ sơ. 3. Xuất bản. 4. Ghi lại mọi lần triển khai.
- **Kết quả mong đợi:** nghề xuất hiện cho explorer; nhật ký triển khai không có thay đổi code
- **Hậu điều kiện:** nghề thử được gỡ
- **Tự động hoá:** thủ công
- **Trạng thái:** Chờ hiện thực (cần xuất bản)

### TC-B-UC-01 · UC-E05, UC-E06, UC-E09, UC-E18: khám phá nghề

- **Nguồn:** FR-05, FR-17; `AD-01c`
- **Cấp · loại · kỹ thuật:** E2E · chức năng · use case
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** explorer đăng nhập; có nghề đã xuất bản
- **Dữ liệu vào:** luồng chính: mở bản đồ → chọn nghề → xem hồ sơ → xem mô tả cấp → xem lộ trình
- **Các bước:** 1. Theo luồng chính. 2. Mở nghề đã ngừng bằng đường dẫn trực tiếp.
- **Kết quả mong đợi:** hồ sơ có việc hằng ngày theo cấp, lương, lộ trình; nghề đã ngừng trả 404 hoặc thông báo tiếng Việt
- **Hậu điều kiện:** không có
- **Tự động hoá:** Playwright (đề xuất)
- **Trạng thái:** Chờ hiện thực (chưa có `GET /occupations/{id}`, 07 A26(7))

### TC-B-BLK-01 · Bộ phận theo loại hình nơi làm việc

- **Nguồn:** ERD `DEPARTMENT`, `HAS_DEPARTMENT` [CAM]; Hồ sơ NPC §5.7, §8
- **Trạng thái:** Chặn – chờ chốt. Mục tiêu: kiểm cách gán bộ phận và quy tắc trang phục theo loại hình nơi làm việc. Bản nháp đề xuất 2–4 bộ phận mỗi loại hình. Chờ nhóm duyệt danh sách và quy tắc trang phục

## Mục tiêu white box

### WB-B-01 · `apps/api/src/app/catalogue/catalogue.service.ts`

- **Tiêu chí phủ:** phủ nhánh
- **Nhánh cần phủ:** nghề tồn tại hay không; theo mã nghề hay theo uuid; trạng thái nghề; lọc theo vùng
- **Hiện có:** chưa có spec
- **Trạng thái:** Chạy được
