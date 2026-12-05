# Kết quả mô phỏng cân bằng (bản 2.1, 12/11/2026)

Chạy `mo_phong_can_bang.py` (bản 2.1) với luật lịch mới: **một cấp là một tuần**, màn chính rải vào các ngày làm, ô rảnh là mọi buổi tối cộng ban ngày của ngày nghỉ, ngủ sau mỗi ngày, lương trả tối Chủ nhật. Giữ các luật của bản 2: OT chỉ buổi tối hoặc ngày nghỉ, nhiệm vụ phụ tốn sức khoẻ, sức khoẻ ba mức. 5 nghề × 3 mức chơi × 4 kiểu, 300 lượt mỗi tổ hợp. Mọi số là số tạm. Các bảng dưới là bản 2.1, chưa có ngày nghỉ lễ; bản 2.2 (18/11) thêm lễ và thưởng Tết ở mục "Ngày nghỉ lễ và thưởng Tết"; bản 2.3 (18/11) thêm cách B, cỗ máy thời gian và hệ số áp lực ở mục cuối file.

Lệnh chạy cho từng cấu hình (từ gốc repo):

```
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" rieng can co khong
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong khong
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung can khong co
python -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong co
```

## So bốn cấu hình

**Người chơi yếu, kiểu cân bằng: tỉ lệ kẹt · số lần chơi lại cả nghề · số tuần cả nghề.** Kẹt là sau 2 tuần ở lại một cấp vẫn chưa đủ điểm lên cấp, với ngưỡng liên tục 60% (khắt khe hơn D-114 thật), nên đây là mức trên.

| Cấu hình                                                                 | Lao động trồng trọt | Nhân viên phục vụ nhà hàng | Điều dưỡng       | Bác sĩ           | Lập trình viên Back-end |
| ------------------------------------------------------------------------ | ------------------- | -------------------------- | ---------------- | ---------------- | ----------------------- |
| Luật giá bản 1: giá theo xu của nghề, căn bậc hai, một ô buff, trần +50% | 5% · 20,1 · 8,2     | 11% · 19,0 · 9,2           | 9% · 21,7 · 10,6 | 2% · 23,1 · 11,3 | 15% · 19,8 · 10,1       |
| Theo góp ý, chưa có lưới đỡ                                              | 16% · 21,3 · 7,9    | 14% · 18,1 · 8,9           | 9% · 20,6 · 10,4 | 6% · 19,7 · 10,4 | 8% · 15,8 · 9,7         |
| Giá chung, bỏ trần, giữ căn bậc hai, có lưới đỡ                          | 0% · 18,0 · 8,0     | 1% · 16,3 · 9,2            | 0% · 19,4 · 10,7 | 0% · 18,2 · 10,4 | 1% · 16,4 · 10,2        |
| **Đề xuất:** giá chung, bỏ trần, lương tỉ lệ thẳng, có lưới đỡ           | 1% · 19,4 · 8,2     | 1% · 17,0 · 9,4            | 0% · 19,4 · 10,7 | 1% · 18,5 · 10,5 | 1% · 14,7 · 9,9         |

**Người chơi trung bình: % quỹ (có buff) theo kiểu cày OT / cân bằng / tiết kiệm / tiêu hết.**

| Cấu hình                                                                 | Lao động trồng trọt | Nhân viên phục vụ nhà hàng | Điều dưỡng        | Bác sĩ            | Lập trình viên Back-end |
| ------------------------------------------------------------------------ | ------------------- | -------------------------- | ----------------- | ----------------- | ----------------------- |
| Luật giá bản 1: giá theo xu của nghề, căn bậc hai, một ô buff, trần +50% | 74 / 76 / 75 / 75   | 73 / 76 / 74 / 74          | 72 / 76 / 72 / 73 | 73 / 76 / 73 / 74 | 76 / 77 / 76 / 74       |
| Theo góp ý, chưa có lưới đỡ                                              | 73 / 76 / 75 / 74   | 73 / 76 / 74 / 74          | 73 / 76 / 72 / 73 | 76 / 78 / 75 / 74 | 81 / 80 / 77 / 75       |
| Giá chung, bỏ trần, giữ căn bậc hai, có lưới đỡ                          | 73 / 76 / 75 / 74   | 73 / 76 / 74 / 74          | 73 / 76 / 72 / 73 | 74 / 78 / 74 / 74 | 78 / 79 / 76 / 75       |
| **Đề xuất:** giá chung, bỏ trần, lương tỉ lệ thẳng, có lưới đỡ           | 73 / 76 / 75 / 74   | 73 / 76 / 74 / 74          | 73 / 76 / 72 / 73 | 76 / 78 / 75 / 74 | 81 / 80 / 77 / 75       |

## Bảng đầy đủ của cấu hình đề xuất

Cột "Màn Mệt / Kiệt sức" là tỉ lệ màn bắt đầu ở mức đó. "Tuần cả nghề" là số tuần lịch từ cấp đầu tới hết cấp cuối, gồm tuần ở lại. "OT mỗi tuần" đếm cả OT buổi tối lẫn OT ngày nghỉ. "Nhiệm vụ phụ" là số nhiệm vụ phụ có điểm cả nghề. Cột cột mốc ghi cấp trung vị lúc mua, trong ngoặc là tỉ lệ lượt chơi có mua.

| Nghề                       | Mức chơi   | Kiểu      | % quỹ (có buff) | % quỹ gốc | Nhóm thấp nhất | Chơi lại | Tuần cả nghề | Kẹt | Màn Mệt / Kiệt sức | OT mỗi tuần | Nhiệm vụ phụ | Xu kiếm | Buff | Sức khoẻ | Cột mốc | Xu còn | Buff vĩnh viễn | Phòng riêng | Xe máy   | Căn hộ   |
| -------------------------- | ---------- | --------- | --------------- | --------- | -------------- | -------- | ------------ | --- | ------------------ | ----------- | ------------ | ------- | ---- | -------- | ------- | ------ | -------------- | ----------- | -------- | -------- |
| Lao động trồng trọt        | yếu        | cày OT    | 62%             | 57%       | 59%            | 23.6     | 8.3          | 17% | 37% / 3%           | 1.75        | 13.8         | 1766    | 1311 | 133      | 0       | 290    | 0.0            | —           | —        | —        |
| Lao động trồng trọt        | yếu        | cân bằng  | 64%             | 58%       | 61%            | 19.4     | 8.2          | 1%  | 1% / 0%            | 0.19        | 19.7         | 1763    | 1112 | 4        | 239     | 214    | 4.4            | 5 (47%)     | —        | —        |
| Lao động trồng trọt        | yếu        | tiết kiệm | 64%             | 59%       | 60%            | 22.1     | 8.4          | 7%  | 5% / 0%            | 0.38        | 18.2         | 1803    | 700  | 0        | 559     | 329    | 3.7            | 2 (93%)     | 5 (2%)   | —        |
| Lao động trồng trọt        | yếu        | tiêu hết  | 63%             | 59%       | 60%            | 23.1     | 8.8          | 1%  | 0% / 0%            | 0.00        | 19.8         | 1887    | 702  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Lao động trồng trọt        | trung bình | cày OT    | 73%             | 69%       | 69%            | 0.7      | 5.1          | 0%  | 36% / 2%           | 1.63        | 11.6         | 1179    | 767  | 84       | 0       | 314    | 0.0            | —           | —        | —        |
| Lao động trồng trọt        | trung bình | cân bằng  | 76%             | 70%       | 72%            | 0.5      | 5.1          | 0%  | 1% / 0%            | 0.12        | 19.2         | 1161    | 512  | 4        | 233     | 221    | 4.4            | 5 (44%)     | —        | —        |
| Lao động trồng trọt        | trung bình | tiết kiệm | 75%             | 70%       | 71%            | 0.5      | 5.1          | 0%  | 3% / 0%            | 0.20        | 18.6         | 1164    | 239  | 0        | 300     | 435    | 3.8            | 3 (100%)    | —        | —        |
| Lao động trồng trọt        | trung bình | tiêu hết  | 74%             | 70%       | 70%            | 0.5      | 5.1          | 0%  | 0% / 0%            | 0.01        | 19.4         | 1157    | 367  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Lao động trồng trọt        | giỏi       | cày OT    | 89%             | 85%       | 85%            | 0.0      | 5.0          | 0%  | 35% / 1%           | 1.16        | 14.5         | 1153    | 756  | 11       | 0       | 336    | 0.0            | —           | —        | —        |
| Lao động trồng trọt        | giỏi       | cân bằng  | 90%             | 85%       | 86%            | 0.0      | 5.0          | 0%  | 0% / 0%            | 0.11        | 19.3         | 1148    | 448  | 4        | 383     | 98     | 4.9            | 5 (94%)     | —        | —        |
| Lao động trồng trọt        | giỏi       | tiết kiệm | 90%             | 85%       | 85%            | 0.0      | 5.0          | 0%  | 3% / 0%            | 0.20        | 18.5         | 1151    | 166  | 0        | 342     | 452    | 3.8            | 3 (100%)    | —        | —        |
| Lao động trồng trọt        | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 5.0          | 0%  | 0% / 0%            | 0.00        | 19.4         | 1144    | 360  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng | yếu        | cày OT    | 62%             | 56%       | 58%            | 23.5     | 9.5          | 24% | 53% / 7%           | 2.26        | 14.9         | 2884    | 2101 | 383      | 0       | 342    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng | yếu        | cân bằng  | 64%             | 57%       | 61%            | 17.0     | 9.4          | 1%  | 2% / 0%            | 0.08        | 23.5         | 2860    | 1671 | 15       | 653     | 267    | 5.2            | 2 (99%)     | 6 (53%)  | —        |
| Nhân viên phục vụ nhà hàng | yếu        | tiết kiệm | 64%             | 59%       | 60%            | 22.8     | 10.1         | 10% | 5% / 0%            | 0.20        | 21.8         | 3069    | 716  | 0        | 1841    | 306    | 3.6            | 2 (91%)     | 1 (99%)  | 6 (72%)  |
| Nhân viên phục vụ nhà hàng | yếu        | tiêu hết  | 63%             | 59%       | 59%            | 23.2     | 10.5         | 3%  | 3% / 0%            | 0.04        | 23.3         | 3197    | 852  | 1        | 0       | 150    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng | trung bình | cày OT    | 73%             | 68%       | 69%            | 1.4      | 6.3          | 0%  | 55% / 6%           | 2.18        | 12.6         | 2014    | 1316 | 248      | 0       | 392    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng | trung bình | cân bằng  | 76%             | 70%       | 72%            | 0.6      | 6.1          | 0%  | 7% / 0%            | 0.13        | 21.1         | 1960    | 824  | 87       | 623     | 190    | 4.1            | 4 (100%)    | 6 (56%)  | —        |
| Nhân viên phục vụ nhà hàng | trung bình | tiết kiệm | 74%             | 69%       | 69%            | 0.6      | 6.1          | 0%  | 21% / 0%           | 0.07        | 21.0         | 1962    | 320  | 0        | 1280    | 114    | 3.2            | 2 (100%)    | 6 (95%)  | —        |
| Nhân viên phục vụ nhà hàng | trung bình | tiêu hết  | 74%             | 70%       | 70%            | 0.7      | 6.1          | 0%  | 13% / 0%           | 0.20        | 22.6         | 1964    | 462  | 24       | 0       | 150    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng | giỏi       | cày OT    | 89%             | 84%       | 85%            | 0.0      | 6.0          | 0%  | 65% / 5%           | 1.78        | 13.8         | 1940    | 1322 | 107      | 0       | 415    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng | giỏi       | cân bằng  | 91%             | 85%       | 87%            | 0.0      | 6.0          | 0%  | 7% / 0%            | 0.01        | 21.7         | 1931    | 778  | 87       | 641     | 175    | 4.1            | 4 (100%)    | 6 (60%)  | —        |
| Nhân viên phục vụ nhà hàng | giỏi       | tiết kiệm | 90%             | 85%       | 85%            | 0.0      | 6.0          | 0%  | 19% / 0%           | 0.06        | 21.1         | 1934    | 236  | 0        | 1300    | 141    | 3.2            | 2 (100%)    | 6 (100%) | —        |
| Nhân viên phục vụ nhà hàng | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 6.0          | 0%  | 9% / 0%            | 0.00        | 22.9         | 1930    | 450  | 1        | 0       | 150    | 0.0            | —           | —        | —        |
| Điều dưỡng                 | yếu        | cày OT    | 63%             | 56%       | 59%            | 27.3     | 10.6         | 28% | 59% / 9%           | 1.97        | 16.2         | 3996    | 3065 | 459      | 0       | 390    | 0.0            | —           | —        | —        |
| Điều dưỡng                 | yếu        | cân bằng  | 64%             | 57%       | 61%            | 19.4     | 10.7         | 0%  | 7% / 0%            | 0.14        | 26.0         | 4052    | 1986 | 129      | 1341    | 290    | 6.5            | 2 (100%)    | 5 (100%) | —        |
| Điều dưỡng                 | yếu        | tiết kiệm | 64%             | 58%       | 60%            | 27.9     | 11.8         | 11% | 19% / 1%           | 0.41        | 24.1         | 4488    | 808  | 0        | 2873    | 553    | 6.2            | 2 (95%)     | 1 (100%) | 5 (90%)  |
| Điều dưỡng                 | yếu        | tiêu hết  | 63%             | 58%       | 60%            | 27.4     | 12.0         | 3%  | 8% / 0%            | 0.11        | 26.9         | 4546    | 991  | 14       | 0       | 150    | 0.0            | —           | —        | —        |
| Điều dưỡng                 | trung bình | cày OT    | 73%             | 67%       | 69%            | 1.6      | 7.3          | 0%  | 59% / 8%           | 1.90        | 12.8         | 2852    | 2063 | 303      | 0       | 427    | 0.0            | —           | —        | —        |
| Điều dưỡng                 | trung bình | cân bằng  | 76%             | 70%       | 72%            | 0.8      | 7.1          | 0%  | 10% / 0%           | 0.16        | 20.9         | 2775    | 1053 | 166      | 1151    | 166    | 4.6            | 3 (100%)    | 6 (98%)  | —        |
| Điều dưỡng                 | trung bình | tiết kiệm | 72%             | 67%       | 68%            | 0.9      | 7.2          | 0%  | 51% / 0%           | 0.09        | 18.1         | 2787    | 406  | 0        | 1863    | 311    | 2.4            | 2 (100%)    | 5 (100%) | 7 (70%)  |
| Điều dưỡng                 | trung bình | tiêu hết  | 73%             | 69%       | 69%            | 0.8      | 7.2          | 0%  | 40% / 0%           | 0.54        | 22.3         | 2791    | 554  | 121      | 0       | 150    | 0.0            | —           | —        | —        |
| Điều dưỡng                 | giỏi       | cày OT    | 89%             | 84%       | 86%            | 0.0      | 7.0          | 0%  | 70% / 7%           | 1.56        | 13.6         | 2739    | 2045 | 142      | 0       | 450    | 0.0            | —           | —        | —        |
| Điều dưỡng                 | giỏi       | cân bằng  | 91%             | 85%       | 87%            | 0.0      | 7.0          | 0%  | 9% / 0%            | 0.00        | 21.4         | 2724    | 991  | 158      | 1158    | 171    | 4.7            | 3 (100%)    | 6 (98%)  | —        |
| Điều dưỡng                 | giỏi       | tiết kiệm | 89%             | 85%       | 85%            | 0.0      | 7.0          | 0%  | 54% / 0%           | 0.09        | 17.8         | 2733    | 315  | 0        | 2081    | 125    | 2.3            | 2 (100%)    | 5 (100%) | 7 (98%)  |
| Điều dưỡng                 | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 7.0          | 0%  | 37% / 0%           | 0.00        | 24.5         | 2724    | 540  | 15       | 0       | 150    | 0.0            | —           | —        | —        |
| Bác sĩ                     | yếu        | cày OT    | 64%             | 55%       | 60%            | 23.8     | 10.4         | 19% | 58% / 8%           | 2.10        | 18.1         | 8255    | 5608 | 411      | 1058    | 1046   | 0.8            | 4 (81%)     | 2 (82%)  | —        |
| Bác sĩ                     | yếu        | cân bằng  | 67%             | 57%       | 63%            | 18.5     | 10.5         | 1%  | 6% / 0%            | 0.12        | 26.6         | 8372    | 3295 | 75       | 3479    | 1239   | 6.9            | 2 (99%)     | 1 (100%) | 4 (99%)  |
| Bác sĩ                     | yếu        | tiết kiệm | 65%             | 58%       | 60%            | 23.5     | 10.7         | 14% | 15% / 1%           | 0.34        | 23.7         | 8594    | 890  | 0        | 2757    | 4695   | 6.1            | 2 (88%)     | 1 (100%) | 4 (86%)  |
| Bác sĩ                     | yếu        | tiêu hết  | 63%             | 59%       | 60%            | 27.2     | 11.9         | 4%  | 7% / 0%            | 0.10        | 26.7         | 9586    | 983  | 11       | 0       | 150    | 0.0            | —           | —        | —        |
| Bác sĩ                     | trung bình | cày OT    | 76%             | 68%       | 72%            | 1.5      | 7.3          | 0%  | 61% / 6%           | 2.03        | 14.3         | 6232    | 3406 | 254      | 1300    | 1178   | 1.0            | 5 (100%)    | 2 (100%) | —        |
| Bác sĩ                     | trung bình | cân bằng  | 78%             | 70%       | 74%            | 0.7      | 7.1          | 0%  | 10% / 0%           | 0.17        | 22.7         | 6103    | 1128 | 119      | 3500    | 1122   | 6.2            | 2 (100%)    | 1 (100%) | 5 (100%) |
| Bác sĩ                     | trung bình | tiết kiệm | 75%             | 69%       | 71%            | 0.9      | 7.2          | 0%  | 23% / 0%           | 0.10        | 21.9         | 6205    | 424  | 0        | 3100    | 2451   | 5.9            | 2 (100%)    | 1 (100%) | 4 (100%) |
| Bác sĩ                     | trung bình | tiêu hết  | 74%             | 69%       | 69%            | 0.8      | 7.2          | 0%  | 30% / 0%           | 0.41        | 23.4         | 6128    | 554  | 82       | 0       | 150    | 0.0            | —           | —        | —        |
| Bác sĩ                     | giỏi       | cày OT    | 92%             | 84%       | 88%            | 0.0      | 7.0          | 0%  | 70% / 5%           | 1.57        | 15.3         | 6052    | 3302 | 105      | 1300    | 1231   | 1.0            | 5 (100%)    | 2 (100%) | —        |
| Bác sĩ                     | giỏi       | cân bằng  | 92%             | 85%       | 89%            | 0.0      | 7.0          | 0%  | 10% / 0%           | 0.01        | 23.1         | 6020    | 1007 | 105      | 3500    | 1168   | 6.3            | 2 (100%)    | 1 (100%) | 5 (100%) |
| Bác sĩ                     | giỏi       | tiết kiệm | 90%             | 85%       | 86%            | 0.0      | 7.0          | 0%  | 23% / 0%           | 0.10        | 21.7         | 6107    | 270  | 0        | 3100    | 2509   | 5.8            | 2 (100%)    | 1 (100%) | 4 (100%) |
| Bác sĩ                     | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 7.0          | 0%  | 28% / 0%           | 0.00        | 24.9         | 6016    | 540  | 11       | 0       | 150    | 0.0            | —           | —        | —        |
| Lập trình viên Back-end    | yếu        | cày OT    | 67%             | 56%       | 63%            | 13.6     | 9.7          | 1%  | 5% / 0%            | 1.02        | 26.8         | 9618    | 6392 | 27       | 1294    | 1732   | 1.0            | 3 (99%)     | 2 (100%) | —        |
| Lập trình viên Back-end    | yếu        | cân bằng  | 68%             | 57%       | 64%            | 14.7     | 9.9          | 1%  | 1% / 0%            | 0.29        | 27.8         | 9682    | 4151 | 2        | 3479    | 1773   | 7.0            | 2 (99%)     | 1 (100%) | 4 (99%)  |
| Lập trình viên Back-end    | yếu        | tiết kiệm | 65%             | 58%       | 60%            | 21.0     | 10.6         | 11% | 1% / 0%            | 0.36        | 25.4         | 10403   | 943  | 0        | 2812    | 6384   | 6.3            | 2 (89%)     | 1 (100%) | 4 (89%)  |
| Lập trình viên Back-end    | yếu        | tiêu hết  | 63%             | 59%       | 60%            | 26.4     | 12.2         | 2%  | 0% / 0%            | 0.00        | 27.5         | 11886   | 1006 | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Lập trình viên Back-end    | trung bình | cày OT    | 81%             | 70%       | 78%            | 0.7      | 7.1          | 0%  | 7% / 0%            | 0.99        | 25.5         | 7616    | 4400 | 23       | 1300    | 1733   | 1.0            | 4 (100%)    | 2 (100%) | —        |
| Lập trình viên Back-end    | trung bình | cân bằng  | 80%             | 70%       | 77%            | 0.7      | 7.1          | 0%  | 1% / 0%            | 0.28        | 27.6         | 7551    | 2015 | 1        | 3500    | 1760   | 7.0            | 2 (100%)    | 1 (100%) | 5 (100%) |
| Lập trình viên Back-end    | trung bình | tiết kiệm | 77%             | 70%       | 73%            | 0.6      | 7.1          | 0%  | 1% / 0%            | 0.32        | 27.3         | 7713    | 291  | 0        | 3100    | 4077   | 7.0            | 2 (100%)    | 1 (100%) | 4 (100%) |
| Lập trình viên Back-end    | trung bình | tiêu hết  | 75%             | 70%       | 70%            | 0.6      | 7.1          | 0%  | 0% / 0%            | 0.00        | 27.6         | 7470    | 551  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Lập trình viên Back-end    | giỏi       | cày OT    | 93%             | 85%       | 90%            | 0.0      | 7.0          | 0%  | 6% / 0%            | 0.92        | 26.1         | 7533    | 3808 | 10       | 1300    | 2236   | 1.0            | 4 (100%)    | 2 (100%) | —        |
| Lập trình viên Back-end    | giỏi       | cân bằng  | 93%             | 85%       | 90%            | 0.0      | 7.0          | 0%  | 0% / 0%            | 0.28        | 27.6         | 7477    | 1676 | 1        | 3500    | 2022   | 7.0            | 2 (100%)    | 1 (100%) | 5 (100%) |
| Lập trình viên Back-end    | giỏi       | tiết kiệm | 91%             | 85%       | 87%            | 0.0      | 7.0          | 0%  | 1% / 0%            | 0.31        | 27.2         | 7634    | 155  | 0        | 3100    | 4135   | 7.0            | 2 (100%)    | 1 (100%) | 4 (100%) |
| Lập trình viên Back-end    | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 7.0          | 0%  | 0% / 0%            | 0.00        | 27.6         | 7396    | 540  | 0        | 0       | 150    | 0.0            | —           | —        | —        |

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

