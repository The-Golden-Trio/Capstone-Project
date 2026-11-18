# Kết quả mô phỏng cân bằng (bản 2.1, 12/11/2026)

Chạy `mo_phong_can_bang.py` (bản 2.1) với luật lịch mới: **một cấp là một tuần**, màn chính rải vào các ngày làm, ô rảnh là mọi buổi tối cộng ban ngày của ngày nghỉ, ngủ sau mỗi ngày, lương trả tối Chủ nhật. Giữ các luật của bản 2: OT chỉ buổi tối hoặc ngày nghỉ, nhiệm vụ phụ tốn sức khoẻ, sức khoẻ ba mức. 5 nghề × 3 mức chơi × 4 kiểu, 300 lượt mỗi tổ hợp. Mọi số là số tạm. Các bảng dưới là bản 2.1, chưa có ngày nghỉ lễ; bản 2.2 (18/11) thêm lễ và thưởng Tết ở mục cuối file.

Lệnh chạy cho từng cấu hình (từ gốc repo):

```
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" rieng can co khong
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong khong
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung can khong co
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong co
```

## So bốn cấu hình

**Người chơi yếu, kiểu cân bằng: tỉ lệ kẹt · số lần chơi lại cả nghề · số tuần cả nghề.** Kẹt là sau 2 tuần ở lại một cấp vẫn chưa đủ điểm lên cấp, với ngưỡng liên tục 60% (khắt khe hơn D-114 thật), nên đây là mức trên.

| Cấu hình | Lao động trồng trọt | Nhân viên phục vụ nhà hàng | Điều dưỡng | Bác sĩ | Lập trình viên Back-end |
|---|---|---|---|---|---|
| Luật giá bản 1: giá theo xu của nghề, căn bậc hai, một ô buff, trần +50% | 5% · 20,1 · 8,2 | 11% · 19,0 · 9,2 | 9% · 21,7 · 10,6 | 2% · 23,1 · 11,3 | 15% · 19,8 · 10,1 |
| Theo góp ý, chưa có lưới đỡ | 16% · 21,3 · 7,9 | 14% · 18,1 · 8,9 | 9% · 20,6 · 10,4 | 6% · 19,7 · 10,4 | 8% · 15,8 · 9,7 |
| Giá chung, bỏ trần, giữ căn bậc hai, có lưới đỡ | 0% · 18,0 · 8,0 | 1% · 16,3 · 9,2 | 0% · 19,4 · 10,7 | 0% · 18,2 · 10,4 | 1% · 16,4 · 10,2 |
| **Đề xuất:** giá chung, bỏ trần, lương tỉ lệ thẳng, có lưới đỡ | 1% · 19,4 · 8,2 | 1% · 17,0 · 9,4 | 0% · 19,4 · 10,7 | 1% · 18,5 · 10,5 | 1% · 14,7 · 9,9 |

**Người chơi trung bình: % quỹ (có buff) theo kiểu cày OT / cân bằng / tiết kiệm / tiêu hết.**

| Cấu hình | Lao động trồng trọt | Nhân viên phục vụ nhà hàng | Điều dưỡng | Bác sĩ | Lập trình viên Back-end |
|---|---|---|---|---|---|
| Luật giá bản 1: giá theo xu của nghề, căn bậc hai, một ô buff, trần +50% | 74 / 76 / 75 / 75 | 73 / 76 / 74 / 74 | 72 / 76 / 72 / 73 | 73 / 76 / 73 / 74 | 76 / 77 / 76 / 74 |
| Theo góp ý, chưa có lưới đỡ | 73 / 76 / 75 / 74 | 73 / 76 / 74 / 74 | 73 / 76 / 72 / 73 | 76 / 78 / 75 / 74 | 81 / 80 / 77 / 75 |
| Giá chung, bỏ trần, giữ căn bậc hai, có lưới đỡ | 73 / 76 / 75 / 74 | 73 / 76 / 74 / 74 | 73 / 76 / 72 / 73 | 74 / 78 / 74 / 74 | 78 / 79 / 76 / 75 |
| **Đề xuất:** giá chung, bỏ trần, lương tỉ lệ thẳng, có lưới đỡ | 73 / 76 / 75 / 74 | 73 / 76 / 74 / 74 | 73 / 76 / 72 / 73 | 76 / 78 / 75 / 74 | 81 / 80 / 77 / 75 |

## Bảng đầy đủ của cấu hình đề xuất

Cột "Màn Mệt / Kiệt sức" là tỉ lệ màn bắt đầu ở mức đó. "Tuần cả nghề" là số tuần lịch từ cấp đầu tới hết cấp cuối, gồm tuần ở lại. "OT mỗi tuần" đếm cả OT buổi tối lẫn OT ngày nghỉ. "Nhiệm vụ phụ" là số nhiệm vụ phụ có điểm cả nghề. Cột cột mốc ghi cấp trung vị lúc mua, trong ngoặc là tỉ lệ lượt chơi có mua.

