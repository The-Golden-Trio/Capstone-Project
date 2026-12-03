# Thành tựu JobQuest: 124 huy hiệu, gộp cột mốc cuộc sống và lịch dịp

Bảng này chốt danh sách thành tựu, việc còn mở D3 ở `Hồ sơ JobQuest cơ chế game.md` khối D. Theo góp ý W45, **17 cột mốc cuộc sống** của `Kinh tế và sức khoẻ JobQuest.md` khối 5 nay là thành tựu loại **Đời sống**. Món tốn tiền (căn hộ, xe…) vẫn bán ở cửa hàng. Có món đó thì mở huy hiệu. Từ bản 12/11, các dịp trong năm (Trung thu, Tết…) của lịch một cấp một tuần (`Kinh tế và sức khoẻ JobQuest.md` B2.1) là loại **Dịp**.

**Trạng thái:** 12/11/2026, bản đề xuất thứ hai: thêm loại Dịp, sửa KT09–KT12 theo lịch một cấp một tuần, chuyển DS06 và GK10 sang Dịp. 18/11: lọc lịch dịp còn 27 dịp thân thuộc với người Việt, loại Dịp còn 26 huy hiệu, tổng 124. Bản đầu 11/11 có 100 huy hiệu, bản 12/11 có 130. Icon thiết kế sau; mỗi loại một màu, nên icon chỉ cần một hình cho mỗi huy hiệu.

## Luật chung

| #   | Luật                                                                                                                                                                                                                                           | Vì sao                                                                                                                                                                                                                                      |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Huy hiệu chỉ là ghi nhận**: không cộng điểm, không cộng xu, không mở cấp hay mở nghề. Tác dụng (nếu có) nằm ở món hay việc làm ra huy hiệu, ví dụ căn hộ cho +5 sức khoẻ mỗi sáng thứ Hai; huy hiệu "Nhà của mình" thì không cho gì thêm     | Giữ khối D: huy hiệu chỉ trang trí, ghim tối đa 3                                                                                                                                                                                           |
| 2   | **Không hứa trước phần thưởng.** Tab Thành tựu hiện cả huy hiệu chưa mở kèm điều kiện, nhưng màn chơi không bao giờ nhắc "làm X để được huy hiệu"                                                                                              | Phần thưởng hữu hình hứa trước, gắn với việc làm, làm giảm hứng thú tự thân; lời ghi nhận thì không ([Deci, Koestner và Ryan 1999, tóm tắt](https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf)) |
| 3   | **Không thưởng làm quá sức hay tiêu nhiều tiền.** Không có huy hiệu cho số giờ OT, số xu kiếm hay tiêu, decor đắt                                                                                                                              | Lựa chọn OT không chấm (S4); mức sống đã hiện ở cột mốc                                                                                                                                                                                     |
| 4   | **Không chuỗi ngày, không so người khác, không bỏ lỡ vĩnh viễn.** Dịp đã qua mà chưa làm thì lấy lại bằng hồi tưởng, tốn gấp đôi sức khoẻ của nhiệm vụ phụ đó; dịp chưa tới thì chờ lịch chạy tới. Hết 52 tuần, dịp lặp lại ở năm chơi thứ hai | D-110; luật lịch và luật hồi tưởng ở `Kinh tế và sức khoẻ JobQuest.md` B2.1, B2.5                                                                                                                                                           |
| 5   | **Nhánh thay thế cùng một huy hiệu.** Cưới hay nuôi thú cưng, ngoại ngữ hay CLB công ty, nước ngoài hay company trip, cao học hay khoá tối hay portfolio, về quê hay du lịch Tết                                                               | Luật cột mốc đã chốt: nhánh thay thế thưởng ngang; mốc nhà giàu không hơn mốc ai cũng làm được                                                                                                                                              |
| 6   | **Điều kiện đọc được từ log.** Mỗi dòng ghi nguồn: log màn, hồ sơ, sổ tay NPC, lịch, cửa hàng                                                                                                                                                  | Engine tự cấp, không cần người duyệt                                                                                                                                                                                                        |
| 7   | **Ẩn tên khi lộ truyện.** Huy hiệu gắn chuyện riêng của NPC hiện "???" tới khi mở                                                                                                                                                              | Luật cổng mức thân của `Hồ sơ NPC JobQuest.md`                                                                                                                                                                                              |

**Tám loại** (thêm Đời sống, Gắn kết và Dịp vào năm loại của khối D):

