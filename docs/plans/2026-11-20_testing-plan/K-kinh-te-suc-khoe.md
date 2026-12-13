# Nhóm K · Kinh tế, sức khoẻ, lịch, quan hệ NPC

Thuộc [testing plan](../2026-11-20_testing-plan.md). Mọi ca kiểm nhóm này ở trạng thái _Chờ hiện thực_ hoặc _Chặn_: **chưa có code nào** (khảo sát 20/11: không có xu, cửa hàng, sức khoẻ, thói quen, cột mốc, độ thân trong API, web, staff hay game-core; chữ "inventory", "health" chỉ xuất hiện trong dữ liệu demo và breaker của gateway). Ca kiểm viết trước để làm tiêu chí nghiệm thu.

## Phạm vi

- **ERD:** `XU_TRANSACTION` (`kind`, `amount`, `unit_price_paid`), `SHOP_ITEM`, `INVENTORY_ITEM` (`uses_left`), `HEALTH_CHANGE` (`delta`, `reason`), `CAREER_HABIT`, `OCCASION`, `GAP` (`slots_total`, `slots_used`), `LIFE_MILESTONE`, `EXPLORER_MILESTONE`, `INTIMACY_GAIN`; quan hệ `KNOWS` (`intimacy_points`), `HAS_HABIT (0,3)` (`slot_no`), `WARNED` (`shown_at`), `PLACES_DECOR`; thuộc tính của `EXPLORER`: `balance`, `savings`, `savings_locked`, `health_value`, `health_cap`, `consecutive_ot`, `slow_recovery`, `gap_slots_left`; `SCENARIO_RUN.health_before`, `health_after`, `ot {count, hours, paid}`, `buff_total`.
- **Nguồn thiết kế:** D-133, D-135…D-142, D-146, D-147 và D-152; `Kinh tế và sức khoẻ JobQuest.md` §B2; `Hồ sơ NPC JobQuest.md`; `Thành tựu JobQuest.md`.
- **Yêu cầu:** không có FR riêng (G-12); ca kiểm truy về D-133 và research. Nhóm K không có use case trong UC-00. Liên quan FR-16 (nhiệm vụ phụ).

## Lớp tương đương và biên

| Biến                       | Lớp hoặc giá trị                                                                         | Biên                                                        | Nguồn               |
| -------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------- |
| Sức khoẻ                   | thang chuẩn 0–100                                                                        | 5 với −12; 98 với +10; delta 0                              | D-146               |
| Bậc sức khoẻ               | Khoẻ mạnh 85–100; Bình thường 70–84; Mệt 35–69; Kiệt sức 0–34                            | 100; 85; 84; 70; 69; 35; 34; 0                              | D-146               |
| Ngân sách thời gian của ca | +10%; 0%; −10%; −25% theo thứ tự bậc                                                     | hai đầu mỗi bậc; kiểm chữ trên thanh và màn chuẩn bị        | D-146               |
| OT mỗi ca                  | tối đa hai lần; ô rảnh buổi tối hoặc ban ngày ngày nghỉ; Kiệt sức không được mời         | 0, 1, 2 lần đã dùng; đủ và thiếu ô; Kiệt sức                | D-133, D-137, D-146 |
| Hao sức ngày làm           | mức nền cấu hình × (1 + 0,15 × a), trọng số áp lực 2:2:1:1:1                             | a = 0 và áp lực tăng; ngày làm có hoặc không có ca          | D-146               |
| Hồi sức                    | ngủ +14 / +10 / +6 theo hoạt động tối; hồi phục khi Kiệt sức +20                         | mức thấp, sát trần và đổi cấp                               | D-146               |
| Buff mỗi ca                | một món nhẹ, một vừa, một mạnh và một lá Vận may, khác nhóm; điểm sau buff giữ trần nhóm | trùng bậc, trùng nhóm, chọn sau lúc bắt đầu, vượt trần nhóm | D-138, D-152        |
| Giá cửa hàng               | một bảng xu cho sáu nhóm hàng, giá từng món chờ duyệt                                    | cùng món ở hai nghề và hai band                             | D-133, D-152        |
| Thói quen nghề             | giới hạn n theo cấu hình thử                                                             | n − 1 và n                                                  | 07 A28/S6           |
| Ô rảnh trong tuần          | tối hoặc ban ngày ngày nghỉ; không có ô mới khi chơi lại                                 | ô rảnh, giờ trưa, ô đã dùng, hết ô, chơi lại                | D-135, D-137, D-139 |
| Thành tựu                  | mở một lần khi đủ điều kiện; vật phẩm có tác dụng riêng                                  | trước/sau khi đủ điều kiện; lặp sự kiện mở                  | D-110 (§J), D-136   |