| Nghề | Mức chơi | Kiểu | % quỹ (có buff) | % quỹ gốc | Nhóm thấp nhất | Chơi lại | Tuần cả nghề | Kẹt | Màn Mệt / Kiệt sức | OT mỗi tuần | Nhiệm vụ phụ | Xu kiếm | Buff | Sức khoẻ | Cột mốc | Xu còn | Buff vĩnh viễn | Phòng riêng | Xe máy | Căn hộ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Lao động trồng trọt | yếu | cày OT | 62% | 57% | 59% | 23.6 | 8.3 | 17% | 37% / 3% | 1.75 | 13.8 | 1766 | 1311 | 133 | 0 | 290 | 0.0 | — | — | — |
| Lao động trồng trọt | yếu | cân bằng | 64% | 58% | 61% | 19.4 | 8.2 | 1% | 1% / 0% | 0.19 | 19.7 | 1763 | 1112 | 4 | 239 | 214 | 4.4 | 5 (47%) | — | — |
| Lao động trồng trọt | yếu | tiết kiệm | 64% | 59% | 60% | 22.1 | 8.4 | 7% | 5% / 0% | 0.38 | 18.2 | 1803 | 700 | 0 | 559 | 329 | 3.7 | 2 (93%) | 5 (2%) | — |
| Lao động trồng trọt | yếu | tiêu hết | 63% | 59% | 60% | 23.1 | 8.8 | 1% | 0% / 0% | 0.00 | 19.8 | 1887 | 702 | 0 | 0 | 150 | 0.0 | — | — | — |
| Lao động trồng trọt | trung bình | cày OT | 73% | 69% | 69% | 0.7 | 5.1 | 0% | 36% / 2% | 1.63 | 11.6 | 1179 | 767 | 84 | 0 | 314 | 0.0 | — | — | — |
| Lao động trồng trọt | trung bình | cân bằng | 76% | 70% | 72% | 0.5 | 5.1 | 0% | 1% / 0% | 0.12 | 19.2 | 1161 | 512 | 4 | 233 | 221 | 4.4 | 5 (44%) | — | — |
| Lao động trồng trọt | trung bình | tiết kiệm | 75% | 70% | 71% | 0.5 | 5.1 | 0% | 3% / 0% | 0.20 | 18.6 | 1164 | 239 | 0 | 300 | 435 | 3.8 | 3 (100%) | — | — |
| Lao động trồng trọt | trung bình | tiêu hết | 74% | 70% | 70% | 0.5 | 5.1 | 0% | 0% / 0% | 0.01 | 19.4 | 1157 | 367 | 0 | 0 | 150 | 0.0 | — | — | — |
| Lao động trồng trọt | giỏi | cày OT | 89% | 85% | 85% | 0.0 | 5.0 | 0% | 35% / 1% | 1.16 | 14.5 | 1153 | 756 | 11 | 0 | 336 | 0.0 | — | — | — |
| Lao động trồng trọt | giỏi | cân bằng | 90% | 85% | 86% | 0.0 | 5.0 | 0% | 0% / 0% | 0.11 | 19.3 | 1148 | 448 | 4 | 383 | 98 | 4.9 | 5 (94%) | — | — |
| Lao động trồng trọt | giỏi | tiết kiệm | 90% | 85% | 85% | 0.0 | 5.0 | 0% | 3% / 0% | 0.20 | 18.5 | 1151 | 166 | 0 | 342 | 452 | 3.8 | 3 (100%) | — | — |
| Lao động trồng trọt | giỏi | tiêu hết | 89% | 85% | 85% | 0.0 | 5.0 | 0% | 0% / 0% | 0.00 | 19.4 | 1144 | 360 | 0 | 0 | 150 | 0.0 | — | — | — |
| Nhân viên phục vụ nhà hàng | yếu | cày OT | 62% | 56% | 58% | 23.5 | 9.5 | 24% | 53% / 7% | 2.26 | 14.9 | 2884 | 2101 | 383 | 0 | 342 | 0.0 | — | — | — |
| Nhân viên phục vụ nhà hàng | yếu | cân bằng | 64% | 57% | 61% | 17.0 | 9.4 | 1% | 2% / 0% | 0.08 | 23.5 | 2860 | 1671 | 15 | 653 | 267 | 5.2 | 2 (99%) | 6 (53%) | — |
| Nhân viên phục vụ nhà hàng | yếu | tiết kiệm | 64% | 59% | 60% | 22.8 | 10.1 | 10% | 5% / 0% | 0.20 | 21.8 | 3069 | 716 | 0 | 1841 | 306 | 3.6 | 2 (91%) | 1 (99%) | 6 (72%) |
| Nhân viên phục vụ nhà hàng | yếu | tiêu hết | 63% | 59% | 59% | 23.2 | 10.5 | 3% | 3% / 0% | 0.04 | 23.3 | 3197 | 852 | 1 | 0 | 150 | 0.0 | — | — | — |
| Nhân viên phục vụ nhà hàng | trung bình | cày OT | 73% | 68% | 69% | 1.4 | 6.3 | 0% | 55% / 6% | 2.18 | 12.6 | 2014 | 1316 | 248 | 0 | 392 | 0.0 | — | — | — |
| Nhân viên phục vụ nhà hàng | trung bình | cân bằng | 76% | 70% | 72% | 0.6 | 6.1 | 0% | 7% / 0% | 0.13 | 21.1 | 1960 | 824 | 87 | 623 | 190 | 4.1 | 4 (100%) | 6 (56%) | — |
| Nhân viên phục vụ nhà hàng | trung bình | tiết kiệm | 74% | 69% | 69% | 0.6 | 6.1 | 0% | 21% / 0% | 0.07 | 21.0 | 1962 | 320 | 0 | 1280 | 114 | 3.2 | 2 (100%) | 6 (95%) | — |
| Nhân viên phục vụ nhà hàng | trung bình | tiêu hết | 74% | 70% | 70% | 0.7 | 6.1 | 0% | 13% / 0% | 0.20 | 22.6 | 1964 | 462 | 24 | 0 | 150 | 0.0 | — | — | — |
| Nhân viên phục vụ nhà hàng | giỏi | cày OT | 89% | 84% | 85% | 0.0 | 6.0 | 0% | 65% / 5% | 1.78 | 13.8 | 1940 | 1322 | 107 | 0 | 415 | 0.0 | — | — | — |
| Nhân viên phục vụ nhà hàng | giỏi | cân bằng | 91% | 85% | 87% | 0.0 | 6.0 | 0% | 7% / 0% | 0.01 | 21.7 | 1931 | 778 | 87 | 641 | 175 | 4.1 | 4 (100%) | 6 (60%) | — |
| Nhân viên phục vụ nhà hàng | giỏi | tiết kiệm | 90% | 85% | 85% | 0.0 | 6.0 | 0% | 19% / 0% | 0.06 | 21.1 | 1934 | 236 | 0 | 1300 | 141 | 3.2 | 2 (100%) | 6 (100%) | — |
| Nhân viên phục vụ nhà hàng | giỏi | tiêu hết | 89% | 85% | 85% | 0.0 | 6.0 | 0% | 9% / 0% | 0.00 | 22.9 | 1930 | 450 | 1 | 0 | 150 | 0.0 | — | — | — |
| Điều dưỡng | yếu | cày OT | 63% | 56% | 59% | 27.3 | 10.6 | 28% | 59% / 9% | 1.97 | 16.2 | 3996 | 3065 | 459 | 0 | 390 | 0.0 | — | — | — |
| Điều dưỡng | yếu | cân bằng | 64% | 57% | 61% | 19.4 | 10.7 | 0% | 7% / 0% | 0.14 | 26.0 | 4052 | 1986 | 129 | 1341 | 290 | 6.5 | 2 (100%) | 5 (100%) | — |
| Điều dưỡng | yếu | tiết kiệm | 64% | 58% | 60% | 27.9 | 11.8 | 11% | 19% / 1% | 0.41 | 24.1 | 4488 | 808 | 0 | 2873 | 553 | 6.2 | 2 (95%) | 1 (100%) | 5 (90%) |
| Điều dưỡng | yếu | tiêu hết | 63% | 58% | 60% | 27.4 | 12.0 | 3% | 8% / 0% | 0.11 | 26.9 | 4546 | 991 | 14 | 0 | 150 | 0.0 | — | — | — |
| Điều dưỡng | trung bình | cày OT | 73% | 67% | 69% | 1.6 | 7.3 | 0% | 59% / 8% | 1.90 | 12.8 | 2852 | 2063 | 303 | 0 | 427 | 0.0 | — | — | — |
| Điều dưỡng | trung bình | cân bằng | 76% | 70% | 72% | 0.8 | 7.1 | 0% | 10% / 0% | 0.16 | 20.9 | 2775 | 1053 | 166 | 1151 | 166 | 4.6 | 3 (100%) | 6 (98%) | — |
| Điều dưỡng | trung bình | tiết kiệm | 72% | 67% | 68% | 0.9 | 7.2 | 0% | 51% / 0% | 0.09 | 18.1 | 2787 | 406 | 0 | 1863 | 311 | 2.4 | 2 (100%) | 5 (100%) | 7 (70%) |
| Điều dưỡng | trung bình | tiêu hết | 73% | 69% | 69% | 0.8 | 7.2 | 0% | 40% / 0% | 0.54 | 22.3 | 2791 | 554 | 121 | 0 | 150 | 0.0 | — | — | — |
| Điều dưỡng | giỏi | cày OT | 89% | 84% | 86% | 0.0 | 7.0 | 0% | 70% / 7% | 1.56 | 13.6 | 2739 | 2045 | 142 | 0 | 450 | 0.0 | — | — | — |
| Điều dưỡng | giỏi | cân bằng | 91% | 85% | 87% | 0.0 | 7.0 | 0% | 9% / 0% | 0.00 | 21.4 | 2724 | 991 | 158 | 1158 | 171 | 4.7 | 3 (100%) | 6 (98%) | — |
| Điều dưỡng | giỏi | tiết kiệm | 89% | 85% | 85% | 0.0 | 7.0 | 0% | 54% / 0% | 0.09 | 17.8 | 2733 | 315 | 0 | 2081 | 125 | 2.3 | 2 (100%) | 5 (100%) | 7 (98%) |
| Điều dưỡng | giỏi | tiêu hết | 89% | 85% | 85% | 0.0 | 7.0 | 0% | 37% / 0% | 0.00 | 24.5 | 2724 | 540 | 15 | 0 | 150 | 0.0 | — | — | — |
| Bác sĩ | yếu | cày OT | 64% | 55% | 60% | 23.8 | 10.4 | 19% | 58% / 8% | 2.10 | 18.1 | 8255 | 5608 | 411 | 1058 | 1046 | 0.8 | 4 (81%) | 2 (82%) | — |
| Bác sĩ | yếu | cân bằng | 67% | 57% | 63% | 18.5 | 10.5 | 1% | 6% / 0% | 0.12 | 26.6 | 8372 | 3295 | 75 | 3479 | 1239 | 6.9 | 2 (99%) | 1 (100%) | 4 (99%) |
| Bác sĩ | yếu | tiết kiệm | 65% | 58% | 60% | 23.5 | 10.7 | 14% | 15% / 1% | 0.34 | 23.7 | 8594 | 890 | 0 | 2757 | 4695 | 6.1 | 2 (88%) | 1 (100%) | 4 (86%) |
| Bác sĩ | yếu | tiêu hết | 63% | 59% | 60% | 27.2 | 11.9 | 4% | 7% / 0% | 0.10 | 26.7 | 9586 | 983 | 11 | 0 | 150 | 0.0 | — | — | — |
| Bác sĩ | trung bình | cày OT | 76% | 68% | 72% | 1.5 | 7.3 | 0% | 61% / 6% | 2.03 | 14.3 | 6232 | 3406 | 254 | 1300 | 1178 | 1.0 | 5 (100%) | 2 (100%) | — |
| Bác sĩ | trung bình | cân bằng | 78% | 70% | 74% | 0.7 | 7.1 | 0% | 10% / 0% | 0.17 | 22.7 | 6103 | 1128 | 119 | 3500 | 1122 | 6.2 | 2 (100%) | 1 (100%) | 5 (100%) |
| Bác sĩ | trung bình | tiết kiệm | 75% | 69% | 71% | 0.9 | 7.2 | 0% | 23% / 0% | 0.10 | 21.9 | 6205 | 424 | 0 | 3100 | 2451 | 5.9 | 2 (100%) | 1 (100%) | 4 (100%) |
| Bác sĩ | trung bình | tiêu hết | 74% | 69% | 69% | 0.8 | 7.2 | 0% | 30% / 0% | 0.41 | 23.4 | 6128 | 554 | 82 | 0 | 150 | 0.0 | — | — | — |
| Bác sĩ | giỏi | cày OT | 92% | 84% | 88% | 0.0 | 7.0 | 0% | 70% / 5% | 1.57 | 15.3 | 6052 | 3302 | 105 | 1300 | 1231 | 1.0 | 5 (100%) | 2 (100%) | — |
| Bác sĩ | giỏi | cân bằng | 92% | 85% | 89% | 0.0 | 7.0 | 0% | 10% / 0% | 0.01 | 23.1 | 6020 | 1007 | 105 | 3500 | 1168 | 6.3 | 2 (100%) | 1 (100%) | 5 (100%) |
| Bác sĩ | giỏi | tiết kiệm | 90% | 85% | 86% | 0.0 | 7.0 | 0% | 23% / 0% | 0.10 | 21.7 | 6107 | 270 | 0 | 3100 | 2509 | 5.8 | 2 (100%) | 1 (100%) | 4 (100%) |
| Bác sĩ | giỏi | tiêu hết | 89% | 85% | 85% | 0.0 | 7.0 | 0% | 28% / 0% | 0.00 | 24.9 | 6016 | 540 | 11 | 0 | 150 | 0.0 | — | — | — |
| Lập trình viên Back-end | yếu | cày OT | 67% | 56% | 63% | 13.6 | 9.7 | 1% | 5% / 0% | 1.02 | 26.8 | 9618 | 6392 | 27 | 1294 | 1732 | 1.0 | 3 (99%) | 2 (100%) | — |
| Lập trình viên Back-end | yếu | cân bằng | 68% | 57% | 64% | 14.7 | 9.9 | 1% | 1% / 0% | 0.29 | 27.8 | 9682 | 4151 | 2 | 3479 | 1773 | 7.0 | 2 (99%) | 1 (100%) | 4 (99%) |
| Lập trình viên Back-end | yếu | tiết kiệm | 65% | 58% | 60% | 21.0 | 10.6 | 11% | 1% / 0% | 0.36 | 25.4 | 10403 | 943 | 0 | 2812 | 6384 | 6.3 | 2 (89%) | 1 (100%) | 4 (89%) |
| Lập trình viên Back-end | yếu | tiêu hết | 63% | 59% | 60% | 26.4 | 12.2 | 2% | 0% / 0% | 0.00 | 27.5 | 11886 | 1006 | 0 | 0 | 150 | 0.0 | — | — | — |
| Lập trình viên Back-end | trung bình | cày OT | 81% | 70% | 78% | 0.7 | 7.1 | 0% | 7% / 0% | 0.99 | 25.5 | 7616 | 4400 | 23 | 1300 | 1733 | 1.0 | 4 (100%) | 2 (100%) | — |
| Lập trình viên Back-end | trung bình | cân bằng | 80% | 70% | 77% | 0.7 | 7.1 | 0% | 1% / 0% | 0.28 | 27.6 | 7551 | 2015 | 1 | 3500 | 1760 | 7.0 | 2 (100%) | 1 (100%) | 5 (100%) |
| Lập trình viên Back-end | trung bình | tiết kiệm | 77% | 70% | 73% | 0.6 | 7.1 | 0% | 1% / 0% | 0.32 | 27.3 | 7713 | 291 | 0 | 3100 | 4077 | 7.0 | 2 (100%) | 1 (100%) | 4 (100%) |
| Lập trình viên Back-end | trung bình | tiêu hết | 75% | 70% | 70% | 0.6 | 7.1 | 0% | 0% / 0% | 0.00 | 27.6 | 7470 | 551 | 0 | 0 | 150 | 0.0 | — | — | — |
| Lập trình viên Back-end | giỏi | cày OT | 93% | 85% | 90% | 0.0 | 7.0 | 0% | 6% / 0% | 0.92 | 26.1 | 7533 | 3808 | 10 | 1300 | 2236 | 1.0 | 4 (100%) | 2 (100%) | — |
| Lập trình viên Back-end | giỏi | cân bằng | 93% | 85% | 90% | 0.0 | 7.0 | 0% | 0% / 0% | 0.28 | 27.6 | 7477 | 1676 | 1 | 3500 | 2022 | 7.0 | 2 (100%) | 1 (100%) | 5 (100%) |
| Lập trình viên Back-end | giỏi | tiết kiệm | 91% | 85% | 87% | 0.0 | 7.0 | 0% | 1% / 0% | 0.31 | 27.2 | 7634 | 155 | 0 | 3100 | 4135 | 7.0 | 2 (100%) | 1 (100%) | 4 (100%) |
| Lập trình viên Back-end | giỏi | tiêu hết | 89% | 85% | 85% | 0.0 | 7.0 | 0% | 0% / 0% | 0.00 | 27.6 | 7396 | 540 | 0 | 0 | 150 | 0.0 | — | — | — |