| Loại       | Số huy hiệu | Ghi nhận gì                                                |
| ---------- | ----------- | ---------------------------------------------------------- |
| Khám phá   | 18          | Thử nghề, nhóm ngành, nơi làm, giờ làm mới                 |
| Thành thạo | 16          | Qua cấp, keyword, màn làm trọn                             |
| Tiến bộ    | 14          | Bậc soft skill, mục tiêu đạt được                          |
| Tự soi     | 12          | Get to know me, RIASEC, đánh giá nghề, nhật ký             |
| Kiên trì   | 12          | Chơi lại, quay lại, số màn, số tuần lịch đã đi             |
| Đời sống   | 15          | 17 cột mốc cũ, gộp nhánh thay thế; mốc Tết chuyển sang Dịp |
| Gắn kết    | 11          | Mức thân, bộ bài, quà                                      |
| Dịp        | 26          | Nhiệm vụ phụ của từng dịp trong lịch, đi hết một năm       |
| **Tổng**   | **124**     |                                                            |

**Độ khó dự kiến**, để biết bảng có đủ huy hiệu dễ cho người mới hay không: **Dễ** (thường mở trong giờ chơi đầu), **Vừa** (trong nghề đầu), **Khó** (cần vài nghề), **Rất khó** (người chơi lâu năm). Hiện có 23 Dễ · 45 Vừa · 33 Khó · 23 Rất khó. Với loại Dịp, độ khó theo tuần của dịp trong lịch: tuần 1–6 Dễ, 7–18 Vừa, 19–36 Khó, từ 37 Rất khó (một nghề chừng 6 tuần).

---

## 1. Khám phá (18)

| Mã   | Tên                  | Điều kiện                                                        | Lấy từ                    | Độ khó  |
| ---- | -------------------- | ---------------------------------------------------------------- | ------------------------- | ------- |
| KP01 | Ngày đầu đi làm      | Xong màn chính đầu tiên                                          | Log màn                   | Dễ      |
| KP02 | Thử việc             | Xong ít nhất một màn ở 3 nghề                                    | Log màn                   | Dễ      |
| KP03 | Ngó nghiêng          | … ở 10 nghề                                                      | Log màn                   | Vừa     |
| KP04 | Đi khắp chợ          | … ở 25 nghề                                                      | Log màn                   | Khó     |
| KP05 | Bản đồ sáng dần      | … ở 50 nghề                                                      | Log màn                   | Rất khó |
| KP06 | Mười nhóm nghề       | Có nghề đã thử ở 10 trong 23 nhóm nghề                           | Log màn, danh mục nghề    | Khó     |
| KP07 | Mọi ngả đường        | … ở cả 23 nhóm nghề                                              | Log màn, danh mục nghề    | Rất khó |
| KP08 | Đủ sáu vùng          | Có nghề đã thử ở cả 6 vùng nhóm ngành (D-125)                    | Log màn                   | Khó     |
| KP09 | Ra khỏi vùng quen    | Thử một nghề ở vùng mà Get to know me không gợi ý                | Log màn, hồ sơ            | Vừa     |
| KP10 | Năm nơi làm          | Xong màn ở 5 loại hình nơi làm khác nhau (trong 110 loại hình)   | Log màn                   | Vừa     |
| KP11 | Ca đêm đầu tiên      | Xong một màn ca đêm hoặc ca trực                                 | Log màn (`schedule_type`) | Vừa     |
| KP12 | Cuối tuần vẫn đi làm | Xong một màn rơi vào thứ Bảy hoặc Chủ nhật vì nghề làm cuối tuần | Lịch                      | Vừa     |
| KP13 | Ngoài trời           | Xong một màn ở nơi làm có rủi ro thể chất vừa hoặc cao           | Log màn (`physical_risk`) | Vừa     |
| KP14 | Đổi nghề             | Nhảy nghề lần đầu (D-118)                                        | Log màn                   | Vừa     |
| KP15 | Người hai nghề       | Có 2 nghề cùng ở cấp 3 trở lên                                   | Hồ sơ                     | Khó     |
| KP16 | Đọc kỹ trước khi vào | Mở trang hồ sơ nghề (lương, môi trường, học vấn) của 10 nghề     | Log giao diện             | Dễ      |
| KP17 | Nhìn xa              | Mở thang cấp đầy đủ của một nghề và xem cấp cuối                 | Log giao diện             | Dễ      |
| KP18 | Hỏi khắp lượt        | Trong một màn, mở cuộc trò chuyện với mọi NPC có mặt             | Log màn                   | Dễ      |

## 2. Thành thạo (16)