| Cấu hình                  | Trồng trọt      | Nhà hàng        | Điều dưỡng       | Bác sĩ           | Back-end        |
| ------------------------- | --------------- | --------------- | ---------------- | ---------------- | --------------- |
| Không lễ (mốc, = bản 2.1) | 1% · 19,4 · 8,2 | 1% · 17,0 · 9,4 | 0% · 19,4 · 10,7 | 1% · 18,5 · 10,5 | 1% · 14,7 · 9,9 |
| Lễ, bắt đầu tuần 1        | 0% · 19,0 · 8,3 | 2% · 16,1 · 9,4 | 1% · 18,3 · 10,8 | 1% · 17,2 · 10,5 | 2% · 13,8 · 9,9 |
| Lễ, bắt đầu tuần 19       | 2% · 18,4 · 8,1 | 2% · 16,2 · 9,3 | 1% · 18,7 · 10,6 | 1% · 17,1 · 10,3 | 2% · 13,8 · 9,8 |
| Lễ, bắt đầu tuần 37       | 2% · 18,1 · 8,2 | 3% · 15,3 · 9,2 | 1% · 15,9 · 10,3 | 3% · 14,2 · 9,8  | 2% · 13,0 · 9,8 |

**Người chơi trung bình: % quỹ (có buff) theo kiểu cày OT / cân bằng / tiết kiệm / tiêu hết**

| Cấu hình                  | Trồng trọt        | Nhà hàng          | Điều dưỡng        | Bác sĩ            | Back-end          |
| ------------------------- | ----------------- | ----------------- | ----------------- | ----------------- | ----------------- |
| Không lễ (mốc, = bản 2.1) | 73 / 76 / 75 / 74 | 73 / 76 / 74 / 74 | 73 / 76 / 72 / 73 | 76 / 78 / 75 / 74 | 81 / 80 / 77 / 75 |
| Lễ, bắt đầu tuần 1        | 73 / 76 / 75 / 74 | 74 / 77 / 76 / 75 | 74 / 77 / 74 / 74 | 77 / 78 / 76 / 74 | 81 / 80 / 77 / 75 |
| Lễ, bắt đầu tuần 19       | 74 / 76 / 75 / 74 | 73 / 77 / 75 / 74 | 74 / 77 / 73 / 74 | 77 / 78 / 76 / 74 | 81 / 80 / 77 / 75 |
| Lễ, bắt đầu tuần 37       | 73 / 76 / 75 / 74 | 74 / 77 / 75 / 75 | 77 / 79 / 74 / 74 | 79 / 81 / 76 / 74 | 82 / 82 / 77 / 75 |

**Người chơi trung bình, kiểu cày OT: tỉ lệ màn bắt đầu ở mức Mệt**

| Cấu hình                  | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
| ------------------------- | ---------- | -------- | ---------- | ------ | -------- |
| Không lễ (mốc, = bản 2.1) | 36%        | 55%      | 59%        | 61%    | 7%       |
| Lễ, bắt đầu tuần 1        | 30%        | 47%      | 53%        | 53%    | 5%       |
| Lễ, bắt đầu tuần 19       | 29%        | 53%      | 57%        | 57%    | 6%       |
| Lễ, bắt đầu tuần 37       | 34%        | 51%      | 52%        | 53%    | 7%       |

**Người chơi trung bình, kiểu cân bằng: xu kiếm cả nghề** (đã gồm lương lễ đi làm và thưởng Tết)

| Cấu hình                  | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
| ------------------------- | ---------- | -------- | ---------- | ------ | -------- |
| Không lễ (mốc, = bản 2.1) | 1161       | 1960     | 2775       | 6103   | 7551     |
| Lễ, bắt đầu tuần 1        | 1212       | 1960     | 2767       | 6094   | 7554     |
| Lễ, bắt đầu tuần 19       | 1216       | 2020     | 2834       | 6228   | 7554     |
| Lễ, bắt đầu tuần 37       | 1282       | 3843     | 4836       | 11230  | 12819    |

**Người chơi trung bình, kiểu cân bằng: số nhiệm vụ phụ có điểm cả nghề**

| Cấu hình                  | Trồng trọt | Nhà hàng | Điều dưỡng | Bác sĩ | Back-end |
| ------------------------- | ---------- | -------- | ---------- | ------ | -------- |
| Không lễ (mốc, = bản 2.1) | 19,2       | 21,1     | 20,9       | 22,7   | 27,6     |
| Lễ, bắt đầu tuần 1        | 19,4       | 22,5     | 23,7       | 25,2   | 27,6     |
| Lễ, bắt đầu tuần 19       | 19,2       | 22,2     | 22,5       | 23,9   | 27,6     |
| Lễ, bắt đầu tuần 37       | 19,2       | 22,2     | 23,9       | 24,7   | 27,6     |

**Tác động của lễ, trung bình mọi mức chơi và kiểu: ngày làm bị nghỉ (ngày lễ và nghỉ bù) mỗi lượt · ngày lễ vẫn đi làm mỗi lượt · xu lương lễ đi làm mỗi lượt · xu thưởng Tết mỗi lượt · tỉ lệ lượt có nhận thưởng Tết**

| Cấu hình            | Trồng trọt                       | Nhà hàng                           | Điều dưỡng                         | Bác sĩ                             | Back-end                         |
| ------------------- | -------------------------------- | ---------------------------------- | ---------------------------------- | ---------------------------------- | -------------------------------- |
| Lễ, bắt đầu tuần 1  | 2,19 · 0,79 · 48,5 · 0,0 · 0%    | 2,94 · 0,00 · 0,0 · 0,0 · 0%       | 2,95 · 0,00 · 0,0 · 0,0 · 0%       | 2,95 · 0,00 · 0,0 · 0,0 · 0%       | 2,96 · 0,00 · 0,0 · 0,0 · 0%     |
| Lễ, bắt đầu tuần 19 | 1,22 · 0,78 · 53,4 · 0,0 · 0%    | 1,43 · 0,54 · 58,6 · 0,0 · 0%      | 1,59 · 0,39 · 55,2 · 0,0 · 0%      | 1,57 · 0,41 · 111,3 · 0,0 · 0%     | 1,98 · 0,00 · 0,0 · 0,0 · 0%     |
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

## Cách B, cỗ máy thời gian và hệ số áp lực (bản 2.3, 18/11/2026)

Bản 2.3 thêm vào `mo_phong_can_bang.py` các luật dưới đây, đều tắt mặc định, và hai nghề lệch. Cột "Trạng thái" tách **Phúc chốt 18/11** khỏi **đề xuất** (số tạm, chưa ghi vào `02-quyet-dinh.md`).