## Thẻ ca kiểm

### TC-K-BVA-01 · Sức khoẻ trong [0, trần]

- **Nguồn:** D-146; ERD `EXPLORER.health_value`, `health_cap`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Cao
- **Tiền điều kiện:** hàm áp thay đổi sức khoẻ với thang chuẩn 0–100
- **Dữ liệu vào:** sức khoẻ 5 với delta thử −12; sức khoẻ 98 với delta thử +10; delta 0
- **Các bước:** 1. Áp từng delta thử. 2. Đọc `health_value`.
- **Kết quả mong đợi:** kẹp 5 − 12 về 0 và 98 + 10 về 100. Delta 0 giữ nguyên sức khoẻ
- **Hậu điều kiện:** `health_after` của run khớp
- **Tự động hoá:** `packages/game-core/src/domain/health.spec.ts` (dự kiến, thêm property-based)
- **Trạng thái:** Chờ hiện thực

### TC-K-BVA-02 · Bậc sức khoẻ và ngân sách thời gian của ca

- **Nguồn:** D-146; Kinh tế và sức khoẻ §B2.2; ERD `SCENARIO_RUN.health_tier`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Cao
- **Tiền điều kiện:** hàm xác định bậc và thanh sức khoẻ
- **Dữ liệu vào:** 100, 85, 84, 70, 69, 35, 34, 0
- **Các bước:** 1. Tính bậc và tác động ở hai đầu mỗi khoảng. 2. Kiểm chú thích thanh sức khoẻ và màn hình chuẩn bị chơi lại.
- **Kết quả mong đợi:** 100 và 85: Khoẻ mạnh, +10% ngân sách thời gian. 84 và 70: Bình thường, giữ nguyên. 69 và 35: Mệt, −10%. 34 và 0: Kiệt sức, −25% và không được mời OT. Hai vị trí trên giao diện mô tả tác động bằng chữ và giữ số sức khoẻ ở nội bộ
- **Hậu điều kiện:** không có
- **Tự động hoá:** `health.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-K-DT-01 · Điều kiện OT và giới hạn mỗi ca

- **Nguồn:** D-127, D-133, D-137, D-146; Kinh tế và sức khoẻ §B2.3
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định (kèm MC/DC)
- **Ưu tiên:** Cao
- **Tiền điều kiện:** ca kết thúc đúng giờ tan ca, còn việc và có ô rảnh hợp lệ
- **Dữ liệu vào:** đã OT 0, 1 hoặc 2 lần; tối còn ô hoặc ban ngày của ngày nghỉ; hết ô; Kiệt sức
- **Các bước:** 1. Xin và nhận OT trong hai bộ thử đã dùng 0 và 1 lần. 2. Thử lần thứ ba. 3. Thử khi hạn chót trước giờ tan ca hoặc đã hết việc. 4. Thử vào giờ trưa, khi hết ô hoặc Kiệt sức.
- **Kết quả mong đợi:**

| Điều kiện                                  | Kết quả                                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| đủ điều kiện, đã OT 0 hoặc 1 lần           | nhận đề nghị thì dùng một ô rảnh, số lần tăng lên 1 hoặc 2. Thời gian thêm và hao sức theo cấu hình tạm |
| đã OT 2 lần                                | không ghi nhận thêm lượt kéo dài ca                                                                     |
| hạn chót trước giờ tan ca hoặc đã hết việc | không mời làm nốt bằng OT                                                                               |
| giờ trưa, hết ô hợp lệ hoặc Kiệt sức       | không mời OT                                                                                            |

- **Hậu điều kiện:** `HEALTH_CHANGE` ghi đúng `delta` và lý do; `ot.hours`, `ot.paid` theo loại tăng ca của nơi làm việc (`TC-B-EP-02`)
- **Tự động hoá:** `health.spec.ts`, `shift/engine.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-K-DT-02 · OT liên tiếp