| Mã   | Tên              | Điều kiện                                                                 | Lấy từ            | Độ khó  |
| ---- | ---------------- | ------------------------------------------------------------------------- | ----------------- | ------- |
| TT01 | Qua cấp đầu      | Mở cấp 2 của một nghề                                                     | Hồ sơ             | Dễ      |
| TT02 | Vững tay nghề    | Đạt cấp 4 ở một nghề                                                      | Hồ sơ             | Vừa     |
| TT03 | Đi hết con đường | Xong cấp cuối một nghề                                                    | Hồ sơ             | Khó     |
| TT04 | Hai con đường    | Xong cấp cuối 2 nghề                                                      | Hồ sơ             | Rất khó |
| TT05 | Ba con đường     | Xong cấp cuối 3 nghề                                                      | Hồ sơ             | Rất khó |
| TT06 | Làm quen         | Một keyword lên mức Làm quen                                              | Hồ sơ             | Dễ      |
| TT07 | Thành thạo       | Một keyword lên mức Thành thạo                                            | Hồ sơ             | Vừa     |
| TT08 | Chuyên sâu       | Một keyword lên mức Chuyên sâu                                            | Hồ sơ             | Khó     |
| TT09 | Mười việc thạo   | 10 keyword ở mức Thành thạo trở lên                                       | Hồ sơ             | Khó     |
| TT10 | Đủ điều kiện rẽ  | Độ phủ keyword ≥ 50% ở một nghề chưa chơi (đủ điều kiện nhảy nghề, D-118) | Hồ sơ             | Vừa     |
| TT11 | Trọn một nhóm    | Một nhóm soft skill đạt trần của màn (điểm gốc)                           | Log màn           | Vừa     |
| TT12 | Màn trọn vẹn     | Mọi nhóm được chấm trong một màn đều đạt trần (điểm gốc)                  | Log màn           | Khó     |
| TT13 | Không sót việc   | Xong một màn mà không có mục "chưa kịp làm"                               | Log màn           | Vừa     |
| TT14 | Giữ lời          | Giữ đúng mọi lời hứa có hạn trong một màn, có ít nhất 2 lời hứa (D-127)   | Sổ tay màn        | Vừa     |
| TT15 | Hỏi đúng chỗ     | Mở được mọi dữ kiện của một màn trước nút kết                             | Log màn (`facts`) | Khó     |
| TT16 | Nghề khó         | Xong một cấp ở nghề thuộc hạng độ khó cao nhất (D-115)                    | Hồ sơ             | Khó     |

Huy hiệu TT11 và TT12 dùng **điểm gốc**, không tính buff. Như vậy huy hiệu ghi nhận cách làm, không ghi nhận số xu đã tiêu (giống D-111).

## 3. Tiến bộ (14)

| Mã   | Tên                      | Điều kiện                                                               | Lấy từ        | Độ khó  |
| ---- | ------------------------ | ----------------------------------------------------------------------- | ------------- | ------- |
| TB01 | Bậc đầu tiên             | Một nhóm soft skill lên bậc 1                                           | Hồ sơ         | Dễ      |
| TB02 | Đều tay                  | Cả 7 nhóm từ bậc 2                                                      | Hồ sơ         | Vừa     |
| TB03 | Toàn diện                | Cả 7 nhóm từ bậc 3                                                      | Hồ sơ         | Khó     |
| TB04 | Bậc 4 đầu tiên           | Một nhóm lên bậc 4                                                      | Hồ sơ         | Khó     |
| TB05 | Điểm yếu thành điểm mạnh | Một nhóm từng hiện ở dòng "cần luyện" lên thêm 2 bậc sau đó             | Hồ sơ (D-105) | Khó     |
| TB06 | Đúng hướng               | Nhóm ghi ở thẻ mục tiêu "Cần giỏi lên" lên 1 bậc kể từ lúc đặt mục tiêu | Hồ sơ         | Vừa     |
| TB07 | Tới đích đã đặt          | Mở được cấp hay nghề ghi trong thẻ mục tiêu                             | Hồ sơ         | Khó     |
| TB08 | Linh hồn của nhóm        | Giao tiếp và hợp tác lên bậc 5                                          | Hồ sơ         | Rất khó |
| TB09 | Bình tâm                 | Trí tuệ cảm xúc và xử lý xung đột lên bậc 5                             | Hồ sơ         | Rất khó |
| TB10 | Người cầm lái            | Lãnh đạo và tư duy kinh doanh lên bậc 5                                 | Hồ sơ         | Rất khó |
| TB11 | Gỡ nút thắt              | Tư duy và giải quyết vấn đề lên bậc 5                                   | Hồ sơ         | Rất khó |
| TB12 | Vững vàng                | Tự quản lý và chịu áp lực lên bậc 5                                     | Hồ sơ         | Rất khó |
| TB13 | Học gì cũng nhanh        | Thích ứng và học hỏi lên bậc 5                                          | Hồ sơ         | Rất khó |
| TB14 | Đáng tin                 | Đạo đức và chuyên nghiệp lên bậc 5                                      | Hồ sơ         | Rất khó |