## Ngày nghỉ lễ và thưởng Tết (bản 2.2, 18/11/2026)

Bản 2.2 thêm vào `mo_phong_can_bang.py` năm lễ có ngày nghỉ (Điều 112 BLLĐ 2019) và thưởng Tết (V9). Mọi luật dưới đây là **đề xuất, số tạm**, chưa ghi vào `02-quyet-dinh.md`.

**Luật cài trong mô phỏng**
1. Ngày lễ tính theo ngày tuyệt đối (ngày 0 = T2 11/4/2016), đọc từ `lich_dip.csv`, nhóm "Lễ có ngày nghỉ". Danh sách script in ra, đã đối chiếu: Giỗ Tổ T7 16/4 (tuần 1); 30/4 và 1/5 là T7 và CN (tuần 3); Quốc khánh T6 2/9 và T7 3/9 (tuần 21); Tết Dương lịch CN 1/1 (tuần 38); Tết Nguyên đán T6 27/1 tới T3 31/1, tức 27/1 là ngày cuối năm, mùng 1 là T7 28/1 (tuần 42, sang tuần 43 hai ngày T2 và T3). Ngày 18/11 lịch dịp tách 30/4 và 1/5 thành hai dòng (L02, L06), mỗi dòng một ngày nghỉ; các ngày nghỉ không đổi, chạy lại lễ bật tuần 1 ra đúng từng số của bảng.
2. Lễ rơi vào **ngày làm** thì ngày đó thành ngày nghỉ, ban ngày là ô rảnh (theo nhánh ngày nghỉ hiện có, gồm OT cuối tuần của kiểu cày OT). Lễ rơi vào **ngày nghỉ hằng tuần** thì nghỉ bù vào ngày làm kế tiếp chưa nghỉ, có thể sang tuần sau (Điều 111).
3. Nơi làm theo ca hoặc theo lịch (`xoay_ca_ca_tuan`, `theo_lich`, `theo_viec`): mỗi ngày lễ rơi vào ngày làm có xác suất `HOLIDAY_WORK = 0,5` vẫn đi làm, khi đó không nghỉ, không bù, thêm 200% lương ngày (tổng 300%, Điều 98), lương ngày = xu × m / số ngày làm. Các lần bốc dùng một `random.Random` riêng (seed × 7919 + 1) nên luồng rng chính không đổi.
4. Số màn của tuần = min(số màn của cấp, số ngày làm thực), dư thì gộp keyword (quỹ điểm không đổi). Lương tuần vẫn là xu × m. Tuần chơi lại cũng theo luật này: mỗi ngày làm chơi lại một màn, nên số lần chơi lại bằng số ngày làm thực.
5. Thưởng Tết: tối Chủ nhật tuần 42, cộng thêm 4,3 × xu × m của cấp đang chơi.
6. Tuần bắt đầu của nghề là tham số; lịch quá tuần 52 thì quay lại tuần 1.