- **Nguồn:** D-137, D-146; Kinh tế và sức khoẻ §B2.2, §B2.3; ERD `consecutive_ot`, `slow_recovery`, `WARNED`; 07 A28/S5
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** có cấu hình tạm cho OT liên tiếp và hồi sức
- **Dữ liệu vào:** chuỗi tuần lịch có số ca OT khác nhau, xen một tuần không OT
- **Các bước:** 1. OT nhiều tuần liền, có tuần OT nhiều ca. 2. Qua trọn một tuần không OT. 3. Kiểm hồi sức và cảnh báo tại điểm kích hoạt cấu hình.
- **Kết quả mong đợi:** theo luật tạm, mỗi tuần có OT chỉ tính một lần. Bộ đếm về 0 sau một tuần trọn không OT. Ghi nhận tác động theo cấu hình thử. Mức giảm hồi và cách hiện cảnh báo chờ duyệt
- **Hậu điều kiện:** không có
- **Tự động hoá:** `health.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (mức giảm hồi và cảnh báo chờ chốt)

### TC-K-BVA-03 · Hao sức ngày làm và áp lực nghề

- **Nguồn:** D-146; Kinh tế và sức khoẻ §B2.2, §B2.12; ERD `WORK_ENVIRONMENT.health_cost`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** có hao sức nền đã cấu hình và dữ liệu O*NET Work Context
- **Dữ liệu vào:** ngày làm có ca, ngày làm không có ca; các hồ sơ áp lực lần lượt đổi từng yếu tố
- **Các bước:** 1. Tính áp lực `a` từ áp lực giờ, số giờ làm, lịch, hậu quả sai sót và xung đột. 2. Áp cùng hao sức nền cho hai ngày làm. 3. Giữ hao sức nền và thay `a`.
- **Kết quả mong đợi:** trọng số lần lượt là 2:2:1:1:1. Cả hai ngày dùng `hao sức nền × (1 + 0,15 × a)`. Khi `a = 0` kết quả bằng mức nền. Áp lực tăng làm hao sức tăng
- **Hậu điều kiện:** không có
- **Tự động hoá:** `health.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-K-DT-03 · Chọn buff và giữ trần điểm nhóm trong ca

- **Nguồn:** D-113, D-136, D-138, D-152; Kinh tế và sức khoẻ §B2.4; ERD `SCENARIO_RUN.buff_total`, `buff_breakdown`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định (kèm property-based)
- **Ưu tiên:** Cao
- **Tiền điều kiện:** ca có chấm điểm với trần 240 cho nhóm soft skill G
- **Dữ liệu vào:** vật phẩm nhẹ, vừa, mạnh, lá Vận may; nhóm G thuộc cung có buff; điểm gốc dương và âm
- **Các bước:** 1. Chọn buff trước ca. 2. Thử chọn trùng bậc, trùng nhóm hoặc thêm món sau khi bắt đầu. 3. Chấm G với lá Vận may 50% trong bộ thử và buff cung 12%.
- **Kết quả mong đợi:**