Tên TB08–TB14 là tạm, sẽ đổi theo tên bậc 5 khi nhóm chốt 35 tên bậc (D2).

## 4. Tự soi (12)

| Mã   | Tên                | Điều kiện                                                                   | Lấy từ                 | Độ khó |
| ---- | ------------------ | --------------------------------------------------------------------------- | ---------------------- | ------ |
| TS01 | Kể về mình         | Làm xong Get to know me                                                     | Hồ sơ                  | Dễ     |
| TS02 | Đặt mục tiêu       | Điền thẻ mục tiêu                                                           | Hồ sơ                  | Dễ     |
| TS03 | Đổi ý cũng được    | Sửa thẻ mục tiêu sau khi đã chơi ít nhất 5 màn                              | Hồ sơ                  | Vừa    |
| TS04 | Đủ sáu kiểu        | Thử nghề thuộc cả 6 kiểu RIASEC, để cột "sau khi thử" có đủ                 | Hồ sơ                  | Khó    |
| TS05 | Bất ngờ về mình    | Một kiểu RIASEC có cột "sau khi thử" cao hơn cột "tự kể" từ một bậc trở lên | Hồ sơ                  | Vừa    |
| TS06 | Chấm thử một nghề  | Đánh giá 5 tiêu chí (D-27) cho một nghề                                     | Trang nghề             | Dễ     |
| TS07 | Mười lời nhận xét  | Đánh giá 10 nghề                                                            | Trang nghề             | Khó    |
| TS08 | Biết mình thích gì | Trả lời câu "thích tới đâu" sau 20 màn                                      | Log màn                | Vừa    |
| TS09 | Việc ruột          | Một việc được chạm "Thích" từ 5 lần                                         | Hồ sơ (việc yêu thích) | Vừa    |
| TS10 | Lật lại nhật ký    | Mở nhật ký và xem lại 10 màn                                                | Log giao diện          | Dễ     |
| TS11 | Nhìn lại chỗ vấp   | Mở lại một màn có điểm bị trừ và đọc nhận xét                               | Log giao diện          | Dễ     |
| TS12 | Rẽ theo gợi ý      | Chơi một nghề có trong gợi ý "bạn làm tốt" (D-111)                          | Log màn, hồ sơ         | Vừa    |

## 5. Kiên trì (12)

| Mã   | Tên              | Điều kiện                                                           | Lấy từ    | Độ khó  |
| ---- | ---------------- | ------------------------------------------------------------------- | --------- | ------- |
| KT01 | Thử lại          | Chơi lại một màn lần đầu                                            | Log màn   | Dễ      |
| KT02 | Lần sau tốt hơn  | Chơi lại một màn và điểm gốc tăng từ 20%                            | Log màn   | Vừa     |
| KT03 | Không bỏ cuộc    | Qua cấp sau khi đã chơi lại từ 3 lần trước lần mở cấp đó            | Log màn   | Vừa     |
| KT04 | Quay lại         | Chơi tiếp sau ít nhất 7 ngày không vào game (không phải chuỗi ngày) | Log phiên | Vừa     |
| KT05 | Mười màn         | Xong 10 màn chính                                                   | Log màn   | Dễ      |
| KT06 | Năm mươi màn     | Xong 50 màn chính                                                   | Log màn   | Khó     |
| KT07 | Một trăm màn     | Xong 100 màn chính                                                  | Log màn   | Rất khó |
| KT08 | Qua cơn sóng gió | Xong một màn có sự cố (`random_events`) và vẫn tới nút kết          | Log màn   | Vừa     |
| KT09 | Tròn một tháng   | Lịch game đi qua 4 tuần, tính liền qua mọi nghề                     | Lịch      | Vừa     |
| KT10 | Một mùa đi làm   | … qua 13 tuần (tới khoảng đầu tháng 7)                              | Lịch      | Khó     |
| KT11 | Nửa năm          | … qua 26 tuần (tới khoảng đầu tháng 10)                             | Lịch      | Khó     |
| KT12 | Tuần đầu tiên    | Đi hết tuần làm đầu tiên, tới tối Chủ nhật 17/4                     | Lịch      | Dễ      |