Lệnh chạy (từ gốc repo). Hai đối số mới đứng sau `[lưới]`: `[lễ]` (`co` mặc định hoặc `khong`) và `[tuần bắt đầu]` (mặc định 1). Output của từng lần chạy in thêm danh sách ngày lễ để tự kiểm và một bảng nhỏ về tác động của lễ.

```
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong co khong 1
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong co co 1
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong co co 19
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong co co 37
```

Cả bốn chạy cấu hình đề xuất (giá chung, bỏ trần, lương tỉ lệ thẳng, có lưới đỡ), 300 lượt mỗi tổ hợp. Ba tuần bắt đầu: **1** là nghề đầu (Giỗ Tổ, 30/4 và 1/5); **19** là nghề thứ 4 (Quốc khánh ở tuần 21); **37** là nghề thứ 7 (Tết Dương lịch tuần 38, Tết Nguyên đán tuần 42).

**Kiểm hồi quy.** Lần chạy `lễ khong, tuần 1` cho đúng từng số của bảng đầy đủ bản 2.1 ở trên (62 dòng gồm tiêu đề, so từng ký tự, không lệch dòng nào). Ví dụ người yếu cân bằng: Trồng trọt `1% · 19,4 · 8,2`, Back-end `1% · 14,7 · 9,9`. Dòng "Không lễ" của các bảng dưới là chính lần chạy này.