| Trường hợp                                                           | Kết quả                             |
| -------------------------------------------------------------------- | ----------------------------------- |
| mỗi bậc một món và một lá Vận may, bốn nhóm khác nhau, chọn trước ca | chấp nhận cả bốn                    |
| trùng bậc, trùng nhóm hoặc chọn thêm sau khi vào ca                  | từ chối                             |
| G có 100 điểm dương, mức buff kết hợp 62% sau chấm                   | giữ điểm gốc 100, điểm sau buff 162 |
| G có 160 điểm dương với cùng buff                                    | kẹp điểm sau buff ở 240             |
| G có điểm gốc âm với cùng buff                                       | giữ nguyên điểm âm                  |

- **Hậu điều kiện:** `buff_breakdown` liệt kê từng nguồn
- **Tự động hoá:** `packages/game-core/src/domain/buff.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-K-BVA-04 · Bảng giá cửa hàng chung bằng xu

- **Nguồn:** D-133, D-152; Kinh tế và sức khoẻ §B2.4; 07 A28/C5
- **Cấp · loại · kỹ thuật:** Unit · dữ liệu · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** một bảng giá thử bằng xu cho mọi nghề và band
- **Dữ liệu vào:** món buff, vé nhiệm vụ phụ, quà hoặc vật phẩm mở NPC, món đời sống, món hồi sức và đồ trang trí
- **Các bước:** 1. Đọc giá mỗi món ở hai nghề và hai band. 2. Đọc sáu nhóm hàng.
- **Kết quả mong đợi:** cùng một món có giá xu dương và bằng nhau ở mọi nghề và band. Sáu nhóm dùng chung bảng giá. Giá mỗi món chờ duyệt
- **Hậu điều kiện:** không có
- **Tự động hoá:** `economy.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (giá cụ thể chờ chốt)

### TC-K-GB-01 · Sổ xu chỉ ghi thêm

- **Nguồn:** D-133, D-137, D-139, D-147; ERD `XU_TRANSACTION`, `EXPLORER.balance`
- **Cấp · loại · kỹ thuật:** Integration · dữ liệu · grey box
- **Ưu tiên:** Cao
- **Tiền điều kiện:** Postgres thật, tuần mô phỏng và sự kiện trả lương tối Chủ nhật
- **Dữ liệu vào:** màn chính, OT đủ điều kiện, lượt chơi lại, mua hàng, chạy lại trả lương và đăng nhập, dữ liệu tuần 42
- **Các bước:** 1. Hoàn thành màn chính và đọc ví trước, sau trả lương. 2. Gửi lại yêu cầu trả lương cùng tuần, chơi lại ca và đăng nhập lại; kiểm hai mức điểm với cùng số màn. 3. Trả lương tuần 42. 4. Mua hợp lệ rồi thử mua thiếu xu, chuyển xu, sửa và xoá dòng sổ. 5. So số dư với tổng giao dịch.
- **Kết quả mong đợi:** lương cơ bản ghi một lần vào tối Chủ nhật, bằng số màn chính nhân đơn giá xu mỗi màn. Phiếu lương hiện lương đã kiểm nguồn và tiền OT đủ điều kiện. Gửi lại yêu cầu không trả trùng, chơi lại và đăng nhập không sinh thêm xu. Cùng số màn thì lương cơ bản giữ nguyên khi đổi điểm. Tuần 42 có đúng một khoản thưởng Tết tương đương một tháng lương. Chỉ giao dịch mua hợp lệ ghi khoản trừ. Số dư bằng tổng `amount`, không có phí cố định hay khấu trừ làm phạt
- **Hậu điều kiện:** giao dịch gắn với nguồn hợp lệ và sổ chỉ ghi thêm
- **Tự động hoá:** `ledger.integration.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-K-BVA-05 · Giới hạn thói quen nghề

- **Nguồn:** D-133; ERD `HAS_HABIT.slot_no`; 07 A28/S6
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Thấp
- **Tiền điều kiện:** bộ dữ liệu thử có giới hạn tạm `n`; giới hạn thực tế và quy tắc thay thế chờ duyệt
- **Dữ liệu vào:** explorer có `n − 1` rồi `n` thói quen
- **Các bước:** 1. Thêm một thói quen khi còn một ô. 2. Thử thêm khi ô đã đầy.
- **Kết quả mong đợi:** lần đầu thêm trong giới hạn. Khi đầy, áp quy tắc cấu hình. Số thói quen không vượt `n` và `slot_no` không trùng
- **Hậu điều kiện:** không có
- **Tự động hoá:** `habits.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (danh sách thói quen chặn, xem `TC-K-BLK-01`)