## 6. Đời sống (15), gộp từ 17 cột mốc

Cột "Cột mốc cũ" chỉ dòng của bảng 17 mốc ở `Kinh tế và sức khoẻ JobQuest.md` khối 5. Giá ghi theo bảng giá chung bản 2 (xu). Mã DS06 (Tết sum vầy) đã chuyển sang DP20 vì gắn với một tuần trong lịch; không dùng lại mã DS06.

| Mã   | Tên                       | Điều kiện                                              | Cột mốc cũ                      | Giá hoặc cách đạt            | Độ khó  |
| ---- | ------------------------- | ------------------------------------------------------ | ------------------------------- | ---------------------------- | ------- |
| DS01 | Phòng riêng đầu tiên      | Thuê phòng riêng (từ cấp 2)                            | Thuê phòng riêng                | 300 xu                       | Vừa     |
| DS02 | Nhà của mình              | Mua căn hộ, gồm cả nhánh bố mẹ góp                     | Mua căn hộ                      | 800 xu (bố mẹ góp: 400)      | Khó     |
| DS03 | Xe máy đầu tiên           | Mua xe máy                                             | Xe máy                          | 400 xu                       | Vừa     |
| DS04 | Cầm lái ô tô              | Có bằng lái và ô tô                                    | Ô tô                            | 150 + 2.000 xu               | Rất khó |
| DS05 | Lương đầu gửi về nhà      | Lần đầu gửi lương về nhà (từ cấp 2)                    | Báo hiếu                        | 100 xu                       | Dễ      |
| DS07 | Đưa bố mẹ đi chơi         | Đưa bố mẹ đi chơi, hoặc sửa nhà cho bố mẹ              | Bố mẹ                           | 300 xu (sửa nhà 800)         | Vừa     |
| DS08 | Có người chờ cửa          | Cưới, hoặc nuôi thú cưng (nhánh thay thế)              | Người yêu → cưới; nuôi thú cưng | 400 xu; 200 xu               | Vừa     |
| DS09 | Hội bạn năm nào cũng gặp  | Họp mặt hội bạn, cần thân với ít nhất 2 NPC            | Họp mặt hội bạn                 | 50 xu                        | Vừa     |
| DS10 | Người đi trước            | Mentor ở trường cũ, hoặc chạy bộ gây quỹ (từ cấp giữa) | Cho đi                          | 2 suất, không tốn xu         | Vừa     |
| DS11 | Nói được nhiều người nghe | Có chứng chỉ ngoại ngữ, hoặc tham gia CLB của công ty  | Chứng chỉ ngoại ngữ             | 400 xu, hoặc 3 suất          | Vừa     |
| DS12 | Học tiếp                  | Cao học, khoá tối, hoặc tự làm portfolio               | Học thêm                        | 800 hoặc 300 xu, hoặc 3 suất | Vừa     |
| DS13 | Chuyến đi xa đầu tiên     | Chuyến nước ngoài, hoặc company trip                   | Chuyến nước ngoài               | 600 xu, hoặc 100 xu          | Vừa     |
| DS14 | Qua vạch đích             | Xong giải 10K đầu tiên (3 suất tập)                    | Giải 10K                        | 30 xu                        | Vừa     |
| DS15 | Có của để dành            | Lập quỹ dự phòng 6 tháng                               | Quỹ dự phòng                    | Khoá 600 xu                  | Khó     |
| DS16 | Tiền đẻ ra tiền           | Mở sổ tiết kiệm đầu tiên (cần quỹ dự phòng)            | Sổ tiết kiệm                    | Khoá 600 xu                  | Khó     |

Huy hiệu không thêm buff. Buff +5% của món đời sống (khối 5) vẫn là của món đó, và vẫn chỉ cho một nhóm.

Ở nhánh thay thế, nhánh nào cũng mở cùng huy hiệu. Bảy nhóm soft skill vẫn đều có đường rẻ: DS05 báo hiếu, DS10 mentor, DS11 CLB công ty, DS12 portfolio, DS13 company trip. Theo mô phỏng bản 2, nghề lương thấp có thể không mua nổi DS01–DS04 trong nghề đầu. Đó là phần "lương thật hiện ở mức sống" mà góp ý của cô yêu cầu, và các huy hiệu rẻ vẫn mở được.

## 7. Gắn kết (11)