**Sai số mẫu** (đo riêng, 300 lượt, cấu hình không lễ, hai nghề điều dưỡng và nhà hàng): % quỹ người trung bình cân bằng ±0,1 điểm; tỉ lệ màn Mệt khi cày OT ±0,6 tới 0,8 điểm; số lần chơi lại người yếu ±0,2; tỉ lệ kẹt khoảng 1% thì ±0,6 điểm. Chênh dưới mức đó không đáng đọc.

### So mốc không lễ với có lễ

**Người chơi yếu, kiểu cân bằng: tỉ lệ kẹt · số lần chơi lại cả nghề · số tuần cả nghề**

| Cấu hình | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
|---|---|---|---|---|---|
| Không lễ (mốc, = bản 2.1) | 1% · 19,4 · 8,2 | 1% · 17,0 · 9,4 | 0% · 19,4 · 10,7 | 1% · 18,5 · 10,5 | 1% · 14,7 · 9,9 |
| Lễ, bắt đầu tuần 1 | 0% · 19,0 · 8,3 | 2% · 16,1 · 9,4 | 1% · 18,3 · 10,8 | 1% · 17,2 · 10,5 | 2% · 13,8 · 9,9 |
| Lễ, bắt đầu tuần 19 | 2% · 18,4 · 8,1 | 2% · 16,2 · 9,3 | 1% · 18,7 · 10,6 | 1% · 17,1 · 10,3 | 2% · 13,8 · 9,8 |
| Lễ, bắt đầu tuần 37 | 2% · 18,1 · 8,2 | 3% · 15,3 · 9,2 | 1% · 15,9 · 10,3 | 3% · 14,2 · 9,8 | 2% · 13,0 · 9,8 |