### TC-K-BVA-06 · Ô rảnh trong tuần lịch

- **Nguồn:** D-135, D-137, D-139; ERD `GAP.slots_total`, `slots_used`, `EXPLORER.gap_slots_left`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, giá trị biên
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** tuần có ngày làm, ngày nghỉ và một lượt chơi lại cấp bằng cỗ máy thời gian
- **Dữ liệu vào:** tối còn rảnh, ban ngày của ngày nghỉ, buổi trưa, ô đã dùng và lượt chơi lại
- **Các bước:** 1. Tính các ô rảnh và dùng một ô cho nhiệm vụ phụ. 2. Thử chọn buổi trưa, dùng lại ô đã chiếm hoặc chọn sau khi hết ô. 3. Mở lượt chơi lại.
- **Kết quả mong đợi:** buổi tối và ban ngày của ngày nghỉ có thể dùng nếu còn rảnh. Nhiệm vụ phụ dùng đúng một ô. Từ chối các lần thử ở bước 2. Số ô còn lại bằng tổng số ô rảnh của tuần trừ số ô đã dùng. Chơi lại không có ô rảnh
- **Hậu điều kiện:** `gap_slots_left` khớp lịch và các hoạt động đã ghi
- **Tự động hoá:** `calendar.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-K-DT-04 · Điều kiện thành tựu và tác dụng của vật phẩm

- **Nguồn:** D-110 (§J), D-136; Thành tựu JobQuest §Luật chung; 07 H5
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** bảng thành tựu chờ duyệt, có một huy hiệu Đời sống mẫu và món đồ tương ứng
- **Dữ liệu vào:** điều kiện sai, điều kiện đúng, lặp sự kiện đủ điều kiện, mua món hàng tương ứng
- **Các bước:** 1. Kiểm thành tựu trước và sau khi đủ điều kiện. 2. Lặp sự kiện đủ điều kiện. 3. So ví, điểm kỹ năng, buff và quyền truy cập trước và sau khi mở huy hiệu. 4. Mua món tương ứng ở bộ thử riêng.
- **Kết quả mong đợi:** thành tựu khoá khi chưa đủ điều kiện và chỉ mở một lần. Huy hiệu không đổi ví, điểm, buff hoặc quyền truy cập. Món đồ mua theo luật cửa hàng và có tác dụng theo cấu hình riêng của món đó
- **Hậu điều kiện:** lưu một bản ghi mở thành tựu khi đủ điều kiện
- **Tự động hoá:** `milestones.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (danh sách thành tựu và giá từng món chờ duyệt)

### TC-K-DT-05 · Hồi sức khoẻ