| Mã   | Tên                  | Điều kiện                                                                 | Lấy từ               | Độ khó  | Ẩn tên |
| ---- | -------------------- | ------------------------------------------------------------------------- | -------------------- | ------- | ------ |
| GK01 | Người bạn đầu tiên   | Một NPC lên mức Bạn bè                                                    | Sổ tay NPC           | Dễ      |        |
| GK02 | Bạn thân             | Một NPC lên mức Bạn bè thiết                                              | Sổ tay NPC           | Vừa     |        |
| GK03 | Tri kỷ               | Một NPC lên mức Tri kỷ                                                    | Sổ tay NPC           | Khó     |        |
| GK04 | Ba hồi kết           | 3 NPC ở mức Tri kỷ                                                        | Sổ tay NPC           | Rất khó |        |
| GK05 | Vòng tròn bạn bè     | 5 NPC từ mức Bạn bè                                                       | Sổ tay NPC           | Vừa     |        |
| GK06 | Nửa bộ bài           | 11 lá đã vào bộ bài công ty                                               | Sổ tay NPC           | Vừa     |        |
| GK07 | Đủ 22 lá             | Cả 22 lá đã vào bộ bài                                                    | Sổ tay NPC           | Khó     |        |
| GK08 | Quà đúng gu          | Tặng quà đúng danh sách thích lần đầu                                     | Cửa hàng, sổ tay NPC | Dễ      |        |
| GK09 | Nhớ ngày sinh nhật   | Tặng quà sinh nhật cho một NPC đúng dịp                                   | Lịch, sổ tay NPC     | Vừa     |        |
| GK11 | Người cũ, nghề mới   | Một NPC đã cùng màn với người chơi ở 3 nghề khác nhau                     | Log màn              | Vừa     |        |
| GK12 | Cùng nhau sang trang | Nhảy nghề khi Chàng Khờ đã ở mức Tri kỷ (Chàng Khờ đi cùng sang nghề mới) | Sổ tay NPC           | Khó     | ✓      |

GK10 (Đủ mặt dịp lễ) đã chuyển sang DP25; không dùng lại mã GK10.

## 8. Dịp (26)

Lấy từ lịch dịp `lich_dip.py` (27 dịp, năm chơi đầu bắt đầu thứ Hai 11/4). Bản 18/11 chỉ giữ dịp mà phần đông người Việt đều biết; bỏ 20 ngày của nghề (giữ Quốc tế Lao động cho mọi nghề) và các dịp ít người theo hay chỉ một vùng biết. Mỗi dịp có nhiệm vụ phụ riêng thì có một huy hiệu. Điều kiện chung: **chơi nhiệm vụ phụ của dịp trong tuần của dịp, hoặc hồi tưởng tuần đó** (tốn gấp đôi sức khoẻ, chỉ với tuần đã qua). "Tuần" là tuần của dịp trong năm chơi đầu; năm sau dịp lặp lại, có thể lệch một tuần với dịp âm lịch.