**Người chơi trung bình: % quỹ (có buff) theo kiểu cày OT / cân bằng / tiết kiệm / tiêu hết**

| Cấu hình | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
|---|---|---|---|---|---|
| Không lễ (mốc, = bản 2.1) | 73 / 76 / 75 / 74 | 73 / 76 / 74 / 74 | 73 / 76 / 72 / 73 | 76 / 78 / 75 / 74 | 81 / 80 / 77 / 75 |
| Lễ, bắt đầu tuần 1 | 73 / 76 / 75 / 74 | 74 / 77 / 76 / 75 | 74 / 77 / 74 / 74 | 77 / 78 / 76 / 74 | 81 / 80 / 77 / 75 |
| Lễ, bắt đầu tuần 19 | 74 / 76 / 75 / 74 | 73 / 77 / 75 / 74 | 74 / 77 / 73 / 74 | 77 / 78 / 76 / 74 | 81 / 80 / 77 / 75 |
| Lễ, bắt đầu tuần 37 | 73 / 76 / 75 / 74 | 74 / 77 / 75 / 75 | 77 / 79 / 74 / 74 | 79 / 81 / 76 / 74 | 82 / 82 / 77 / 75 |

**Người chơi trung bình, kiểu cày OT: tỉ lệ màn bắt đầu ở mức Mệt**