- **Nguồn:** D-135, D-146; Kinh tế và sức khoẻ §B2.2; 07 A28/S3
- **Cấp · loại · kỹ thuật:** Unit · chức năng · black box, bảng quyết định
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** có các luật hồi đã chốt; mức hồi khác đọc từ cấu hình tạm
- **Dữ liệu vào:** buổi tối nghỉ, làm nhiệm vụ phụ hoặc OT; explorer Kiệt sức đủ điều kiện hồi phục; sức khoẻ gần trần
- **Các bước:** 1. Kiểm hồi khi ngủ sau từng loại buổi tối ở mức sức khoẻ thấp. 2. Hoàn thành nhiệm vụ hồi phục khi Kiệt sức. 3. Kiểm hồi bằng nguồn đủ điều kiện khi gần trần. 4. Vào cấp mới, rồi kiểm riêng các nguồn hồi còn lại.
- **Kết quả mong đợi:** ngủ hồi +14 sau tối nghỉ, +10 sau nhiệm vụ phụ, +6 sau OT. Nhiệm vụ hồi phục cộng +20. Mức hồi dừng ở 100. Đổi cấp tự nó không tăng sức khoẻ. Nguồn hồi khác dùng mức cấu hình
- **Hậu điều kiện:** mỗi lần hồi ghi `HEALTH_CHANGE`
- **Tự động hoá:** `health.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực (mức hồi cụ thể ngoài các luật trên chờ chốt)

### TC-K-DU-01 · Thuộc tính dẫn xuất nhóm K tính lại được

- **Nguồn:** D-133, D-137, D-139, D-146; ERD `EXPLORER.balance`, `health_value`, `consecutive_ot`, `gap_slots_left`, `GAP.slots_used`
- **Cấp · loại · kỹ thuật:** Unit · chức năng · white box, luồng dữ liệu (def-use)
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** lịch sử kinh tế và sức khoẻ mẫu
- **Dữ liệu vào:** sổ `XU_TRANSACTION`, sổ `HEALTH_CHANGE`, các lượt chơi và tuần lịch
- **Các bước:** 1. Xoá giá trị lưu của `balance`, `health_value`, `consecutive_ot`, `gap_slots_left`, `slots_used`. 2. Tính lại. 3. So với giá trị lưu.
- **Kết quả mong đợi:** `balance` từ tổng `XU_TRANSACTION.amount`; `health_value` từ sổ `HEALTH_CHANGE`; `consecutive_ot` từ các tuần lịch có OT liên tiếp theo luật tạm ở `TC-K-DT-02`; `slots_used` từ nhật ký hoạt động chiếm ô; `gap_slots_left` từ số ô rảnh của tuần trừ số ô đã dùng. Giá trị tính lại khớp giá trị lưu
- **Hậu điều kiện:** không có
- **Tự động hoá:** `economy.spec.ts`, `health.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-K-EG-01 · Bất biến kinh tế qua chuỗi sự kiện ngẫu nhiên

- **Nguồn:** D-133, D-136, D-137, D-138, D-146, D-152
- **Cấp · loại · kỹ thuật:** Unit · chức năng · đoán lỗi (property-based)
- **Ưu tiên:** Cao
- **Tiền điều kiện:** bộ sinh chuỗi ca làm, mua hàng, OT, nghỉ, nhiệm vụ phụ, mở thành tựu và trả lương
- **Dữ liệu vào:** 1.000 chuỗi ngẫu nhiên với hạt giống cố định
- **Các bước:** 1. Áp 1.000 chuỗi. 2. Kiểm bất biến sau mỗi sự kiện.
- **Kết quả mong đợi:** sức khoẻ trong [0, 100], số dư không âm, sổ chỉ ghi thêm. Mỗi ca tối đa hai lần OT, một món mỗi bậc và một lá Vận may, mỗi món nhắm nhóm kỹ năng khác nhau. Điểm sau buff không vượt trần nhóm của ca
- **Hậu điều kiện:** không có
- **Tự động hoá:** `packages/game-core/src/domain/economy.property.spec.ts` (dự kiến)
- **Trạng thái:** Chờ hiện thực

### TC-K-EG-02 · Mô phỏng kinh tế: khả năng mua căn hộ

