# Kiểm lương nguồn yếu: nguồn thứ hai cho nghề ngoài IT

Ngày 19/11/2026. Phạm vi: nghề ngoài IT có cờ `nguon_yeu`, `tb_nhom_nganh` hoặc `nam_cu` trong `kiem_luong.csv`, trừ nghề có thêm cờ `noi_suy_lech` hoặc `ngoai_le` (session khác lo); không xét cấp đào tạo. Tổng 42 nghề. Kết quả máy đọc ở `kiem_luong_nguon_yeu.json`. File này chỉ đề xuất, chưa sửa `salary_reference.json` hay `luong_quy_xu.*`.

Trạng thái: xong 42/42 nghề. Sửa số: 22 · giữ, nâng chất lượng: 10 · chưa rõ: 10.

Luật nguồn như `salary_reference.json` `_meta`: chỉ nhận số từ trang đã mở và đọc được, không dùng số trước 2022, VND/tháng. Thang lương nhà nước tính hệ số × lương cơ sở, chưa gồm phụ cấp. Hai nguồn lệch nhau trong ±20% coi là khớp.

## Tổng hợp

| Mã              | Nghề                                               | Cờ            | Kết luận             | Số đang dùng (min · trung vị · max, triệu) | Đề xuất (low · median · high, triệu) | Nguồn mới                                                                                                                                                                                                                                                               |
| --------------- | -------------------------------------------------- | ------------- | -------------------- | ------------------------------------------ | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ONET-11-9032.00 | Quản lý giáo dục (hiệu trưởng, trưởng khoa)        | nguon_yeu     | chưa rõ              | 15.0 · 20.0 · 25.0                         |                                      | Thông tư 31/2026/TT-BGDĐT (Công báo số 256), xếp lương nhà giáo công lập; Giáo dục và Thời đại, phụ cấp chức vụ theo TT 33/2005/TT-BGDĐT; VnEconomy, phụ cấp ưu đãi nghề nhà giáo (NĐ 182/2026/NĐ-CP); LSVN, dự thảo điều chỉnh phụ cấp chức vụ cán bộ quản lý giáo dục |
| ONET-11-9111.00 | Quản lý bệnh viện, cơ sở y tế                      | nguon_yeu     | chưa rõ              | 9.7 · 17.6 · 25.4                          |                                      | LuatVietnam, phụ cấp chức vụ lãnh đạo ngành y (TT 06/2024/TT-BYT); LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026                                                                                                                                        |
| ONET-11-9013.00 | Chủ trang trại, quản lý nông nghiệp                | nguon_yeu     | giữ, nâng chất lượng | 9.7 · 17.6 · 25.4                          |                                      | CareerViet, việc làm Kỹ sư nông nghiệp (khung lương theo cấp); CareerLink, Kỹ sư nông nghiệp là gì                                                                                                                                                                      |
| ONET-13-2099.01 | Chuyên viên phân tích tài chính định lượng (quant) | nguon_yeu     | chưa rõ              | 9.2 · 14.6 · 20.0                          |                                      | Joboko, Quantitative Researcher, Pi Associates (TP.HCM); Joboko, Quantitative Analyst, BIDV (Hà Nội, 2 năm); Joboko, Quantitative Developer (Junior), WorldQuant Việt Nam                                                                                               |
| ONET-15-2031.00 | Chuyên viên nghiên cứu vận trù                     | nguon_yeu     | chưa rõ              | 10.8 · 16.0 · 21.1                         |                                      | Joboko, Senior Supply Chain Analyst, The Vigo (TP.HCM, từ 5 năm)                                                                                                                                                                                                        |
| ONET-17-2031.00 | Kỹ sư y sinh                                       | nguon_yeu     | giữ, nâng chất lượng | 12.4 · 15.3 · 18.2                         |                                      | HOCMAI Hướng nghiệp, ngành Công nghệ kỹ thuật điện tử y sinh; CareerViet, việc làm thiết bị y tế (khung lương ngành)                                                                                                                                                    |
| ONET-19-1031.00 | Chuyên viên lâm nghiệp và bảo tồn                  | nguon_yeu     | sửa số               | 7.3 · 9.9 · 12.6                           | 4.7 · 6.8 · 12                       | Thông tư 08/2022/TT-BNNPTNT, Điều 24, LuatVietnam; LuatVietnam, Bảng lương công chức, viên chức 2026; VTC News, nhân viên viện nghiên cứu công thu nhập khoảng 10 triệu                                                                                                 |
| ONET-19-1041.00 | Nhà nghiên cứu y sinh, dịch tễ                     | nguon_yeu     | sửa số               | 11.7 · 15.8 · 20.0                         | 5.3 · 7.2 · 15.7                     | Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, Điều 5, caselaw.vn; Thông tư 11/2024/TT-BKHCN, Điều 20, caselaw.vn; VTC News, nhân viên Trung tâm Vũ trụ Việt Nam thu nhập khoảng 10 triệu; CareerViet, OUCRU tuyển Research Assistant (Hà Nội, 1–2 năm)                     |
| ONET-19-2012.00 | Nhà vật lý                                         | nguon_yeu     | sửa số               | 10.8 · 16.0 · 21.1                         | 5.3 · 7.2 · 15.7                     | Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, Điều 5, caselaw.vn; Thông tư 11/2024/TT-BKHCN, Điều 20; VTC News, nhân viên viện nghiên cứu công thu nhập khoảng 10 triệu                                                                                                    |
| ONET-19-2042.00 | Nhà khoa học địa chất, khí tượng thuỷ văn          | nguon_yeu     | sửa số               | 11.7 · 15.8 · 20.0                         | 5.3 · 7.2 · 15.7                     | Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV (thang nghiên cứu viên, dùng làm đại diện); 123job, nhân viên khảo sát địa chất, địa hình (khu vực tư); Joboko, kỹ sư địa chất, Hưng Nghiệp (TP.HCM)                                                                          |
| ONET-19-3041.00 | Nhà nghiên cứu khoa học xã hội                     | nguon_yeu     | sửa số               | 10.6 · 18.3 · 26.0                         | 5.3 · 7.2 · 15.7                     | Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, Điều 5, caselaw.vn; LuatVietnam, Bảng lương 2026 và lương cơ sở 2,53tr                                                                                                                                                       |
| ONET-21-1094.00 | Nhân viên y tế cộng đồng                           | nguon_yeu     | sửa số               | 5.5 · 7.1 · 8.7                            | 1.3 · 6 · 8                          | Tuổi Trẻ, Chính thức tăng phụ cấp đặc thù cho nhân viên y tế (NĐ 192/2026/NĐ-CP); Văn bản hợp nhất 08/VBHN-BYT (TT 03/2022/TT-BYT), chức danh y tế công cộng, LuatVietnam; LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026                                |
| ONET-25-4012.00 | Chuyên viên bảo tàng                               | nguon_yeu     | sửa số               | 10.6 · 18.3 · 26.0                         | 5.9 · 10.5 · 15.5                    | Thông tư 16/2021/TT-BVHTTDL (di sản văn hoá), Điều 9, caselaw.vn; LuatVietnam, Bảng lương viên chức 2026; Thông tư 08/2013/TT-BNV (thời gian giữ bậc), caselaw.vn                                                                                                       |
| ONET-25-9031.00 | Chuyên viên phát triển chương trình đào tạo        | nguon_yeu     | chưa rõ              | 11.3 · 14.7 · 18.0                         |                                      | Tin Curriculum Developer, Schola (cổng việc làm ITC); Joboko, Learning Experience Designer, Vinacademy                                                                                                                                                                  |
| ONET-27-1021.00 | Nhà thiết kế sản phẩm công nghiệp                  | tb_nhom_nganh | sửa số               | 10.7 · 13.2 · 15.7                         | 9 · 15 · 30                          | 123job, Fresher Industrial Designer, Autonomous Inc.; 123job, Industrial Designer, Autonomous Inc.; 123job, Senior Product Designer, TaeYang Việt Nam (Đồng Nai)                                                                                                        |
| ONET-27-2011.00 | Diễn viên                                          | nguon_yeu     | sửa số               | 7.5 · 16.8 · 26.0                          | 5 · 7.2 · 15.7                       | Văn bản hợp nhất 7173/VBHN-BVHTTDL (TT 10/2022, sửa bởi TT 15/2025), Điều 13; LuatVietnam, Bảng lương viên chức 2026; Đại biểu Nhân dân, thu nhập nghệ sĩ nhà hát công lập; NĐ 261/2026/NĐ-CP phụ cấp ưu đãi nghề nghệ thuật biểu diễn (hethongphapluat.com)            |
| ONET-27-2012.00 | Đạo diễn, nhà sản xuất                             | nguon_yeu     | chưa rõ              | 10.6 · 18.3 · 26.0                         |                                      | Văn bản hợp nhất 7173/VBHN-BVHTTDL, Điều 13 (đạo diễn nghệ thuật); CareerLink, Ngành sân khấu điện ảnh                                                                                                                                                                  |
| ONET-27-2042.00 | Ca sĩ, nhạc công                                   | nguon_yeu     | giữ, nâng chất lượng | 11.2 · 18.6 · 26.0                         |                                      | CareerLink, Ngành thanh nhạc (thu nhập theo kinh nghiệm); Văn bản hợp nhất 7173/VBHN-BVHTTDL, Điều 13                                                                                                                                                                   |
| ONET-27-2031.00 | Diễn viên múa                                      | tb_nhom_nganh | sửa số               | 9.7 · 12.7 · 15.7                          | 5 · 7.2 · 12                         | Văn bản hợp nhất 7173/VBHN-BVHTTDL, Điều 1 và 13; LuatVietnam, Bảng lương viên chức 2026; Đại biểu Nhân dân, thu nhập nghệ sĩ nhà hát công lập; NĐ 261/2026/NĐ-CP phụ cấp ưu đãi nghề (hethongphapluat.com)                                                             |
| ONET-27-2021.00 | Vận động viên, huấn luyện viên thể thao            | tb_nhom_nganh | sửa số               | 8.1 · 10.6 · 13.2                          | 8.1 · 9.8 · 15.7                     | Thông tư 07/2022/TT-BVHTTDL (thể dục thể thao), Điều 9; Báo Văn hoá, NĐ 349/2025 chế độ lương, thưởng VĐV, HLV; Tiền Phong, NĐ 349/2025 chế độ VĐV, HLV; LuatVietnam, Bảng lương viên chức 2026                                                                         |
| ONET-27-3023.00 | Phóng viên, nhà báo                                | nguon_yeu     | giữ, nâng chất lượng | 14.6 · 21.0 · 27.3                         |                                      | CareerLink, Mức lương ngành Báo chí; Thông tư 13/2022/TT-BTTTT, Điều 17, caselaw.vn                                                                                                                                                                                     |
| ONET-27-4014.00 | Kỹ thuật viên âm thanh, ánh sáng, phát sóng        | nguon_yeu     | giữ, nâng chất lượng | 9.0 · 10.5 · 12.0                          |                                      | 123job, AV Technician, Furama Resort Đà Nẵng; 123job, nhân viên kỹ thuật sự kiện, VNC Hà Nội; CareerViet, việc làm ngành sự kiện                                                                                                                                        |
| ONET-29-2043.00 | Nhân viên cấp cứu ngoại viện                       | nguon_yeu     | sửa số               | 6.0 · 10.5 · 15.0                          | 9.5 · 11.5 · 14.1                    | Văn bản hợp nhất 10/VBHN-BYT (TTLT 26/2015, sửa bởi TT 03/2022), LuatVietnam; Nghị định 56/2011/NĐ-CP phụ cấp ưu đãi nghề y tế (caselaw.vn); VOV, dự thảo nghị định phụ cấp ưu đãi mới                                                                                  |
| ONET-31-1121.00 | Nhân viên chăm sóc tại nhà                         | nguon_yeu     | giữ, nâng chất lượng | 9.0 · 12.0 · 15.0                          |                                      | Muaban.net, tin chăm người già (Gia Nghĩa, Đắk Nông); Muaban.net, giúp việc kiêm chăm bà cụ (Ba Đình, Hà Nội); Muaban.net, tin 3 vị trí gồm chăm bà (Mỹ Tho)                                                                                                            |
| ONET-31-9092.00 | Trợ lý y khoa                                      | nguon_yeu     | giữ, nâng chất lượng | 8.9 · 13.9 · 19.0                          |                                      | 123job, danh sách tin Trợ lý bác sĩ (19 tin đúng nghề, 10 có lương); 123job, Trợ lý bác sĩ Bến Tre/Mỹ Tho (Bright Day); Văn bản hợp nhất 10/VBHN-BYT (sàn công lập)                                                                                                     |
| ONET-33-2022.00 | Kiểm lâm                                           | nguon_yeu     | sửa số               | 5.9 · 9.2 · 12.6                           | 4.7 · 8 · 14.1                       | Thông tư 08/2022/TT-BNNPTNT, LuatVietnam; LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026; Tạp chí Công Thương, lương cơ sở 2,53 triệu từ 01/7/2026                                                                                                       |
| ONET-39-5012.00 | Thợ làm tóc                                        | tb_nhom_nganh | sửa số               | 6.8 · 8.2 · 9.5                            | 6 · 11 · 18                          | Muaban.net, việc làm cắt tóc, gội đầu, làm móng TP.HCM (14 tin có lương); Muaban.net, việc làm cắt tóc, gội đầu, làm móng Hà Nội (9 tin có lương); Muaban.net, tin thợ tóc TP Thủ Đức                                                                                   |
| ONET-39-5092.00 | Thợ làm móng                                       | tb_nhom_nganh | sửa số               | 6.8 · 7.7 · 9.5                            | 6 · 9 · 15                           | Muaban.net, tin nail Bình Tân (3 tin); Muaban.net, thợ làm nails và bảng tham khảo; Muaban.net, thợ nail Quận 7; 123job, tuyển thợ nail (Quận 7); Muaban.net, tin nail TP Thủ Đức                                                                                       |
| ONET-39-4031.00 | Nhân viên dịch vụ tang lễ                          | tb_nhom_nganh | chưa rõ              | 5.8 · 7.7 · 9.5                            |                                      | 123job, nhân viên hỗ trợ vận hành tang lễ (TP.HCM)                                                                                                                                                                                                                      |
| ONET-41-9012.00 | Người mẫu                                          | tb_nhom_nganh | chưa rõ              | 6.8 · 8.2 · 9.5                            |                                      | 123job, nhân viên mẫu ảnh và mẫu video TikTok; Joboko, cộng tác viên model quay video (TP.HCM); 123job, người mẫu ảnh và livestream thời trang (Hà Nội); VnExpress, Nghề làm mẫu trên livestream                                                                        |
| ONET-45-2093.00 | Lao động chăn nuôi và nuôi trồng thuỷ sản          | nguon_yeu     | sửa số               | 4.3 · 5.7 · 7.0                            | 6 · 8.5 · 14                         | 123job, CJ Vina Agri tuyển 20 công nhân nuôi heo; Joboko, Japfa Comfeed công nhân chăn nuôi trại heo Hải Dương; 123job, Ecolar nhân viên chăn nuôi heo Đồng Nai; 123job, Việt Thắng kỹ thuật trang trại heo; 123job, CP kỹ thuật viên nuôi tôm Kiên Giang               |
| ONET-45-3031.00 | Ngư dân, người đánh bắt thuỷ sản                   | nguon_yeu     | sửa số               | 4.9 · 5.9 · 7.0                            | 7 · 9.2 · 12                         | Nhà Đầu Tư, Ngành thuỷ sản gồng mình trước bão nhiên liệu; SGGP, Chủ tàu cá đỏ mắt tìm bạn đi biển; Cổng thông tin Hà Tĩnh, 6 tháng ngư dân Hà Tĩnh thu hơn 1.200 tỷ; Tuổi Trẻ, Thanh niên vào khu công nghiệp, tàu xa bờ phải nằm bờ                                   |
| ONET-45-4011.00 | Công nhân lâm nghiệp                               | nguon_yeu     | sửa số               | 4.3 · 5.7 · 7.0                            | 10 · 13 · 20                         | Báo Lâm Đồng, Công ty TNHH MTV Lâm nghiệp Bình Thuận tự giữ rừng; Nông nghiệp và Môi trường, Nghệ An phát triển giá trị rừng trồng; 123job, HTX Định Quán tuyển công nhân khai thác lâm nghiệp                                                                          |
| ONET-47-2073.00 | Người vận hành máy thi công                        | nguon_yeu     | giữ, nâng chất lượng | 11.0 · 13.5 · 16.0                         |                                      | Sở Xây dựng Thái Nguyên, QĐ 527/QĐ-SXD công bố đơn giá nhân công xây dựng 2025; 123job, trang liệt kê công nhân lái máy xúc (29 tin, 21 có lương); 24hMoney, Công nhân xây dựng đắt việc lương triệu đồng mỗi ngày                                                      |
| ONET-49-3042.00 | Thợ sửa máy công trình, máy nông nghiệp            | tb_nhom_nganh | sửa số               | 7.4 · 9.0 · 10.7                           | 7 · 15 · 25                          | 123job, LICOGI 18.3 thợ sửa chữa ô tô – máy công trình; Joboko, Công ty TCE thợ sửa chữa máy công trình; 123job, D.T.H thợ sửa chữa máy công trình Bắc Từ Liêm                                                                                                          |
| ONET-49-9051.00 | Công nhân đường dây và trạm điện                   | nguon_yeu     | chưa rõ              | 11.1 · 13.5 · 16.0                         |                                      | Tiền Phong, Lương bình quân nhân viên EVN gần 40 triệu đồng/tháng                                                                                                                                                                                                       |
| ONET-49-9052.00 | Kỹ thuật viên lắp đặt viễn thông                   | tb_nhom_nganh | sửa số               | 7.6 · 9.1 · 10.7                           | 10 · 12.5 · 18                       | 123job, trang liệt kê kỹ thuật viên viễn thông (30 tin, 25 có lương); 123job, FPT Telecom kỹ thuật viên Hà Nội; 123job, FPT Telecom Quảng Ngãi kỹ thuật triển khai và bảo trì                                                                                           |
| ONET-51-8013.00 | Vận hành nhà máy điện                              | nguon_yeu     | giữ, nâng chất lượng | 11.4 · 13.7 · 16.0                         |                                      | 123job, trang liệt kê vận hành nhà máy điện; 24hMoney, Doanh nghiệp ngành điện lãi khủng, thu nhập nhân viên tăng mạnh                                                                                                                                                  |
| ONET-51-8091.00 | Vận hành nhà máy hoá chất, lọc dầu, khí            | tb_nhom_nganh | chưa rõ              | 8.1 · 9.7 · 11.3                           |                                      | Tạp chí Công Thương, Đại hội Đảng bộ PVFCCo-Phú Mỹ lần thứ V                                                                                                                                                                                                            |
| ONET-51-9071.00 | Thợ kim hoàn                                       | tb_nhom_nganh | sửa số               | 7.4 · 9.0 · 10.7                           | 8 · 12 · 20                          | 123job, trang liệt kê thợ kim hoàn (30 tin, 12 có lương); 123job, Damoness thợ kim hoàn có đào tạo; Joboko, DOJI thợ kim hoàn Thái Nguyên                                                                                                                               |
| ONET-53-2021.00 | Kiểm soát viên không lưu                           | nguon_yeu     | sửa số               | 11.8 · 18.6 · 25.5                         | 17.7 · 28 · 38.3                     | Dân trí, Mức lương ngành cực hiếm (dẫn lời Học viện Hàng không Việt Nam); Báo Hải quân Việt Nam, lời một kiểm soát viên; Báo Đầu tư, điểm chuẩn ngành học cực hiếm                                                                                                      |
| ONET-53-7081.00 | Công nhân thu gom, xử lý rác và chất thải          | nguon_yeu     | giữ, nâng chất lượng | 7.9 · 10.4 · 12.9                          |                                      | Báo Văn hoá, URENCO 66 năm                                                                                                                                                                                                                                              |