| Mã   | Tên                     | Dịp                                                                                                           | Tuần       | Lấy từ         | Độ khó  |
| ---- | ----------------------- | ------------------------------------------------------------------------------------------------------------- | ---------- | -------------- | ------- |
| DP01 | Uống nước nhớ nguồn     | Giỗ Tổ Hùng Vương, T7 16/4                                                                                    | 1          | Lịch           | Dễ      |
| DP02 | Kỳ nghỉ dài đầu tiên    | Ngày Giải phóng miền Nam 30/4                                                                                 | 3          | Lịch           | Dễ      |
| DP03 | Ngày của người lao động | Quốc tế Lao động 1/5, mọi nghề                                                                                | 3          | Lịch           | Dễ      |
| DP04 | Hoa đăng                | Lễ Phật đản                                                                                                   | 6          | Lịch           | Dễ      |
| DP05 | Anh chị của em          | Quốc tế Thiếu nhi 1/6                                                                                         | 8          | Lịch           | Vừa     |
| DP06 | Giết sâu bọ             | Tết Đoan Ngọ                                                                                                  | 9          | Lịch           | Vừa     |
| DP07 | Tiếp sức mùa thi        | Mùa thi tốt nghiệp THPT                                                                                       | 12         | Lịch           | Vừa     |
| DP08 | Bông hồng cài áo        | Lễ Vu Lan                                                                                                     | 19         | Lịch           | Khó     |
| DP09 | Cờ đỏ sao vàng          | Quốc khánh 2/9                                                                                                | 21         | Lịch           | Khó     |
| DP10 | Ngày tựu trường         | Ngày khai giảng 5/9                                                                                           | 22         | Lịch           | Khó     |
| DP11 | Rước đèn                | Tết Trung thu                                                                                                 | 23         | Lịch           | Khó     |
| DP12 | Chung tay mùa lũ        | Mùa mưa bão miền Trung                                                                                        | 25         | Lịch           | Khó     |
| DP13 | Đi ăn cưới              | Mùa cưới                                                                                                      | 27         | Lịch           | Khó     |
| DP14 | Hoa 20/10               | Ngày Phụ nữ Việt Nam                                                                                          | 28         | Lịch           | Khó     |
| DP15 | Tri ân thầy cô          | Ngày Nhà giáo Việt Nam 20/11                                                                                  | 32         | Lịch           | Khó     |
| DP16 | Đêm Noel                | Giáng sinh                                                                                                    | 37         | Lịch           | Rất khó |
| DP17 | Đếm ngược               | Tết Dương lịch                                                                                                | 38         | Lịch           | Rất khó |
| DP18 | Tiễn ông Táo            | Ông Công ông Táo                                                                                              | 41         | Lịch           | Rất khó |
| DP19 | Tất niên                | Tất niên                                                                                                      | 41         | Lịch           | Rất khó |
| DP20 | Tết sum vầy             | Tết Nguyên đán: về quê ăn Tết (vé 30 xu), hoặc đi du lịch mùng 1–2. Cột mốc cũ "Về quê ăn Tết", trước là DS06 | 42         | Lịch, cửa hàng | Rất khó |
| DP21 | Khai xuân               | Rằm tháng Giêng                                                                                               | 44         | Lịch           | Rất khó |
| DP22 | Ngày của thương         | Valentine                                                                                                     | 45         | Lịch           | Rất khó |
| DP23 | Hoa 8/3                 | Quốc tế Phụ nữ                                                                                                | 48         | Lịch           | Rất khó |
| DP24 | Ngày của mình           | Sinh nhật người chơi, theo ngày sinh đã khai cho chòm sao (D-113)                                             | theo hồ sơ | Lịch, hồ sơ    | Vừa     |
| DP25 | Năm dịp                 | Có huy hiệu ở 5 dịp khác nhau (trước là GK10)                                                                 | —          | Lịch           | Vừa     |
| DP26 | Trọn một năm            | Lịch game đi hết 52 tuần, tính liền qua mọi nghề                                                              | 52         | Lịch           | Rất khó |

Ba dịp không có huy hiệu riêng: ngày đầu đi làm đã là KP01, sinh nhật NPC đã là GK09; tháng cô hồn chỉ đổi lời mời. Như vậy 23 + 1 + 3 = 27 dịp. Ẩn tên: không dịp nào lộ truyện NPC.

Bỏ ở bản 18/11 (không dùng lại mã cũ trong `lich_dip.py`): 20 ngày của nghề trừ Quốc tế Lao động, Tết Hàn thực, Ngày Gia đình 28/6, Halloween, mùa sale 11/11, Giờ Trái Đất, Cá tháng Tư, mùa hè, mùa nồm.

---

## Đếm và soát

- **Số huy hiệu:** 18 + 16 + 14 + 12 + 12 + 15 + 11 + 26 = 124.
- **Độ khó:** 23 Dễ, 45 Vừa, 33 Khó, 23 Rất khó. Người mới có khoảng 15 huy hiệu Dễ mở được trong giờ chơi đầu (KP01, KP02, KP16–18, TT01, TT06, TB01, TS01, TS02, TS06, TS10, TS11, KT01, KT05), thêm KT12 và DP01 khi đi hết tuần đầu. Bản thử trang hồ sơ đang ghi "12 / 100", cần đổi thành "/ 124".
- **Loại Dịp nặng về cuối:** 9 trong 26 huy hiệu Dịp là Rất khó, vì Tết ở tuần 42 và các dịp tháng 12–3 ở tuần 37–48. Đây là chủ ý "giữ chân lâu" (B2.1). Người chơi 1–2 nghề mở được 7 huy hiệu Dịp tuần 1–12, cùng DP24.
- **Không có huy hiệu nào** đòi tiền thật, đòi OT, đòi tiêu một số xu nhất định, đòi chơi liên tục nhiều ngày, hay so với người khác.
- **Huy hiệu có thể bỏ lỡ:** không có. Dịp đã qua thì hồi tưởng (gấp đôi sức khoẻ); dịp chưa tới thì lịch chạy tới. GK09 và DP24 theo ngày sinh nên tới lúc nào cũng gặp, vì lịch chạy liền.

## Cần chốt