| Luật                            | Trạng thái                                                               | Cài trong mô phỏng                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Q1. Cách B**                  | Phúc chốt 18/11                                                          | `trần = bac`: mỗi màn tối đa một món nhẹ (+10%, 25 xu), một vừa (+20%, 50 xu), một mạnh (+30%, 90 xu), mỗi món một nhóm khác nhau. Kiểu chơi gán bậc theo thứ tự nhóm yếu nhất (cân bằng: vừa rồi nhẹ cho hai nhóm yếu nhất nếu dưới 70% quỹ; tiết kiệm: nhẹ cho nhóm yếu nhất dưới 63%; cày OT: mạnh cho nhóm yếu nhất, vừa cho nhóm kế nếu dưới 75%; tiêu hết: cả ba bậc). Lá Vận may (+50%, 150 xu) không nằm trong cấu hình chính vì cần mở NPC Bánh Xe Số Phận (B2.6); chạy riêng `bac_van`, giả định dùng được từ cấp 3 cho cày OT và tiêu hết                                                                                                                                                       |
| **Q2–Q4**                       | Phúc chốt 18/11                                                          | Thử lại mất buff, mua lại bằng ví hiện tại; điểm màn theo lượt cao nhất; hồi tưởng không có buff (mô phỏng không có hồi tưởng, nên không đổi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Chơi lại = cỗ máy thời gian** | Phúc chốt 18/11, thay "tuần ở lại" của D-137                             | `chơi lại = may`: mỗi màn luôn qua. Hết tuần mà chưa đủ điểm (60% quỹ mọi nhóm) thì chơi lại màn đang yếu nhất của cấp đó; lịch đứng yên, **không lương, không ô rảnh mới**. Mỗi lượt chơi lại khôi phục ngân sách điểm thời gian của lúc chơi lần đầu (kể cả mức sức khoẻ lúc đó), không hao sức, không OT, không tốn xu, không nhận xu. Buff lượt trước mất; kiểu chơi quyết định mua lại bằng ví hiện tại (sau khi đã nhận lương và mua sắm tối Chủ nhật của tuần đó), ví không được khôi phục. Xu chơi lại không được nhận thêm là **đề xuất** nằm trong cách 1 Phúc đã đồng ý. Tối đa 40 lần chơi lại mỗi cấp (`REPLAY_CAP`); chạm trần là kẹt. Mô phỏng cũ (`chơi lại = tuan`, mặc định) giữ làm mốc |
| **Bỏ lưới đỡ**                  | Phúc chốt 18/11                                                          | Mọi cấu hình bản 2.3 đặt `lưới = khong`. Mốc bản 2.2 giữ lưới đỡ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Q3 đọc thế nào**              | Phúc chốt "lượt có điểm cao nhất"; **19/11 chốt nguyên lượt** (bản 2.3b) | Mô phỏng giữ **điểm cao nhất của từng nhóm** (`chấm lại = nhom`, D-119). `luot` (giữ nguyên lượt có tổng điểm cao nhất) chạy riêng. Sổ điểm gốc (Phúc chốt 18/11) lấy điểm gốc cao nhất qua các lượt, tính độc lập với sổ có buff                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Chơi lại ở mức Khoẻ**         | Biến thể thử, của mình                                                   | `chơi lại = may_khoe`: như `may` nhưng mỗi lượt chơi lại có ngân sách của mức Khoẻ, dù lần đầu chơi lúc Mệt. Chạy để đo xem khôi phục sức khoẻ nguyên trạng có phải nguyên nhân của kẹt không (V14)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Hệ số áp lực α                  | Đề xuất                                                                  | Hao tổn một ngày làm nhân với (1 + α·a), a ở `ap_luc_nghe.csv` (B2.12). Chỉ tác động lên lần chơi đầu (chơi lại không hao sức)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Hai nghề thêm                   | Chọn của mình                                                            | `lech`: **Kỹ thuật viên sản xuất bán dẫn** (k 1,26, a 0,53, lương trung vị 21,4 triệu, nguồn Hội Vi mạch TP.HCM chất lượng "tốt": k thấp, lương cao thật) và **Hộ sinh** (k 1,80, a 0,78, 12,4 triệu, thang viên chức: áp lực cao, lương thấp). Không dùng chăm sóc thú cưng hay luật sư, vì lương nghi lỗi nội suy (B2.12)                                                                                                                                                                                                                                                                                                                                                                                |

Sáng 18/11 mình đã chạy thêm hai biến thể "thử lại không hao sức / hao sức"; chiều cùng ngày Phúc bỏ việc đó vì thử lại cùng ngày chỉ còn là một trường hợp của cỗ máy thời gian. Biến thể đã gỡ khỏi script và file này.

Lệnh chạy (từ gốc repo). Thứ tự đối số: `[giá] [lương] [trần] [lưới] [lễ] [tuần bắt đầu] [chơi lại] [α] [nghề thêm] [chấm lại]`.

```
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong co co 1 tuan 0 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen khong khong co 1 tuan 0 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 tuan 0 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may 0 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_khoe 0 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may 0.05 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may 0.1 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may 0.15 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may 0.3 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_khoe 0.15 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_khoe 0.3 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may 0 lech luot
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac_van khong co 1 may 0 lech nhom
```

Mốc "2.2" ở các bảng dưới là lệnh thứ nhất (lưới đỡ, tuần ở lại; không tuỳ chọn nào của bản 2.3 bật, có thêm hai nghề lệch). Mọi cấu hình chạy 7 nghề × 3 mức chơi × 4 kiểu, 300 lượt mỗi tổ hợp, tuần bắt đầu 1, cùng 300 seed (chênh lệch giữa hai cấu hình là so cặp).

**Kiểm hồi quy.** Khi mọi tuỳ chọn bản 2.3 ở mặc định, output khớp từng ký tự với bản 2.2 gốc đã lưu trước khi sửa (`diff` rỗng): `chung tuyen khong co co 1` (83 dòng) và `chung tuyen khong co khong 1` (tái hiện bản 2.1, 64 dòng). 62 dòng của 5 nghề gốc trong lệnh thứ nhất khớp từng ký tự với bản 2.2.

**Định nghĩa lại "kẹt".** Bản 2.1–2.2 đo kẹt là sau 2 tuần ở lại vẫn chưa đủ điểm (khoảng 10–12 lần chơi lại). Cỗ máy thời gian không còn tuần ở lại, nên bản 2.3 đo **phân bố số lần chơi lại để lên một cấp**, mỗi lần chuyển cấp của mỗi lượt là một mẫu (người trung bình hầu như không cần chơi lại):

- **Trung vị, P90** của số lần chơi lại để lên một cấp.
- **Tỉ lệ cấp cần hơn 10 lần** (`REPLAY_LONG = 10`). Ngưỡng 10 chọn vì bằng khoảng hai tuần ở lại của bản 2.2 (5–6 ngày làm mỗi tuần); đề xuất, chờ nhóm duyệt.
- **Chạm trần** (40 lần chơi lại mà chưa đủ điểm) là phần còn lại của kẹt; vẫn in ở cột "Kẹt" của bảng đầy đủ và dùng làm "chạm trần" ở các bảng dưới.
- Số cấp ở mốc 2.2 (tuần ở lại) bị cắt ở khoảng 12 lần (hai tuần), nên P90 và tỉ lệ cấp hơn 10 lần của mốc không so thẳng với cỗ máy thời gian; so bằng chạm trần và tổng lần chơi lại.

**Sai số mẫu** như mục bản 2.2: % quỹ người trung bình cân bằng ±0,1 điểm; tỉ lệ màn Mệt khi cày OT ±0,6 tới 0,8 điểm; số lần chơi lại người yếu ±0,2; tỉ lệ kẹt khoảng 5% có sai số chuẩn khoảng 1,3 điểm. Chạm trần quanh 20–50% nhạy với những khác biệt nhỏ của luồng ngẫu nhiên (đổi α từ 0,05 sang 0,1 làm tỉ lệ này ở bác sĩ nhảy 33% → 2%), nên đọc theo khoảng, không đọc từng số.

### Người chơi yếu

**Người yếu, kiểu cân bằng: tổng lần chơi lại cả nghề · kẹt hoặc chạm trần**

| Nghề       | 2.2 (lưới đỡ, tuần ở lại; mốc) | 2.2 bỏ lưới đỡ | Cách B, bỏ lưới đỡ, tuần ở lại | Cách B + cỗ máy thời gian | Cách B + cỗ máy, chơi lại ở mức Khoẻ |
| ---------- | ------------------------------ | -------------- | ------------------------------ | ------------------------- | ------------------------------------ |
| Trồng trọt | 19,0 · 0%                      | 20,1 · 20%     | 22,1 · 11%                     | 21,9 · 3%                 | 20,7 · 0%                            |
| Nhà hàng   | 16,1 · 2%                      | 16,0 · 17%     | 17,1 · 10%                     | 25,8 · 14%                | 18,0 · 0%                            |
| Điều dưỡng | 18,3 · 1%                      | 18,7 · 11%     | 19,8 · 2%                      | 31,5 · 20%                | 19,0 · 0%                            |
| Bác sĩ     | 17,2 · 1%                      | 17,9 · 12%     | 19,7 · 3%                      | 31,0 · 22%                | 20,8 · 0%                            |
| Back-end   | 13,8 · 2%                      | 14,1 · 11%     | 17,1 · 4%                      | 17,7 · 5%                 | 15,8 · 0%                            |
| Bán dẫn    | 15,5 · 6%                      | 14,8 · 29%     | 16,7 · 11%                     | 20,6 · 7%                 | 17,6 · 0%                            |
| Hộ sinh    | 18,5 · 1%                      | 18,9 · 17%     | 19,4 · 12%                     | 34,2 · 25%                | 20,7 · 0%                            |

**Người yếu, kiểu cân bằng: số lần chơi lại để lên một cấp, trung vị · P90 · % cấp cần hơn 10 lần**

| Nghề       | 2.2 (lưới đỡ, tuần ở lại; mốc) | 2.2 bỏ lưới đỡ | Cách B, bỏ lưới đỡ, tuần ở lại | Cách B + cỗ máy thời gian | Cách B + cỗ máy, chơi lại ở mức Khoẻ |
| ---------- | ------------------------------ | -------------- | ------------------------------ | ------------------------- | ------------------------------------ |
| Trồng trọt | 6 · 11 · 11,7%                 | 6 · 12 · 27,4% | 6 · 12 · 26,6%                 | 4 · 12 · 13,8%            | 3 · 11 · 12,6%                       |
| Nhà hàng   | 4 · 9 · 0,0%                   | 5 · 9 · 0,0%   | 5 · 9 · 0,0%                   | 2 · 15 · 14,4%            | 2 · 9 · 7,0%                         |
| Điều dưỡng | 4 · 6 · 0,4%                   | 4 · 9 · 1,0%   | 4 · 9 · 1,0%                   | 2 · 18 · 17,1%            | 2 · 8 · 4,3%                         |
| Bác sĩ     | 0 · 9 · 0,6%                   | 0 · 9 · 1,2%   | 4 · 9 · 1,1%                   | 2 · 19 · 17,0%            | 2 · 10 · 9,0%                        |
| Back-end   | 0 · 9 · 0,0%                   | 0 · 9 · 0,0%   | 0 · 9 · 0,0%                   | 1 · 8 · 6,5%              | 1 · 8 · 5,4%                         |
| Bán dẫn    | 5 · 9 · 0,0%                   | 5 · 9 · 0,0%   | 5 · 9 · 0,0%                   | 3 · 12 · 13,0%            | 3 · 10 · 9,6%                        |
| Hộ sinh    | 5 · 9 · 0,6%                   | 5 · 9 · 1,4%   | 5 · 9 · 1,0%                   | 3 · 28 · 24,0%            | 2 · 10 · 9,4%                        |

**Người yếu, kiểu cày OT: tổng lần chơi lại cả nghề · kẹt hoặc chạm trần**

| Nghề       | 2.2 (lưới đỡ, tuần ở lại; mốc) | 2.2 bỏ lưới đỡ | Cách B, bỏ lưới đỡ, tuần ở lại | Cách B + cỗ máy thời gian | Cách B + cỗ máy, chơi lại ở mức Khoẻ |
| ---------- | ------------------------------ | -------------- | ------------------------------ | ------------------------- | ------------------------------------ |
| Trồng trọt | 22,9 · 12%                     | 21,9 · 37%     | 22,0 · 37%                     | 39,4 · 47%                | 25,2 · 0%                            |
| Nhà hàng   | 21,7 · 18%                     | 18,9 · 44%     | 19,8 · 40%                     | 47,6 · 83%                | 23,1 · 0%                            |
| Điều dưỡng | 26,2 · 21%                     | 22,6 · 46%     | 23,3 · 44%                     | 53,0 · 92%                | 26,3 · 0%                            |
| Bác sĩ     | 22,6 · 13%                     | 22,3 · 25%     | 25,3 · 21%                     | 52,3 · 84%                | 21,7 · 0%                            |
| Back-end   | 12,5 · 0%                      | 13,2 · 6%      | 15,6 · 6%                      | 18,7 · 8%                 | 14,1 · 0%                            |
| Bán dẫn    | 17,2 · 5%                      | 15,6 · 31%     | 16,9 · 21%                     | 35,8 · 50%                | 17,8 · 0%                            |
| Hộ sinh    | 22,4 · 34%                     | 17,3 · 63%     | 17,6 · 63%                     | 51,1 · 92%                | 25,1 · 0%                            |

**Người yếu, kiểu cày OT: số lần chơi lại để lên một cấp, trung vị · P90 · % cấp cần hơn 10 lần**

| Nghề       | 2.2 (lưới đỡ, tuần ở lại; mốc) | 2.2 bỏ lưới đỡ | Cách B, bỏ lưới đỡ, tuần ở lại | Cách B + cỗ máy thời gian | Cách B + cỗ máy, chơi lại ở mức Khoẻ |
| ---------- | ------------------------------ | -------------- | ------------------------------ | ------------------------- | ------------------------------------ |
| Trồng trọt | 6 · 11 · 20,5%                 | 6 · 12 · 39,5% | 6 · 12 · 39,5%                 | 7 · 40 · 36,2%            | 5 · 13 · 17,8%                       |
| Nhà hàng   | 5 · 9 · 0,0%                   | 5 · 9 · 0,0%   | 5 · 9 · 0,0%                   | 25 · 40 · 63,7%           | 3 · 10 · 9,9%                        |
| Điều dưỡng | 5 · 10 · 2,6%                  | 5 · 10 · 5,4%  | 5 · 10 · 3,8%                  | 35 · 40 · 76,6%           | 3 · 9 · 7,3%                         |
| Bác sĩ     | 5 · 9 · 1,2%                   | 5 · 9 · 2,6%   | 5 · 9 · 2,2%                   | 20 · 40 · 60,8%           | 3 · 8 · 4,4%                         |
| Back-end   | 0 · 5 · 0,0%                   | 0 · 9 · 0,0%   | 3 · 5 · 0,0%                   | 2 · 6 · 5,7%              | 2 · 5 · 2,4%                         |
| Bán dẫn    | 5 · 9 · 0,0%                   | 5 · 9 · 0,0%   | 5 · 9 · 0,0%                   | 5 · 40 · 35,9%            | 3 · 11 · 10,7%                       |
| Hộ sinh    | 5 · 10 · 2,6%                  | 6 · 10 · 4,4%  | 6 · 10 · 4,6%                  | 40 · 40 · 79,3%           | 3 · 11 · 11,7%                       |

**Người yếu, kiểu tiêu hết: tổng lần chơi lại cả nghề · kẹt hoặc chạm trần**

| Nghề       | 2.2 (lưới đỡ, tuần ở lại; mốc) | 2.2 bỏ lưới đỡ | Cách B, bỏ lưới đỡ, tuần ở lại | Cách B + cỗ máy thời gian | Cách B + cỗ máy, chơi lại ở mức Khoẻ |
| ---------- | ------------------------------ | -------------- | ------------------------------ | ------------------------- | ------------------------------------ |
| Trồng trọt | 22,7 · 2%                      | 23,9 · 23%     | 22,6 · 17%                     | 23,2 · 1%                 | 22,7 · 0%                            |
| Nhà hàng   | 21,7 · 2%                      | 20,8 · 29%     | 20,2 · 20%                     | 31,6 · 23%                | 21,7 · 0%                            |
| Điều dưỡng | 26,1 · 4%                      | 24,9 · 28%     | 23,5 · 21%                     | 40,0 · 27%                | 25,4 · 0%                            |
| Bác sĩ     | 26,3 · 4%                      | 24,9 · 30%     | 23,3 · 22%                     | 37,5 · 27%                | 25,1 · 0%                            |
| Back-end   | 24,9 · 4%                      | 21,1 · 41%     | 21,2 · 30%                     | 24,1 · 0%                 | 23,9 · 0%                            |
| Bán dẫn    | 20,1 · 5%                      | 17,0 · 43%     | 16,6 · 36%                     | 24,5 · 16%                | 20,8 · 0%                            |
| Hộ sinh    | 23,6 · 3%                      | 22,5 · 28%     | 21,5 · 20%                     | 38,8 · 31%                | 23,2 · 0%                            |

**Người yếu, kiểu tiêu hết: số lần chơi lại để lên một cấp, trung vị · P90 · % cấp cần hơn 10 lần**

| Nghề       | 2.2 (lưới đỡ, tuần ở lại; mốc) | 2.2 bỏ lưới đỡ | Cách B, bỏ lưới đỡ, tuần ở lại | Cách B + cỗ máy thời gian | Cách B + cỗ máy, chơi lại ở mức Khoẻ |
| ---------- | ------------------------------ | -------------- | ------------------------------ | ------------------------- | ------------------------------------ |
| Trồng trọt | 6 · 11 · 14,6%                 | 6 · 12 · 33,9% | 6 · 12 · 25,6%                 | 4 · 12 · 15,1%            | 4 · 12 · 14,5%                       |
| Nhà hàng   | 5 · 9 · 0,0%                   | 5 · 9 · 0,0%   | 5 · 9 · 0,0%                   | 4 · 25 · 19,6%            | 3 · 10 · 9,5%                        |
| Điều dưỡng | 5 · 9 · 1,0%                   | 5 · 10 · 3,4%  | 5 · 9 · 1,6%                   | 4 · 27 · 23,8%            | 3 · 10 · 8,1%                        |
| Bác sĩ     | 5 · 9 · 0,9%                   | 5 · 10 · 3,7%  | 5 · 9 · 1,5%                   | 3 · 25 · 21,1%            | 3 · 10 · 8,3%                        |
| Back-end   | 5 · 9 · 0,0%                   | 5 · 9 · 0,0%   | 5 · 9 · 0,0%                   | 3 · 10 · 7,3%             | 3 · 10 · 7,2%                        |
| Bán dẫn    | 5 · 9 · 0,0%                   | 5 · 9 · 0,0%   | 5 · 9 · 0,0%                   | 4 · 14 · 16,1%            | 4 · 11 · 12,2%                       |
| Hộ sinh    | 5 · 9 · 1,0%                   | 5 · 10 · 3,7%  | 5 · 10 · 2,1%                  | 4 · 37 · 27,8%            | 3 · 11 · 10,4%                       |

### Người chơi trung bình và giỏi

**Người trung bình: % quỹ có buff, cày OT / cân bằng / tiết kiệm / tiêu hết**

| Nghề       | 2.2 (lưới đỡ, tuần ở lại; mốc) | 2.2 bỏ lưới đỡ    | Cách B, bỏ lưới đỡ, tuần ở lại | Cách B + cỗ máy thời gian | Cách B + cỗ máy, chơi lại ở mức Khoẻ |
| ---------- | ------------------------------ | ----------------- | ------------------------------ | ------------------------- | ------------------------------------ |
| Trồng trọt | 73 / 76 / 75 / 74              | 73 / 76 / 75 / 74 | 73 / 76 / 75 / 75              | 73 / 76 / 75 / 75         | 73 / 76 / 75 / 75                    |
| Nhà hàng   | 74 / 77 / 76 / 75              | 74 / 77 / 76 / 75 | 73 / 77 / 76 / 75              | 73 / 77 / 76 / 75         | 73 / 77 / 76 / 75                    |
| Điều dưỡng | 74 / 77 / 74 / 74              | 74 / 77 / 74 / 74 | 73 / 77 / 74 / 75              | 73 / 77 / 74 / 75         | 73 / 77 / 74 / 75                    |
| Bác sĩ     | 77 / 78 / 76 / 74              | 77 / 78 / 76 / 74 | 75 / 78 / 76 / 75              | 75 / 78 / 76 / 75         | 75 / 78 / 76 / 75                    |
| Back-end   | 81 / 80 / 77 / 75              | 81 / 80 / 77 / 75 | 78 / 79 / 77 / 75              | 78 / 79 / 77 / 75         | 78 / 79 / 77 / 75                    |
| Bán dẫn    | 75 / 77 / 75 / 74              | 75 / 77 / 75 / 74 | 75 / 77 / 75 / 75              | 75 / 77 / 75 / 75         | 75 / 77 / 75 / 75                    |
| Hộ sinh    | 73 / 76 / 74 / 74              | 73 / 76 / 74 / 74 | 73 / 76 / 74 / 75              | 73 / 76 / 74 / 75         | 73 / 76 / 74 / 75                    |

**Người giỏi: % quỹ có buff, cày OT / cân bằng / tiết kiệm / tiêu hết**

| Nghề       | 2.2 (lưới đỡ, tuần ở lại; mốc) | Cách B + cỗ máy thời gian |
| ---------- | ------------------------------ | ------------------------- |
| Trồng trọt | 89 / 90 / 90 / 89              | 89 / 90 / 90 / 89         |
| Nhà hàng   | 89 / 91 / 90 / 89              | 89 / 91 / 90 / 89         |
| Điều dưỡng | 90 / 91 / 90 / 89              | 90 / 91 / 90 / 89         |
| Bác sĩ     | 92 / 92 / 91 / 89              | 91 / 92 / 91 / 89         |
| Back-end   | 93 / 93 / 91 / 89              | 92 / 92 / 91 / 89         |
| Bán dẫn    | 90 / 91 / 90 / 89              | 90 / 91 / 90 / 89         |
| Hộ sinh    | 89 / 90 / 90 / 89              | 89 / 91 / 90 / 89         |

### Tiền và sức khoẻ

Cột "xu hồi sức" là xu tiêu cho đồ hồi, gym, khám; "xu buff" là xu tiêu cho vật phẩm buff; "xu còn" là xu cuối nghề (kiểu tiêu hết luôn còn 150, phần dư vào trang trí). Mỗi lượt chơi lại là một lần mua buff nữa, trừ vào ví.

**Người trung bình, kiểu cân bằng: xu kiếm · xu buff · xu hồi sức · xu còn · màn Mệt / Kiệt sức**

| Nghề       | 2.2 (mốc)                       | Cách B + cỗ máy thời gian      | B + cỗ máy + α 0,3               |
| ---------- | ------------------------------- | ------------------------------ | -------------------------------- |
| Trồng trọt | 1212 · 544 · 1 · 207 · 1%/0%    | 1197 · 522 · 0 · 159 · 1%/0%   | 1197 · 514 · 10 · 154 · 1%/0%    |
| Nhà hàng   | 1960 · 810 · 30 · 166 · 3%/0%   | 1933 · 775 · 31 · 141 · 3%/0%  | 1933 · 740 · 57 · 139 · 5%/0%    |
| Điều dưỡng | 2767 · 988 · 122 · 185 · 8%/0%  | 2729 · 928 · 120 · 173 · 8%/0% | 2731 · 867 · 154 · 196 · 32%/0%  |
| Bác sĩ     | 6094 · 1056 · 72 · 1201 · 6%/0% | 6028 · 895 · 64 · 1308 · 6%/0% | 6028 · 887 · 113 · 1304 · 30%/0% |
| Back-end   | 7554 · 2013 · 1 · 1763 · 1%/0%  | 7475 · 1222 · 1 · 2471 · 1%/0% | 7473 · 1223 · 2 · 2469 · 1%/0%   |
| Bán dẫn    | 3850 · 701 · 22 · 608 · 4%/0%   | 3833 · 624 · 21 · 212 · 4%/0%  | 3811 · 615 · 33 · 353 · 2%/0%    |
| Hộ sinh    | 2389 · 536 · 98 · 350 · 8%/0%   | 2367 · 549 · 100 · 359 · 8%/0% | 2366 · 554 · 125 · 332 · 39%/0%  |

**Người trung bình, kiểu tiêu hết: xu kiếm · xu buff · xu hồi sức · xu trang trí · màn Mệt / Kiệt sức**

| Nghề       | 2.2 (mốc)                       | Cách B + cỗ máy thời gian      | B + cỗ máy + α 0,3              |
| ---------- | ------------------------------- | ------------------------------ | ------------------------------- |
| Trồng trọt | 1207 · 368 · 0 · 495 · 0%/0%    | 1196 · 536 · 0 · 481 · 0%/0%   | 1196 · 535 · 0 · 481 · 1%/0%    |
| Nhà hàng   | 1963 · 439 · 3 · 1116 · 6%/0%   | 1931 · 627 · 1 · 1070 · 5%/0%  | 1931 · 627 · 2 · 1069 · 7%/0%   |
| Điều dưỡng | 2776 · 532 · 26 · 1776 · 18%/0% | 2727 · 775 · 6 · 1722 · 10%/0% | 2736 · 777 · 37 · 1700 · 33%/0% |
| Bác sĩ     | 6107 · 532 · 20 · 5112 · 15%/0% | 6023 · 776 · 4 · 5020 · 8%/0%  | 6038 · 773 · 24 · 5015 · 27%/0% |
| Back-end   | 7470 · 526 · 0 · 6490 · 0%/0%   | 7396 · 763 · 0 · 6397 · 0%/0%  | 7396 · 763 · 0 · 6397 · 0%/0%   |
| Bán dẫn    | 3814 · 341 · 0 · 3118 · 2%/0%   | 3792 · 482 · 0 · 3072 · 2%/0%  | 3793 · 484 · 0 · 3073 · 1%/0%   |
| Hộ sinh    | 2392 · 444 · 24 · 1530 · 17%/0% | 2366 · 637 · 8 · 1499 · 12%/0% | 2370 · 637 · 18 · 1494 · 33%/0% |

**Người trung bình, kiểu cày OT: xu buff · xu hồi sức · màn Mệt / Kiệt sức**

| Nghề       | 2.2 (mốc)           | Cách B + cỗ máy thời gian | B + cỗ máy + α 0,3   |
| ---------- | ------------------- | ------------------------- | -------------------- |
| Trồng trọt | 791 · 64 · 30%/2%   | 743 · 63 · 31%/2%         | 733 · 82 · 38%/3%    |
| Nhà hàng   | 1312 · 192 · 47%/5% | 1217 · 194 · 49%/6%       | 1212 · 201 · 50%/7%  |
| Điều dưỡng | 2046 · 264 · 53%/7% | 1901 · 265 · 55%/8%       | 1902 · 268 · 58%/14% |
| Bác sĩ     | 3417 · 210 · 53%/5% | 2648 · 204 · 55%/6%       | 2656 · 210 · 59%/12% |
| Back-end   | 4332 · 12 · 5%/0%   | 2818 · 19 · 7%/0%         | 2823 · 22 · 10%/0%   |
| Bán dẫn    | 1397 · 36 · 24%/2%  | 1299 · 42 · 27%/2%        | 1272 · 67 · 37%/2%   |
| Hộ sinh    | 1497 · 213 · 52%/8% | 1415 · 210 · 55%/8%       | 1417 · 209 · 58%/16% |

**Người yếu, kiểu cân bằng: xu kiếm · xu buff · xu hồi sức · xu còn · tuần cả nghề**

| Nghề       | 2.2 (mốc)                      | Cách B + cỗ máy thời gian    | B + cỗ máy + α 0,3           |
| ---------- | ------------------------------ | ---------------------------- | ---------------------------- |
| Trồng trọt | 1825 · 1178 · 1 · 227 · 8,3    | 1169 · 548 · 1 · 206 · 4,9   | 1166 · 532 · 14 · 241 · 4,9  |
| Nhà hàng   | 2870 · 1687 · 10 · 261 · 9,4   | 1696 · 736 · 26 · 176 · 5,3  | 1582 · 672 · 45 · 174 · 5,0  |
| Điều dưỡng | 4071 · 1988 · 73 · 317 · 10,8  | 2250 · 904 · 94 · 140 · 5,8  | 1940 · 819 · 102 · 138 · 5,1 |
| Bác sĩ     | 8281 · 3256 · 37 · 1235 · 10,5 | 4820 · 798 · 47 · 954 · 5,7  | 3741 · 600 · 60 · 711 · 4,5  |
| Back-end   | 9608 · 4142 · 2 · 1753 · 9,9   | 7132 · 1513 · 2 · 2008 · 6,7 | 7146 · 1513 · 1 · 2015 · 6,7 |
| Bán dẫn    | 5138 · 1430 · 26 · 620 · 8,2   | 3569 · 661 · 12 · 436 · 4,7  | 3788 · 667 · 34 · 569 · 5,0  |
| Hộ sinh    | 3368 · 1104 · 64 · 228 · 9,7   | 1844 · 472 · 78 · 284 · 4,8  | 1344 · 369 · 75 · 191 · 3,8  |

**Người yếu, kiểu tiêu hết ở nghề lương cao: xu kiếm · xu buff · xu còn · xu trang trí**

| Nghề       | 2.2 (mốc)                 | Cách B + cỗ máy thời gian | B + cỗ máy + α 0,3      |
| ---------- | ------------------------- | ------------------------- | ----------------------- |
| Trồng trọt | 1932 · 704 · 150 · 884    | 1182 · 553 · 148 · 479    | 1167 · 547 · 146 · 472  |
| Nhà hàng   | 3190 · 832 · 150 · 1947   | 1545 · 571 · 118 · 853    | 1201 · 458 · 89 · 650   |
| Điều dưỡng | 4553 · 977 · 150 · 3106   | 2089 · 655 · 112 · 1318   | 1128 · 381 · 51 · 683   |
| Bác sĩ     | 9656 · 978 · 150 · 8210   | 4548 · 654 · 112 · 3779   | 2945 · 458 · 65 · 2413  |
| Back-end   | 11626 · 972 · 150 · 10209 | 7396 · 838 · 150 · 6406   | 7396 · 838 · 150 · 6406 |
| Bán dẫn    | 5721 · 702 · 150 · 4671   | 3229 · 492 · 128 · 2608   | 3777 · 557 · 149 · 3068 |
| Hộ sinh    | 3711 · 848 · 150 · 2443   | 1702 · 535 · 106 · 1056   | 932 · 343 · 56 · 527    |

**Kiểu tiết kiệm, người trung bình: xu còn · buff vĩnh viễn · căn hộ (cấp trung vị, tỉ lệ lượt mua)**

| Nghề       | 2.2 (mốc)             | Cách B + cỗ máy thời gian | B + cỗ máy + α 0,3    |
| ---------- | --------------------- | ------------------------- | --------------------- |
| Trồng trọt | 451 · 3,9 · —         | 448 · 3,9 · —             | 445 · 3,7 · —         |
| Nhà hàng   | 136 · 4,0 · —         | 103 · 4,0 · —             | 97 · 4,0 · —          |
| Điều dưỡng | 383 · 3,6 · 7 (58%)   | 391 · 3,6 · 7 (50%)       | 130 · 3,3 · 7 (90%)   |
| Bác sĩ     | 2434 · 6,7 · 4 (100%) | 2324 · 6,7 · 4 (100%)     | 2358 · 6,5 · 4 (100%) |
| Back-end   | 4087 · 7,0 · 4 (100%) | 4050 · 7,0 · 4 (100%)     | 4055 · 7,0 · 4 (100%) |
| Bán dẫn    | 186 · 6,9 · 5 (100%)  | 146 · 7,0 · 5 (100%)      | 133 · 6,7 · 5 (100%)  |
| Hộ sinh    | 706 · 3,5 · 6 (1%)    | 710 · 3,5 · 6 (1%)        | 745 · 2,3 · 6 (0%)    |

### Hệ số áp lực α

**Cách B + cỗ máy thời gian, người yếu cân bằng: chạm trần · % cấp cần hơn 10 lần, theo α**

| Nghề       | α = 0       | α = 0,05    | α = 0,1     | α = 0,15    | α = 0,3     |
| ---------- | ----------- | ----------- | ----------- | ----------- | ----------- |
| Trồng trọt | 3% · 13,8%  | 2% · 13,4%  | 3% · 13,4%  | 4% · 13,2%  | 3% · 14,8%  |
| Nhà hàng   | 14% · 14,4% | 19% · 13,9% | 20% · 14,6% | 20% · 14,1% | 21% · 14,3% |
| Điều dưỡng | 20% · 17,1% | 34% · 22,0% | 38% · 25,2% | 8% · 15,7%  | 38% · 41,9% |
| Bác sĩ     | 22% · 17,0% | 33% · 20,5% | 2% · 10,9%  | 28% · 25,7% | 44% · 38,8% |
| Back-end   | 5% · 6,5%   | 5% · 6,5%   | 5% · 6,5%   | 4% · 6,6%   | 5% · 6,5%   |
| Bán dẫn    | 7% · 13,0%  | 2% · 12,1%  | 3% · 12,4%  | 1% · 12,7%  | 1% · 10,0%  |
| Hộ sinh    | 25% · 24,0% | 42% · 32,6% | 6% · 16,2%  | 45% · 47,8% | 51% · 60,5% |

**Cách B + cỗ máy thời gian, người trung bình cân bằng: tỉ lệ màn bắt đầu ở mức Mệt, theo α**

| Nghề       | α = 0 | α = 0,05 | α = 0,1 | α = 0,15 | α = 0,3 |
| ---------- | ----- | -------- | ------- | -------- | ------- |
| Trồng trọt | 1%    | 1%       | 1%      | 1%       | 1%      |
| Nhà hàng   | 3%    | 4%       | 5%      | 5%       | 5%      |
| Điều dưỡng | 8%    | 14%      | 20%     | 19%      | 32%     |
| Bác sĩ     | 6%    | 15%      | 10%     | 19%      | 30%     |
| Back-end   | 1%    | 1%       | 1%      | 1%       | 1%      |
| Bán dẫn    | 4%    | 4%       | 3%      | 4%       | 2%      |
| Hộ sinh    | 8%    | 18%      | 15%     | 29%      | 39%     |

**Cách B + cỗ máy, chơi lại ở mức Khoẻ, người yếu cân bằng: chạm trần · % cấp cần hơn 10 lần, theo α**

| Nghề       | α = 0      | α = 0,15   | α = 0,3    |
| ---------- | ---------- | ---------- | ---------- |
| Trồng trọt | 0% · 12,6% | 0% · 12,3% | 0% · 12,8% |
| Nhà hàng   | 0% · 7,0%  | 0% · 6,7%  | 0% · 6,7%  |
| Điều dưỡng | 0% · 4,3%  | 0% · 4,6%  | 0% · 6,1%  |
| Bác sĩ     | 0% · 9,0%  | 0% · 8,6%  | 0% · 9,5%  |
| Back-end   | 0% · 5,4%  | 0% · 5,5%  | 0% · 5,4%  |
| Bán dẫn    | 0% · 9,6%  | 0% · 9,1%  | 0% · 9,0%  |
| Hộ sinh    | 0% · 9,4%  | 0% · 10,2% | 0% · 10,9% |

### Chấm lại theo lượt (Q3 đọc nguyên lượt)

Ô là _trung vị · P90 · % cấp cần hơn 10 lần · chạm trần_ của người yếu cân bằng; sau dấu chấm phẩy là _% cấp cần hơn 10 lần · chạm trần_ của người yếu cày OT.

**Chấm lại theo lượt (Q3 đọc nguyên lượt) với cỗ máy thời gian: người yếu cân bằng, trung vị · P90 · % cấp cần hơn 10 lần · chạm trần; người yếu cày OT, % cấp cần hơn 10 lần · chạm trần**

| Nghề       | Theo nhóm                            | Theo lượt                                |
| ---------- | ------------------------------------ | ---------------------------------------- |
| Trồng trọt | 4 · 12 · 13,8% · 0,8%; 36,2% · 15,4% | 40 · 40 · 93,3% · 85,1%; 97,6% · 91,1%   |
| Nhà hàng   | 2 · 15 · 14,4% · 3,4%; 63,7% · 41,0% | 40 · 40 · 94,8% · 91,4%; 99,7% · 99,3%   |
| Điều dưỡng | 2 · 18 · 17,1% · 4,3%; 76,6% · 47,2% | 40 · 40 · 94,8% · 91,4%; 100,0% · 100,0% |
| Bác sĩ     | 2 · 19 · 17,0% · 4,7%; 60,8% · 35,3% | 40 · 40 · 96,8% · 94,0%; 98,7% · 98,7%   |
| Back-end   | 1 · 8 · 6,5% · 0,9%; 5,7% · 1,5%     | 40 · 40 · 83,6% · 79,5%; 82,7% · 75,5%   |
| Bán dẫn    | 3 · 12 · 13,0% · 1,9%; 35,9% · 18,4% | 40 · 40 · 89,6% · 81,7%; 93,9% · 90,0%   |
| Hộ sinh    | 3 · 28 · 24,0% · 6,3%; 79,3% · 52,0% | 40 · 40 · 97,2% · 91,1%; 100,0% · 100,0% |

### Lá Vận may (giả định mở từ cấp 3 cho cày OT và tiêu hết)

**Lá Vận may (cày OT, tiêu hết, từ cấp 3), cỗ máy thời gian: người trung bình, xu buff cày OT / tiêu hết; % quỹ cày OT / tiêu hết**

| Nghề       | Cách B                | B + Vận may           |
| ---------- | --------------------- | --------------------- |
| Trồng trọt | 743 / 536; 73% / 75%  | 769 / 558; 73% / 74%  |
| Nhà hàng   | 1217 / 627; 73% / 75% | 1250 / 658; 73% / 75% |
| Điều dưỡng | 1901 / 775; 73% / 75% | 1928 / 816; 73% / 75% |
| Bác sĩ     | 2648 / 776; 75% / 75% | 3285 / 817; 76% / 75% |
| Back-end   | 2818 / 763; 78% / 75% | 4153 / 804; 80% / 75% |
| Bán dẫn    | 1299 / 482; 75% / 75% | 1331 / 502; 75% / 74% |
| Hộ sinh    | 1415 / 637; 73% / 75% | 1448 / 668; 72% / 74% |

### Mục tiêu cân bằng của B2.8, đo ở các cấu hình

Mục tiêu 2 đo lại theo định nghĩa mới (đề xuất): người yếu cân bằng chạm trần ≤ 5% và ≤ 10% số lần chuyển cấp cần hơn 10 lần, ở mọi nghề; số lần chơi lại cả nghề ở nghề lương thấp nhất ≤ 4 lần nghề lương cao nhất.

| Mục tiêu                                                                                                                  | 2.2 (mốc, 7 nghề)                                                                           | 2.2 bỏ lưới đỡ         | Cách B, bỏ lưới, tuần ở lại             | Cách B + cỗ máy                                                                                                                                  | Cỗ máy, chơi lại ở mức Khoẻ                                                     | Cỗ máy + α 0,15                              | Cỗ máy + α 0,3                                               | Cỗ máy, chấm theo lượt            |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------ | --------------------------------- |
| 1. Chênh giữa kiểu chơi ≤ 5 điểm % quỹ                                                                                    | **Trượt**: Back-end 6                                                                       | **Trượt**: 6           | Đạt (4)                                 | Đạt (4)                                                                                                                                          | Đạt (4)                                                                         | Đạt (4)                                      | Đạt (4)                                                      | Đạt (4)                           |
| 2. Người yếu cân bằng: chạm trần ≤ 5%, cấp cần hơn 10 lần ≤ 10%, chơi lại thấp nhất ≤ 4 lần cao nhất                      | **Trượt nhẹ**: bán dẫn chạm 6%, trồng trọt 11,7% (mốc bị cắt ở 12 lần); chơi lại 1,38       | **Trượt**: chạm 11–29% | **Trượt**: chạm 2–12%, trồng trọt 26,6% | **Trượt**: chạm trần nhà hàng 14%, điều dưỡng 20%, bác sĩ 22%, hộ sinh 25%, bán dẫn 7%; cấp hơn 10 lần 13–24% (trừ Back-end 6,5%); chơi lại 1,24 | Đạt trừ trồng trọt: chạm trần 0%, cấp hơn 10 lần 4–10% (trồng trọt 12,6%); 1,31 | **Trượt**: chạm trần bác sĩ 28%, hộ sinh 45% | **Trượt**: chạm trần điều dưỡng 38%, bác sĩ 44%, hộ sinh 51% | **Trượt nặng**: chạm trần 96–100% |
| 3. Cày OT hơn cân bằng ≤ 2 điểm và luôn Mệt hơn                                                                           | Đạt (+1)                                                                                    | Đạt (+1)               | Đạt (+0)                                | Đạt (+0)                                                                                                                                         | Đạt (+0)                                                                        | Đạt (+0)                                     | Đạt (+0)                                                     | Đạt (+0)                          |
| 4. Lương thật hiện ở mức sống (căn hộ ở nghề lương trung vị trở lên nếu tiết kiệm; nghề lương thấp có ≥ 3 buff vĩnh viễn) | Đạt: điều dưỡng 58% lượt; bác sĩ, Back-end, bán dẫn 100%; trồng trọt 3,9, nhà hàng 4,0 buff | Như mốc                | Như mốc                                 | Đạt: điều dưỡng 50% lượt                                                                                                                         | Như cách B                                                                      | Đạt: điều dưỡng 74%                          | Đạt: điều dưỡng 90%; trồng trọt 3,7 buff                     | Như cách B                        |
| 5. Nghề lương trung vị dư ≤ 10 màn lương; nghề lương cao dư nhiều hơn, tiêu vào decor                                     | Đạt: điều dưỡng 1,9 màn; Back-end 7,6                                                       | Như mốc                | Điều dưỡng 2,0; Back-end 10,9           | Điều dưỡng 1,8; Back-end 10,7                                                                                                                    | Như cách B                                                                      | Như cách B                                   | Như cách B                                                   | Như cách B                        |

Xu dư tính ở người trung bình cân bằng, chia cho trung vị xu mỗi màn của nghề.

### Đọc kết quả

1. **Bỏ lưới đỡ là thay đổi lớn nhất với người yếu, và tuần ở lại có lương không thay được nó.** Ngay ở luật bản 2.2, bỏ lưới đỡ làm người yếu cân bằng chạm trần từ 0–6% lên 11–29% ở cả bảy nghề (trồng trọt 0% → 20%, bán dẫn 6% → 29%). Cách B làm giảm lại phần nào (2–12%), vì kiểu cân bằng mua ít món hơn nên ví đỡ cạn.
2. **Cỗ máy thời gian đưa chạm trần của người yếu ở nghề nặng lên 14–25%, mà nguyên nhân không phải là lương.** Người yếu cân bằng chạm trần 40 lần chơi lại: nhà hàng 14%, điều dưỡng 20%, bác sĩ 22%, hộ sinh 25% (mốc 2.2: 1–2%), trong khi trồng trọt (lương thấp nhất) chỉ 3% và Back-end 5%. Trung vị số lần chơi lại để lên một cấp chỉ 1–4, nhưng P90 là 8–28 lần và 6,5–24% số lần chuyển cấp cần hơn 10 lần.
3. **Nguyên nhân là khôi phục sức khoẻ lúc chơi lần đầu.** Một màn chơi lần đầu ở mức Mệt (ngân sách −10%) thì mọi lượt chơi lại cũng bị −10% ngân sách, nên không bao giờ đạt đủ điểm nhóm đó dù buff thế nào. Người yếu cân bằng ở nghề nặng chơi Mệt ở 2–4% số màn (nghề nhẹ 0–2%), nhưng chỉ cần một màn Mệt ở một cấp là đủ khoá. Khi cho chơi lại ở mức Khoẻ (`may_khoe`), chạm trần về **0% ở cả bảy nghề** và tỉ lệ cấp hơn 10 lần còn 4,3–12,6%. Cũng vì vậy α chỉ ảnh hưởng chơi lại qua kênh này (xem dưới). Đây là chỗ cần chốt (V14).
4. **Người yếu mất 26–45% xu cả nghề.** Không còn lương tuần ở lại: xu kiếm cả nghề của người yếu cân bằng 1.825 → 1.169 (trồng trọt), 2.870 → 1.696 (nhà hàng), 4.071 → 2.250 (điều dưỡng), 8.281 → 4.820 (bác sĩ), 9.608 → 7.132 (Back-end); số tuần cả nghề 8–11 → 4,7–6,7. Người yếu cân bằng ở nghề lương cao vẫn dư xu (bác sĩ 954, Back-end 2.008), nghề lương thấp và trung vị còn khoảng 140–440.
5. **Tiền vẫn mua tốc độ ở chơi lại, nhưng chênh ít.** Ở `may_khoe`, người yếu cân bằng chơi lại cả nghề 20,7 lần ở trồng trọt, 15,8 ở Back-end (chênh 1,31 lần); tỉ lệ cấp cần hơn 10 lần 12,6% so với 5,4%.
6. **Người trung bình không đổi so với 2.2** ngoài hiệu ứng cách B: % quỹ chênh tối đa 3 điểm, chênh giữa kiểu chơi tối đa 4 điểm (mốc 6 ở Back-end); họ gần như không cần chơi lại (trung vị 0 lần mỗi cấp). Nghề lương cao dư xu hơn: Back-end cân bằng dư 1.763 → 2.471 xu (7,6 → 10,7 màn lương), vì cách B giảm xu buff (2.013 → 1.222).
7. **Kiểu tiêu hết ở nghề lương cao đổ phần dư vào trang trí** (Back-end người yếu 6.406 xu, người trung bình 6.397; bác sĩ 3.779 và 5.020). Vận may không phải chỗ tiêu xu đáng kể: chỉ tăng xu buff cày OT và tiêu hết 3–47%, nhiều nhất Back-end cày OT (2.818 → 4.153 xu, % quỹ 78 → 80).
8. **α tác động qua Mệt ở lần chơi đầu rồi khoá vào chơi lại.** Người trung bình cân bằng: tỉ lệ màn bắt đầu ở mức Mệt của điều dưỡng 8% → 14% (α 0,05) → 20% (0,1) → 19% (0,15) → 32% (0,3); hộ sinh 8% → 18% → 15% → 29% → 39%; Back-end và trồng trọt không đổi. Nếu giữ khôi phục nguyên trạng, chạm trần của người yếu cân bằng ở bác sĩ và hộ sinh là 28–51% ở α 0,15–0,3, ở điều dưỡng 8–38%, và 33–42% ở cả ba nghề khi α 0,05, không đơn điệu theo α. Nếu chơi lại ở mức Khoẻ, α 0,15 và 0,3 không làm kẹt (0%) và cấp hơn 10 lần ở 4,6–12,3%.
9. **Cách đọc Q3 vẫn quyết định kẹt.** Nếu điểm màn lấy nguyên lượt cao nhất thay vì cao nhất từng nhóm, người yếu cân bằng chạm trần 96–100% ở mọi nghề: ngưỡng 60% mọi nhóm dựa vào việc mỗi nhóm lấy điểm tốt nhất riêng qua nhiều lượt. Người trung bình không đổi vì họ không cần chơi lại (V15).

### Giả định mô phỏng phải tự đặt (bản 2.3)

- Ví xu khi chơi lại là ví sau khi tuần đó đã nhận lương và mua sắm tối Chủ nhật. Kiểu chơi mua buff mỗi lượt chơi lại theo cùng luật mua của lượt thường (có giữ dự trữ: cân bằng 50 xu, tiết kiệm 100 xu, cày OT và tiêu hết không); người yếu cân bằng vì vậy tốn tới 75 xu mỗi lượt, và ví cạn sau vài lượt.
- Chơi lại luôn chọn màn có tổng điểm thấp nhất; không OT, không hao sức, không nhiệm vụ phụ.
- α chỉ nhân hao tổn ngày làm (mục 1 B2.2), không nhân hao OT, nhiệm vụ phụ, và không đổi tần suất OT. Hao tổn ngày làm đã có thành phần lịch ca, rủi ro thể chất, tiếp xúc khách; a có mục Work Schedules, nên có chồng lấn nhỏ.
- Hai nghề thêm giữ nguyên luật chung; loại hình nơi làm của chúng lấy ở `occupation_work_environments.csv`.

## Bản 2.3b (19/11): màn hình chuẩn bị trước lượt chơi lại

Phúc chốt V14: trước mỗi lượt chơi lại có màn hình hiện sức khoẻ lúc chơi lần đầu; người chơi mua đồ hồi sức và buff bằng ví hiện tại. Đối số chơi lại mới `may_an`. Kiểm hồi quy: `chung tuyen khong co co 1` và `chung tuyen khong co khong 1` khớp từng ký tự với bản ở commit `f1982b0`; `may` cho đúng số bản 2.3.

```
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_an 0 lech nhom
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_an 0.15 lech nhom
```

**Người yếu, kiểu cân bằng: tổng lần chơi lại cả nghề · kẹt · trung vị · P90 · % cấp cần hơn 10 lần · xu hồi sức cả nghề**

| Nghề       | Khôi phục nguyên trạng (18/11)   | **Màn hình chuẩn bị (chốt 19/11)**  | Chơi lại ở mức Khoẻ (biến thể thử) |
| ---------- | -------------------------------- | ----------------------------------- | ---------------------------------- |
| Trồng trọt | 21,9 · 3% · 4 · 12 · 13,8% · 1   | **20,9 · 0% · 3 · 11 · 12,7% · 4**  | 20,7 · 0% · 3 · 11 · 12,6% · 1     |
| Nhà hàng   | 25,8 · 14% · 2 · 15 · 14,4% · 26 | **18,2 · 1% · 2 · 9 · 7,2% · 38**   | 18,0 · 0% · 2 · 9 · 7,0% · 34      |
| Điều dưỡng | 31,5 · 20% · 2 · 18 · 17,1% · 94 | **19,4 · 0% · 2 · 8 · 4,6% · 132**  | 19,0 · 0% · 2 · 8 · 4,3% · 120     |
| Bác sĩ     | 31,0 · 22% · 2 · 19 · 17,0% · 47 | **21,0 · 0% · 2 · 10 · 9,2% · 82**  | 20,8 · 0% · 2 · 10 · 9,0% · 70     |
| Back-end   | 17,7 · 5% · 1 · 8 · 6,5% · 2     | **16,0 · 1% · 1 · 8 · 5,5% · 5**    | 15,8 · 0% · 1 · 8 · 5,4% · 2       |
| Bán dẫn    | 20,6 · 7% · 3 · 12 · 13,0% · 12  | **18,0 · 2% · 3 · 11 · 10,2% · 22** | 17,6 · 0% · 3 · 10 · 9,6% · 15     |
| Hộ sinh    | 34,2 · 25% · 3 · 28 · 24,0% · 78 | **20,6 · 1% · 2 · 10 · 9,5% · 116** | 20,7 · 0% · 2 · 10 · 9,4% · 90     |

**Người yếu, kẹt theo kiểu chơi: khôi phục nguyên trạng → màn hình chuẩn bị** (mô phỏng giả định kiểu cày OT chỉ hồi tới 40, tiết kiệm tới 45, tức vẫn ở mức Mệt)

| Nghề       | Cày OT    | Cân bằng | Tiết kiệm | Tiêu hết  |
| ---------- | --------- | -------- | --------- | --------- |
| Trồng trọt | 47% → 46% | 3% → 0%  | 11% → 11% | 1% → 0%   |
| Nhà hàng   | 83% → 83% | 14% → 1% | 21% → 21% | 23% → 13% |
| Điều dưỡng | 92% → 92% | 20% → 0% | 46% → 42% | 27% → 19% |
| Bác sĩ     | 84% → 81% | 22% → 0% | 32% → 31% | 27% → 19% |
| Back-end   | 8% → 8%   | 5% → 1%  | 7% → 7%   | 0% → 0%   |
| Bán dẫn    | 50% → 49% | 7% → 2%  | 25% → 26% | 16% → 11% |
| Hộ sinh    | 92% → 91% | 25% → 1% | 43% → 38% | 31% → 17% |

**Màn hình chuẩn bị với α = 0,15: người yếu cân bằng kẹt · % cấp cần hơn 10 lần; người trung bình cân bằng, màn Mệt / Kiệt sức**

| Nghề       | α = 0               | α = 0,15             |
| ---------- | ------------------- | -------------------- |
| Trồng trọt | 0% · 12,7%; 1% / 0% | 1% · 12,7%; 1% / 0%  |
| Nhà hàng   | 1% · 7,2%; 3% / 0%  | 3% · 7,5%; 5% / 0%   |
| Điều dưỡng | 0% · 4,6%; 8% / 0%  | 0% · 4,6%; 19% / 0%  |
| Bác sĩ     | 0% · 9,2%; 6% / 0%  | 0% · 8,9%; 18% / 0%  |
| Back-end   | 1% · 5,5%; 1% / 0%  | 1% · 5,5%; 1% / 0%   |
| Bán dẫn    | 2% · 10,2%; 4% / 0% | 0% · 9,5%; 4% / 0%   |
| Hộ sinh    | 1% · 9,5%; 8% / 0%  | 1% · 11,0%; 29% / 0% |

**Đọc kết quả bản 2.3b:**

1. **Màn hình chuẩn bị đưa người yếu cân bằng về kẹt 0–2% ở cả bảy nghề**, gần bằng biến thể "chơi lại luôn ở mức Khoẻ" (0%). Số lần chơi lại cả nghề ở nghề nặng giảm từ 31–34 về 19–21. Giá phải trả là thêm 3–38 xu hồi sức cả nghề, phần lớn ở điều dưỡng và hộ sinh.
2. **Người không mua đồ hồi vẫn kẹt nhiều.** Kiểu cày OT trong mô phỏng chỉ hồi tới 40 và kiểu tiết kiệm tới 45, tức vẫn ở mức Mệt, nên kẹt gần như không đổi (cày OT 46–92% ở nghề nặng). Đây là hệ quả của giả định kiểu chơi, không phải của luật: người chơi thật thấy thanh Mệt ngay trên màn hình chuẩn bị. Màn hình nên ghi rõ mức Mệt làm giảm 10% thời gian của màn.
3. **Mục tiêu cân bằng 2 (V16) gần đạt:** chạm trần ≤ 5% đạt ở mọi nghề; % cấp cần hơn 10 lần ≤ 10% còn trượt nhẹ ở trồng trọt (12,7%) và bán dẫn (10,2%), như ở biến thể mức Khoẻ.
4. **α = 0,15 dùng được với màn hình chuẩn bị:** người yếu cân bằng vẫn kẹt 0–3%; người trung bình cân bằng Mệt nhiều hơn ở điều dưỡng (8% → 19%), bác sĩ (6% → 18%), hộ sinh (8% → 29%), các nghề khác gần như không đổi. Đó đúng là điều α muốn: nghề áp lực cao mệt hơn và phải tiêu xu hồi sức.

## Bản 2.3b (19/11): chấm nguyên lượt

Phúc chốt V15: điểm màn lấy trọn lượt có tổng điểm cao nhất, giữ ngưỡng 60% mọi nhóm (D-114). Cùng ngày: chơi lại không nhận thêm xu, lương tuần trả một lần theo số màn.

```
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_an 0 lech luot
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_an 0.15 lech luot
```

**Chấm nguyên lượt (V15, chốt 19/11) so với từng nhóm, có màn hình chuẩn bị. Người yếu cân bằng: lần chơi lại cả nghề · kẹt · trung vị lần chơi lại một cấp · % cấp chạm trần 40**

| Nghề       | Từng nhóm (α 0)      | **Nguyên lượt (α 0)**       | Nguyên lượt (α 0,15)    | Người trung bình cân bằng, nguyên lượt: chơi lại · kẹt |
| ---------- | -------------------- | --------------------------- | ----------------------- | ------------------------------------------------------ |
| Trồng trọt | 20,9 · 0% · 3 · 0,1% | **41,1 · 97% · 40 · 84,3%** | 41,7 · 96% · 40 · 82,1% | 0,1 · 0%                                               |
| Nhà hàng   | 18,2 · 1% · 2 · 0,3% | **41,0 · 97% · 40 · 82,2%** | 40,6 · 98% · 40 · 88,6% | 0,1 · 0%                                               |
| Điều dưỡng | 19,4 · 0% · 2 · 0,1% | **42,1 · 95% · 40 · 71,3%** | 41,7 · 98% · 40 · 83,1% | 0,2 · 0%                                               |
| Bác sĩ     | 21,0 · 0% · 2 · 0,0% | **40,9 · 98% · 40 · 85,2%** | 41,0 · 98% · 40 · 87,3% | 0,2 · 0%                                               |
| Back-end   | 16,0 · 1% · 1 · 0,1% | **40,4 · 96% · 40 · 78,1%** | 40,4 · 96% · 40 · 79,5% | 0,2 · 0%                                               |
| Bán dẫn    | 18,0 · 2% · 3 · 0,5% | **40,7 · 96% · 40 · 80,4%** | 41,1 · 92% · 40 · 73,0% | 0,1 · 0%                                               |
| Hộ sinh    | 20,6 · 1% · 2 · 0,1% | **41,9 · 96% · 40 · 78,9%** | 41,9 · 99% · 40 · 86,6% | 0,2 · 0%                                               |

**Người yếu, kẹt theo kiểu chơi khi chấm nguyên lượt (α 0)**

| Nghề       | Cày OT | Cân bằng | Tiết kiệm | Tiêu hết |
| ---------- | ------ | -------- | --------- | -------- |
| Trồng trọt | 99%    | 97%      | 99%       | 99%      |
| Nhà hàng   | 100%   | 97%      | 99%       | 100%     |
| Điều dưỡng | 100%   | 95%      | 100%      | 100%     |
| Bác sĩ     | 100%   | 98%      | 100%      | 100%     |
| Back-end   | 97%    | 96%      | 98%       | 99%      |
| Bán dẫn    | 99%    | 96%      | 95%       | 97%      |
| Hộ sinh    | 100%   | 96%      | 100%      | 100%     |

**Đọc kết quả, chấm nguyên lượt:**

1. **Người yếu kẹt 95–98% ở cả bảy nghề** (kiểu cân bằng), 92–100% với mọi kiểu chơi và cả α 0,15. Kẹt ở đây là chạm trần 40 lần chơi lại ở một cấp, thường ngay cấp 1–2 (trung bình 1,2–1,4 tuần cả nghề). Nguyên nhân: D-114 đòi mọi nhóm đạt 60% quỹ, mà một lượt của người yếu hiếm khi đều cả bảy nhóm; chấm từng nhóm thì mỗi nhóm lấy điểm tốt nhất riêng qua nhiều lượt nên chỉ kẹt 0–2%.
2. **Người trung bình không đổi:** kẹt 0% ở mọi nghề, chơi lại 0,1–0,2 lần cả nghề, vì họ gần như không cần chơi lại.
3. **Phúc chấp nhận (19/11):** người yếu phải chơi tốt hơn, nhận xét và hướng dẫn cải thiện cuối game giúp việc đó (như lý do bỏ lưới đỡ, D-140). Đây là cận trên: mô phỏng giả định người yếu không tiến bộ qua các lượt, trong khi người chơi thật học từ nhận xét sau mỗi màn. Playtest cần đo tỉ lệ kẹt thật ở cấp 1–2.

## Bản 2.4 (19/11): bốn mức sức khoẻ

Phúc chốt ý 8: bốn mức Khoẻ mạnh 85–100 (+10% thời gian màn), Bình thường 70–84 (0%), Mệt 35–69 (−10%), Kiệt sức 0–34 (−25%); α = 0,15. Đối số mới `mức = bon`; với `mức = ba` output khớp từng ký tự bản 2.2 và bản 2.3b.

```
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_an 0.15 lech luot bon
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung tuyen bac khong co 1 may_an 0 lech luot bon
```

**Ba mức → bốn mức, α 0,15, chấm nguyên lượt, màn hình chuẩn bị. Người trung bình cân bằng: % quỹ có buff · chơi lại cả nghề · kẹt; người yếu cân bằng: chơi lại · kẹt**

| Nghề       | TB ba mức      | **TB bốn mức**     | Yếu ba mức | **Yếu bốn mức** | Bốn mức, α 0: TB · yếu |
| ---------- | -------------- | ------------------ | ---------- | --------------- | ---------------------- |
| Trồng trọt | 76% · 0,1 · 0% | **76% · 0,1 · 0%** | 41,7 · 96% | **40,0 · 100%** | 0% · 100%              |
| Nhà hàng   | 77% · 0,2 · 0% | **77% · 0,2 · 0%** | 40,6 · 98% | **40,0 · 100%** | 0% · 100%              |
| Điều dưỡng | 76% · 0,1 · 0% | **76% · 0,1 · 0%** | 41,7 · 98% | **40,0 · 100%** | 0% · 100%              |
| Bác sĩ     | 78% · 0,2 · 0% | **78% · 0,2 · 0%** | 41,0 · 98% | **40,0 · 100%** | 0% · 100%              |
| Back-end   | 79% · 0,2 · 0% | **79% · 0,2 · 0%** | 40,4 · 96% | **40,0 · 100%** | 0% · 100%              |
| Bán dẫn    | 77% · 0,1 · 0% | **77% · 0,1 · 0%** | 41,1 · 92% | **40,0 · 100%** | 0% · 100%              |
| Hộ sinh    | 75% · 0,2 · 0% | **75% · 0,2 · 0%** | 41,9 · 99% | **40,0 · 100%** | 0% · 100%              |

**Bốn mức, α 0,15: tỉ lệ màn chơi lần đầu ở từng mức (Khoẻ mạnh / Bình thường / Mệt / Kiệt sức), người trung bình**

| Nghề       | Cày OT                | Cân bằng             | Tiết kiệm            | Tiêu hết             |
| ---------- | --------------------- | -------------------- | -------------------- | -------------------- |
| Trồng trọt | 37% / 26% / 35% / 2%  | 49% / 51% / 1% / 0%  | 46% / 51% / 3% / 0%  | 82% / 17% / 1% / 0%  |
| Nhà hàng   | 17% / 28% / 49% / 6%  | 32% / 64% / 5% / 0%  | 29% / 62% / 9% / 0%  | 64% / 30% / 7% / 0%  |
| Điều dưỡng | 9% / 20% / 60% / 10%  | 10% / 71% / 19% / 0% | 4% / 39% / 58% / 0%  | 41% / 37% / 22% / 0% |
| Bác sĩ     | 10% / 23% / 57% / 10% | 18% / 64% / 18% / 0% | 12% / 54% / 34% / 0% | 46% / 35% / 19% / 0% |
| Back-end   | 74% / 17% / 9% / 0%   | 87% / 12% / 1% / 0%  | 86% / 13% / 1% / 0%  | 92% / 8% / 0% / 0%   |
| Bán dẫn    | 31% / 34% / 33% / 2%  | 30% / 67% / 3% / 0%  | 20% / 62% / 17% / 0% | 67% / 26% / 6% / 0%  |
| Hộ sinh    | 9% / 20% / 59% / 12%  | 7% / 64% / 29% / 0%  | 4% / 40% / 55% / 0%  | 37% / 38% / 25% / 0% |

**Người trung bình, % quỹ có buff ở mọi kiểu: ba mức → bốn mức (α 0,15)**

| Nghề       | Cày OT    | Cân bằng  | Tiết kiệm | Tiêu hết  |
| ---------- | --------- | --------- | --------- | --------- |
| Trồng trọt | 73% → 73% | 76% → 76% | 75% → 75% | 74% → 74% |
| Nhà hàng   | 73% → 73% | 77% → 77% | 75% → 75% | 75% → 75% |
| Điều dưỡng | 72% → 72% | 76% → 76% | 72% → 72% | 74% → 74% |
| Bác sĩ     | 74% → 74% | 78% → 78% | 75% → 75% | 74% → 74% |
| Back-end   | 78% → 78% | 79% → 79% | 77% → 77% | 75% → 75% |
| Bán dẫn    | 75% → 75% | 77% → 77% | 75% → 75% | 75% → 75% |
| Hộ sinh    | 72% → 72% | 75% → 75% | 72% → 72% | 74% → 74% |

**Đọc kết quả bản 2.4:**

1. **Người trung bình không đổi:** % quỹ, số lần chơi lại và kẹt giữ nguyên từng số ở mọi nghề và mọi kiểu. Trong mô phỏng, người trung bình luôn đi hết màn trong ngân sách của mức Bình thường, nên phần +10% của Khoẻ mạnh chỉ là dư.
2. **Người yếu kẹt 100% ở cả bảy nghề** (ba mức: 92–99%). Với họ, +10% thời gian quyết định có kịp hết màn hay không, nên mất phần thưởng ở khoảng 70–84 làm kẹt tăng thêm. Cùng giới hạn như bản 2.3b: mô phỏng chưa có việc người chơi tiến bộ qua các lượt.
3. **Bình thường là mức hay gặp nhất ở nghề nặng:** người trung bình cân bằng ở điều dưỡng 71% số màn, bác sĩ 64%, hộ sinh 64%; ở Back-end thì 87% số màn là Khoẻ mạnh. Kiểu tiêu hết (mua đồ hồi nhiều) Khoẻ mạnh 37–92%. Tức là mức Khoẻ mạnh là thứ phải chăm mới có, đúng ý "máu đo ra mana".
4. **Kiệt sức chỉ ở kiểu cày OT** (2–12% số màn ở nghề nặng), như bản 2.1.

## Bản 2.5 (19/11): lương đã kiểm, số mũ 0,7

Phúc chốt ý 9 (D-147): xu mỗi màn = max(30, làm tròn 100 × (lương ÷ 13 triệu)^0,7), lương lấy cột `luong_kiem_trieu` của `luong_quy_xu.csv` (kết quả kiểm lương, báo cáo B2.12 mục 5). Đối số lương mới `nen` (đọc cột `xu_ban25`). Kiểm hồi quy: với lương `tuyen`, output khớp từng ký tự bản 2.2 (`chung tuyen khong co co 1`) và bản 2.4. Bảy nghề mẫu không có nghề nào trong phiên kiểm viên chức.

```
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/luong_quy_xu.py"
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung nen bac khong co 1 may_an 0.15 lech luot bon
```

**Bản 2.4 → 2.5, mọi mức chơi, kiểu cân bằng và cày OT**

| Nghề       | Mức        | Kiểu     | % quỹ có buff | Kẹt         | Xu kiếm     | Xu buff     | Xu còn      | Phòng riêng         | Xe máy              | Căn hộ              |
| ---------- | ---------- | -------- | ------------- | ----------- | ----------- | ----------- | ----------- | ------------------- | ------------------- | ------------------- |
| Trồng trọt | yếu        | cày OT   | 57% → 57%     | 100% → 100% | 191 → 266   | 160 → 248   | 24 → 13     | — → —               | — → —               | — → —               |
| Trồng trọt | yếu        | cân bằng | 59% → 59%     | 100% → 100% | 190 → 264   | 106 → 174   | 17 → 15     | — → —               | — → —               | — → —               |
| Trồng trọt | trung bình | cày OT   | 73% → 73%     | 0% → 0%     | 1208 → 1543 | 736 → 992   | 320 → 383   | — → —               | — → —               | — → —               |
| Trồng trọt | trung bình | cân bằng | 76% → 76%     | 0% → 0%     | 1195 → 1529 | 520 → 518   | 157 → 370   | 5 (70%) → 4 (100%)  | — → 5 (10%)         | — → —               |
| Trồng trọt | giỏi       | cày OT   | 89% → 89%     | 0% → 0%     | 1204 → 1539 | 760 → 1010  | 339 → 404   | — → —               | — → —               | — → —               |
| Trồng trọt | giỏi       | cân bằng | 90% → 90%     | 0% → 0%     | 1196 → 1528 | 483 → 491   | 96 → 312    | 5 (98%) → 4 (100%)  | — → 5 (29%)         | — → —               |
| Nhà hàng   | yếu        | cày OT   | 55% → 56%     | 100% → 100% | 235 → 276   | 214 → 239   | 5 → 18      | — → —               | — → —               | — → —               |
| Nhà hàng   | yếu        | cân bằng | 58% → 58%     | 100% → 100% | 234 → 274   | 136 → 168   | 8 → 9       | — → —               | — → —               | — → —               |
| Nhà hàng   | trung bình | cày OT   | 73% → 73%     | 0% → 0%     | 1947 → 2149 | 1216 → 1381 | 403 → 424   | — → —               | — → —               | — → —               |
| Nhà hàng   | trung bình | cân bằng | 77% → 77%     | 0% → 0%     | 1933 → 2133 | 739 → 880   | 138 → 99    | 4 (100%) → 4 (100%) | 6 (82%) → 6 (99%)   | — → —               |
| Nhà hàng   | giỏi       | cày OT   | 89% → 90%     | 0% → 0%     | 1940 → 2143 | 1254 → 1429 | 410 → 433   | — → —               | — → —               | — → —               |
| Nhà hàng   | giỏi       | cân bằng | 91% → 91%     | 0% → 0%     | 1932 → 2132 | 687 → 763   | 112 → 157   | 4 (100%) → 4 (100%) | 6 (98%) → 6 (100%)  | — → —               |
| Điều dưỡng | yếu        | cày OT   | 55% → 55%     | 100% → 100% | 329 → 122   | 288 → 90    | 13 → 9      | — → —               | — → —               | — → —               |
| Điều dưỡng | yếu        | cân bằng | 58% → 57%     | 100% → 100% | 326 → 121   | 220 → 50    | 13 → 9      | — → —               | — → —               | — → —               |
| Điều dưỡng | trung bình | cày OT   | 72% → 72%     | 0% → 0%     | 2744 → 2298 | 1888 → 1455 | 423 → 402   | — → —               | — → —               | — → —               |
| Điều dưỡng | trung bình | cân bằng | 76% → 76%     | 0% → 0%     | 2735 → 2289 | 934 → 558   | 186 → 188   | 4 (100%) → 4 (100%) | 6 (100%) → 6 (99%)  | — → —               |
| Điều dưỡng | giỏi       | cày OT   | 89% → 89%     | 0% → 0%     | 2740 → 2293 | 1971 → 1553 | 450 → 431   | — → —               | — → —               | — → —               |
| Điều dưỡng | giỏi       | cân bằng | 91% → 91%     | 0% → 0%     | 2725 → 2281 | 840 → 464   | 165 → 170   | 4 (100%) → 4 (100%) | 5 (100%) → 5 (100%) | — → —               |
| Bác sĩ     | yếu        | cày OT   | 55% → 55%     | 100% → 100% | 532 → 122   | 495 → 90    | 10 → 13     | — → —               | — → —               | — → —               |
| Bác sĩ     | yếu        | cân bằng | 57% → 57%     | 100% → 100% | 528 → 121   | 56 → 50     | 10 → 8      | — → —               | 1 (99%) → —         | — → —               |
| Bác sĩ     | trung bình | cày OT   | 74% → 73%     | 1% → 1%     | 6044 → 3957 | 2640 → 1690 | 1724 → 587  | 5 (99%) → 7 (98%)   | 2 (100%) → 4 (99%)  | — → —               |
| Bác sĩ     | trung bình | cân bằng | 78% → 77%     | 0% → 0%     | 6040 → 3966 | 915 → 630   | 1289 → 219  | 2 (100%) → 3 (100%) | 1 (100%) → 4 (100%) | 5 (100%) → 7 (83%)  |
| Bác sĩ     | giỏi       | cày OT   | 91% → 90%     | 0% → 0%     | 6051 → 3977 | 2509 → 1656 | 1961 → 732  | 5 (100%) → 6 (100%) | 2 (100%) → 3 (100%) | — → —               |
| Bác sĩ     | giỏi       | cân bằng | 92% → 92%     | 0% → 0%     | 6021 → 3954 | 693 → 568   | 1512 → 166  | 2 (100%) → 3 (100%) | 1 (100%) → 4 (100%) | 5 (100%) → 7 (98%)  |
| Back-end   | yếu        | cày OT   | 59% → 59%     | 100% → 100% | 609 → 193   | 396 → 164   | 22 → 29     | — → —               | 1 (48%) → —         | — → —               |
| Back-end   | yếu        | cân bằng | 60% → 60%     | 100% → 100% | 602 → 191   | 133 → 119   | 31 → 32     | — → —               | 1 (100%) → —        | — → —               |
| Back-end   | trung bình | cày OT   | 78% → 77%     | 0% → 0%     | 7558 → 4867 | 2821 → 2115 | 3135 → 1188 | 4 (100%) → 6 (100%) | 2 (100%) → 3 (100%) | — → —               |
| Back-end   | trung bình | cân bằng | 79% → 79%     | 0% → 0%     | 7472 → 4824 | 1224 → 1103 | 2465 → 438  | 2 (100%) → 3 (100%) | 1 (100%) → 4 (100%) | 5 (100%) → 7 (100%) |
| Back-end   | giỏi       | cày OT   | 92% → 91%     | 0% → 0%     | 7533 → 4858 | 2641 → 2042 | 3301 → 1256 | 4 (100%) → 6 (100%) | 2 (100%) → 3 (100%) | — → —               |
| Back-end   | giỏi       | cân bằng | 92% → 92%     | 0% → 0%     | 7469 → 4823 | 861 → 847   | 2822 → 295  | 2 (100%) → 3 (100%) | 1 (100%) → 4 (100%) | 5 (100%) → 7 (100%) |
| Bán dẫn    | yếu        | cày OT   | 56% → 56%     | 100% → 100% | 291 → 275   | 275 → 239   | 14 → 32     | — → —               | — → —               | — → —               |
| Bán dẫn    | yếu        | cân bằng | 58% → 58%     | 100% → 100% | 283 → 267   | 176 → 164   | 8 → 6       | — → —               | — → —               | — → —               |
| Bán dẫn    | trung bình | cày OT   | 75% → 75%     | 0% → 0%     | 3928 → 3030 | 1287 → 1425 | 1141 → 387  | 5 (100%) → 5 (1%)   | 3 (100%) → 4 (100%) | — → —               |
| Bán dẫn    | trung bình | cân bằng | 77% → 77%     | 0% → 0%     | 3822 → 2944 | 630 → 571   | 243 → 544   | 2 (100%) → 2 (100%) | 3 (100%) → 3 (100%) | 5 (80%) → —         |
| Bán dẫn    | giỏi       | cày OT   | 90% → 90%     | 0% → 0%     | 3900 → 3007 | 1292 → 1429 | 1143 → 394  | 5 (100%) → 5 (1%)   | 3 (100%) → 4 (100%) | — → —               |
| Bán dẫn    | giỏi       | cân bằng | 91% → 91%     | 0% → 0%     | 3817 → 2939 | 483 → 481   | 267 → 178   | 2 (100%) → 2 (100%) | 3 (100%) → 3 (100%) | 5 (95%) → —         |
| Hộ sinh    | yếu        | cày OT   | 55% → 55%     | 100% → 100% | 167 → 122   | 140 → 90    | 10 → 9      | — → —               | — → —               | — → —               |
| Hộ sinh    | yếu        | cân bằng | 57% → 57%     | 100% → 100% | 165 → 121   | 80 → 50     | 8 → 6       | — → —               | — → —               | — → —               |
| Hộ sinh    | trung bình | cày OT   | 72% → 72%     | 0% → 1%     | 2377 → 2139 | 1396 → 1214 | 366 → 425   | — → —               | 6 (64%) → 6 (37%)   | — → —               |
| Hộ sinh    | trung bình | cân bằng | 75% → 74%     | 0% → 0%     | 2371 → 2139 | 539 → 395   | 343 → 289   | 4 (100%) → 4 (100%) | 5 (100%) → 5 (100%) | — → —               |
| Hộ sinh    | giỏi       | cày OT   | 89% → 89%     | 0% → 0%     | 2375 → 2143 | 1480 → 1304 | 339 → 329   | — → —               | 6 (78%) → 6 (68%)   | — → —               |
| Hộ sinh    | giỏi       | cân bằng | 90% → 90%     | 0% → 0%     | 2364 → 2133 | 512 → 372   | 368 → 285   | 4 (100%) → 4 (100%) | 5 (100%) → 5 (100%) | — → —               |

Cột Phòng riêng, Xe máy, Căn hộ: cấp mua (tỉ lệ lượt mua); — là không mua.

**Bảng đầy đủ bản 2.5**

| Nghề                                      | Mức chơi   | Kiểu      | % quỹ (có buff) | % quỹ gốc | Nhóm thấp nhất | Chơi lại | Tuần cả nghề | Kẹt  | Màn Mệt / Kiệt sức | OT mỗi tuần | Nhiệm vụ phụ | Xu kiếm | Buff | Sức khoẻ | Cột mốc | Xu còn | Buff vĩnh viễn | Phòng riêng | Xe máy   | Căn hộ   |
| ----------------------------------------- | ---------- | --------- | --------------- | --------- | -------------- | -------- | ------------ | ---- | ------------------ | ----------- | ------------ | ------- | ---- | -------- | ------- | ------ | -------------- | ----------- | -------- | -------- |
| Lao động trồng trọt                       | yếu        | cày OT    | 57%             | 54%       | 49%            | 40.0     | 1.0          | 100% | 57% / 0%           | 2.86        | 1.9          | 266     | 248  | 4        | 0       | 13     | 0.0            | —           | —        | —        |
| Lao động trồng trọt                       | yếu        | cân bằng  | 59%             | 56%       | 51%            | 40.0     | 1.0          | 100% | 46% / 0%           | 2.10        | 1.6          | 264     | 174  | 75       | 0       | 15     | 0.0            | —           | —        | —        |
| Lao động trồng trọt                       | yếu        | tiết kiệm | 60%             | 57%       | 51%            | 40.0     | 1.0          | 100% | 4% / 0%            | 0.21        | 3.5          | 262     | 156  | 2        | 0       | 104    | 0.0            | —           | —        | —        |
| Lao động trồng trọt                       | yếu        | tiêu hết  | 58%             | 55%       | 50%            | 40.0     | 1.0          | 100% | 47% / 0%           | 2.17        | 1.9          | 264     | 127  | 25       | 0       | 1      | 0.0            | —           | —        | —        |
| Lao động trồng trọt                       | trung bình | cày OT    | 73%             | 69%       | 70%            | 0.1      | 5.0          | 0%   | 35% / 2%           | 1.57        | 13.9         | 1543    | 992  | 74       | 0       | 383    | 0.0            | —           | —        | —        |
| Lao động trồng trọt                       | trung bình | cân bằng  | 76%             | 70%       | 72%            | 0.1      | 5.0          | 0%   | 1% / 0%            | 0.12        | 19.2         | 1529    | 518  | 7        | 440     | 370    | 5.0            | 4 (100%)    | 5 (10%)  | —        |
| Lao động trồng trọt                       | trung bình | tiết kiệm | 75%             | 70%       | 71%            | 0.1      | 5.0          | 0%   | 4% / 0%            | 0.21        | 18.9         | 1535    | 339  | 0        | 857     | 131    | 3.9            | 2 (100%)    | 5 (0%)   | —        |
| Lao động trồng trọt                       | trung bình | tiêu hết  | 74%             | 70%       | 71%            | 0.1      | 5.0          | 0%   | 1% / 0%            | 0.02        | 18.1         | 1529    | 535  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Lao động trồng trọt                       | giỏi       | cày OT    | 89%             | 85%       | 85%            | 0.0      | 5.0          | 0%   | 34% / 0%           | 1.14        | 16.1         | 1539    | 1010 | 12       | 0       | 404    | 0.0            | —           | —        | —        |
| Lao động trồng trọt                       | giỏi       | cân bằng  | 90%             | 85%       | 87%            | 0.0      | 5.0          | 0%   | 0% / 0%            | 0.11        | 19.4         | 1528    | 491  | 8        | 516     | 312    | 5.0            | 4 (100%)    | 5 (29%)  | —        |
| Lao động trồng trọt                       | giỏi       | tiết kiệm | 90%             | 85%       | 86%            | 0.0      | 5.0          | 0%   | 4% / 0%            | 0.21        | 18.9         | 1535    | 208  | 0        | 939     | 187    | 3.9            | 2 (100%)    | 5 (10%)  | —        |
| Lao động trồng trọt                       | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 5.0          | 0%   | 1% / 0%            | 0.00        | 18.1         | 1530    | 535  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng                | yếu        | cày OT    | 56%             | 53%       | 47%            | 40.0     | 1.0          | 100% | 61% / 5%           | 2.73        | 1.2          | 276     | 239  | 19       | 0       | 18     | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng                | yếu        | cân bằng  | 58%             | 55%       | 49%            | 40.0     | 1.0          | 100% | 57% / 0%           | 1.13        | 1.8          | 274     | 168  | 97       | 0       | 9      | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng                | yếu        | tiết kiệm | 58%             | 55%       | 49%            | 40.0     | 1.0          | 100% | 18% / 0%           | 0.33        | 2.8          | 273     | 152  | 4        | 0       | 117    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng                | yếu        | tiêu hết  | 57%             | 54%       | 48%            | 40.0     | 1.0          | 100% | 59% / 0%           | 1.33        | 1.8          | 274     | 119  | 32       | 0       | 0      | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng                | trung bình | cày OT    | 73%             | 68%       | 70%            | 0.5      | 6.0          | 0%   | 50% / 6%           | 2.10        | 16.1         | 2149    | 1381 | 193      | 0       | 424    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng                | trung bình | cân bằng  | 77%             | 70%       | 73%            | 0.2      | 6.0          | 0%   | 5% / 0%            | 0.09        | 22.3         | 2133    | 880  | 60       | 813     | 99     | 5.1            | 4 (100%)    | 6 (99%)  | —        |
| Nhân viên phục vụ nhà hàng                | trung bình | tiết kiệm | 76%             | 70%       | 71%            | 0.3      | 6.0          | 0%   | 9% / 0%            | 0.08        | 22.5         | 2136    | 312  | 0        | 1300    | 252    | 4.0            | 2 (100%)    | 6 (100%) | —        |
| Nhân viên phục vụ nhà hàng                | trung bình | tiêu hết  | 75%             | 70%       | 71%            | 0.2      | 6.0          | 0%   | 7% / 0%            | 0.10        | 21.6         | 2132    | 626  | 4        | 0       | 150    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng                | giỏi       | cày OT    | 90%             | 84%       | 86%            | 0.0      | 6.0          | 0%   | 53% / 4%           | 1.84        | 17.3         | 2143    | 1429 | 122      | 0       | 433    | 0.0            | —           | —        | —        |
| Nhân viên phục vụ nhà hàng                | giỏi       | cân bằng  | 91%             | 85%       | 87%            | 0.0      | 6.0          | 0%   | 5% / 0%            | 0.03        | 22.6         | 2132    | 763  | 53       | 869     | 157    | 5.4            | 4 (100%)    | 6 (100%) | —        |
| Nhân viên phục vụ nhà hàng                | giỏi       | tiết kiệm | 90%             | 85%       | 86%            | 0.0      | 6.0          | 0%   | 8% / 0%            | 0.08        | 22.5         | 2136    | 228  | 0        | 1300    | 337    | 4.0            | 2 (100%)    | 6 (100%) | —        |
| Nhân viên phục vụ nhà hàng                | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 6.0          | 0%   | 6% / 0%            | 0.00        | 21.9         | 2130    | 621  | 1        | 0       | 150    | 0.0            | —           | —        | —        |
| Điều dưỡng                                | yếu        | cày OT    | 55%             | 52%       | 47%            | 40.0     | 1.0          | 100% | 52% / 18%          | 2.49        | 1.3          | 122     | 90   | 23       | 0       | 9      | 0.0            | —           | —        | —        |
| Điều dưỡng                                | yếu        | cân bằng  | 57%             | 54%       | 49%            | 40.0     | 1.0          | 100% | 54% / 0%           | 0.93        | 1.1          | 121     | 50   | 62       | 0       | 9      | 0.0            | —           | —        | —        |
| Điều dưỡng                                | yếu        | tiết kiệm | 59%             | 56%       | 50%            | 40.0     | 1.0          | 100% | 3% / 1%            | 0.12        | 2.4          | 121     | 0    | 4        | 0       | 117    | 0.0            | —           | —        | —        |
| Điều dưỡng                                | yếu        | tiêu hết  | 56%             | 53%       | 48%            | 40.0     | 1.0          | 100% | 67% / 0%           | 0.92        | 1.7          | 121     | 90   | 30       | 0       | 1      | 0.0            | —           | —        | —        |
| Điều dưỡng                                | trung bình | cày OT    | 72%             | 67%       | 69%            | 1.0      | 7.0          | 0%   | 60% / 10%          | 1.84        | 16.8         | 2298    | 1455 | 288      | 0       | 402    | 0.0            | —           | —        | —        |
| Điều dưỡng                                | trung bình | cân bằng  | 76%             | 69%       | 71%            | 0.2      | 7.0          | 0%   | 19% / 0%           | 0.26        | 18.6         | 2289    | 558  | 150      | 1164    | 188    | 6.6            | 4 (100%)    | 6 (99%)  | —        |
| Điều dưỡng                                | trung bình | tiết kiệm | 71%             | 67%       | 67%            | 0.4      | 7.0          | 0%   | 59% / 0%           | 0.07        | 17.8         | 2285    | 237  | 0        | 1300    | 521    | 3.6            | 3 (100%)    | 6 (100%) | —        |
| Điều dưỡng                                | trung bình | tiêu hết  | 74%             | 70%       | 70%            | 0.3      | 7.0          | 0%   | 22% / 0%           | 0.30        | 21.7         | 2285    | 714  | 32       | 0       | 150    | 0.0            | —           | —        | —        |
| Điều dưỡng                                | giỏi       | cày OT    | 89%             | 84%       | 85%            | 0.0      | 7.0          | 0%   | 67% / 8%           | 1.53        | 17.3         | 2293    | 1553 | 144      | 0       | 431    | 0.0            | —           | —        | —        |
| Điều dưỡng                                | giỏi       | cân bằng  | 91%             | 85%       | 87%            | 0.0      | 7.0          | 0%   | 20% / 0%           | 0.01        | 20.5         | 2281    | 464  | 113      | 1280    | 170    | 7.0            | 4 (100%)    | 5 (100%) | —        |
| Điều dưỡng                                | giỏi       | tiết kiệm | 89%             | 85%       | 85%            | 0.0      | 7.0          | 0%   | 58% / 0%           | 0.06        | 18.0         | 2285    | 194  | 0        | 1300    | 560    | 3.6            | 3 (100%)    | 6 (100%) | —        |
| Điều dưỡng                                | giỏi       | tiêu hết  | 89%             | 85%       | 86%            | 0.0      | 7.0          | 0%   | 18% / 0%           | 0.00        | 23.2         | 2280    | 718  | 3        | 0       | 150    | 0.0            | —           | —        | —        |
| Bác sĩ                                    | yếu        | cày OT    | 55%             | 52%       | 46%            | 40.0     | 1.0          | 100% | 54% / 15%          | 2.61        | 1.3          | 122     | 90   | 19       | 0       | 13     | 0.0            | —           | —        | —        |
| Bác sĩ                                    | yếu        | cân bằng  | 57%             | 54%       | 48%            | 40.0     | 1.0          | 100% | 55% / 0%           | 1.08        | 1.2          | 121     | 50   | 63       | 0       | 8      | 0.0            | —           | —        | —        |
| Bác sĩ                                    | yếu        | tiết kiệm | 58%             | 55%       | 48%            | 40.0     | 1.0          | 100% | 23% / 1%           | 0.55        | 2.0          | 121     | 0    | 4        | 0       | 116    | 0.0            | —           | —        | —        |
| Bác sĩ                                    | yếu        | tiêu hết  | 56%             | 53%       | 47%            | 40.0     | 1.0          | 100% | 64% / 0%           | 1.08        | 1.7          | 121     | 91   | 29       | 0       | 1      | 0.0            | —           | —        | —        |
| Bác sĩ                                    | trung bình | cày OT    | 73%             | 67%       | 69%            | 1.3      | 6.9          | 1%   | 58% / 10%          | 1.90        | 17.4         | 3957    | 1690 | 242      | 1283    | 587    | 1.0            | 7 (98%)     | 4 (99%)  | —        |
| Bác sĩ                                    | trung bình | cân bằng  | 77%             | 69%       | 73%            | 0.2      | 7.0          | 0%   | 19% / 0%           | 0.28        | 19.7         | 3966    | 630  | 124      | 2764    | 219    | 6.8            | 3 (100%)    | 4 (100%) | 7 (83%)  |
| Bác sĩ                                    | trung bình | tiết kiệm | 74%             | 68%       | 69%            | 0.4      | 7.0          | 0%   | 39% / 0%           | 0.07        | 20.7         | 3963    | 425  | 0        | 3099    | 183    | 6.6            | 3 (100%)    | 5 (100%) | 6 (100%) |
| Bác sĩ                                    | trung bình | tiêu hết  | 74%             | 70%       | 70%            | 0.3      | 7.0          | 0%   | 19% / 0%           | 0.27        | 21.8         | 3963    | 718  | 24       | 0       | 150    | 0.0            | —           | —        | —        |
| Bác sĩ                                    | giỏi       | cày OT    | 90%             | 84%       | 86%            | 0.0      | 7.0          | 0%   | 65% / 8%           | 1.53        | 18.3         | 3977    | 1656 | 122      | 1300    | 732    | 1.0            | 6 (100%)    | 3 (100%) | —        |
| Bác sĩ                                    | giỏi       | cân bằng  | 92%             | 85%       | 88%            | 0.0      | 7.0          | 0%   | 18% / 0%           | 0.02        | 21.5         | 3954    | 568  | 88       | 2884    | 166    | 7.0            | 3 (100%)    | 4 (100%) | 7 (98%)  |
| Bác sĩ                                    | giỏi       | tiết kiệm | 90%             | 85%       | 85%            | 0.0      | 7.0          | 0%   | 40% / 0%           | 0.07        | 20.3         | 3971    | 222  | 0        | 3100    | 403    | 6.7            | 3 (100%)    | 5 (100%) | 6 (100%) |
| Bác sĩ                                    | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 7.0          | 0%   | 17% / 0%           | 0.00        | 23.1         | 3952    | 720  | 3        | 0       | 150    | 0.0            | —           | —        | —        |
| Lập trình viên Back-end                   | yếu        | cày OT    | 59%             | 55%       | 49%            | 40.0     | 1.0          | 100% | 42% / 0%           | 2.26        | 2.8          | 193     | 164  | 0        | 0       | 29     | 0.0            | —           | —        | —        |
| Lập trình viên Back-end                   | yếu        | cân bằng  | 60%             | 57%       | 50%            | 40.0     | 1.0          | 100% | 28% / 0%           | 1.65        | 2.5          | 191     | 119  | 40       | 0       | 32     | 0.0            | —           | —        | —        |
| Lập trình viên Back-end                   | yếu        | tiết kiệm | 61%             | 58%       | 51%            | 40.0     | 1.0          | 100% | 5% / 0%            | 0.33        | 3.5          | 186     | 76   | 0        | 0       | 110    | 0.0            | —           | —        | —        |
| Lập trình viên Back-end                   | yếu        | tiêu hết  | 59%             | 56%       | 50%            | 40.0     | 1.0          | 100% | 33% / 0%           | 1.61        | 2.8          | 190     | 134  | 13       | 0       | 3      | 0.0            | —           | —        | —        |
| Lập trình viên Back-end                   | trung bình | cày OT    | 77%             | 70%       | 73%            | 0.2      | 7.0          | 0%   | 9% / 0%            | 1.03        | 26.4         | 4867    | 2115 | 25       | 1300    | 1188   | 1.0            | 6 (100%)    | 3 (100%) | —        |
| Lập trình viên Back-end                   | trung bình | cân bằng  | 79%             | 70%       | 74%            | 0.2      | 7.0          | 0%   | 1% / 0%            | 0.27        | 27.5         | 4824    | 1103 | 3        | 2976    | 438    | 7.0            | 3 (100%)    | 4 (100%) | 7 (100%) |
| Lập trình viên Back-end                   | trung bình | tiết kiệm | 76%             | 70%       | 72%            | 0.2      | 7.0          | 0%   | 1% / 0%            | 0.29        | 27.4         | 4860    | 269  | 0        | 3100    | 1183   | 7.0            | 2 (100%)    | 4 (100%) | 5 (100%) |
| Lập trình viên Back-end                   | trung bình | tiêu hết  | 75%             | 70%       | 71%            | 0.1      | 7.0          | 0%   | 0% / 0%            | 0.00        | 26.4         | 4776    | 763  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Lập trình viên Back-end                   | giỏi       | cày OT    | 91%             | 85%       | 87%            | 0.0      | 7.0          | 0%   | 7% / 0%            | 0.89        | 26.8         | 4858    | 2042 | 11       | 1300    | 1256   | 1.0            | 6 (100%)    | 3 (100%) | —        |
| Lập trình viên Back-end                   | giỏi       | cân bằng  | 92%             | 85%       | 88%            | 0.0      | 7.0          | 0%   | 0% / 0%            | 0.25        | 27.5         | 4823    | 847  | 1        | 3368    | 295    | 7.0            | 3 (100%)    | 4 (100%) | 7 (100%) |
| Lập trình viên Back-end                   | giỏi       | tiết kiệm | 91%             | 85%       | 86%            | 0.0      | 7.0          | 0%   | 1% / 0%            | 0.29        | 27.5         | 4860    | 182  | 0        | 3100    | 1260   | 7.0            | 2 (100%)    | 4 (100%) | 5 (100%) |
| Lập trình viên Back-end                   | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 7.0          | 0%   | 0% / 0%            | 0.00        | 26.4         | 4776    | 760  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | yếu        | cày OT    | 56%             | 53%       | 49%            | 40.0     | 1.0          | 100% | 67% / 0%           | 2.56        | 1.9          | 275     | 239  | 4        | 0       | 32     | 0.0            | —           | —        | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | yếu        | cân bằng  | 58%             | 55%       | 51%            | 40.0     | 1.0          | 100% | 62% / 0%           | 1.57        | 1.5          | 267     | 164  | 97       | 0       | 6      | 0.0            | —           | —        | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | yếu        | tiết kiệm | 59%             | 56%       | 50%            | 40.0     | 1.0          | 100% | 19% / 0%           | 0.64        | 2.8          | 260     | 151  | 4        | 0       | 105    | 0.0            | —           | —        | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | yếu        | tiêu hết  | 57%             | 54%       | 49%            | 40.0     | 1.0          | 100% | 65% / 0%           | 1.68        | 1.9          | 268     | 119  | 31       | 0       | 0      | 0.0            | —           | —        | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | trung bình | cày OT    | 75%             | 69%       | 71%            | 0.2      | 5.0          | 0%   | 35% / 2%           | 1.37        | 16.9         | 3030    | 1425 | 59       | 1002    | 387    | 0.0            | 5 (1%)      | 4 (100%) | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | trung bình | cân bằng  | 77%             | 70%       | 73%            | 0.1      | 5.0          | 0%   | 4% / 0%            | 0.27        | 18.3         | 2944    | 571  | 20       | 1618    | 544    | 7.0            | 2 (100%)    | 3 (100%) | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | trung bình | tiết kiệm | 75%             | 69%       | 70%            | 0.2      | 5.0          | 0%   | 17% / 0%           | 0.53        | 18.1         | 2962    | 323  | 0        | 2100    | 333    | 3.9            | 2 (100%)    | 4 (100%) | 5 (100%) |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | trung bình | tiêu hết  | 75%             | 70%       | 71%            | 0.1      | 5.0          | 0%   | 6% / 0%            | 0.10        | 18.7         | 2922    | 482  | 1        | 0       | 150    | 0.0            | —           | —        | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | giỏi       | cày OT    | 90%             | 85%       | 87%            | 0.0      | 5.0          | 0%   | 33% / 1%           | 1.04        | 17.7         | 3007    | 1429 | 10       | 1004    | 394    | 0.0            | 5 (1%)      | 4 (100%) | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | giỏi       | cân bằng  | 91%             | 85%       | 87%            | 0.0      | 5.0          | 0%   | 3% / 0%            | 0.22        | 18.4         | 2939    | 481  | 11       | 2074    | 178    | 7.0            | 2 (100%)    | 3 (100%) | —        |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | giỏi       | tiết kiệm | 90%             | 85%       | 86%            | 0.0      | 5.0          | 0%   | 17% / 0%           | 0.52        | 18.1         | 2961    | 235  | 0        | 2100    | 413    | 3.9            | 2 (100%)    | 4 (100%) | 5 (100%) |
| Kỹ thuật viên bán dẫn (k thấp, lương cao) | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 5.0          | 0%   | 6% / 0%            | 0.00        | 18.8         | 2918    | 481  | 0        | 0       | 150    | 0.0            | —           | —        | —        |
| Hộ sinh (áp lực cao, lương thấp)          | yếu        | cày OT    | 55%             | 52%       | 47%            | 40.0     | 1.0          | 100% | 52% / 19%          | 2.41        | 1.4          | 122     | 90   | 23       | 0       | 9      | 0.0            | —           | —        | —        |
| Hộ sinh (áp lực cao, lương thấp)          | yếu        | cân bằng  | 57%             | 54%       | 49%            | 40.0     | 1.0          | 100% | 57% / 0%           | 0.92        | 1.1          | 121     | 50   | 65       | 0       | 6      | 0.0            | —           | —        | —        |
| Hộ sinh (áp lực cao, lương thấp)          | yếu        | tiết kiệm | 57%             | 55%       | 49%            | 40.0     | 1.0          | 100% | 26% / 1%           | 0.58        | 1.8          | 121     | 0    | 4        | 0       | 117    | 0.0            | —           | —        | —        |
| Hộ sinh (áp lực cao, lương thấp)          | yếu        | tiêu hết  | 56%             | 53%       | 48%            | 40.0     | 1.0          | 100% | 67% / 0%           | 0.89        | 1.7          | 121     | 89   | 31       | 0       | 1      | 0.0            | —           | —        | —        |
| Hộ sinh (áp lực cao, lương thấp)          | trung bình | cày OT    | 72%             | 67%       | 68%            | 1.2      | 6.0          | 1%   | 58% / 12%          | 1.83        | 14.4         | 2139    | 1214 | 227      | 147     | 425    | 0.0            | —           | 6 (37%)  | —        |
| Hộ sinh (áp lực cao, lương thấp)          | trung bình | cân bằng  | 74%             | 69%       | 70%            | 0.2      | 6.0          | 0%   | 30% / 0%           | 0.34        | 14.7         | 2139    | 395  | 114      | 1161    | 289    | 6.1            | 4 (100%)    | 5 (100%) | —        |
| Hộ sinh (áp lực cao, lương thấp)          | trung bình | tiết kiệm | 72%             | 67%       | 67%            | 0.5      | 6.0          | 0%   | 57% / 0%           | 0.06        | 15.7         | 2136    | 292  | 0        | 1300    | 347    | 2.9            | 3 (100%)    | 6 (100%) | —        |
| Hộ sinh (áp lực cao, lương thấp)          | trung bình | tiêu hết  | 74%             | 69%       | 70%            | 0.3      | 6.0          | 0%   | 25% / 0%           | 0.33        | 18.0         | 2138    | 597  | 27       | 0       | 150    | 0.0            | —           | —        | —        |
| Hộ sinh (áp lực cao, lương thấp)          | giỏi       | cày OT    | 89%             | 84%       | 85%            | 0.0      | 6.0          | 0%   | 65% / 11%          | 1.46        | 14.9         | 2143    | 1304 | 104      | 272     | 329    | 0.0            | —           | 6 (68%)  | —        |
| Hộ sinh (áp lực cao, lương thấp)          | giỏi       | cân bằng  | 90%             | 85%       | 86%            | 0.0      | 6.0          | 0%   | 28% / 0%           | 0.01        | 16.4         | 2133    | 372  | 90       | 1186    | 285    | 6.7            | 4 (100%)    | 5 (100%) | —        |
| Hộ sinh (áp lực cao, lương thấp)          | giỏi       | tiết kiệm | 89%             | 85%       | 85%            | 0.0      | 6.0          | 0%   | 57% / 0%           | 0.07        | 15.6         | 2136    | 186  | 0        | 1300    | 453    | 2.9            | 3 (100%)    | 6 (100%) | —        |
| Hộ sinh (áp lực cao, lương thấp)          | giỏi       | tiêu hết  | 89%             | 85%       | 85%            | 0.0      | 6.0          | 0%   | 21% / 0%           | 0.00        | 19.6         | 2132    | 608  | 2        | 0       | 150    | 0.0            | —           | —        | —        |
