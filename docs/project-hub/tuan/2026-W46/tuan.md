# Tuần 46 · 9/11 → 15/11/2026

> Buổi họp T7/CN trước tuần này là buổi mở đầu tuần. Minutes: skill `/capstone-meeting-minutes`. Đối chiếu giao với làm được: skill `/capstone-weekly-progress` (thường chiều T6).

## Buổi họp

<!-- Mỗi buổi một dòng, link tới file minutes trong thư mục này. -->

- [7/11 (T7) · Gặp cô · Game design W45: kinh tế, sức khoẻ, OT, NPC, cột mốc](2026-11-07_gap-co.md)

## Task giao

| ID      | Ai   | Task                                                                                                                                    | Hạn      | Nguồn                               | Trạng thái | Bằng chứng                                                                                                                                                                                                                                                   |
| ------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| T0711.1 | Phúc | OT chỉ ở buổi tối và ngày nghỉ; tính lại thời gian mỗi màn, mỗi cấp; luật xếp nhiệm vụ phụ vào cấp (nhận xét 1, 4; 07 B30)              | T6 13/11 | [7/11 gặp cô](2026-11-07_gap-co.md) | ⏳         | 11/11: bản sửa ở mục "Bản 2" của [báo cáo kinh tế](../../../../research/reports/Kinh%20tế%20và%20sức%20khoẻ%20JobQuest.md) trên nhánh `docs/game-design-w46`, chưa merge: B2.1, B2.3, B2.5; `lich_cap_man.py`                                                |
| T0711.2 | Phúc | Một bảng giá chung thay hai thước u và X; bỏ trần +50% để nhiều tiền buff nhanh hơn; chạy lại mô phỏng cân bằng (nhận xét 2, 7; 07 B31) | T6 13/11 | [7/11 gặp cô](2026-11-07_gap-co.md) | ⏳         | 11/11: bản sửa ở mục "Bản 2" của [báo cáo kinh tế](../../../../research/reports/Kinh%20tế%20và%20sức%20khoẻ%20JobQuest.md) trên nhánh `docs/game-design-w46`, chưa merge: B2.4, B2.8; mô phỏng bản 2                                                         |
| T0711.3 | Phúc | Nhiệm vụ phụ tốn sức khoẻ, chiếm một màn, mở cảnh thêm khi có nhà hay tương tác (nhận xét 3; 07 B32)                                    | T6 13/11 | [7/11 gặp cô](2026-11-07_gap-co.md) | ⏳         | 11/11: bản sửa ở mục "Bản 2" của [báo cáo kinh tế](../../../../research/reports/Kinh%20tế%20và%20sức%20khoẻ%20JobQuest.md) trên nhánh `docs/game-design-w46`, chưa merge: B2.5                                                                               |
| T0711.4 | Phúc | Bảng các mốc mở NPC: mở thế nào, để làm gì (nhận xét 5; 07 B33)                                                                         | T6 13/11 | [7/11 gặp cô](2026-11-07_gap-co.md) | ⏳         | 11/11: bản sửa ở mục "Bản 2" của [báo cáo kinh tế](../../../../research/reports/Kinh%20tế%20và%20sức%20khoẻ%20JobQuest.md) trên nhánh `docs/game-design-w46`, chưa merge: B2.6                                                                               |
| T0711.5 | Phúc | Sức khoẻ ba mức hiện bằng thanh, tiêu theo buổi trong ngày, ghi cụ thể mỗi mức và mỗi việc cộng trừ bao nhiêu (nhận xét 6, 8; 07 B34)   | T6 13/11 | [7/11 gặp cô](2026-11-07_gap-co.md) | ⏳         | 11/11: bản sửa ở mục "Bản 2" của [báo cáo kinh tế](../../../../research/reports/Kinh%20tế%20và%20sức%20khoẻ%20JobQuest.md) trên nhánh `docs/game-design-w46`, chưa merge: B2.2                                                                               |
| T0711.6 | Phúc | Lương sát thực tế, và trả lời cô về chuyện nghề lương cao đòi học vấn trước (nhận xét 9; 07 B35)                                        | T6 13/11 | [7/11 gặp cô](2026-11-07_gap-co.md) | ⏳         | 11/11: bản sửa ở mục "Bản 2" của [báo cáo kinh tế](../../../../research/reports/Kinh%20tế%20và%20sức%20khoẻ%20JobQuest.md) trên nhánh `docs/game-design-w46`, chưa merge: B2.4; cột `xu_ban2`, `cap_dao_tao` của `luong_quy_xu.csv`                          |
| T0711.7 | Phúc | Chuyển cột mốc thành thành tựu; bảng khoảng 100 thành tựu có điều kiện (nhận xét 10; 07 B36, H5)                                        | T6 13/11 | [7/11 gặp cô](2026-11-07_gap-co.md) | ⏳         | 11/11: [`Thành tựu JobQuest.md`](../../../../research/reports/Thành%20tựu%20JobQuest.md) (100 huy hiệu, 7 loại) và B2.7, nhánh `docs/game-design-w46`, chưa merge. 20/11: bản 124 huy hiệu kèm đề xuất cắt còn 100, chưa duyệt; dời sang tuần 23/11 (07 B36) |

## Làm thêm ngoài task giao

<!-- capstone-weekly-progress: việc có trong git/PR nhưng không gắn với task nào ở trên. -->

## Đã nộp / trình bày cho cô

<!-- Report, deck, demo. capstone-sync-report và capstone-meeting-minutes ghi vào đây. -->

- 7/11 (T7): Phúc trình bày [deck game design W45](../../slides/JobQuest_GameDesign_Deck_W45.html) (bản chốt 6/11). Cô góp ý 10 điểm về OT, giá, nhiệm vụ phụ, lịch, NPC, sức khoẻ, lương, cột mốc ([minutes](2026-11-07_gap-co.md))

## Theo người

<!-- capstone-weekly-progress: mỗi người 3–8 dòng, Đã xong / Đang làm / Quy ước. -->

## Chuyển sang tuần sau

<!-- Task ↪ và việc cần để ý. -->