| #   | Việc                                                      | Đề xuất                                                                                                                                                      |
| --- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| T1  | Thêm hai loại Đời sống và Gắn kết vào năm loại của khối D | Thêm; bảy màu                                                                                                                                                |
| T2  | Huy hiệu Đời sống có thêm buff gì không                   | Không; buff nằm ở món (khối 5)                                                                                                                               |
| T3  | Tên huy hiệu TB08–TB14                                    | Đổi theo tên bậc 5 khi chốt D2                                                                                                                               |
| T4  | Ẩn tên                                                    | Chỉ GK12; thêm nếu nhóm viết truyện thấy cần                                                                                                                 |
| T5  | Icon                                                      | Thiết kế sau, mỗi huy hiệu một hình, màu theo loại                                                                                                           |
| T6  | Giữ cả 26 huy hiệu Dịp, hay chỉ giữ dịp lớn               | 18/11 đã lọc từ 32 xuống 26 (Phúc duyệt danh sách 27 dịp). Còn phân vân Phật đản và Rằm tháng Giêng; đang giữ, vì Phật đản là một trong bốn dịp của nghề đầu |
| T7  | Hồi tưởng dịp có mở huy hiệu không                        | Có, để không bỏ lỡ vĩnh viễn (luật 4); đổi lại tốn gấp đôi sức khoẻ                                                                                          |

## Đề xuất 20/11: cắt còn 100 huy hiệu (chưa duyệt, để tuần 23/11)

Phúc muốn bảng đúng 100 huy hiệu như yêu cầu 11/11. Đề xuất dưới đây **chưa áp vào các bảng ở trên**; Phúc dời việc duyệt sang tuần 23/11. Đời sống và Gắn kết giữ nguyên. Danh sách 27 dịp đã duyệt cũng giữ: dịp bỏ huy hiệu vẫn còn nhiệm vụ phụ trong lịch, chỉ không có huy hiệu riêng.

| Loại       | Trước → sau   | Bớt gì                                                                                                                                                                                                                                                                                                      |
| ---------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dịp        | 26 → 14       | Bỏ huy hiệu DP04 Phật đản, DP05 Thiếu nhi, DP06 Đoan Ngọ, DP10 khai giảng, DP12 mưa bão, DP13 mùa cưới, DP16 Noel, DP18 ông Táo, DP19 Tất niên, DP21 Rằm tháng Giêng, DP22 Valentine; gộp DP02 và DP03 (cùng tuần 3) thành "Kỳ nghỉ dài"; DP25 đếm số dịp đã chơi nhiệm vụ phụ, kể cả dịp không có huy hiệu |
| Tiến bộ    | 14 → 9        | Gộp TB08–TB14 thành "Bậc 5 đầu tiên" (một nhóm lên bậc 5) và "Đỉnh cả bảy" (cả 7 nhóm lên bậc 5); T3 không còn cần chốt                                                                                                                                                                                     |
| Khám phá   | 18 → 15       | Bỏ KP07 (trùng ý KP08) và KP17; gộp KP11 và KP12 thành "Giờ làm khác thường"                                                                                                                                                                                                                                |
| Thành thạo | 16 → 14       | Bỏ TT05 (đã có TT04) và TT10 (trùng ý KP14)                                                                                                                                                                                                                                                                 |
| Kiên trì   | 12 → 11       | Bỏ KT10 (đã có mốc 4, 26, 52 tuần)                                                                                                                                                                                                                                                                          |
| Tự soi     | 12 → 11       | Bỏ TS07 (cày số lượng)                                                                                                                                                                                                                                                                                      |
| **Tổng**   | **124 → 100** | 15 + 14 + 9 + 11 + 11 + 15 + 11 + 14                                                                                                                                                                                                                                                                        |

Độ khó sau khi cắt: 20 Dễ, 41 Vừa, 28 Khó, 11 Rất khó. Người mới vẫn có 14 huy hiệu Dễ trong giờ chơi đầu; nghề đầu chỉ còn 2 huy hiệu Dịp (Giỗ Tổ, Kỳ nghỉ dài).

Sửa kèm khi duyệt: T1 ghi "tám loại, tám màu" thay "bảy màu"; GK02 đổi "Bạn bè thiết" thành "Thân thiết" (D-142); đoạn cuối mục Đời sống cập nhật theo mô phỏng bản 2.5 (nghề trồng trọt mua phòng riêng ở cấp 4); cập nhật D-136, 07 B36, báo cáo kinh tế B2.7. Bản thử trang hồ sơ ghi "/ 100" sẽ tự khớp.