| Cấu hình | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
|---|---|---|---|---|---|
| Không lễ (mốc, = bản 2.1) | 36% | 55% | 59% | 61% | 7% |
| Lễ, bắt đầu tuần 1 | 30% | 47% | 53% | 53% | 5% |
| Lễ, bắt đầu tuần 19 | 29% | 53% | 57% | 57% | 6% |
| Lễ, bắt đầu tuần 37 | 34% | 51% | 52% | 53% | 7% |

**Người chơi trung bình, kiểu cân bằng: xu kiếm cả nghề** (đã gồm lương lễ đi làm và thưởng Tết)

| Cấu hình | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
|---|---|---|---|---|---|
| Không lễ (mốc, = bản 2.1) | 1161 | 1960 | 2775 | 6103 | 7551 |
| Lễ, bắt đầu tuần 1 | 1212 | 1960 | 2767 | 6094 | 7554 |
| Lễ, bắt đầu tuần 19 | 1216 | 2020 | 2834 | 6228 | 7554 |
| Lễ, bắt đầu tuần 37 | 1282 | 3843 | 4836 | 11230 | 12819 |

**Người chơi trung bình, kiểu cân bằng: số nhiệm vụ phụ có điểm cả nghề**

| Cấu hình | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
|---|---|---|---|---|---|
| Không lễ (mốc, = bản 2.1) | 19,2 | 21,1 | 20,9 | 22,7 | 27,6 |
| Lễ, bắt đầu tuần 1 | 19,4 | 22,5 | 23,7 | 25,2 | 27,6 |
| Lễ, bắt đầu tuần 19 | 19,2 | 22,2 | 22,5 | 23,9 | 27,6 |
| Lễ, bắt đầu tuần 37 | 19,2 | 22,2 | 23,9 | 24,7 | 27,6 |

**Tác động của lễ, trung bình mọi mức chơi và kiểu: ngày làm bị nghỉ (ngày lễ và nghỉ bù) mỗi lượt · ngày lễ vẫn đi làm mỗi lượt · xu lương lễ đi làm mỗi lượt · xu thưởng Tết mỗi lượt · tỉ lệ lượt có nhận thưởng Tết**

| Cấu hình | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
|---|---|---|---|---|---|
| Lễ, bắt đầu tuần 1 | 2,19 · 0,79 · 48,5 · 0,0 · 0% | 2,94 · 0,00 · 0,0 · 0,0 · 0% | 2,95 · 0,00 · 0,0 · 0,0 · 0% | 2,95 · 0,00 · 0,0 · 0,0 · 0% | 2,96 · 0,00 · 0,0 · 0,0 · 0% |
| Lễ, bắt đầu tuần 19 | 1,22 · 0,78 · 53,4 · 0,0 · 0% | 1,43 · 0,54 · 58,6 · 0,0 · 0% | 1,59 · 0,39 · 55,2 · 0,0 · 0% | 1,57 · 0,41 · 111,3 · 0,0 · 0% | 1,98 · 0,00 · 0,0 · 0,0 · 0% |
| Lễ, bắt đầu tuần 37 | 2,10 · 0,51 · 40,1 · 339,5 · 34% | 2,44 · 0,87 · 126,3 · 1548,5 · 95% | 4,64 · 1,16 · 197,5 · 1699,9 · 96% | 4,66 · 1,14 · 476,4 · 4042,5 · 96% | 5,90 · 0,00 · 0,0 · 4720,2 · 98% |

### Nhận xét