## Nhận xét chung

- Kết quả: 22 nghề đề xuất sửa số, 10 nghề giữ số và nâng chất lượng nhờ nguồn thứ hai, 10 nghề chưa rõ. Nghề duy nhất có cờ nam_cu (môi giới chứng khoán) và nghề chăm sóc thú cưng nằm ngoài phạm vi vì có cờ noi_suy_lech.
- Hai chiều sửa ngược nhau. Lao động chân tay, kỹ thuật, dịch vụ đang dùng trung bình ngành hoặc nhóm nghề (LFS) đều tăng khi so với tin tuyển và báo 2025–2026: chăn nuôi +63% đến +186%, công nhân lâm nghiệp +86% đến +129%, ngư dân +43% đến +71%, viễn thông +51% đến +68%, thợ sửa máy +35% đến +87%, thợ tóc, kim hoàn, kiểm soát viên không lưu +20% đến +80%. Nghề có tên cấp theo hạng viên chức (nghiên cứu viên, di sản viên, diễn viên, diễn viên múa, lâm nghiệp) đang dùng số mô hình WageIndicator hoặc thị trường, áp thang nhà nước thì giảm 22–62%.
- Cần nhóm quyết định trước khi gộp: (1) nghề có tên cấp theo hạng viên chức dùng thang nhà nước hay số thị trường (ảnh hưởng 5 nghề nghiên cứu, bảo tàng, diễn viên, múa, và 3 nghề chưa chọn: đạo diễn, ca sĩ, phóng viên); (2) số viên chức chỉ lấy lương ngạch bậc, hay cộng phụ cấp ưu đãi nghề có văn bản (cấp cứu 115 đã cộng 60%, các nghề khác chưa cộng); (3) nhân viên y tế thôn bản chỉ có hỗ trợ 1,3–1,8tr/tháng, cấp 1–2 sẽ chạm sàn 30 xu.
- Cấp có chữ 'Ước lượng' hoặc 'Mô hình' trong cột cách là nội suy, ngoại suy hoặc nhân hệ số, không phải số nguồn ghi.
- Ngày ở nguồn tin tuyển là hạn nộp hồ sơ, không phải ngày đăng; trang liệt kê 123job/Joboko ghi ngày đọc 2026-11-19.
- Số REF của 3 nghề nông, lâm, ngư (5,4tr) là trung bình cả ngành gồm hộ tự làm, nên thấp hơn hẳn lương làm công thực tế; cả 3 nghề lệch lên trên 40%.
- Cục Thống kê quý III/2026 (trang tóm tắt) không có thu nhập theo nghề hay phân ngành nhỏ; JobsGO và vài trang việc làm trả 403 với bot.
- Đơn giá nhân công theo bậc chỉ đọc được của Sở Xây dựng Thái Nguyên (QĐ 527/QĐ-SXD, vùng II–IV), không có bảng toàn quốc.
- Lương cơ sở hiện hành 2.530.000 đồng/tháng từ 01/7/2026 (Nghị định 161/2026/NĐ-CP; Tạp chí Công Thương và LuatVietnam cùng ngày 17/5/2026); trước đó 2.340.000 (NĐ 73/2024). Số 2,53tr dùng trong REF là đúng.
- Quy đổi năm kinh nghiệm sang bậc lương viên chức: giữ bậc 36 tháng với ngạch từ cao đẳng trở lên, 24 tháng với trung cấp trở xuống (Thông tư 08/2013/TT-BNV). Việc lên hạng II, I theo số năm trong point_budgets là suy ra, chưa kiểm điều kiện thời gian giữ hạng.
- Với tóc, nail, trợ lý y khoa, chăm sóc tại nhà, nguồn là tin tuyển trên Muaban.net và 123job; TopCV, JobsGO, Glints trả 403 với bot. Tin hay ghi 'từ… đến…' và gồm hoa hồng, tip, nên thiên lên so với lương thực nhận; đã dùng cận dưới hoặc trung điểm.
- Nhiều nghề văn hoá, báo chí có tên cấp theo hạng viên chức (hạng IV/III/II/I) nhưng số đang dùng là số thị trường (WageIndicator, CareerLink). Áp thang viên chức thì số giảm 30–65%. Diễn viên, diễn viên múa, chuyên viên bảo tàng đã đề xuất theo thang (tên cấp và nguồn cùng chỉ về đơn vị công lập); đạo diễn, ca sĩ, phóng viên để nhóm chọn khu vực.
- Số thang viên chức trong file là hệ số × 2,53tr, chưa gồm phụ cấp ưu đãi nghề (nghệ thuật biểu diễn 20–50% theo NĐ 261/2026, tăng từ 1/7/2027; y tế 115 là 60%), thâm niên, chức vụ, nhuận bút. Riêng cấp cứu ngoại viện đã cộng 60%. Khi gộp, nên chọn một quy ước chung: chỉ lương ngạch bậc, hay cộng phụ cấp ưu đãi nghề có văn bản.
- Hệ số từng bậc lấy từ bảng LuatVietnam 17/5/2026 (A1 2,34–4,98; A2.1 4,40–6,78; A2.2 4,00–6,38; A3.1 6,20–8,00; B 1,86–4,06). A3.2 chỉ có hai đầu 5,75 và 7,55. TT 15/2025/TT-BVHTTDL (hiệu lực 15/1/2026) đổi xếp bậc đầu vào nghệ thuật biểu diễn (đại học vào hạng III bậc 1), không đổi hệ số theo hạng.
- Trợ lý nghiên cứu hạng IV xếp loại A0 theo Thông tư 11/2024/TT-BKHCN (không còn loại B như TTLT 01/2016). NĐ 232/2026/NĐ-CP (hiệu lực 1/7/2026, theo VOV 30/6/2026) chuyển viên chức sang 5 bậc nghề nghiệp ánh xạ B, A0, A1, A2.1, A3.1; hệ số không đổi.
- Nâng bậc 3 năm/lần với nhóm A (TT 08/2013/TT-BNV; VTC 12/2025 cũng ghi khoảng 3 năm/lần). Số năm để lên hạng II, I trong các đề xuất là suy luận, không phải số quan sát.
- URL caselaw.vn: dạng ID + vài từ đầu slug mở được; dạng chỉ có ID trả 404.

## Chi tiết từng nghề

### ONET-11-9032.00 Quản lý giáo dục (hiệu trưởng, trưởng khoa) — chưa rõ

Không có khảo sát có mẫu. Tính từ thang nhà nước, chỉ lương hệ số và phụ cấp chức vụ: hiệu trưởng THPT, giáo viên hạng I bậc 1, (4,40 + 0,70) × 2,53 ≈ 12,9tr; THCS ≈ 12,5tr. Chưa gồm phụ cấp ưu đãi nghề 40–45% (chưa xác nhận cách áp cho cán bộ quản lý) và thâm niên nhà giáo. Nếu cộng ưu đãi thì số công lập gần REF 15–25tr, nên chưa kết luận lệch. REF (JobsGO, chủ yếu trường tư) là khu vực tư. JobsGO, TopCV trả 403; VietnamWorks chỉ có 1 tin hiệu trưởng mầm non không ghi lương.

Nguồn:

- [Thông tư 31/2026/TT-BGDĐT (Công báo số 256), xếp lương nhà giáo công lập](https://thpt-ngogiatu-daklak.edu.vn/wp-content/uploads/2026/05/2026_256_31_2026_TT-BGDDT.pdf) (2026-04-14; official_scale, tot): "giáo viên hạng I A2.1; hạng II A2.2; hạng III A1"
- [Giáo dục và Thời đại, phụ cấp chức vụ theo TT 33/2005/TT-BGDĐT](https://giaoduc.net.vn/nhung-quy-dinh-ve-phu-cap-chuc-vu-hien-nay-can-bo-quan-ly-va-giao-vien-nen-biet-post238683.gd) (2023-10-19; official_scale, vua): "hiệu trưởng THPT 0,45–0,70; tổ trưởng chuyên môn 0,20–0,25"
- [VnEconomy, phụ cấp ưu đãi nghề nhà giáo (NĐ 182/2026/NĐ-CP)](https://vneconomy.vn/phu-cap-uu-dai-theo-nghe-doi-voi-nha-giao-can-bo-nhan-vien-co-so-giao-duc-cong-lap.htm) (2026-05-25; news, vua): "THCS, THPT 40%; mầm non, tiểu học 45%"
- [LSVN, dự thảo điều chỉnh phụ cấp chức vụ cán bộ quản lý giáo dục](https://lsvn.vn/bo-gd-dt-du-kien-dieu-chinh-phu-cap-chuc-vu-voi-can-bo-quan-ly-giao-duc-a179447.html) (2026-10-12; news, yeu): "dự thảo: hiệu trưởng THPT 0,70 (chưa ban hành)"

### ONET-11-9111.00 Quản lý bệnh viện, cơ sở y tế — chưa rõ

Không có khảo sát hay tin có lương (tin giám đốc, phó giám đốc bệnh viện tư trên JobsGO, VietnamWorks, Joboko đều ghi thoả thuận). REF là số mô hình WageIndicator. Mô hình thang nhà nước (chỉ lương hệ số + phụ cấp chức vụ, bệnh viện hạng I, cấp 6 hạng đặc biệt): cấp 1 ≈8,0tr; cấp 2 ≈9,1; cấp 3 ≈12,7; cấp 4 ≈14,0; cấp 5 ≈16,2; cấp 6 ≈19,4tr, thấp hơn REF 17–29% nhưng chưa gồm phụ cấp ưu đãi nghề y tế, trách nhiệm, thu nhập tăng thêm, nên không so được. Cần văn bản về ưu đãi nghề cho cán bộ quản lý bệnh viện.

Nguồn:

- [LuatVietnam, phụ cấp chức vụ lãnh đạo ngành y (TT 06/2024/TT-BYT)](https://luatvietnam.vn/tin-van-ban-moi/muc-phu-cap-chuc-vu-lanh-dao-nganh-y-186-97766-article.html) (2024; official_scale, vua): "giám đốc: hạng đặc biệt 1,1, hạng I 1,0, hạng II 0,8"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "A2.1: 4,4 đến 6,78; A3.1: 6,2 đến 8,0"

### ONET-11-9013.00 Chủ trang trại, quản lý nông nghiệp — giữ, nâng chất lượng

Hai nguồn độc lập với WageIndicator khớp REF trong ±20%: 1–3 năm (REF 9,7tr; nguồn 9–14tr), 3–6 năm (REF 13,6tr; 12–18tr), quản lý (REF 21,5–25,4tr; 22–35tr, REF sát cận dưới). Giữ, nâng lên vừa. Đều là khung kỹ sư nông nghiệp, quản lý trang trại, không phải khảo sát có mẫu; thu nhập chủ trang trại là lợi nhuận nên cấp 3 chỉ là ước. Cấp giám đốc doanh nghiệp có thể cao hơn 25,4tr.

Nguồn:

- [CareerViet, việc làm Kỹ sư nông nghiệp (khung lương theo cấp)](https://careerviet.vn/viec-lam/ky-su-nong-nghiep-k-vi.html) (2026-11-19 (ngày đọc); career_guide, vua): "1–3 năm 9–14tr; 3–5 năm 14–22tr; quản lý trang trại 22–35tr"
- [CareerLink, Kỹ sư nông nghiệp là gì](https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/ky-su-nong-nghiep-la-gi) (không ghi ngày; career_guide, yeu): "3–5 năm khoảng 12–18tr; quản lý trên 20tr"

### ONET-13-2099.01 Chuyên viên phân tích tài chính định lượng (quant) — chưa rõ

Chỉ 1/4 tin quant có số (Pi Associates 10–30tr, cấp mới vào); eFinancialCareers liệt kê 15 tin, không tin nào có lương. Một tin không đủ để khẳng định hay bác REF (cấp 2 9,2tr, cấp 5 15,7tr nằm trong khoảng). Robert Walters, Michael Page không có số riêng quant; PayScale, Paylab không đọc được. Giữ số hiện tại (vẫn là số phân tích tài chính nói chung).

Nguồn:

- [Joboko, Quantitative Researcher, Pi Associates (TP.HCM)](https://vn.joboko.com/viec-lam-viec-lam-quantitative-researcher-tai-tphcm-pi-associates-xvi5548206?amp=1) (2025-02-28; job_ads, yeu): "thu nhập 10.000.000 - 30.000.000 VNĐ"
- [Joboko, Quantitative Analyst, BIDV (Hà Nội, 2 năm)](https://vn.joboko.com/viec-lam-quantitative-analyst-xvi6791376) (2026-12-22 (hạn nộp); job_ads, yeu): "mức lương: thoả thuận"
- [Joboko, Quantitative Developer (Junior), WorldQuant Việt Nam](https://vn.joboko.com/viec-lam-quantitative-developer-xvi6638311) (2026-10-13 (hạn nộp); job_ads, yeu): "lương thoả thuận"

### ONET-15-2031.00 Chuyên viên nghiên cứu vận trù — chưa rõ

Không có tin 'Operations Research', 'Optimization' có lương. Chỉ 1 tin liền kề (phân tích chuỗi cung ứng senior 5 năm trở lên, 30–40tr), cao gần gấp đôi REF ở cấp 4 (4–7 năm: 15,0tr); một tin không đủ để sửa nhưng gợi ý cấp cao đang thấp. Đã tìm Joboko, vieclam.tuoitre, VietnamWorks; TopCV, JobsGO trả 403.

Nguồn:

- [Joboko, Senior Supply Chain Analyst, The Vigo (TP.HCM, từ 5 năm)](https://vn.joboko.com/viec-lam-senior-supply-chain-analyst-xvi6142245?amp=1) (2025-12-31; job_ads, yeu): "lương 30–40 triệu VND/tháng"

### ONET-17-2031.00 Kỹ sư y sinh — giữ, nâng chất lượng

Mốc mới vào khớp REF: HOCMAI 10–15tr, CareerViet 8–12tr so với cấp 2 12,4tr, cấp 3 13,5tr. Giữ cấp đầu. Cảnh báo: CareerViet (cả ngành thiết bị y tế, gồm kinh doanh) cho 2–4 năm 15–25tr, từ 5 năm 30–50tr, cao hơn REF cấp 4–7 (14,7–18,2tr) nhiều; không riêng kỹ sư y sinh nên chưa đủ để sửa, nhưng cấp cao có thể đang thấp. Không có khảo sát riêng.

Nguồn:

- [HOCMAI Hướng nghiệp, ngành Công nghệ kỹ thuật điện tử y sinh](https://huongnghiep.hocmai.vn/danh-sach-nganh/cong-nghe-ky-thuat-dien-tu-y-sinh) (2025-12-22; career_guide, yeu): "kỹ sư bảo trì thiết bị y tế mới ra trường 10–15 triệu"
- [CareerViet, việc làm thiết bị y tế (khung lương ngành)](https://careerviet.vn/viec-lam/thiet-bi-y-te-k-vi.html) (2026-11-19 (ngày đọc); career_guide, yeu): "0–1 năm 8–12tr; 2–4 năm 15–25tr; từ 5 năm 30–50tr"

### ONET-19-1031.00 Chuyên viên lâm nghiệp và bảo tồn — sửa số

REF trải thang A1 (5,92–12,6tr) từ bậc 1 đến bậc 9 qua 6 cấp trong 12+ năm, trong khi A1 lên 1 bậc/3 năm và kiểm lâm viên trung cấp thuộc ngạch B. Lệch 24–35% ở cấp 2–4; cấp 5–6 gần REF. Số mới chỉ là lương hệ số, chưa gồm phụ cấp chức vụ, ưu đãi, khu vực. Chưa có nguồn khu vực tư, NGO bảo tồn. Nhất quán với đề xuất cho nghề Kiểm lâm (ONET-33-2022.00).

| Cấp | Tên cấp                                            | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                             |
| --- | -------------------------------------------------- | -------------- | ------------ | ------------------------------------------------------------------------------------------------ |
| 2   | Kiểm lâm viên trung cấp / kỹ thuật viên lâm nghiệp | 7.3            | 4.7          | Kiểm lâm viên trung cấp, loại B bậc 1: 1,86 × 2,53 = 4,71tr; chưa gồm phụ cấp                    |
| 3   | Kiểm lâm viên / chuyên viên bảo tồn                | 8.6            | 5.9          | Kiểm lâm viên, A1 bậc 1: 2,34 × 2,53 = 5,92tr (1–4 năm, 3 năm/bậc)                               |
| 4   | Chuyên viên bảo tồn chính                          | 9.9            | 6.8          | A1 bậc 2: 2,67 × 2,53 = 6,76tr (giữa 3–7 năm)                                                    |
| 5   | Kiểm lâm viên chính / điều phối dự án bảo tồn      | 11.3           | 11.1         | Kiểm lâm viên chính, A2.1 bậc 1: 4,40 × 2,53 = 11,13tr; giả định lên ngạch chính khoảng 9–10 năm |
| 6   | Trưởng phòng bảo tồn / Phó giám đốc vườn quốc gia  | 12.6           | 12.0         | A2.1 bậc 2: 4,74 × 2,53 = 11,99tr; chưa gồm phụ cấp chức vụ                                      |

Nguồn:

- [Thông tư 08/2022/TT-BNNPTNT, Điều 24, LuatVietnam](https://luatvietnam.vn/can-bo/thong-tu-08-2022-tt-bnnptnt-227888-d1.html) (2022-08-11; official_scale, tot): "kiểm lâm viên chính A2.1; kiểm lâm viên A1; trung cấp B"
- [LuatVietnam, Bảng lương công chức, viên chức 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "A1 bậc 1 2,34; B bậc 1 1,86; A2.1 bậc 1 4,4"
- [VTC News, nhân viên viện nghiên cứu công thu nhập khoảng 10 triệu](https://vtcnews.vn/ky-su-vu-tru-luong-duoi-10-trieu-khong-dam-mo-mua-nha-ha-noi-ar988867.html) (2025-12-01; news, yeu): "khoảng 10 triệu đồng mỗi tháng, gồm lương, thưởng, dự án"

### ONET-19-1041.00 Nhà nghiên cứu y sinh, dịch tễ — sửa số

REF (CareerLink, ngành công nghệ sinh học, 10–20tr) nằm giữa hai cực. Thang nhà nước thấp hơn nhiều ở cấp đầu (hạng III bậc 1 5,9tr so với cấp 3 đang dùng 13,3tr: −55%); VTC 12/2025 cho thu nhập thực của nghiên cứu viên công trẻ khoảng 10tr gồm cả dự án. Đơn vị nghiên cứu quốc tế (OUCRU) trả 25–35tr cho trợ lý nghiên cứu 1–2 năm: khoảng trên, không dùng làm số chính. Số mới là lương hệ số (sàn), chưa gồm phụ cấp ưu đãi nghề y tế dự phòng (chưa đọc văn bản) và thu nhập tăng thêm. Tên cấp trong game là hạng viên chức nên áp thang; đây là quyết định khu vực công hay tư.

| Cấp | Tên cấp                                                       | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                              |
| --- | ------------------------------------------------------------- | -------------- | ------------ | --------------------------------------------------------------------------------- |
| 2   | Trợ lý nghiên cứu y sinh, dịch tễ (hạng IV)                   | 11.7           | 5.3          | Trợ lý nghiên cứu hạng IV, loại A0 bậc 1: 2,10 × 2,53 = 5,31tr                    |
| 3   | Nghiên cứu viên y sinh, dịch tễ (hạng III)                    | 13.3           | 5.9          | Nghiên cứu viên hạng III, A1 bậc 1: 5,92tr (1–4 năm, 3 năm/bậc)                   |
| 4   | Nghiên cứu viên y sinh, dịch tễ chủ trì đề tài cấp cơ sở      | 15.0           | 6.8          | A1 bậc 2: 6,76tr                                                                  |
| 5   | Nghiên cứu viên y sinh, dịch tễ chủ nhiệm đề tài cấp bộ, tỉnh | 16.7           | 7.6          | A1 bậc 3: 7,59tr; chủ nhiệm đề tài không đổi hệ số                                |
| 6   | Nghiên cứu viên chính y sinh, dịch tễ (hạng II)               | 18.3           | 11.1         | Nghiên cứu viên chính hạng II, A2.1 bậc 1: 11,13tr; giả định lên hạng ở 10–12 năm |
| 7   | Nghiên cứu viên cao cấp y sinh, dịch tễ (hạng I)              | 20.0           | 15.7         | Nghiên cứu viên cao cấp hạng I, A3.1 bậc 1: 15,69tr; giả định ≥6 năm ở hạng II    |

Nguồn:

- [Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, Điều 5, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/276819-thong-tu-lien-tich-01-2016-ttlt-bkhcn-bnv) (2016-01-11 (còn hiệu lực về hệ số); official_scale, tot): "cao cấp A3.1; chính A2.1; hạng III A1"
- [Thông tư 11/2024/TT-BKHCN, Điều 20, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/412429-thong-tu-so-11-2024-tt-bkhcn-ngay-30-12-2024) (2024-12-30; official_scale, tot): "trợ lý nghiên cứu hạng IV áp dụng loại A0"
- [VTC News, nhân viên Trung tâm Vũ trụ Việt Nam thu nhập khoảng 10 triệu](https://vtcnews.vn/ky-su-vu-tru-luong-duoi-10-trieu-khong-dam-mo-mua-nha-ha-noi-ar988867.html) (2025-12-01; news, yeu): "khoảng 10 triệu đồng mỗi tháng, gồm lương, thưởng, dự án"
- [CareerViet, OUCRU tuyển Research Assistant (Hà Nội, 1–2 năm)](https://careerviet.vn/en/search-job/research-assistant-in-antimicrobial-stewardship-jdhan-0225-001.35C339C9.html) (2025-04-14; job_ads, vua): "25 to 35 million VND per month"

### ONET-19-2012.00 Nhà vật lý — sửa số

Nghiên cứu vật lý chủ yếu ở viện, trường công. REF (WageIndicator, số mô hình) cao hơn thang ở cấp đầu (cấp 3 12,9tr so với 5,9tr) và cấp cuối (21,1 so với 15,7tr; bậc cuối A3.1 là 20,2tr). Số mới là lương hệ số, chưa gồm phụ cấp và thu nhập dự án; VTC cho thấy thu nhập thực của nghiên cứu viên trẻ khoảng 10tr. Không có nguồn khu vực tư (bán dẫn, R&D). Ngạch giảng viên đại học chưa đọc.

| Cấp | Tên cấp                                              | Đang dùng (tr) | Đề xuất (tr) | Cách                                                |
| --- | ---------------------------------------------------- | -------------- | ------------ | --------------------------------------------------- |
| 2   | Trợ lý nghiên cứu vật lý (hạng IV)                   | 10.8           | 5.3          | Trợ lý nghiên cứu hạng IV, A0 bậc 1: 5,31tr         |
| 3   | Nghiên cứu viên vật lý (hạng III)                    | 12.9           | 5.9          | Nghiên cứu viên hạng III, A1 bậc 1: 5,92tr          |
| 4   | Nghiên cứu viên vật lý chủ trì đề tài cấp cơ sở      | 15.0           | 6.8          | A1 bậc 2: 6,76tr                                    |
| 5   | Nghiên cứu viên vật lý chủ nhiệm đề tài cấp bộ, tỉnh | 17.0           | 7.6          | A1 bậc 3: 7,59tr                                    |
| 6   | Nghiên cứu viên chính vật lý (hạng II)               | 19.1           | 11.1         | Nghiên cứu viên chính hạng II, A2.1 bậc 1: 11,13tr  |
| 7   | Nghiên cứu viên cao cấp vật lý (hạng I)              | 21.1           | 15.7         | Nghiên cứu viên cao cấp hạng I, A3.1 bậc 1: 15,69tr |

Nguồn:

- [Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, Điều 5, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/276819-thong-tu-lien-tich-01-2016-ttlt-bkhcn-bnv) (2016-01-11 (còn hiệu lực về hệ số); official_scale, tot): "cao cấp A3.1; chính A2.1; hạng III A1"
- [Thông tư 11/2024/TT-BKHCN, Điều 20](https://caselaw.vn/van-ban-phap-luat/412429-thong-tu-so-11-2024-tt-bkhcn-ngay-30-12-2024) (2024-12-30; official_scale, tot): "trợ lý nghiên cứu hạng IV áp dụng loại A0"
- [VTC News, nhân viên viện nghiên cứu công thu nhập khoảng 10 triệu](https://vtcnews.vn/ky-su-vu-tru-luong-duoi-10-trieu-khong-dam-mo-mua-nha-ha-noi-ar988867.html) (2025-12-01; news, yeu): "khoảng 10 triệu đồng mỗi tháng, gồm lương, thưởng, dự án"

### ONET-19-2042.00 Nhà khoa học địa chất, khí tượng thuỷ văn — sửa số

Viện công (nghiên cứu viên, dự báo viên khí tượng thuỷ văn) dùng thang nhà nước; hệ số nghiên cứu viên dùng làm đại diện, ngạch dự báo viên chưa đọc văn bản. REF chỉ là 1 tin tư nhân 10–20tr. Hai tin tư nhân mới: khảo sát địa chất 9–15tr (mới ra trường đến 1 năm), kỹ sư địa chất tối thiểu 12tr, khoảng gấp đôi sàn nhà nước ở cấp đầu. Nếu game muốn nghề này theo hướng kỹ sư địa chất công trình tư nhân thì cấp đầu nên 9–15tr; cấp 4 'dự báo viên chính / chủ trì khảo sát' trộn hai khu vực.

| Cấp | Tên cấp                                                       | Đang dùng (tr) | Đề xuất (tr) | Cách                                        |
| --- | ------------------------------------------------------------- | -------------- | ------------ | ------------------------------------------- |
| 2   | Trợ lý nghiên cứu địa chất, khí tượng thuỷ văn (hạng IV)      | 11.7           | 5.3          | Trợ lý nghiên cứu hạng IV, A0 bậc 1: 5,31tr |
| 3   | Nghiên cứu viên địa chất, khí tượng thuỷ văn (hạng III)       | 13.3           | 5.9          | Nghiên cứu viên hạng III, A1 bậc 1: 5,92tr  |
| 4   | Dự báo viên chính / chủ trì khảo sát địa chất                 | 15.0           | 6.8          | A1 bậc 2: 6,76tr                            |
| 5   | Chủ nhiệm dự án điều tra địa chất, khí tượng thuỷ văn         | 16.7           | 7.6          | A1 bậc 3: 7,59tr                            |
| 6   | Nghiên cứu viên chính địa chất, khí tượng thuỷ văn (hạng II)  | 18.3           | 11.1         | Hạng II, A2.1 bậc 1: 11,13tr                |
| 7   | Nghiên cứu viên cao cấp địa chất, khí tượng thuỷ văn (hạng I) | 20.0           | 15.7         | Hạng I, A3.1 bậc 1: 15,69tr                 |

Nguồn:

- [Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV (thang nghiên cứu viên, dùng làm đại diện)](https://caselaw.vn/van-ban-phap-luat/276819-thong-tu-lien-tich-01-2016-ttlt-bkhcn-bnv) (2016-01-11 (còn hiệu lực về hệ số); official_scale, tot): "cao cấp A3.1; chính A2.1; hạng III A1"
- [123job, nhân viên khảo sát địa chất, địa hình (khu vực tư)](https://123job.vn/viec-lam/nhan-vien-khao-sat-dia-chat-dia-hinh-BDnB4xljDR) (2026-04-19 (hạn nộp); job_ads, yeu): "mức lương: 9 - 15 triệu đồng"
- [Joboko, kỹ sư địa chất, Hưng Nghiệp (TP.HCM)](https://vn.joboko.com/viec-lam-ky-su-dia-chat-xvi6594910) (2026-08-27 (hạn nộp); job_ads, yeu): "lương thoả thuận (tối thiểu 12tr)"

### ONET-19-3041.00 Nhà nghiên cứu khoa học xã hội — sửa số

Viện nghiên cứu xã hội và đại học công dùng thang nhà nước. REF WageIndicator 7,5–26,0tr cao hơn thang ở cấp đầu (cấp 3 13,7 so với 5,9tr) và cấp cuối (26,0 so với 15,7tr). Số mới là lương hệ số, chưa gồm phụ cấp, thu nhập đề tài, giảng dạy. Không có nguồn khu vực tư (nghiên cứu thị trường, NGO); bài Vietcetera về thu nhập nhà nghiên cứu không ghi năm nên không dùng.

| Cấp | Tên cấp                                                  | Đang dùng (tr) | Đề xuất (tr) | Cách                                                |
| --- | -------------------------------------------------------- | -------------- | ------------ | --------------------------------------------------- |
| 2   | Trợ lý nghiên cứu xã hội học (hạng IV)                   | 10.6           | 5.3          | Trợ lý nghiên cứu hạng IV, A0 bậc 1: 5,31tr         |
| 3   | Nghiên cứu viên xã hội học (hạng III)                    | 13.7           | 5.9          | Nghiên cứu viên hạng III, A1 bậc 1: 5,92tr          |
| 4   | Nghiên cứu viên xã hội học chủ trì đề tài cấp cơ sở      | 16.8           | 6.8          | A1 bậc 2: 6,76tr                                    |
| 5   | Nghiên cứu viên xã hội học chủ nhiệm đề tài cấp bộ, tỉnh | 19.8           | 7.6          | A1 bậc 3: 7,59tr                                    |
| 6   | Nghiên cứu viên chính xã hội học (hạng II)               | 22.9           | 11.1         | Nghiên cứu viên chính hạng II, A2.1 bậc 1: 11,13tr  |
| 7   | Nghiên cứu viên cao cấp xã hội học (hạng I)              | 26.0           | 15.7         | Nghiên cứu viên cao cấp hạng I, A3.1 bậc 1: 15,69tr |

Nguồn:

- [Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, Điều 5, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/276819-thong-tu-lien-tich-01-2016-ttlt-bkhcn-bnv) (2016-01-11 (còn hiệu lực về hệ số); official_scale, tot): "cao cấp A3.1; chính A2.1; hạng III A1"
- [LuatVietnam, Bảng lương 2026 và lương cơ sở 2,53tr](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "chỉ là lương cơ bản, chưa gồm phụ cấp"

### ONET-21-1094.00 Nhân viên y tế cộng đồng — sửa số

Số đang dùng (WageIndicator 5,5–8,7tr) khớp viên chức ở cấp 3–5 (lệch dưới 20%) nhưng quá cao ở cấp 1–2: nhân viên y tế thôn bản chỉ có khoản hỗ trợ 1,3–1,8tr/tháng (chính REF cũng ghi họ không có lương). Cần nhóm quyết định: dùng đúng số hỗ trợ (cấp 1–2 sẽ chạm sàn 30 xu) hay đổi tên cấp 1–2 sang việc có lương. Nếu là viên chức hạng IV (loại B) thì bậc 1 là 4,7tr. CareerLink chỉ có khoảng chung 5–20tr cho bệnh viện công; NĐ 168/2026 về cộng tác viên dân số chỉ thấy trong đoạn trích nên không dùng.

| Cấp | Tên cấp                                                            | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                                                                                  |
| --- | ------------------------------------------------------------------ | -------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Cộng tác viên dân số – y tế ở thôn, tổ dân phố                     | 5.5            | 1.3          | NĐ 192/2026: hỗ trợ hằng tháng nhân viên y tế thôn, tổ dân phố 0,5 × 2,53tr = 1,27tr; cộng tác viên dân số không có số riêng, lấy mức thấp. Là hỗ trợ bán thời gian, không phải lương |
| 2   | Nhân viên y tế thôn, bản (đã qua đào tạo từ 3 tháng)               | 6.3            | 1.8          | NĐ 192/2026: 0,7 × 2,53tr = 1,77tr cho thôn từ 350 hộ hoặc vùng khó khăn; người làm thường có nghề khác                                                                               |
| 3   | Viên chức y tế/dân số tại trạm y tế xã                             | 7.1            | 6.0          | Viên chức y tế công cộng hạng III (A1) bậc 1: 2,34 × 2,53 = 5,92tr; chưa gồm phụ cấp ưu đãi nghề, phụ cấp trực                                                                        |
| 4   | Cán bộ chuyên trách chương trình y tế cộng đồng/cán bộ dự án chính | 7.9            | 7.2          | A1 bậc 2–3 (4–8 năm): 6,76–7,59tr, lấy giữa; chưa gồm phụ cấp                                                                                                                         |
| 5   | Trưởng trạm y tế xã/điều phối dự án y tế cộng đồng                 | 8.7            | 8.0          | A1 bậc 3–4 (6–10 năm): 7,59–8,42tr; chưa gồm phụ cấp chức vụ trưởng trạm                                                                                                              |

Nguồn:

- [Tuổi Trẻ, Chính thức tăng phụ cấp đặc thù cho nhân viên y tế (NĐ 192/2026/NĐ-CP)](https://tuoitre.vn/chinh-thuc-tang-phu-cap-dac-thu-cho-nhan-vien-y-te-co-hieu-luc-tu-15-7-20260602142820722.htm) (2026-06-02; official_scale, vua): "0,7 lần cho thôn từ 350 hộ; 0,5 lần còn lại"
- [Văn bản hợp nhất 08/VBHN-BYT (TT 03/2022/TT-BYT), chức danh y tế công cộng, LuatVietnam](https://luatvietnam.vn/lao-dong/van-ban-hop-nhat-08-vbhn-byt-231833-d5.html) (2022; official_scale, vua): "hạng III áp dụng viên chức loại A1, hệ số 2,34 đến 4,98"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "hệ số từng bậc A1, lương cơ sở 2.530.000"

### ONET-25-4012.00 Chuyên viên bảo tàng — sửa số

Số đang dùng (WageIndicator 7,5–26tr) cao hơn thang nhà nước khoảng 40–45% ở mọi cấp. Tên cấp trong game đã gắn hạng di sản viên nên áp thang viên chức; chưa gồm phụ cấp ưu đãi nghề, trách nhiệm. Bảo tàng tư nhân không có nguồn. TT 15/2025/TT-BVHTTDL (hiệu lực 15/1/2026) sửa các thông tư ngành văn hoá; hệ số theo hạng của di sản chưa kiểm trên bản hợp nhất.

| Cấp | Tên cấp                                           | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                                   |
| --- | ------------------------------------------------- | -------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| 2   | Di sản viên (bậc 3, tương đương hạng III cũ)      | 10.6           | 5.9          | Di sản viên hạng III (A1), 0–3 năm là bậc 1: 2,34 × 2,53 = 5,92tr                                                                      |
| 3   | Di sản viên phụ trách sưu tập/trưng bày           | 13.7           | 7.2          | A1 bậc 2–3 (3–6 năm, giữ bậc 36 tháng): 6,76–7,59tr, lấy 7,2                                                                           |
| 4   | Di sản viên chính (bậc 4, tương đương hạng II cũ) | 16.8           | 10.5         | Di sản viên hạng II (A2.2, 4,00–6,38) bậc 1–2: 10,12–10,98tr                                                                           |
| 5   | Trưởng phòng nghiệp vụ bảo tàng                   | 19.8           | 11.0         | Trưởng phòng nghiệp vụ, giả định hạng II bậc 2: 4,34 × 2,53 = 10,98tr; chưa gồm phụ cấp chức vụ                                        |
| 6   | Di sản viên hạng I cũ (bậc 5), chuyên gia di sản  | 22.9           | 14.5         | Di sản viên hạng I (A3.2, 5,75–7,55) bậc 1: 5,75 × 2,53 = 14,55tr                                                                      |
| 7   | Giám đốc bảo tàng                                 | 26.0           | 15.5         | Giám đốc bảo tàng, giả định hạng I bậc 2; hệ số bậc 2 nội suy tuyến tính 6,11 (không đọc được bảng bậc A3.2); chưa gồm phụ cấp chức vụ |

Nguồn:

- [Thông tư 16/2021/TT-BVHTTDL (di sản văn hoá), Điều 9, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/401709-thong-tu-so-16-2021-tt-bvhttdl-ngay-22-12-2021-cua-bo-truong-bo-van-hoa-the-thao-va-du-lich-quy-dinh-ve-ma-so-tieu-chuan-chuc-danh-nghe-nghiep-va-xep-luong-vien-chuc-chuyen-nganh-di-san-van-hoa) (2021-12-22 (văn bản còn hiệu lực); official_scale, vua): "hạng I A3.2; hạng II A2.2; hạng III A1; hạng IV B"
- [LuatVietnam, Bảng lương viên chức 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương = hệ số × lương cơ sở; chưa gồm phụ cấp"
- [Thông tư 08/2013/TT-BNV (thời gian giữ bậc), caselaw.vn](https://caselaw.vn/van-ban-phap-luat/265725-thong-tu-08-2013-tt-bnv-huong-dan-thuc-hien-che-do-nang-bac-luong-thuong-xuyen-va-truoc-thoi-han-doi-voi-can-bo-cong-vien-chuc-va-nguoi-lao-dong-do-bo-truong-bo-noi-vu-ban-hanh) (2013-07-31 (sửa 2021); official_scale, vua): "ngạch từ cao đẳng trở lên giữ bậc 36 tháng"

### ONET-25-9031.00 Chuyên viên phát triển chương trình đào tạo — chưa rõ

Chỉ đọc được 1 tin có lương (Schola 10–12tr, trung tâm tiếng Anh, không nêu số năm) và 1 tin thương lượng; cấp 2 đang dùng (11,3tr) khớp tin này và tin IIG trong REF, nhưng không có nguồn cho cấp từ 2 năm trở lên. Glints (14–18tr, 1–3 năm) và Prep (15–25tr) chỉ thấy trong đoạn trích, trang 403, nên không dùng. Không có thang nhà nước riêng. Giữ số hiện tại.

Nguồn:

- [Tin Curriculum Developer, Schola (cổng việc làm ITC)](https://vieclam.itc.edu.vn/curriculum-developer-jxi5889411) (không ghi (tin đã hết hạn); job_ads, yeu): "lương 10 - 12 triệu"
- [Joboko, Learning Experience Designer, Vinacademy](https://vn.joboko.com/viec-lam-learning-experience-designer-xvi6607324) (2026-09-01 (hạn nộp); job_ads, yeu): "thu nhập thương lượng, tối thiểu 3 năm"

### ONET-27-1021.00 Nhà thiết kế sản phẩm công nghiệp — sửa số

Số đang dùng (trung bình nhóm nghề LFS 2024, 9,7–15,7tr) thấp hơn tin tuyển từ 1–2 năm trở lên (15–25tr; trên 5 năm 30tr). Chỉ 3 tin, 2 tin cùng một công ty, nên độ tin thấp. Cấp 5–7 chưa đề xuất số: chỉ có 1 tin Senior 30tr (trên 5 năm); khi áp, cấp 5–7 phải nâng theo (ít nhất trên 18tr) để giữ thứ tự cấp. JobsGO (403) và CareerViet (lương 'cạnh tranh') không dùng được.

| Cấp | Tên cấp                        | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                          |
| --- | ------------------------------ | -------------- | ------------ | --------------------------------------------------------------------------------------------- |
| 2   | Nhân viên thiết kế sản phẩm    | 10.7           | 11.0         | Tin Fresher Industrial Designer (Autonomous): 9–13tr, 0–1 năm; trung điểm 11, khớp số cũ 10,7 |
| 3   | Nhà thiết kế sản phẩm (Junior) | 11.7           | 15.0         | Tin Industrial Designer cùng công ty: 15–25tr, cần từ 1 năm; lấy cận dưới cho 1–2 năm         |
| 4   | Nhà thiết kế sản phẩm          | 12.7           | 18.0         | Ước lượng: giữa cận dưới 15 và trung điểm 20 của khoảng 15–25tr cho 2–4 năm                   |

Nguồn:

- [123job, Fresher Industrial Designer, Autonomous Inc.](https://123job.vn/viec-lam/fresher-industrial-designer-smart-office-productsp-yreJ4knGqz) (2026-04-21 (hạn nộp); job_ads, yeu): "9 - 13 triệu; 0-1 năm hoặc mới tốt nghiệp"
- [123job, Industrial Designer, Autonomous Inc.](https://123job.vn/viec-lam/industrial-designer-ai-smart-office-products-G9xY6z66rN) (2026-04-06 (hạn nộp); job_ads, yeu): "15-25 triệu; cần ít nhất 1 năm"
- [123job, Senior Product Designer, TaeYang Việt Nam (Đồng Nai)](https://123job.vn/viec-lam/senior-product-designer-3q27lV84DM) (2026-04-29 (hạn nộp); job_ads, yeu): "30 triệu; trên 5 năm kinh nghiệm"

### ONET-27-2011.00 Diễn viên — sửa số

Số đang dùng (WageIndicator 7,5–26tr) cao hơn thang viên chức 30–65% và lệch cả với báo: nghệ sĩ 24 năm ở nhà hát công khoảng 10tr tính cả phụ cấp (2024), diễn viên mới ra trường 3–4tr. Tên cấp trong game là hạng viên chức nên áp thang. Số đề xuất chưa gồm phụ cấp ưu đãi nghề (kịch nói 30%) và bồi dưỡng buổi diễn; nếu cộng 30% thì cấp 1 ≈6,5tr, cấp 5 ≈20,4tr. Diễn viên điện ảnh, truyền hình tư nhân nhận cát-xê theo vai, không có số tháng có nguồn.

| Cấp | Tên cấp                          | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                |
| --- | -------------------------------- | -------------- | ------------ | ----------------------------------------------------------------------------------- |
| 1   | Diễn viên hạng IV                | 7.5            | 5.0          | Diễn viên hạng IV (B, 1,86–4,06) bậc 1–2: 4,71–5,21tr; chưa gồm phụ cấp ưu đãi nghề |
| 2   | Diễn viên hạng III               | 12.1           | 6.3          | Hạng III (A1) bậc 1–2 (1–4 năm): 5,92–6,76tr                                        |
| 3   | Diễn viên đóng vai chính         | 16.8           | 7.2          | Diễn viên vai chính vẫn hạng III, bậc 2–3: 6,76–7,59tr                              |
| 4   | Diễn viên hạng II                | 21.4           | 10.5         | Hạng II (A2.2, 4,00–6,38) bậc 1–2: 10,12–10,98tr                                    |
| 5   | Diễn viên hạng I / Nghệ sĩ ưu tú | 26.0           | 15.7         | Hạng I (A3.1, 6,20–8,00) bậc 1: 6,2 × 2,53 = 15,69tr                                |

Nguồn:

- [Văn bản hợp nhất 7173/VBHN-BVHTTDL (TT 10/2022, sửa bởi TT 15/2025), Điều 13](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/7173-vbhn-bvhttdl.pdf) (2025-12-29; official_scale, tot): "diễn viên hạng I A3.1; II A2.2; III A1; IV B"
- [LuatVietnam, Bảng lương viên chức 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2,53tr từ 1/7/2026; hệ số từng bậc"
- [Đại biểu Nhân dân, thu nhập nghệ sĩ nhà hát công lập](https://daibieunhandan.vn/bai-cuoi-danh-gia-dung-vai-tro-co-dai-ngo-thoa-dang-10338712.html) (2024-06-06; news, vua): "hơn 10 triệu đồng/tháng sau 24 năm"
- [NĐ 261/2026/NĐ-CP phụ cấp ưu đãi nghề nghệ thuật biểu diễn (hethongphapluat.com)](https://hethongphapluat.com/nghi-dinh-261-2026-nd-cp-9181b570e243ff0fc789014c7e8f23bb.html) (hiệu lực 2026-07-01; official_scale, vua): "kịch nói: 30% đến 30/6/2027, 40% sau đó"

### ONET-27-2012.00 Đạo diễn, nhà sản xuất — chưa rõ

Hai nguồn lệch vì khác khu vực. Thang nhà nước (chưa gồm phụ cấp): hạng III bậc 1–2 5,9–6,8tr; hạng II bậc 1–3 11,1–12,9tr; hạng I bậc 1 15,7tr, thấp hơn số đang dùng khoảng 40–45%. CareerLink (không nguồn) cho đạo diễn có kinh nghiệm 20–30tr, khớp cấp cao đang dùng (19,8–26tr) nhưng không có số cho cấp 2–4. Không tìm được tin tuyển hay khảo sát cho đạo diễn, nhà sản xuất tư nhân. Cần nhóm quyết định cấp trong game đại diện khu vực nào (tên cấp 3, 5, 6 là hạng viên chức, cấp 7 là hãng phim).

Nguồn:

- [Văn bản hợp nhất 7173/VBHN-BVHTTDL, Điều 13 (đạo diễn nghệ thuật)](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/7173-vbhn-bvhttdl.pdf) (2025-12-29; official_scale, tot): "đạo diễn nghệ thuật hạng I A3.1; II A2.1; III A1"
- [CareerLink, Ngành sân khấu điện ảnh](https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/nganh-san-khau-dien-anh) (2025-08-25 (cập nhật 2026-04-13); career_guide, yeu): "đạo diễn có kinh nghiệm 20-30 triệu"

### ONET-27-2042.00 Ca sĩ, nhạc công — giữ, nâng chất lượng

Giữ, chất lượng vẫn yếu: CareerLink (không nguồn) cho ca sĩ phòng trà, sự kiện 1–3 năm 10–18tr, ca sĩ có tên tuổi 5+ năm 25tr trở lên; cấp 2–3 đang dùng (11,2 và 14,9tr) và cấp 5–6 nằm trong hoặc sát các khoảng này. Nhưng theo thang viên chức (ca sĩ, nhạc công xếp như diễn viên hạng IV/III/II, chưa gồm phụ cấp) chỉ khoảng 5,0 / 6,3 / 7,2 / 10,5tr, chỉ huy âm nhạc hạng II bậc 2 ≈12,0tr. Tên cấp trong game là hạng viên chức, nên cùng câu hỏi khu vực như diễn viên, đạo diễn.

Nguồn:

- [CareerLink, Ngành thanh nhạc (thu nhập theo kinh nghiệm)](https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/nganh-thanh-nhac-la-gi) (2026-03-06 (cập nhật 2026-05-28); career_guide, yeu): "ca sĩ phòng trà, sự kiện 1-3 năm: 10-18 triệu"
- [Văn bản hợp nhất 7173/VBHN-BVHTTDL, Điều 13](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/7173-vbhn-bvhttdl.pdf) (2025-12-29; official_scale, tot): "diễn viên hạng II A2.2; chỉ huy âm nhạc thuộc nhóm đạo diễn"

### ONET-27-2031.00 Diễn viên múa — sửa số

Số đang dùng (trung bình nhóm nghề LFS 2024, 9,7–15,7tr) cao hơn thang 50–90% ở cấp đầu. Số đề xuất chưa gồm phụ cấp ưu đãi nghề (múa dân gian, đương đại 30%, ballet 50%; tăng từ 1/7/2027). Múa tư nhân, thương mại không có nguồn đọc được.

| Cấp | Tên cấp                       | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                         |
| --- | ----------------------------- | -------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| 1   | Diễn viên múa hạng IV         | 9.7            | 5.0          | Diễn viên hạng IV (B) bậc 1–2 (0–2 năm): 4,71–5,21tr; báo 2024: diễn viên múa mới ra trường trung cấp chỉ hơn 3tr (hợp đồng) |
| 2   | Diễn viên múa hạng III        | 11.2           | 6.3          | Hạng III (A1) bậc 1–2 (2–5 năm): 5,92–6,76tr                                                                                 |
| 3   | Diễn viên múa chính (solist)  | 12.7           | 7.2          | Diễn viên múa chính, hạng III bậc 2–3 (4–8 năm): 6,76–7,59tr                                                                 |
| 4   | Diễn viên múa hạng II         | 14.2           | 10.5         | Hạng II (A2.2) bậc 1–2 (7–12 năm): 10,12–10,98tr                                                                             |
| 5   | Biên đạo múa / huấn luyện múa | 15.7           | 12.0         | Biên đạo, huấn luyện múa thuộc nhóm đạo diễn nghệ thuật; giả định hạng II (A2.1) bậc 2: 4,74 × 2,53 = 11,99tr                |

Nguồn:

- [Văn bản hợp nhất 7173/VBHN-BVHTTDL, Điều 1 và 13](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/7173-vbhn-bvhttdl.pdf) (2025-12-29; official_scale, tot): "biên đạo múa, huấn luyện múa thuộc nhóm đạo diễn nghệ thuật"
- [LuatVietnam, Bảng lương viên chức 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "hệ số từng bậc A1, A2.1, A2.2, B"
- [Đại biểu Nhân dân, thu nhập nghệ sĩ nhà hát công lập](https://daibieunhandan.vn/bai-cuoi-danh-gia-dung-vai-tro-co-dai-ngo-thoa-dang-10338712.html) (2024-06-06; news, vua): "diễn viên múa mới ra trường chỉ hơn 3 triệu"
- [NĐ 261/2026/NĐ-CP phụ cấp ưu đãi nghề (hethongphapluat.com)](https://hethongphapluat.com/nghi-dinh-261-2026-nd-cp-9181b570e243ff0fc789014c7e8f23bb.html) (hiệu lực 2026-07-01; official_scale, vua): "ballet 50%, múa dân gian, đương đại 30%"

### ONET-27-2021.00 Vận động viên, huấn luyện viên thể thao — sửa số

Số đang dùng là trung bình nhóm nghề LFS 2024. Cấp HLV: thang nhà nước khớp cấp 6–7 (11,5 so với 12,3; 15,7 so với 13,2, lệch dưới 20%) nhưng cấp 5 cũ (11,5tr) cao hơn thang 8,0tr khoảng 40%; đề xuất áp cả 3 cấp HLV theo thang cho nhất quán. Cấp 5 mới (8,0) sẽ thấp hơn VĐV kiện tướng cấp 4 (10,6): cần nhóm quyết định. Cấp VĐV 1–4 giữ số cũ: NĐ 349/2025 trả tiền công theo ngày tập trung (430 nghìn đội trẻ, 550 nghìn đội tuyển quốc gia); nếu 22–26 ngày/tháng (giả định, bài không ghi) thì 9,5–14,3tr, số cũ 8,1–10,6tr nằm trong hoặc sát dưới. Không có số cho đội tuyển tỉnh, năng khiếu.

| Cấp | Tên cấp                          | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                       |
| --- | -------------------------------- | -------------- | ------------ | ------------------------------------------------------------------------------------------ |
| 5   | Huấn luyện viên (hạng III)       | 11.5           | 8.0          | HLV hạng III (A1) bậc 3–4 (6–10 năm): 7,59–8,42tr; chưa gồm phụ cấp và tiền công tập trung |
| 6   | Huấn luyện viên chính (hạng II)  | 12.3           | 11.5         | HLV chính hạng II (A2.1) bậc 1–2: 11,13–11,99tr                                            |
| 7   | Huấn luyện viên cao cấp (hạng I) | 13.2           | 15.7         | HLV cao cấp hạng I (A3.1) bậc 1: 15,69tr                                                   |

Nguồn:

- [Thông tư 07/2022/TT-BVHTTDL (thể dục thể thao), Điều 9](https://sonoivu.ninhbinh.gov.vn/img/file/2022/Quy%204/tt07-166668762597116338552.pdf) (2022-10-25; official_scale, tot): "HLV cao cấp A3.1; HLV chính A2.1; HLV A1"
- [Báo Văn hoá, NĐ 349/2025 chế độ lương, thưởng VĐV, HLV](https://baovanhoa.vn/the-thao/chinh-phu-nang-che-do-luong-thuong-toan-dien-cho-vdv-hlv-tu-nam-2026-195346.html) (2026-01-06; news, vua): "tiền công tập luyện 430.000-1.100.000 đồng/ngày"
- [Tiền Phong, NĐ 349/2025 chế độ VĐV, HLV](https://tienphong.vn/post-1810563.html) (2026 (hiệu lực 2026-02-15); news, vua): "VĐV đội tuyển quốc gia 550.000 đồng/ngày"
- [LuatVietnam, Bảng lương viên chức 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "hệ số từng bậc × lương cơ sở 2,53tr"

### ONET-27-3023.00 Phóng viên, nhà báo — giữ, nâng chất lượng

Giữ, chất lượng vẫn yếu: CareerLink (không nguồn) đặt phóng viên 1–3 năm 10–18tr, 3–5 năm 18–30tr, khớp cấp 3–4 đang dùng (14,6; 17,8tr) trong ±20%; cấp 5–7 (21–27tr) thấp hơn khung quản lý 5–8 năm 30–50tr. Thang nhà nước (chưa gồm nhuận bút, thu nhập tăng thêm, phụ cấp) là sàn thấp hơn nhiều: hạng III bậc 1–2 5,9–6,8tr; hạng II bậc 1–3 11,1–12,9tr; hạng I bậc 1 15,7tr. CareerLink ghi nhuận bút, phụ cấp cộng thêm 30–50%. Tên cấp có hạng viên chức nên cùng câu hỏi khu vực.

Nguồn:

- [CareerLink, Mức lương ngành Báo chí](https://www.careerlink.vn/cam-nang-luong/muc-luong-nganh-bao-chi/) (2026-03-20; career_guide, yeu): "phóng viên 1-3 năm 10-18tr; 3-5 năm 18-30tr"
- [Thông tư 13/2022/TT-BTTTT, Điều 17, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/412963-thong-tu-so-13-2022-tt-btttt-ngay-26-08-2022-cua-bo-truong-bo-thong-tin-va-truyen-thong-quy-dinh-ma-so-tieu-chuan-chuc-danh-nghe-nghiep-va-xep-luong-doi-voi-vien-chuc-bien-tap-vien-phong-vien-bien-dich-vien-va-dao-dien-truyen-hinh-thuoc-chuyen-nganh-thong-tin-va-truyen-thong) (2022-08-26; official_scale, vua): "hạng I A3.1; II A2.1; III A1"

### ONET-27-4014.00 Kỹ thuật viên âm thanh, ánh sáng, phát sóng — giữ, nâng chất lượng

Giữ, nâng lên vừa (thêm 2 tin và 1 khung độc lập với tin 123job trong REF): cấp 2 (9,0tr, 1–3 năm) khớp 8–10tr và 8–12tr. Thang âm thanh viên viên chức (TT 30/2020/TT-BTTTT, đọc qua bài báo 2020; chưa gồm phụ cấp): hạng III bậc 1–2 ≈5,9–6,8tr, hạng II bậc 1–2 ≈10,1–11,0tr (khớp cấp 4), hạng I bậc 1 ≈14,5tr (cấp 5 là 12,0: −17%). Cấp 3 (10,0tr) cao hơn thang khoảng 40% nhưng nằm trong khung tin, CareerViet. NĐ 261/2026 cho kỹ thuật âm thanh, ánh sáng sân khấu công lập phụ cấp ưu đãi 20%.

Nguồn:

- [123job, AV Technician, Furama Resort Đà Nẵng](https://123job.vn/viec-lam/av-technician-nhan-vien-ky-thuat-am-thanh-BqP42j8Xqz) (2026-05-10 (hạn nộp); job_ads, yeu): "8 - 12 triệu; không yêu cầu kinh nghiệm"
- [123job, nhân viên kỹ thuật sự kiện, VNC Hà Nội](https://123job.vn/viec-lam/nhan-vien-ky-thuat-su-kien-nam-W9pXM6xM9p) (2026-03-16 (hạn nộp); job_ads, yeu): "8-10 triệu; 1-3 năm kinh nghiệm"
- [CareerViet, việc làm ngành sự kiện](https://careerviet.vn/viec-lam/event-k-vi.html) (2026-11; career_guide, yeu): "khoảng 8 đến 20 triệu VNĐ"

### ONET-29-2043.00 Nhân viên cấp cứu ngoại viện — sửa số

REF (CareerLink, số điều dưỡng) 6–15tr. Lương công lập có phụ cấp ưu đãi 60%: cấp 1 cao hơn số đang dùng (6,0tr) khoảng 58%, cấp 3–5 khớp trong ±10%. Đề xuất chủ yếu nâng cấp 1–2. Khác các nghề viên chức khác trong file, số này đã gồm phụ cấp ưu đãi nghề (vì nghề 115 gắn với phụ cấp 60% theo luật); chưa gồm phụ cấp trực, độc hại. Chưa xác nhận TTLT 26/2015 còn hiệu lực sau 3/2025. Chỉ áp cho 115 công lập; xe cấp cứu tư nhân không có nguồn. Đã tìm: CareerLink bài KTV 115 (không có số), tin tuyển 115 (không có tin ghi lương).

| Cấp | Tên cấp                                    | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                        |
| --- | ------------------------------------------ | -------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| 1   | Cấp cứu viên ngoại viện thực hành          | 6.0            | 9.5          | Điều dưỡng hạng III (A1) bậc 1: 2,34 × 2,53 = 5,92tr, cộng phụ cấp ưu đãi nghề 60% của nhóm cấp cứu 115 (×1,6) = 9,47tr     |
| 2   | Cấp cứu viên ngoại viện (có giấy phép)     | 8.2            | 10.1         | A1 trung bình bậc 1–2 (5,92 và 6,76tr) × 1,6; giả định nâng 1 bậc mỗi 3 năm                                                 |
| 3   | Cấp cứu viên chính / trưởng kíp xe cấp cứu | 10.5           | 11.5         | A1 trung bình bậc 2–3 (6,76 và 7,59tr) × 1,6                                                                                |
| 4   | Điều phối viên cấp cứu 115                 | 12.8           | 12.8         | A1 trung bình bậc 3–4 (7,59 và 8,42tr) × 1,6                                                                                |
| 5   | Trưởng trạm / đội cấp cứu ngoại viện       | 15.0           | 14.1         | A1 trung bình bậc 4–5 (8,42 và 9,26tr) × 1,6; chưa gồm phụ cấp chức vụ trưởng trạm (nếu xếp hạng II A2.1 bậc 1 thì ≈17,8tr) |

Nguồn:

- [Văn bản hợp nhất 10/VBHN-BYT (TTLT 26/2015, sửa bởi TT 03/2022), LuatVietnam](https://luatvietnam.vn/lao-dong/van-ban-hop-nhat-10-vbhn-byt-233099-d5.html) (2022-10-14; official_scale, tot): "hạng III loại A1 hệ số 2,34–4,98"
- [Nghị định 56/2011/NĐ-CP phụ cấp ưu đãi nghề y tế (caselaw.vn)](https://caselaw.vn/van-ban-phap-luat/117803-nghi-dinh-56-2011-nd-cp-quy-dinh-che-do-phu-cap-uu-dai-theo-nghe-doi-voi-cong-vien-chuc-cong-tac-tai-co-so-y-te-cong-lap) (2011-07-04 (còn hiệu lực, sửa bởi NĐ 05/2023); official_scale, vua): "nhóm cấp cứu và cấp cứu 115 hưởng mức 60%"
- [VOV, dự thảo nghị định phụ cấp ưu đãi mới](https://vov.vn/xa-hoi/muc-phu-cap-uu-dai-moi-co-du-thu-hut-y-bac-si-ve-tuyen-co-so-post1161797.vov) (2025-03-17; news, yeu): "dự thảo giữ nhóm cấp cứu 115 ở mức 60%"

### ONET-31-1121.00 Nhân viên chăm sóc tại nhà — giữ, nâng chất lượng

REF 6–15tr (cấp 2 = 9tr, cấp 3 = 12tr, cấp 4 = 15tr). 3 tin hộ gia đình tháng 11/2026 cho 10–12tr ở cấp đầu vào, cao hơn cấp 2 từ 11% (cận dưới) đến 22% (trung điểm): khớp biên, giữ; có thể nâng cấp 2 lên 10tr. Tin là hộ gia đình, chưa rõ ở lại hay không, không phải công ty dịch vụ. Tin điều dưỡng chăm sóc tại nhà 15–20tr của JobsGO chỉ thấy trong đoạn trích (trang 403) nên không dùng.

Nguồn:

- [Muaban.net, tin chăm người già (Gia Nghĩa, Đắk Nông)](https://muaban.net/viec-lam/nguoi-giup-viec-tap-vu-thi-xa-gia-nghia-dak-nong/minh-muon-tim-mot-nguoi-cham-cu-gia-co-tinh-than-trach-nhiem-va-it-vuo-id71013748) (2026-11-09; job_ads, vua): "10–12tr/tháng, không yêu cầu kinh nghiệm"
- [Muaban.net, giúp việc kiêm chăm bà cụ (Ba Đình, Hà Nội)](https://muaban.net/viec-lam/nguoi-giup-viec-tap-vu-quan-ba-dinh-ha-noi/tuyen-nguoi-giup-viec-cham-be-cham-nguoi-gia-id71119634) (2026-11-04; job_ads, yeu): "10–12tr/tháng, ghép giúp việc, chăm bé, chăm bà"
- [Muaban.net, tin 3 vị trí gồm chăm bà (Mỹ Tho)](https://muaban.net/viec-lam/nguoi-giup-viec-tap-vu-tp-my-tho-tien-giang/minh-muon-tim-mot-nguoi-cham-cu-gia-co-tinh-than-trach-nhiem-va-it-vuo-id71016970) (2026-11-11; job_ads, yeu): "10–12tr ghi cho giúp việc nhà"

### ONET-31-9092.00 Trợ lý y khoa — giữ, nâng chất lượng

REF WageIndicator (số mô hình). Tin tư nhân cho: đầu vào 9–12tr (trung điểm 10,5 so với cấp 2 là 8,9tr: +18%), 13–15tr (cấp 3 là 12,3: +10%), 15–20tr (cấp 4 là 15,6: +3%); cấp 5 (19tr) nằm trong cận trên các tin. Đều trong ±20% nên giữ, nâng chất lượng lên vừa. Nếu muốn bám tin hơn: cấp 2 → 10,5tr, cấp 3 → 13,5tr. Tin thiên lên (nhiều phòng khám nha, thẩm mỹ, có KPI tư vấn). Sàn công lập hạng IV 4,7–5,9tr (bậc 1) khớp cấp 1.

Nguồn:

- [123job, danh sách tin Trợ lý bác sĩ (19 tin đúng nghề, 10 có lương)](https://123job.vn/t/tro-ly-bac-si) (2026-11-19 (ngày đọc); job_ads, vua): "9–12, 13–15, 15–20, 10–30, 15 triệu"
- [123job, Trợ lý bác sĩ Bến Tre/Mỹ Tho (Bright Day)](https://123job.vn/viec-lam/tro-ly-bac-si-ben-tre-my-tho-cu-thu-nhap-upto-15-trieu-thang-Oq5MpJzKqp) (2026-01-08 (hạn nộp); job_ads, yeu): "15tr, gồm lương cứng, phụ cấp, KPI"
- [Văn bản hợp nhất 10/VBHN-BYT (sàn công lập)](https://luatvietnam.vn/lao-dong/van-ban-hop-nhat-10-vbhn-byt-233099-d5.html) (2022-10-14; official_scale, tot): "hạng IV loại B 1,86–4,06"

### ONET-33-2022.00 Kiểm lâm — sửa số

REF xếp cả thang vào A1 (suy luận). Văn bản: kiểm lâm viên trung cấp là loại B, kiểm lâm viên chính là A2.1. Nên cấp 1 thấp hơn số đang dùng 20%, cấp 4–6 cao hơn 12–17%; cấp 2–3 lệch dưới 15%. Chỉ gồm hệ số × lương cơ sở, chưa gồm phụ cấp ưu đãi, thâm niên, chức vụ, khu vực. Số bậc theo năm là giả định 3 năm/bậc. Chưa xác nhận TT 08/2022 còn nguyên hiệu lực.

| Cấp | Tên cấp                                      | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                |
| --- | -------------------------------------------- | -------------- | ------------ | --------------------------------------------------------------------------------------------------- |
| 1   | Kiểm lâm viên trung cấp                      | 5.9            | 4.7          | Kiểm lâm viên trung cấp, loại B bậc 1: 1,86 × 2,53 = 4,71tr                                         |
| 2   | Kiểm lâm viên, kiểm lâm địa bàn xã           | 7.3            | 6.3          | Kiểm lâm viên, loại A1, trung bình bậc 1–2 (5,92 và 6,76tr); giả định nâng 1 bậc mỗi 3 năm          |
| 3   | Đội trưởng đội kiểm lâm cơ động và PCCC rừng | 8.6            | 8.0          | Đội trưởng đội cơ động (5–10 năm): A1 trung bình bậc 3–4 (7,59 và 8,42tr); chưa gồm phụ cấp chức vụ |
| 4   | Kiểm lâm viên chính, hạt phó hạt kiểm lâm    | 9.9            | 11.6         | Kiểm lâm viên chính, loại A2.1, trung bình bậc 1–2 (11,13 và 11,99tr)                               |
| 5   | Hạt trưởng hạt kiểm lâm                      | 11.3           | 12.4         | Hạt trưởng: A2.1 trung bình bậc 2–3 (11,99 và 12,85tr); chưa gồm phụ cấp chức vụ                    |
| 6   | Chi cục trưởng chi cục kiểm lâm              | 12.6           | 14.1         | Chi cục trưởng (15+ năm): A2.1 trung bình bậc 4–5 (13,71 và 14,57tr); chưa gồm phụ cấp chức vụ      |

Nguồn:

- [Thông tư 08/2022/TT-BNNPTNT, LuatVietnam](https://luatvietnam.vn/can-bo/thong-tu-08-2022-tt-bnnptnt-227888-d1.html) (2022-08-11; official_scale, tot): "kiểm lâm viên chính A2.1; kiểm lâm viên A1; trung cấp B"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "hệ số từng bậc A2.1, A1, B; lương từ 01/7/2026"
- [Tạp chí Công Thương, lương cơ sở 2,53 triệu từ 01/7/2026](https://tapchicongthuong.vn/chinh-thuc-tang-luong-co-so-len-2-530-000-dong-thang-tu-01-7-2026-518417.htm) (2026-05-17; official_scale, vua): "lương cơ sở 2.530.000 đồng/tháng từ 01/7/2026"

### ONET-39-5012.00 Thợ làm tóc — sửa số

Số đang dùng là trung bình nhóm nghề LFS 2024. Cấp 2 chênh +18% (6,8 → 8,0), cấp 3–5 chênh +43% đến +80%, nên sửa. Thiên lệch lên: chỉ TP.HCM, Hà Nội; thu nhập gồm hoa hồng 10–15% và tip; tin hay ghi 'tới X'. TopCV, JobsGO, CareerViet không đọc được. Cấp 4–5 là ước lượng, độ tin yếu; nếu dùng cho cả nước nên hạ 10–20%.

| Cấp | Tên cấp                         | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                  |
| --- | ------------------------------- | -------------- | ------------ | ----------------------------------------------------------------------------------------------------- |
| 2   | Thợ phụ (assistant stylist)     | 6.8            | 8.0          | Trung vị cận dưới 9 tin thợ phụ, gội ở TP.HCM và Hà Nội (6–10tr)                                      |
| 3   | Thợ chính (stylist)             | 7.7            | 11.0         | Cận dưới các tin thợ chính: 12, 12–15 + hoa hồng, 11–20, 14, 10–15, 9–15; trung vị ≈11tr              |
| 4   | Stylist cao cấp (top stylist)   | 8.6            | 14.0         | Ước lượng: trung điểm tin thợ chính 10–20 và 12–15; không có tin riêng cho 3–6 năm                    |
| 5   | Quản lý salon/giám đốc sáng tạo | 9.5            | 17.0         | Ước lượng: chỉ có tin stylist cao cấp 18–40tr (Hà Nội), lấy dưới cận dưới; không có tin quản lý salon |

Nguồn:

- [Muaban.net, việc làm cắt tóc, gội đầu, làm móng TP.HCM (14 tin có lương)](https://muaban.net/viec-lam/cat-toc-goi-dau-lam-mong-ho-chi-minh) (2026-11-19 (ngày đọc); job_ads, vua): "thợ phụ 6–7, 7,5–12; thợ chính 12–15, 11–20"
- [Muaban.net, việc làm cắt tóc, gội đầu, làm móng Hà Nội (9 tin có lương)](https://muaban.net/viec-lam/cat-toc-goi-dau-lam-mong-ha-noi) (2026-11-19 (ngày đọc); job_ads, vua): "stylist cao cấp 18–40tr; 11–20tr; từ 14tr"
- [Muaban.net, tin thợ tóc TP Thủ Đức](https://muaban.net/viec-lam/cat-toc-goi-dau-lam-mong-quan-thu-duc-ho-chi-minh/tuyen-tho-nail-quan-2-thu-nhap-9-15trieu-id71055680) (2026-11-12; job_ads, yeu): "thợ cắt tóc nam 9–18tr"

### ONET-39-5092.00 Thợ làm móng — sửa số

Số đang dùng là trung bình nhóm nghề LFS 2024 (6,8 / 7,7 / 9,5). Cấp 2 chênh +10% (vẫn khớp), cấp 3 +30%, cấp 5 +26%. Lương nail gồm lương cứng + hoa hồng + tip; tip không tính vào số này. Bảng tham khảo của Muaban không nêu nguồn nên coi yếu. Chỉ TP.HCM. Cấp 4 là cấp đào tạo, bỏ qua.

| Cấp | Tên cấp               | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                             |
| --- | --------------------- | -------------- | ------------ | ---------------------------------------------------------------------------------------------------------------- |
| 2   | Thợ nail              | 6.8            | 7.5          | Tin nail 11/2026: Bình Tân 7–9 và 6–10, Quận 1 8–10, Quận 7 thợ phụ 6–7 (+10% bill, tip); trung điểm ≈8, lấy 7,5 |
| 3   | Thợ nail chính        | 7.7            | 10.0         | Quận 7 thợ chính 8–10 + 10% bill + tip; bảng tham khảo Muaban 'kinh nghiệm 1–3 năm 10–15tr'; lấy 10              |
| 5   | Chủ/quản lý tiệm nail | 9.5            | 12.0         | Ước lượng, yếu: không có tin chủ/quản lý tiệm; theo tin Thủ Đức 12–15tr                                          |

Nguồn:

- [Muaban.net, tin nail Bình Tân (3 tin)](https://muaban.net/viec-lam/cat-toc-goi-dau-lam-mong-quan-binh-tan-ho-chi-minh/tuyen-tho-nail-luong-7-10-trieu-hoac-an-chia-5-5-id71053944) (2026-11-17; job_ads, vua): "KTV nail 7–9tr; thợ nail box 6–10tr"
- [Muaban.net, thợ làm nails và bảng tham khảo](https://muaban.net/viec-lam/tho-lam-nails) (2026-11-19 (ngày đọc); job_ads, yeu): "mới 7–10, kinh nghiệm 1–3 năm 10–15"
- [Muaban.net, thợ nail Quận 7](https://muaban.net/viec-lam/tho-lam-nails-quan-7-ho-chi-minh) (2026-11; career_guide, yeu): "có bằng/kinh nghiệm 9–12tr; học việc 5–9tr"
- [123job, tuyển thợ nail (Quận 7)](https://123job.vn/viec-lam/tuyen-tho-nail-4q3LNEw8D2) (2026-02-16 (hạn nộp); job_ads, vua): "thợ chính 8–10tr, thợ phụ 6–7tr, +10% bill"
- [Muaban.net, tin nail TP Thủ Đức](https://muaban.net/viec-lam/cat-toc-goi-dau-lam-mong-quan-thu-duc-ho-chi-minh/tuyen-tho-nail-quan-2-thu-nhap-9-15trieu-id71055680) (2026-11-01; job_ads, yeu): "thợ nail/gội 12–15tr"

### ONET-39-4031.00 Nhân viên dịch vụ tang lễ — chưa rõ

Chỉ có 1 tin có lương đúng việc: 13–17tr, nhà tang lễ tư nhân lớn ở TP.HCM, ưu tiên kinh nghiệm dịch vụ hoặc y tế. Cao hơn nhiều số nhóm nghề đang dùng (5,8–9,5tr) nhưng 1 tin không đủ để sửa. Đã tìm: Muaban (tin ráp rạp, tài xế tang lễ ghi thoả thuận), TopCV (chỉ tin kinh doanh nghĩa trang, thoả thuận), VietnamNet 2025 (không có số). Hướng: nếu cần đổi, nâng cấp điều phối, quản lý trước.

Nguồn:

- [123job, nhân viên hỗ trợ vận hành tang lễ (TP.HCM)](https://123job.vn/viec-lam/nhan-vien-ho-tro-van-hanh-tang-le-LDlWRZ1Vq6) (2026-02-28 (hạn nộp); job_ads, yeu): "13–17tr/tháng, làm ca"

### ONET-41-9012.00 Người mẫu — chưa rõ

Thu nhập người mẫu theo show hoặc giờ, không có lương tháng ổn định. Tin mẫu ảnh, livestream thương mại cho 6–11tr (lương cứng + hoa hồng) đến 10–40tr: khung quá rộng, khớp thô với số nhóm nghề ở cấp 2–3 nhưng không kiểm được theo năm kinh nghiệm. Số cát-xê catwalk tìm được đều trước 2022 nên bỏ. Nên giữ số cũ, ghi rõ là ước lượng.

Nguồn:

- [123job, nhân viên mẫu ảnh và mẫu video TikTok](https://123job.vn/viec-lam/nhan-vien-mau-anh-va-mau-video-tiktok-KqLaBY87D1) (2026-10-12 (hạn nộp); job_ads, yeu): "lương cơ bản khoảng 5,3tr cộng hoa hồng 1–6tr"
- [Joboko, cộng tác viên model quay video (TP.HCM)](https://vn.joboko.com/viec-lam-cong-tac-vien-model-quay-video-xvi6600943) (2026-08-27 (hạn nộp); job_ads, yeu): "cát-xê 1–2tr/buổi"
- [123job, người mẫu ảnh và livestream thời trang (Hà Nội)](https://123job.vn/viec-lam/nguoi-mau-anh-va-livestream-thoi-trang-JD60YVp7rn) (2026-05-26 (hạn nộp); job_ads, yeu): "thu nhập 10–40tr/tháng gồm lương cứng, livestream, thưởng"
- [VnExpress, Nghề làm mẫu trên livestream](https://vnexpress.net/nghe-lam-mau-tren-livestream-4674219.html) (2023-11-08; news, yeu): "mẫu livestream 500.000–700.000 đồng/giờ"

### ONET-45-2093.00 Lao động chăn nuôi và nuôi trồng thuỷ sản — sửa số

Số đang dùng (REF 5,4tr, cấp 2 là 5,0tr) là trung bình cả ngành nông, lâm, thuỷ sản, gồm hộ tự làm, nên thấp hơn nhiều so với lương công nhân trang trại của doanh nghiệp (6–10tr, chưa tính bao ăn ở). Lệch trên 40% nên sửa. Nguồn là tin tuyển của 4–5 doanh nghiệp, ngày là hạn nộp; thuỷ sản chỉ có 1 tin (tôm), tin này ghi đầu trang 10–12tr, thân tin 8–10tr. Cục Thống kê chỉ có số theo ngành, không có số riêng chăn nuôi. Cấp 4–5 là ước lượng.

| Cấp | Tên cấp                                        | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                             |
| --- | ---------------------------------------------- | -------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Lao động phổ thông trang trại                  | 4.3            | 7.0          | CJ Vina Agri tuyển công nhân nuôi heo không cần kinh nghiệm 6–8,5tr (trung điểm 7,25), bao ăn ở; làm tròn xuống 7,0              |
| 2   | Công nhân chăn nuôi/nuôi trồng thủy sản        | 5.0            | 9.0          | Japfa Hải Dương 0–1 năm kinh nghiệm 8–10tr, bao ăn ở (trung điểm 9,0); CP kỹ thuật viên trại tôm lương cơ bản 8–10tr             |
| 3   | Công nhân kỹ thuật chăn nuôi, thủy sản bậc 2–3 | 5.7            | 13.0         | Ecolar Đồng Nai, nhân viên chăn nuôi heo 3–5 năm, 12–14tr (trung điểm 13)                                                        |
| 4   | Tổ trưởng/trưởng trại                          | 6.3            | 16.0         | Ước lượng: không có tin trưởng trại; đặt giữa Ecolar (trần 14tr) và tin kỹ thuật trang trại heo 20tr ưu tiên kinh nghiệm quản lý |
| 5   | Quản lý trại/chủ trang trại                    | 7.0            | 20.0         | Ước lượng: tin kỹ thuật trang trại heo 20tr, ưu tiên kinh nghiệm quản lý trại; chủ trang trại tự kinh doanh không có nguồn lương |

Nguồn:

- [123job, CJ Vina Agri tuyển 20 công nhân nuôi heo](https://123job.vn/viec-lam/tuyen-20-cong-nhan-nuoi-heo-co-ho-tro-xe-yDNQZOk0qz) (2025-11-25 (hạn nộp); job_ads, vua): "6–8,5 triệu, không yêu cầu kinh nghiệm, bao ăn ở"
- [Joboko, Japfa Comfeed công nhân chăn nuôi trại heo Hải Dương](https://vn.joboko.com/viec-lam-hai-duong-cong-nhan-chan-nuoi-trai-heo-xvi6223124?amp=1) (2026-09-18 (hạn nộp); job_ads, vua): "8–10 triệu, 0–1 năm kinh nghiệm"
- [123job, Ecolar nhân viên chăn nuôi heo Đồng Nai](https://123job.vn/viec-lam/tuyen-nhan-vien-chan-nuoi-heo-tai-dong-nai-5qmEdWP4q8) (2026-10-11 (hạn nộp); job_ads, vua): "12–14 triệu, kinh nghiệm 3–5 năm"
- [123job, Việt Thắng kỹ thuật trang trại heo](https://123job.vn/viec-lam/ky-thuat-trang-trai-heo-LqkERK0k93) (2026-02-05 (hạn nộp); job_ads, yeu): "20 triệu, ưu tiên kinh nghiệm quản lý trại"
- [123job, CP kỹ thuật viên nuôi tôm Kiên Giang](https://123job.vn/viec-lam/ky-thuat-vien-nuoi-tom-duong-hoa-kien-giang-G9xYyd77rN) (2026-02-07 (hạn nộp); job_ads, yeu): "lương cơ bản 8–10 triệu, bao ăn ở tại trại"

### ONET-45-3031.00 Ngư dân, người đánh bắt thuỷ sản — sửa số

REF 5,4tr là trung bình cả ngành nông, lâm, thuỷ sản. Báo 2026 cho 7–10tr/tháng theo chức danh, lệch hơn 40% so với cấp 2 (4,9) và cấp 4 (5,9), nên sửa. Số theo chuyến (8tr/chuyến ở Phú Yên, 400–500 nghìn/ngày ở Hà Tĩnh) không quy ra tháng được vì bài không ghi số chuyến. Bỏ VnBusiness 2/2023 (quá cũ) và số Quảng Trị chỉ thấy trong đoạn trích tìm kiếm. Thu nhập ngư dân theo chia sản lượng và giá dầu, biến động mạnh. Cấp 3, 5, 6 là ước lượng.

| Cấp | Tên cấp                                    | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                   |
| --- | ------------------------------------------ | -------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| 2   | Thuyền viên tàu cá                         | 4.9            | 7.0          | Bạn thuyền khoảng 7tr/tháng (Nhà Đầu Tư, 3/2026); khớp mức bình quân lao động đi biển 9,2tr ở TP.HCM (gồm cả tài công) |
| 3   | Máy trưởng tàu cá (có chứng chỉ)           | 5.4            | 8.5          | Ước lượng: máy trưởng không có số riêng; nội suy giữa bạn thuyền 7tr và tài công 10tr                                  |
| 4   | Thuyền trưởng tàu cá hạng III              | 5.9            | 10.0         | Tài công (thuyền trưởng) khoảng 10tr/tháng, cùng bài Nhà Đầu Tư                                                        |
| 5   | Thuyền trưởng tàu cá hạng I–II             | 6.5            | 11.0         | Ước lượng: không có nguồn cho thuyền trưởng tàu lớn xa bờ; cộng 1tr trên mức tài công                                  |
| 6   | Chủ tàu/tổ trưởng tổ đội khai thác hải sản | 7.0            | 12.0         | Ước lượng, yếu: bài chỉ ghi doanh thu và lãi cả tàu, không có thu nhập cá nhân chủ tàu                                 |

Nguồn:

- [Nhà Đầu Tư, Ngành thuỷ sản gồng mình trước bão nhiên liệu](https://nhadautu.vn/nganh-thuy-san-gong-minh-truoc-bao-nhien-lieu-d103831.html) (2026-03-30; news, vua): "tài công khoảng 10 triệu, bạn thuyền khoảng 7 triệu"
- [SGGP, Chủ tàu cá đỏ mắt tìm bạn đi biển](https://www.sggp.org.vn/chu-tau-ca-do-mat-tim-ban-di-bien-post833344.html) (2026-01-25; news, yeu): "bình quân lao động đi biển khoảng 9,2 triệu đồng"
- [Cổng thông tin Hà Tĩnh, 6 tháng ngư dân Hà Tĩnh thu hơn 1.200 tỷ](https://hatinh.gov.vn/vi/page/du-lich/bai-viet/6-thang-ngu-dan-ha-tinh-thu-hon-1200-ty-dong-tu-bien) (2026-07-22; news, yeu): "thuyền viên khoảng 400–500 nghìn đồng/ngày"
- [Tuổi Trẻ, Thanh niên vào khu công nghiệp, tàu xa bờ phải nằm bờ](https://tuoitre.vn/thanh-nien-vao-khu-cong-nghiep-tau-xa-bo-phai-nam-bo-20250313013531336.htm) (2025-03-13; news, yeu): "mỗi thuyền viên nhận 8 triệu cho một chuyến"

### ONET-45-4011.00 Công nhân lâm nghiệp — sửa số

REF 5,4tr là số cả ngành nông, lâm, thuỷ sản. Hai công ty lâm nghiệp nhà nước tự công bố bình quân 12,5–14tr (cả công ty, không tách công nhân); 1 tin tuyển 15–20tr cho việc nặng ở lán trại. Cùng chiều cao hơn REF hơn 2 lần nên sửa, nhưng dữ liệu yếu: không có số riêng công nhân trồng rừng. Bước sau nên tìm quyết định đơn giá ngày công lâm sinh của một tỉnh (đã thử Đắk Lắk, trang lỗi 404). Cấp 1, 2, 5 là ước lượng.

| Cấp | Tên cấp                                      | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                                                    |
| --- | -------------------------------------------- | -------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Lao động trồng rừng thời vụ                  | 4.3            | 8.0          | Ước lượng, yếu: không có nguồn cho lao động thời vụ; đặt dưới cấp 2                                                                                     |
| 2   | Công nhân lâm nghiệp                         | 5.0            | 10.0         | Ước lượng, yếu: bình quân hai công ty lâm nghiệp nhà nước 12,5–14tr gồm cả quản lý, nên đặt công nhân thấp hơn khoảng 75–80% (tỷ lệ này không có nguồn) |
| 3   | Công nhân lâm nghiệp bậc 2–3                 | 5.7            | 12.0         | Gần mức bình quân Công ty Lâm nghiệp Đô Lương 12,5tr                                                                                                    |
| 4   | Tổ trưởng/đội trưởng đội sản xuất lâm nghiệp | 6.3            | 14.0         | Mức bình quân Công ty TNHH MTV Lâm nghiệp Bình Thuận năm 2025 (14tr)                                                                                    |
| 5   | Trưởng trạm/quản đốc lâm trường              | 7.0            | 16.0         | Ước lượng: quản đốc/trưởng trạm không có nguồn riêng, đặt trên mức bình quân công ty                                                                    |

Nguồn:

- [Báo Lâm Đồng, Công ty TNHH MTV Lâm nghiệp Bình Thuận tự giữ rừng](https://baolamdong.vn/cong-ty-tnhh-mtv-lam-nghiep-binh-thuan-tu-giu-rung-den-nang-tam-gia-tri-go-423155.html) (2026-02-10; news, vua): "thu nhập bình quân đạt khoảng 14 triệu đồng/người/tháng"
- [Nông nghiệp và Môi trường, Nghệ An phát triển giá trị rừng trồng](https://nongnghiepmoitruong.vn/nghe-an-tap-trung-phat-trien-gia-tri-rung-trong-d790840.html) (2025-12-23; news, yeu): "lương bình quân hơn 12,5 triệu đồng/người/tháng"
- [123job, HTX Định Quán tuyển công nhân khai thác lâm nghiệp](https://123job.vn/viec-lam/cong-nhan-khai-thac-g9d1Qx64rk) (2026-05-25 (hạn nộp); job_ads, yeu): "15–20 triệu, không yêu cầu kinh nghiệm"

### ONET-47-2073.00 Người vận hành máy thi công — giữ, nâng chất lượng

REF JobsGO trung bình 13,3tr (khoảng 11–16tr). Đơn giá nhân công Sở Xây dựng Thái Nguyên (nhóm vận hành máy, vùng II, nhân 26 công/tháng, chưa gồm bảo hiểm): bậc 3/7 ≈7,0tr, 4/7 ≈8,3tr, 5/7 ≈9,8tr, 6/7 ≈11,6tr, 7/7 ≈13,6tr; đây là đơn giá dự toán, thường thấp hơn thị trường. Tin 123job: khoảng 11 tin lái máy có lương, cận dưới thường 10–15tr, trung điểm phổ biến 17–20tr. REF nằm giữa thang dự toán và tin tuyển, cận dưới tin tuyển khớp cấp 1–2. Giữ, nâng chất lượng từ yếu lên vừa. Lưu ý cấp 3–5 (13,5–16tr) có thể thấp so với tin tuyển miền Bắc (15–30tr, có thể gồm ăn ở, tăng ca).

Nguồn:

- [Sở Xây dựng Thái Nguyên, QĐ 527/QĐ-SXD công bố đơn giá nhân công xây dựng 2025](https://storage-vnportal.vnpt.vn/gov-tnn/10286/FileVanBanChiDao/QĐ Công bố đơn giá NCXD năm 2025.signed.signed.signed.signed.signed.pdf) (2025-12-31; official_scale, vua): "bậc 4,0/7 nhóm vận hành máy: 319.145 đồng/ngày vùng II"
- [123job, trang liệt kê công nhân lái máy xúc (29 tin, 21 có lương)](https://123job.vn/t/cong-nhan-lai-may-xuc) (2026-11-19 (ngày đọc); job_ads, vua): "Thạch Cao Đình Vũ 20tr; Comacpro 15–30tr"
- [24hMoney, Công nhân xây dựng đắt việc lương triệu đồng mỗi ngày](https://24hmoney.vn/news/cong-nhan-xay-dung-dat-viec-luong-trieu-dong-moi-ngay-c2a2835163.html) (2026-09-22; news, yeu): "vận hành cọc khoan nhồi 35–40 triệu"

### ONET-49-3042.00 Thợ sửa máy công trình, máy nông nghiệp — sửa số

Số đang dùng (cấp 2 là 7,4 đến cấp 6 là 10,7tr, trung bình nhóm thợ LFS 2024) thấp hơn cả 3 tin đọc được: mới vào 7–10tr, có nghề 12–25tr, trên 2 năm 15–35tr. Không có khảo sát hay thống kê riêng; thang Sở Xây dựng chỉ có thợ xây và vận hành máy. Chỉ 3 tin, không tin nào là máy nông nghiệp; sửa nhưng chất lượng yếu. Cấp 3, 5, 6 là ước lượng.

| Cấp | Tên cấp                                               | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                 |
| --- | ----------------------------------------------------- | -------------- | ------------ | ---------------------------------------------------------------------------------------------------- |
| 2   | Thợ sửa máy công trình, máy nông nghiệp bậc 1         | 7.4            | 10.0         | Tin D.T.H Hà Nội không cần kinh nghiệm 7–10tr; TCE nhận trung cấp hoặc mới ra trường 12–25tr; lấy 10 |
| 3   | Thợ sửa máy công trình, máy nông nghiệp bậc 2         | 8.2            | 12.5         | Ước lượng: quanh cận dưới 12tr của TCE                                                               |
| 4   | Thợ sửa máy công trình, máy nông nghiệp bậc 3         | 9.0            | 15.0         | LICOGI 18.3 sửa ô tô – máy công trình, trên 2 năm, 15–35tr (cận dưới 15)                             |
| 5   | Thợ cả sửa máy công trình, máy nông nghiệp bậc 4      | 9.8            | 17.5         | Ước lượng thận trọng giữa cận dưới và trung điểm tin LICOGI/TCE, vì tin có thể gồm tăng ca           |
| 6   | Tổ trưởng xưởng sửa chữa/giám sát dịch vụ hiện trường | 10.7           | 20.0         | Ước lượng: tổ trưởng/giám sát không có tin riêng; bám nửa dưới khoảng 15–35tr của LICOGI             |

Nguồn:

- [123job, LICOGI 18.3 thợ sửa chữa ô tô – máy công trình](https://123job.vn/viec-lam/tho-sua-chua-o-to-may-cong-trinh-4q3LPXEYD2) (2026-03-03 (hạn nộp); job_ads, yeu): "15–35 triệu, kinh nghiệm trên 2 năm"
- [Joboko, Công ty TCE thợ sửa chữa máy công trình](https://vn.joboko.com/viec-lam-tho-sua-chua-may-cong-trinh-xvi6602325?amp=1) (2026-09-30 (hạn nộp); job_ads, yeu): "12–25 triệu, nhận trung cấp hoặc có kinh nghiệm"
- [123job, D.T.H thợ sửa chữa máy công trình Bắc Từ Liêm](https://123job.vn/viec-lam/tho-sua-chua-may-cong-trinh-LqkERgzG93) (2025-12-11 (hạn nộp); job_ads, yeu): "7–10 triệu theo năng lực"

### ONET-49-9051.00 Công nhân đường dây và trạm điện — chưa rõ

Không tìm được nguồn riêng cho công nhân quản lý vận hành đường dây, trạm. Đã tìm: tin EVN SPC Lâm Đồng và Điện lực Thái Nguyên 2026 (không ghi lương), báo EVNNPC (không có số), tin xây lắp điện (chỉ tuyển kỹ sư). Bình quân công ty mẹ EVN 2025 ≈39,9tr/tháng là khối văn phòng, không dùng được. Không nguồn nào mâu thuẫn rõ với 9,8–16tr đang dùng; tin vận hành nhà máy điện (9–16tr, xem ONET-51-8013.00) là tham chiếu gần nhất. Gợi ý: tìm tin có lương của công ty xây lắp điện, điện lực tỉnh.

Nguồn:

- [Tiền Phong, Lương bình quân nhân viên EVN gần 40 triệu đồng/tháng](https://tienphong.vn/luong-binh-quan-nhan-vien-evn-gan-40-trieu-dongthang-post1855472.tpo) (2026-06-29; news, yeu): "3.593 lao động bình quân công ty mẹ"

### ONET-49-9052.00 Kỹ thuật viên lắp đặt viễn thông — sửa số

Số đang dùng (trung bình nhóm thợ LFS 2024; cấp 2 là 7,6tr, cấp 3 là 8,6tr) thấp rõ so với mức tuyển cho cả người chưa có kinh nghiệm (10–15tr). Nguồn gần như chỉ là FPT Telecom nên thiên về một doanh nghiệp; VNPT/Viettel không có tin đọc được (JobsGO trả 403, VNPT Tây Ninh không ghi lương). Lương gồm cơ bản cộng khoán/thưởng. Cấp 4–5 là ước lượng.

| Cấp | Tên cấp                                         | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                                                    |
| --- | ----------------------------------------------- | -------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2   | Nhân viên kỹ thuật lắp đặt thuê bao             | 7.6            | 11.5         | FPT Telecom kỹ thuật viên lắp đặt, bảo trì không yêu cầu kinh nghiệm: 10–15tr là khoảng phổ biến nhất (khoảng 14 tin); lấy nửa dưới vì chưa tính thưởng |
| 3   | Kỹ thuật viên bảo trì hạ tầng mạng ngoại vi     | 8.6            | 13.5         | Giữa trung điểm 10–15 (12,5) và 12–20 'sau đào tạo' (16) của FPT; ước lượng theo năm kinh nghiệm                                                        |
| 4   | Tổ trưởng kỹ thuật địa bàn                      | 9.6            | 15.5         | Ước lượng: tổ trưởng kỹ thuật không có tin riêng; đặt ở phần trên khoảng 10–18 và 12–20                                                                 |
| 5   | Trưởng đội/trung tâm hạ tầng viễn thông khu vực | 10.7           | 18.0         | Ước lượng, yếu: trưởng đội không có tin riêng; bám cận trên 18tr của khoảng phổ biến                                                                    |

Nguồn:

- [123job, trang liệt kê kỹ thuật viên viễn thông (30 tin, 25 có lương)](https://123job.vn/t/ky-thuat-vien-vien-thong) (2026-11-19 (ngày đọc); job_ads, vua): "FPT Telecom nhiều tỉnh: 10–15tr; Fixnet 9tr"
- [123job, FPT Telecom kỹ thuật viên Hà Nội](https://123job.vn/viec-lam/ky-thuat-vien-5qmEnL33q8) (2026-05-07 (hạn nộp); job_ads, vua): "12–20 triệu sau đào tạo"
- [123job, FPT Telecom Quảng Ngãi kỹ thuật triển khai và bảo trì](https://123job.vn/viec-lam/nhan-vien-ky-thuat-trien-khai-va-bao-tri-BDnBPvMbDR) (2025-10-31 (hạn nộp); job_ads, vua): "10–15 triệu, kèm thưởng quý/năm"

### ONET-51-8013.00 Vận hành nhà máy điện — giữ, nâng chất lượng

REF 12,3tr (trung bình ngành điện; cấp 2 là 11,4, cấp 3 là 12,9, cấp 5 là 16,0). Tin 123job (18 tin vận hành nhà máy điện, 11 có lương): vận hành viên 7–10, 8–13, 8–13, 9–12, 12–16, 12–20, 20tr; Vĩnh Tân 4 (EVN) 10tr; trưởng ca 14–18, 17–22, 18–22tr. Trung vị trung điểm vận hành viên ≈10,5tr (lệch dưới 20% so với cấp 2–3), trưởng ca ≈16–20tr (cấp 5). Khớp ±20%; mẫu chủ yếu thuỷ điện, điện gió, mặt trời tư nhân. Bình quân Nhiệt điện Nhơn Trạch 2 ≈20tr (gồm quản lý) cho thấy trần cao hơn. Giữ, nâng chất lượng lên vừa.

Nguồn:

- [123job, trang liệt kê vận hành nhà máy điện](https://123job.vn/t/van-hanh-nha-may-dien) (2026-11-19 (ngày đọc); job_ads, vua): "Vĩnh Tân 4 công nhân vận hành 10tr; trưởng ca 18–22tr"
- [24hMoney, Doanh nghiệp ngành điện lãi khủng, thu nhập nhân viên tăng mạnh](https://24hmoney.vn/news/doanh-nghiep-nganh-dien-lai-khung-thu-nhap-nhan-vien-tang-manh-c1a2725065.html) (2026-01-20; news, yeu): "NT2 khoảng 20 triệu/người/tháng năm 2025"

### ONET-51-8091.00 Vận hành nhà máy hoá chất, lọc dầu, khí — chưa rõ

Không tìm được tin tuyển hay thống kê riêng cho vận hành viên. Đã tìm: VietnamWorks/Joboko tin Field Operator NSRP (thương lượng, trang không đọc được), Manpower (thoả thuận), BSR và Hoá chất Đức Giang (không có số). Số duy nhất: Đạm Phú Mỹ bình quân 32,5tr/người/tháng cả nhiệm kỳ 2020–2025, là số toàn công ty, gấp 3 số đang dùng; chỉ cho thấy dầu khí nhà nước trả cao. Số đang dùng 7,0–11,3tr có vẻ thấp, nên kiểm lại, nhưng chưa đủ nguồn để sửa.

Nguồn:

- [Tạp chí Công Thương, Đại hội Đảng bộ PVFCCo-Phú Mỹ lần thứ V](https://tapchicongthuong.vn/dai-hoi-dang-bo-pvfcco-phu-my-lan-thu-v--chuong-phat-trien-moi--vuon-tam-quoc-te-141450.htm) (2025-06-07; news, yeu): "thu nhập bình quân đạt 32,5 triệu đồng/người/tháng"

### ONET-51-9071.00 Thợ kim hoàn — sửa số

Số đang dùng (trung bình nhóm thợ LFS 2024, 7,4–10,7tr) thấp hơn mặt bằng tin tuyển: 11 tin có lương từ 5–8tr (Tiền Giang) đến 15–20tr (Hà Nội), trung vị trung điểm ≈12tr. Không có thống kê hay khảo sát riêng. Cấp 4, 6 là ước lượng theo khung tin.

| Cấp | Tên cấp               | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                        |
| --- | --------------------- | -------------- | ------------ | ------------------------------------------------------------------------------------------- |
| 2   | Thợ kim hoàn bậc 1    | 7.4            | 9.0          | DOJI Thái Nguyên 8–10tr (ưu tiên có kinh nghiệm), PNJ Đồng Nai 9–12tr; trung điểm khoảng 9  |
| 3   | Thợ kim hoàn bậc 2    | 8.2            | 11.0         | Trung vị trung điểm 11 tin có lương ≈12tr; lấy 11 cho 2–5 năm (thận trọng)                  |
| 4   | Thợ kim hoàn bậc 3    | 9.0            | 13.0         | Ước lượng giữa trung vị 12tr và các tin 15tr (Phú Quý 10–15, Sun Rock 10–15, EJ Lux 15)     |
| 5   | Thợ kim hoàn bậc 4    | 9.8            | 15.0         | EJ Lux 15tr (2 năm), Damoness thợ có tay nghề 15–20tr; lấy cận dưới 15                      |
| 6   | Thợ cả kim hoàn bậc 5 | 10.7           | 17.0         | Trung điểm 15–20tr của Damoness cho thợ có tay nghề, làm tròn 17; thợ cả không có tin riêng |

Nguồn:

- [123job, trang liệt kê thợ kim hoàn (30 tin, 12 có lương)](https://123job.vn/t/tho-kim-hoan) (2026-11-19 (ngày đọc); job_ads, vua): "Jemmia 10–14; Phú Quý 10–15; Trung Hiền 5–8"
- [123job, Damoness thợ kim hoàn có đào tạo](https://123job.vn/viec-lam/tho-kim-hoan-co-dao-tao-luong-15-20tr-1-thang-w9vaGg8MD5) (2026-03-23 (hạn nộp); job_ads, vua): "học việc 6–8 triệu, chính thức 15–20 triệu"
- [Joboko, DOJI thợ kim hoàn Thái Nguyên](https://vn.joboko.com/viec-lam-tho-kim-hoan-thai-nguyen-xvi5855518?amp=1) (2026-11-30 (hạn nộp); job_ads, vua): "8–10 triệu, ưu tiên có kinh nghiệm"

### ONET-53-2021.00 Kiểm soát viên không lưu — sửa số

REF WageIndicator 8,4–25,5tr, chính REF ghi 'có thể thấp hơn thực tế'. Hai bài báo (một dẫn lời Học viện Hàng không, một dẫn lời kiểm soát viên) cho bình quân 27–30tr, cao hơn trung vị đang dùng khoảng 60%. Hai nguồn không hoàn toàn độc lập (Báo Đầu tư có thể chép Dân trí) và không nêu phương pháp; không tìm được báo cáo VATM, tin tuyển có lương hay khung theo năm. Số theo cấp là mô hình (nhân hệ số), độ tin vừa-yếu. Nếu không muốn dựa vào báo thì coi là chua_ro và giữ số cũ.

| Cấp | Tên cấp                                                        | Đang dùng (tr) | Đề xuất (tr) | Cách                                                                                                                                   |
| --- | -------------------------------------------------------------- | -------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| 2   | Kiểm soát viên không lưu tại sân (có giấy phép, năng định TWR) | 11.8           | 17.7         | Mô hình: giữ tỷ lệ giữa các cấp của số đang dùng, nhân 1,5 để trung bình các cấp ≈28tr (neo vào bình quân 27–30tr của báo); 11,8 × 1,5 |
| 3   | Kiểm soát viên không lưu tiếp cận/đường dài                    | 15.2           | 22.8         | Mô hình: 15,2 × 1,5                                                                                                                    |
| 4   | Kiểm soát viên huấn luyện tại vị trí (OJTI)                    | 18.6           | 28.0         | Mô hình: 18,6 × 1,5; trùng mức bình quân nguồn                                                                                         |
| 5   | Kíp trưởng/trưởng ca kiểm soát không lưu                       | 22.1           | 33.2         | Mô hình: 22,1 × 1,5                                                                                                                    |
| 6   | Giám đốc trung tâm kiểm soát (tiếp cận/đường dài)              | 25.5           | 38.3         | Mô hình: 25,5 × 1,5                                                                                                                    |

Nguồn:

- [Dân trí, Mức lương ngành cực hiếm (dẫn lời Học viện Hàng không Việt Nam)](https://dantri.com.vn/giao-duc/muc-luong-nganh-cuc-hiem-ca-nuoc-chi-mot-truong-dao-tao-20240404063823340.htm) (2024-04-04; news, vua): "thu nhập bình quân khoảng 30 triệu đồng/tháng"
- [Báo Hải quân Việt Nam, lời một kiểm soát viên](https://baohaiquanvietnam.vn/tin-tuc/co-hoi-tro-thanh-kiem-soat-vien-khong-luu-tai-dien-bien-con-dao) (2023-08-04; news, yeu): "thu nhập bình quân trên 27 triệu đồng/tháng"
- [Báo Đầu tư, điểm chuẩn ngành học cực hiếm](https://baodautu.vn/cong-bo-diem-chuan-nganh-hoc-cuc-hiem-viet-nam-chi-co-mot-noi-dao-tao-d219782.html) (2024-07-11; news, yeu): "bình quân hiện tại khoảng 30 triệu đồng/tháng"

### ONET-53-7081.00 Công nhân thu gom, xử lý rác và chất thải — giữ, nâng chất lượng

REF 9,9tr (trung bình ngành cấp nước, xử lý rác, Cục Thống kê quý I/2025); cấp 2 = 9,6tr. URENCO Hà Nội (doanh nghiệp công ích lớn nhất ngành) báo bình quân toàn công ty năm 2025 là 9,5tr: khớp, giữ, nâng lên vừa. Đây là bình quân cả công ty gồm lái xe và quản lý, nên công nhân thu gom thủ công có thể thấp hơn cấp 2. Không có khung theo năm cho cấp 3–4. Không tìm được tin tuyển công nhân thu gom có lương.

Nguồn:

- [Báo Văn hoá, URENCO 66 năm](https://baovanhoa.vn/kinh-te/urenco-dau-an-66-nam-tren-hanh-trinh-vi-moi-truong-do-thi-253624.html) (2026-08-05; news, vua): "thu nhập bình quân khoảng 9,5 triệu đồng/người/tháng"