- **Nguồn:** Kinh tế và sức khoẻ §B2.8; D-147; 07 A28/C5 và B35
- **Cấp · loại · kỹ thuật:** System · chất lượng · thăm dò (mô phỏng)
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** lương, giá và tham số kinh tế có phiên bản; giá và mục tiêu cân bằng còn tạm
- **Dữ liệu vào:** hai người chơi giả trong cùng một nghề đại diện, một người tiết kiệm và một người tiêu nhiều
- **Các bước:** 1. Mô phỏng cả hai qua nghề đầu với cùng giả định. 2. Ghi mốc mua được căn hộ của từng người nếu có và so số dư cuối.
- **Kết quả mong đợi:** cả hai lượt mô phỏng hoàn tất. Báo thời điểm có thể mua và số dư như quan sát cân bằng. Tiêu chí đạt chờ duyệt
- **Hậu điều kiện:** báo cáo mô phỏng đưa vào chương đánh giá
- **Tự động hoá:** script mô phỏng (dự kiến)
- **Trạng thái:** Chờ hiện thực (tham số chưa chốt)

### TC-K-UC-01 · Cửa hàng, chuẩn bị ca, OT và phiếu lương

- **Nguồn:** D-133, D-137, D-138, D-139, D-146, D-147, D-152; Kinh tế và sức khoẻ §B2.3, §B2.4
- **Cấp · loại · kỹ thuật:** E2E · chức năng · use case
- **Ưu tiên:** Vừa
- **Tiền điều kiện:** explorer có xu, ca được xếp tới giờ tan ca và có ô rảnh hợp lệ
- **Dữ liệu vào:** hai vật phẩm khác bậc cho hai nhóm; món trùng bậc hoặc nhóm; thiếu xu; explorer Kiệt sức
- **Các bước:** 1. Mua và chọn hai món trước ca. 2. Đến giờ tan ca khi còn việc và nhận OT hợp lệ. 3. Kết thúc ca và đọc tổng kết. 4. Đọc lại phiếu lương Chủ nhật. 5. Thử các tình huống lỗi.
- **Kết quả mong đợi:** mỗi món mua trừ xu một lần và cả hai được chọn. OT dùng ô rảnh, đổi ngân sách thời gian và sức khoẻ theo cấu hình. Tổng kết tiếng Việt, buff áp vào điểm dương sau chấm trong trần mỗi nhóm, OT hợp lệ được ghi cho phiếu lương. Phiếu tiếng Việt hiển thị lương tuần một lần cùng OT đủ điều kiện; lương cơ bản theo số màn, không theo điểm. Từ chối mua thiếu xu, chọn trùng bậc, trùng nhóm và không mời OT khi Kiệt sức
- **Hậu điều kiện:** sổ xu và sổ sức khoẻ khớp
- **Tự động hoá:** Playwright (đề xuất)
- **Trạng thái:** Chờ hiện thực

### TC-K-BLK-01 · Các tham số kinh tế còn mở

- **Nguồn:** ERD [CAM]; 07 A28/C5, S3, S5, S6; D-142, D-146, D-139 cho các phần đã chốt
- **Trạng thái:** Chặn – chờ chốt. Mục tiêu: kiểm giá từng món, mức hồi chưa chốt, danh sách và giới hạn thói quen, vị trí đồ trang trí và tác động, cảnh báo OT theo cấu hình đã duyệt. Lý do chặn: các tham số và quy tắc này vẫn chờ duyệt

## Mục tiêu white box

### WB-K-01 · Hàm thuần kinh tế và sức khoẻ trong `game-core` (dự kiến, chưa có code)

- **Tiêu chí phủ:** MC/DC cho điều kiện mời OT (bậc sức khoẻ, giờ, công việc còn lại, ô rảnh và số lần OT) và điều kiện chọn buff; phủ nhánh cho kẹp điểm sau buff và sức khoẻ, kiểm dùng chung giá xu
- **Nhánh cần phủ:** theo bảng quyết định `TC-K-DT-01`, `TC-K-DT-03`, `TC-K-DT-05`
- **Hiện có:** chưa có code
- **Trạng thái:** Chờ hiện thực