1. **Kẹt gần như không đổi.** Người yếu cân bằng kẹt 0–3% ở mọi nghề và mọi tuần bắt đầu (bản 2.1: 0–1%), trong khoảng sai số. Số lần chơi lại giảm: ở tuần bắt đầu 1 giảm 0,4–1,3 lần, vì mỗi lượt có 2,2–3,0 ngày làm bị nghỉ (lễ và nghỉ bù) và mỗi ngày làm chỉ chơi lại một màn.
2. **Người trung bình gần như không đổi ở tuần 1 và 19.** % quỹ chênh tối đa 2 điểm (nhà hàng tiết kiệm 74 → 76 ở tuần 1, điều dưỡng tiết kiệm 72 → 74), phần lớn nghề không chênh. Ở **tuần 37** có chênh rõ hơn: điều dưỡng cày OT và cân bằng 73 → 77 và 76 → 79, bác sĩ 76 → 79 và 78 → 81. Chạy thêm một lần với thưởng Tết = 0 (điều dưỡng và bác sĩ, tuần bắt đầu 37, 300 lượt, sửa `TET_BONUS` tạm): điều dưỡng cày OT 75 và cân bằng 77, bác sĩ 79 và 80, tức thưởng Tết đóng góp khoảng 2 điểm ở điều dưỡng, 0–1 điểm ở bác sĩ; phần còn lại do ngày nghỉ lễ. Cùng lần chạy đó, thưởng Tết giảm số lần chơi lại của người yếu từ 17,7 xuống 15,9 (điều dưỡng) và từ 16,1 xuống 14,2 (bác sĩ).
3. **Ít Mệt hơn.** Tỉ lệ màn Mệt khi cày OT giảm 2–8 điểm ở bốn nghề hao tổn cao ở tuần 1 và 19 (ví dụ trồng trọt 36 → 30%, bác sĩ 61 → 53%), Back-end 7 → 5–6%. Ngày nghỉ lễ không hao sức ngày làm và thêm ô rảnh: nhiệm vụ phụ của người trung bình cân bằng tăng 1,1–3,0 ở nhà hàng, điều dưỡng và bác sĩ; Back-end vẫn 27,6 vì đã chạm trần 4 nhiệm vụ phụ mỗi cấp.
4. **Lương 300% nhỏ, thưởng Tết lớn.** Lương lễ đi làm chỉ cộng khoảng 2–5% xu ở tuần 19 (nhà hàng 1960 → 2020, điều dưỡng 2775 → 2834, bác sĩ 6103 → 6228, trồng trọt 1161 → 1216). Ở tuần 1 các nghề 5 ngày làm không có lương này, vì cả ba kỳ nghỉ rơi vào T7 và CN, chỉ nghỉ bù. **Thưởng Tết 4,3 × xu × m làm xu kiếm cả nghề tăng 1,7–2,0 lần** ở nhà hàng, điều dưỡng, bác sĩ và Back-end (nhà hàng 1960 → 3843, Back-end 7551 → 12819). Trồng trọt chỉ tăng 10% vì chỉ 34% lượt chơi tới được tuần 42 (nghề 5 cấp, qua cấp liền chỉ chơi tuần 37–41).
5. **Một cấp là một tuần mà Tết là 4,3 tuần lương.** Với nghề 6–7 tuần, thưởng Tết bằng 4,3 tuần lương trong khi cả nghề chỉ dài 5–7 tuần, nên xu cả nghề gần gấp đôi khi nghề rơi vào tuần 42; đây là chỗ cần nhóm cân nhắc ở V9 (xem B2.11 của báo cáo).

**Chỗ mô phỏng phải tự quyết.**
- **Màn chơi lại giữ cách gộp keyword của tuần đầu** (quỹ mỗi màn = quỹ cấp / số màn đã chia ở tuần đầu). Bản chạy đầu tính lại quỹ mỗi màn theo số ngày làm của tuần ở lại; khi tuần đầu của cấp bị nghỉ lễ gộp còn 3 màn mà tuần ở lại có 5 ngày làm, điểm chơi lại thang 1/5 quỹ không bao giờ thắng được điểm gốc thang 1/3 quỹ, và người yếu ở nhà hàng kẹt 45% ở tuần bắt đầu 1. Đó là lỗi đo, không phải hiệu ứng của lễ, và đã bỏ.
- `lễ khong` tắt luôn thưởng Tết (để tái hiện bản 2.1).
- Lễ rơi vào ngày nghỉ hằng tuần của nơi làm theo ca cũng chỉ nghỉ bù (không có lương 300%); xác suất 0,5 chỉ áp cho lễ rơi vào ngày làm.
- Ngày nghỉ bù xếp vào các ngày làm đầu tuần còn chưa nghỉ; nợ bù không hết thì sang tiếp tuần sau.
- Tuần không có ngày làm (cấp dời sang tuần sau) có cài, nhưng không xảy ra: nơi làm 5 ngày còn ít nhất 1 ngày làm trong mọi tuần, nơi làm 6 ngày còn ít nhất 3 (quét 104 tuần, 200 seed).
- Tối Chủ nhật, "sáng mai đi làm" lấy theo lịch tuần sau (thứ Hai là lễ hoặc nghỉ bù thì không phải đi làm); với nơi làm theo ca, ngày lễ coi như nghỉ.
- Lương ngày để tính 300% = xu × m / số ngày làm danh nghĩa (5 hoặc 6).
- Thưởng Tết tính theo cấp đang chơi, kể cả khi tuần đó là tuần ở lại.
