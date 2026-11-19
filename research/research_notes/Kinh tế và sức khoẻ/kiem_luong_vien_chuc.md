# Kiểm lương nghề viên chức theo luật nhóm 19/11

Ngày 19/11/2026. 20 nghề. Kết quả máy đọc ở `kiem_luong_vien_chuc.json`; file này gộp sau cùng, ghi đè các file `kiem_luong_*` khác. Chỉ là đề xuất, chưa sửa `salary_reference.json` hay `luong_quy_xu.*`.

## Luật và nhận xét chung

- Luật tính theo quyết định nhóm 19/11: nghề có cấp theo hạng viên chức dùng thang nhà nước; thu nhập = lương ngạch bậc (hệ số × 2,53tr) + phụ cấp có văn bản hiện hành mà người ở cấp đó chắc chắn nhận (ưu đãi theo nghề, đặc thù); không cộng thâm niên; cộng phụ cấp chức vụ chỉ ở cấp mà tên cấp là chức vụ. Phụ cấp ưu đãi tính trên (hệ số + hệ số chức vụ) × lương cơ sở, đúng công thức của NĐ 350/2026, NĐ 182/2026, NĐ 261/2026, QĐ 132/2006.
- Khi mức phụ cấp phụ thuộc nơi làm hoặc loại hình mà tên cấp không nói, lấy mức thấp nhất người đó chắc chắn nhận (kịch nói thay chèo, khu vực thường thay vùng khó khăn, không có phụ cấp khu vực), ghi mức cao hơn trong cach hoặc ghi_chu.
- NĐ 350/2026/NĐ-CP (ban hành, hiệu lực 9/9/2026, áp dụng từ 1/1/2026) đã thay NĐ 56/2011 về ưu đãi nghề y tế: 6 mức 30–80%; trạm y tế xã 70%, hồi sức cấp cứu 80%, quản lý không làm chuyên môn 30%. Nguồn đọc được là LuatVietnam và báo, chưa có toàn văn.
- NĐ 261/2026/NĐ-CP (hiệu lực 1/7/2026) ưu đãi nghề nghệ thuật biểu diễn: nhóm a 50% (chèo, tuồng, cải lương, xiếc, ballet, chỉ huy), b 40%, c 30% (kịch nói, múa dân gian, đương đại, thể hiện ca khúc mới), d 20%, đ 20% (kỹ thuật sân khấu); nghệ sĩ ưu tú 40%, nhân dân 50%; từ 1/7/2027 tăng 10 điểm % (trừ nhóm đ). File dùng mức đến 30/6/2027. Đạo diễn, biên đạo, huấn luyện múa không có trong danh mục.
- Không tìm thấy phụ cấp ưu đãi chắc chắn cho: nghiên cứu viên khoa học và công nghệ, viên chức bảo tàng, di sản, báo chí, phát thanh truyền hình, vườn quốc gia, địa chất.
- NĐ 349/2025/NĐ-CP: viên chức được giữ lương và bù chênh lệch, không cộng tiền công vào lương; file áp đúng cơ chế này cho HLV (lấy max) thay vì cộng thẳng như câu chữ của quyết định nhóm.
- Một số cấp có thu nhập thấp hơn cấp liền trước (trưởng phòng Sở GD&ĐT, biên đạo múa, trưởng ban biên tập, chủ tiệm nail) vì luật không cộng ưu đãi hoặc vì hạng thấp hơn; đã ghi trong ghi_chu từng nghề để nhóm quyết định có giữ thứ tự cấp hay không.
- Hệ số bậc theo Bảng 3 NĐ 204/2004 (bảng LuatVietnam 17/5/2026). Nâng bậc 3 năm/lần với nhóm A, 2 năm/lần với loại B (TT 08/2013/TT-BNV); số năm để lên hạng II, I và ngạch của hiệu trưởng, công chức Sở, bác sĩ quản lý là suy luận.

## Tổng hợp

| Mã | Nghề | Kết luận | Đang dùng theo cấp (tr) | Đề xuất theo cấp (tr) |
|---|---|---|---|---|
| ONET-11-9032.00 | Quản lý giáo dục (hiệu trưởng, trưởng khoa) (cấp 1,2,3,4,5) | sửa số | 15.0 · 17.5 · 20.0 · 22.5 · 25.0 | 10.2 · 16.0 · 18.2 · 13.3 · 18.9 |
| ONET-11-9111.00 | Quản lý bệnh viện, cơ sở y tế (cấp 1,2,3,4,5,6) | sửa số | 9.7 · 12.8 · 16.0 · 19.1 · 22.3 · 25.4 | 10.4 · 11.8 · 16.4 · 18.2 · 21.1 · 18.9 |
| ONET-19-1031.00 | Chuyên viên lâm nghiệp và bảo tồn (cấp 2,3,4,5,6) | sửa số | 7.3 · 8.6 · 9.9 · 11.3 · 12.6 | 4.7 · 5.9 · 6.8 · 11.1 · 12.0 |
| ONET-19-1041.00 | Nhà nghiên cứu y sinh, dịch tễ (cấp 2,3,4,5,6,7) | sửa số | 11.7 · 13.3 · 15.0 · 16.7 · 18.3 · 20.0 | 6.9 · 7.7 · 8.8 · 9.9 · 14.5 · 20.4 |
| ONET-19-2012.00 | Nhà vật lý (cấp 2,3,4,5,6,7) | sửa số | 10.8 · 12.9 · 15.0 · 17.0 · 19.1 · 21.1 | 5.3 · 5.9 · 6.8 · 7.6 · 11.1 · 15.7 |
| ONET-19-2042.00 | Nhà khoa học địa chất, khí tượng thuỷ văn (cấp 2,3,4,5,6,7) | sửa số | 11.7 · 13.3 · 15.0 · 16.7 · 18.3 · 20.0 | 5.3 · 5.9 · 6.8 · 7.6 · 11.1 · 15.7 |
| ONET-19-3041.00 | Nhà nghiên cứu khoa học xã hội (cấp 2,3,4,5,6,7) | sửa số | 10.6 · 13.7 · 16.8 · 19.8 · 22.9 · 26.0 | 5.3 · 5.9 · 6.8 · 7.6 · 11.1 · 15.7 |
| ONET-21-1094.00 | Nhân viên y tế cộng đồng (cấp 1,2,3,4,5) | sửa số | 5.5 · 6.3 · 7.1 · 7.9 · 8.7 | 8.0 · 8.0 · 10.1 · 12.2 · 14.9 |
| ONET-25-4012.00 | Chuyên viên bảo tàng (cấp 2,3,4,5,6,7) | sửa số | 10.6 · 13.7 · 16.8 · 19.8 · 22.9 · 26.0 | 5.9 · 7.2 · 10.6 · 11.7 · 14.5 · 17.1 |
| ONET-27-2011.00 | Diễn viên (cấp 1,2,3,4,5) | sửa số | 7.5 · 12.1 · 16.8 · 21.4 · 26.0 | 6.4 · 8.2 · 9.3 · 13.7 · 22.0 |
| ONET-27-2012.00 | Đạo diễn, nhà sản xuất (cấp 2,3,4,5,6,7) | sửa số | 10.6 · 13.7 · 16.8 · 19.8 · 22.9 · 26.0 | 4.7 · 5.9 · 7.2 · 11.6 · 15.7 · 16.6 |
| ONET-27-2042.00 | Ca sĩ, nhạc công (cấp 2,3,4,5,6) | sửa số | 11.2 · 14.9 · 18.6 · 22.3 · 26.0 | 6.4 · 8.2 · 9.3 · 13.7 · 18.0 |
| ONET-27-2031.00 | Diễn viên múa (cấp 1,2,3,4,5) | sửa số | 9.7 · 11.2 · 12.7 · 14.2 · 15.7 | 6.4 · 8.2 · 9.3 · 13.7 · 12.0 |
| ONET-27-2021.00 | Vận động viên, huấn luyện viên thể thao (cấp 1,2,3,4,5,6,7) | sửa số | 8.1 · 8.9 · 9.8 · 10.6 · 11.5 · 12.3 · 13.2 | 2.9 · 3.9 · 9.4 · 14.3 · 11.2 · 14.3 · 19.5 |
| ONET-27-3023.00 | Phóng viên, nhà báo (cấp 3,4,5,6,7) | sửa số | 14.6 · 17.8 · 21.0 · 24.1 · 27.3 | 6.3 · 7.2 · 11.6 · 15.7 · 13.6 |
| ONET-27-4014.00 | Kỹ thuật viên âm thanh, ánh sáng, phát sóng (cấp 2,3,4,5) | sửa số | 9.0 · 10.0 · 11.0 · 12.0 | 5.0 · 6.3 · 10.6 · 14.5 |
| ONET-29-2043.00 | Nhân viên cấp cứu ngoại viện (cấp 1,2,3,4,5) | sửa số | 6.0 · 8.2 · 10.5 · 12.8 · 15.0 | 10.7 · 11.4 · 12.9 · 14.4 · 15.9 |
| ONET-33-2022.00 | Kiểm lâm (cấp 1,2,3,4,5,6) | sửa số | 5.9 · 7.3 · 8.6 · 9.9 · 11.3 · 12.6 | 5.4 · 7.9 · 10.4 · 14.2 · 15.4 · 17.5 |
| ONET-39-5092.00 | Thợ làm móng (cấp 2,3,4,5) | sửa số | 6.8 · 7.7 · 8.6 · 9.5 | 7.5 · 10.0 · 13.0 · 12.0 |
| ONET-53-4011.00 | Lái tàu hoả, tàu điện (cấp 2,3,4,5,6) | giữ số | 13.4 · 13.8 · 14.2 · 14.6 · 15.0 | 13.4 · 13.8 · 14.2 · 14.6 · 15.0 |

## Chi tiết từng nghề

### ONET-11-9032.00 Quản lý giáo dục (hiệu trưởng, trưởng khoa) — sửa số

Bản trước để chưa rõ. Giả định trường THCS hạng II (ưu đãi 40%; mầm non, tiểu học 45%; THPT cùng 40% nhưng hệ số chức vụ cao hơn). Hiệu trưởng xếp lương theo hạng giáo viên nào và công chức Sở theo ngạch nào chưa có nguồn, nên ngạch là ước lượng. Cấp 4 (trưởng phòng Sở) thấp hơn cấp 3 vì rời trường thì mất ưu đãi nhà giáo; đây là kết quả của luật, nhóm cần xem có giữ thứ tự cấp hay không. Dự thảo phụ cấp chức vụ mới của Bộ GD&ĐT (9/2026) chưa ban hành, không dùng.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 1 | Tổ trưởng chuyên môn | 15.0 | 10.2 | Ngạch bậc: giáo viên hạng III A1 bậc 2, hệ số 2,67 × 2,53 = 6,76tr. Phụ cấp chức vụ 0,20 × 2,53 = 0,51tr (tổ trưởng chuyên môn THCS, TT 33/2005; THPT 0,25). Phụ cấp ưu đãi nghề 40% × (hệ số + chức vụ) × 2,53 = 2,90tr (NĐ 182/2026, THCS, THPT; mầm non, tiểu học 45%). |
| 2 | Phó hiệu trưởng | 17.5 | 16.0 | Ngạch bậc: Ước lượng ngạch: giáo viên hạng II A2.2 trung bình bậc 1–2, hệ số 4,17 × 2,53 = 10,55tr. Phụ cấp chức vụ 0,35 × 2,53 = 0,89tr (phó hiệu trưởng THCS trường hạng II, TT 33/2005). Phụ cấp ưu đãi nghề 40% × (hệ số + chức vụ) × 2,53 = 4,57tr (NĐ 182/2026, THCS). |
| 3 | Hiệu trưởng | 20.0 | 18.2 | Ngạch bậc: Ước lượng ngạch: giáo viên hạng II A2.2 bậc 3, hệ số 4,68 × 2,53 = 11,84tr. Phụ cấp chức vụ 0,45 × 2,53 = 1,14tr (hiệu trưởng THCS trường hạng II, TT 33/2005). Phụ cấp ưu đãi nghề 40% × (hệ số + chức vụ) × 2,53 = 5,19tr (NĐ 182/2026, THCS). |
| 4 | Trưởng phòng chuyên môn Sở Giáo dục và Đào tạo | 22.5 | 13.3 | Ngạch bậc: Ước lượng ngạch: chuyên viên chính A2.1 bậc 2, hệ số 4,74 × 2,53 = 11,99tr. Phụ cấp chức vụ 0,50 × 2,53 = 1,26tr (trưởng phòng sở ở tỉnh, NĐ 204/2004 mục I.7). Phụ cấp: công chức Sở không hưởng ưu đãi nhà giáo (suy luận từ phạm vi NĐ 182/2026). |
| 5 | Giám đốc Sở Giáo dục và Đào tạo | 25.0 | 18.9 | Ngạch bậc: Ước lượng ngạch: chuyên viên cao cấp A3.1 bậc 2, hệ số 6,56 × 2,53 = 16,60tr. Phụ cấp chức vụ 0,90 × 2,53 = 2,28tr (giám đốc sở ở tỉnh, NĐ 204/2004 mục I.7). Phụ cấp: công chức Sở không hưởng ưu đãi nhà giáo. |

Nguồn:
- [Thông tư 31/2026/TT-BGDĐT xếp lương nhà giáo](https://thpt-ngogiatu-daklak.edu.vn/wp-content/uploads/2026/05/2026_256_31_2026_TT-BGDDT.pdf) (2026-04-14; official_scale, tot): "giáo viên hạng I A2.1; hạng II A2.2; hạng III A1"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [LuatVietnam, Công văn 6699/SGDĐT-TCCB triển khai NĐ 182/2026/NĐ-CP](https://luatvietnam.vn/giao-duc/cong-van-6699-sgddt-tccb-tp-hcm-trien-khai-nghi-dinh-182-2026-nd-cp-phu-cap-uu-dai-nha-giao-440240-d2.html) (2026-07; official_scale, vua): "THCS, THPT 40%; mầm non, tiểu học 45%"
- [Thông tư 33/2005/TT-BGDĐT phụ cấp chức vụ cơ sở giáo dục, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/271271-thong-tu-33-2005-tt-bgddt-huong-dan-tam-thoi-che-do-phu-cap-chuc-vu-lanh-dao-trong-cac-co-so-giao-duc-cong-lap-do-bo-giao-duc-va-dao-tao-ban-hanh) (2005-12-08 (còn hiệu lực); official_scale, vua): "hiệu trưởng THCS 0,55/0,45/0,35; tổ trưởng 0,20"
- [NĐ 204/2004/NĐ-CP mục I.7 phụ cấp chức vụ cấp sở, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/119327-nghi-dinh-so-204-2004-nd-cp-ngay-14-12-2004-cua-chinh-phu-ve-che-do-tien-luong-doi-voi-can-bo-cong-chuc-vien-chuc-va-luc-luong-vu-trang) (2004-12-14 (còn hiệu lực, sửa bởi NĐ 07/2026); official_scale, vua): "giám đốc sở 0,90; trưởng phòng sở 0,50 (tỉnh)"

### ONET-11-9111.00 Quản lý bệnh viện, cơ sở y tế — sửa số

Bản trước để chưa rõ. Tên cấp là chức vụ ở bệnh viện công nên cộng phụ cấp chức vụ (TT 06/2024/TT-BYT, giả định bệnh viện hạng I; hạng đặc biệt cao hơn 0,1). Ưu đãi nghề lấy 30% là mức chắc chắn cho quản lý (khoản 6 Điều 5 NĐ 350/2026 theo bài Sức khoẻ và Đời sống); người vẫn khám chữa hưởng theo chuyên khoa. Cấp 6 chọn nhánh giám đốc Sở Y tế (công chức); nhánh tổng giám đốc hệ thống bệnh viện tư không có nguồn. Ngạch bác sĩ theo số năm là ước lượng.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 1 | Phó trưởng phòng chức năng bệnh viện | 9.7 | 10.4 | Ngạch bậc: Ước lượng ngạch: bác sĩ hạng III A1 bậc 2, hệ số 2,67 × 2,53 = 6,76tr. Phụ cấp chức vụ 0,50 × 2,53 = 1,26tr (phó trưởng phòng, bệnh viện hạng I, TT 06/2024). Phụ cấp ưu đãi nghề 30% × (hệ số + chức vụ) × 2,53 = 2,41tr (NĐ 350/2026, mức của quản lý không làm chuyên môn; người vẫn làm chuyên môn hưởng mức cao hơn). |
| 2 | Trưởng phòng chức năng (quản lý chất lượng, kế hoạch tổng hợp) | 12.8 | 11.8 | Ngạch bậc: Ước lượng ngạch: bác sĩ hạng III A1 bậc 3, hệ số 3,00 × 2,53 = 7,59tr. Phụ cấp chức vụ 0,60 × 2,53 = 1,52tr (trưởng phòng, bệnh viện hạng I). Phụ cấp ưu đãi nghề 30% × (hệ số + chức vụ) × 2,53 = 2,73tr (NĐ 350/2026, quản lý không làm chuyên môn). |
| 3 | Trưởng khoa | 16.0 | 16.4 | Ngạch bậc: Ước lượng ngạch: bác sĩ chính hạng II A2.1 bậc 1, hệ số 4,40 × 2,53 = 11,13tr. Phụ cấp chức vụ 0,60 × 2,53 = 1,52tr (trưởng khoa, bệnh viện hạng I). Phụ cấp ưu đãi nghề 30% × (hệ số + chức vụ) × 2,53 = 3,79tr (NĐ 350/2026; Ước lượng: lấy mức thấp nhất 30% vì trưởng khoa lâm sàng hưởng theo chuyên khoa của khoa, thường cao hơn). |
| 4 | Phó giám đốc bệnh viện | 19.1 | 18.2 | Ngạch bậc: Ước lượng ngạch: bác sĩ chính hạng II A2.1 bậc 2, hệ số 4,74 × 2,53 = 11,99tr. Phụ cấp chức vụ 0,80 × 2,53 = 2,02tr (phó giám đốc, bệnh viện hạng I). Phụ cấp ưu đãi nghề 30% × (hệ số + chức vụ) × 2,53 = 4,20tr (NĐ 350/2026, quản lý không làm chuyên môn). |
| 5 | Giám đốc bệnh viện / người chịu trách nhiệm chuyên môn kỹ thuật | 22.3 | 21.1 | Ngạch bậc: Ước lượng ngạch: bác sĩ chính hạng II A2.1 bậc 4, hệ số 5,42 × 2,53 = 13,71tr. Phụ cấp chức vụ 1,00 × 2,53 = 2,53tr (giám đốc, bệnh viện hạng I). Phụ cấp ưu đãi nghề 30% × (hệ số + chức vụ) × 2,53 = 4,87tr (NĐ 350/2026, quản lý không làm chuyên môn). |
| 6 | Tổng giám đốc hệ thống bệnh viện / Giám đốc Sở Y tế | 25.4 | 18.9 | Ngạch bậc: Ước lượng ngạch: chuyên viên cao cấp A3.1 bậc 2, hệ số 6,56 × 2,53 = 16,60tr. Phụ cấp chức vụ 0,90 × 2,53 = 2,28tr (giám đốc sở ở tỉnh, NĐ 204/2004 mục I.7). Phụ cấp: giám đốc Sở Y tế là công chức, NĐ 350/2026 chỉ áp cho viên chức đơn vị sự nghiệp (suy luận từ phạm vi). |

Nguồn:
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [LuatVietnam, phụ cấp chức vụ lãnh đạo ngành y (TT 06/2024/TT-BYT)](https://luatvietnam.vn/tin-van-ban-moi/muc-phu-cap-chuc-vu-lanh-dao-nganh-y-186-97766-article.html) (2024-07-01; official_scale, vua): "giám đốc hạng I 1,0; trưởng khoa hạng I 0,6"
- [NĐ 350/2026/NĐ-CP phụ cấp ưu đãi nghề y tế, LuatVietnam](https://luatvietnam.vn/lao-dong/nghi-dinh-350-2026-nd-cp-che-do-phu-cap-uu-dai-nghe-cho-nhan-vien-y-te-447182-d1.html) (2026-09-09; official_scale, vua): "6 mức 80, 70, 60, 50, 40, 30%; thay NĐ 56/2011"
- [Sức khoẻ và Đời sống, chính thức tăng phụ cấp ưu đãi nghề y tế](https://suckhoedoisong.vn/chinh-thuc-tang-phu-cap-uu-dai-nghe-cho-nhan-vien-y-te-169260911150332331.htm) (2026-09-11; news, vua): "trạm y tế xã 70%; hồi sức cấp cứu 80%"
- [NĐ 204/2004/NĐ-CP mục I.7 phụ cấp chức vụ cấp sở, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/119327-nghi-dinh-so-204-2004-nd-cp-ngay-14-12-2004-cua-chinh-phu-ve-che-do-tien-luong-doi-voi-can-bo-cong-chuc-vien-chuc-va-luc-luong-vu-trang) (2004-12-14 (còn hiệu lực, sửa bởi NĐ 07/2026); official_scale, vua): "giám đốc sở 0,90; trưởng phòng sở 0,50 (tỉnh)"

### ONET-19-1031.00 Chuyên viên lâm nghiệp và bảo tồn — sửa số

Nghề tính theo viên chức vườn quốc gia, khu bảo tồn: không có phụ cấp ưu đãi riêng. Nếu người ở cấp đó xếp ngạch kiểm lâm thì dùng số của ONET-33-2022.00 (cộng 15–25%). Phụ cấp chức vụ ở vườn quốc gia chưa có bảng hệ số đọc được.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Kiểm lâm viên trung cấp / kỹ thuật viên lâm nghiệp | 7.3 | 4.7 | Ngạch bậc: kỹ thuật viên hạng IV B bậc 1, hệ số 1,86 × 2,53 = 4,71tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (viên chức vườn quốc gia hưởng chế độ lương chung, NĐ 01/2019 sửa 2024, 2026). |
| 3 | Kiểm lâm viên / chuyên viên bảo tồn | 8.6 | 5.9 | Ngạch bậc: chuyên viên bảo tồn hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 4 | Chuyên viên bảo tồn chính | 9.9 | 6.8 | Ngạch bậc: hạng III A1 bậc 2, hệ số 2,67 × 2,53 = 6,76tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 5 | Kiểm lâm viên chính / điều phối dự án bảo tồn | 11.3 | 11.1 | Ngạch bậc: Ước lượng ngạch: hạng II A2.1 bậc 1, hệ số 4,40 × 2,53 = 11,13tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 6 | Trưởng phòng bảo tồn / Phó giám đốc vườn quốc gia | 12.6 | 12.0 | Ngạch bậc: Ước lượng ngạch: hạng II A2.1 bậc 2, hệ số 4,74 × 2,53 = 11,99tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn; chưa cộng phụ cấp chức vụ trưởng phòng, phó giám đốc vườn quốc gia vì chưa có hệ số. |

Nguồn:
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [Văn bản hợp nhất 02/VBHN-BNNPTNT về kiểm lâm và bảo vệ rừng chuyên trách](https://luatvietnam.vn/nong-nghiep/van-ban-hop-nhat-02-vbhn-bnnptnt-nam-2025-do-bo-nong-nghiep-va-phat-trien-nong-thon-ban-hanh-hop-nhat-nghi-dinh-ve-kiem-lam-va-luc-luong-chuyen-trach-bao-ve-rung-384995-d5.html) (2025-01-06; official_scale, vua): "viên chức bảo vệ rừng hưởng chế độ lương chung"
- [Thông tư 08/2022/TT-BNNPTNT ngạch kiểm lâm, LuatVietnam](https://luatvietnam.vn/can-bo/thong-tu-08-2022-tt-bnnptnt-227888-d1.html) (2022-08-11; official_scale, tot): "kiểm lâm viên chính A2.1; kiểm lâm viên A1; trung cấp B"

### ONET-19-1041.00 Nhà nghiên cứu y sinh, dịch tễ — sửa số

Nghiên cứu viên ở viện vệ sinh dịch tễ, trung tâm kiểm soát bệnh tật thuộc ngành y tế nên hưởng ưu đãi NĐ 350/2026; chưa có dòng riêng cho nghiên cứu viên nên lấy mức thấp nhất 30% (người trực tiếp giám sát dịch tễ 60–70%). Luật KH, CN và ĐMST 2025 không có ưu đãi chung cho nghiên cứu viên. Nâng bậc 3 năm/lần; số năm lên hạng II, I là suy luận.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Trợ lý nghiên cứu y sinh, dịch tễ (hạng IV) | 11.7 | 6.9 | Ngạch bậc: trợ lý nghiên cứu hạng IV A0 bậc 1, hệ số 2,10 × 2,53 = 5,31tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 1,59tr (NĐ 350/2026; Ước lượng: lấy mức thấp nhất 30% cho viên chức ở cơ sở y tế dự phòng; người trực tiếp giám sát dịch tễ hưởng 60–70%). |
| 3 | Nghiên cứu viên y sinh, dịch tễ (hạng III) | 13.3 | 7.7 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 1,78tr (NĐ 350/2026; Ước lượng: lấy mức thấp nhất 30% cho viên chức ở cơ sở y tế dự phòng; người trực tiếp giám sát dịch tễ hưởng 60–70%). |
| 4 | Nghiên cứu viên y sinh, dịch tễ chủ trì đề tài cấp cơ sở | 15.0 | 8.8 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 2, hệ số 2,67 × 2,53 = 6,76tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 2,03tr (NĐ 350/2026; Ước lượng: lấy mức thấp nhất 30% cho viên chức ở cơ sở y tế dự phòng; người trực tiếp giám sát dịch tễ hưởng 60–70%). |
| 5 | Nghiên cứu viên y sinh, dịch tễ chủ nhiệm đề tài cấp bộ, tỉnh | 16.7 | 9.9 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 3, hệ số 3,00 × 2,53 = 7,59tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 2,28tr (NĐ 350/2026; Ước lượng: lấy mức thấp nhất 30% cho viên chức ở cơ sở y tế dự phòng; người trực tiếp giám sát dịch tễ hưởng 60–70%). |
| 6 | Nghiên cứu viên chính y sinh, dịch tễ (hạng II) | 18.3 | 14.5 | Ngạch bậc: nghiên cứu viên chính hạng II A2.1 bậc 1, hệ số 4,40 × 2,53 = 11,13tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 3,34tr (NĐ 350/2026; Ước lượng: lấy mức thấp nhất 30% cho viên chức ở cơ sở y tế dự phòng; người trực tiếp giám sát dịch tễ hưởng 60–70%). |
| 7 | Nghiên cứu viên cao cấp y sinh, dịch tễ (hạng I) | 20.0 | 20.4 | Ngạch bậc: nghiên cứu viên cao cấp hạng I A3.1 bậc 1, hệ số 6,20 × 2,53 = 15,69tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 4,71tr (NĐ 350/2026; Ước lượng: lấy mức thấp nhất 30% cho viên chức ở cơ sở y tế dự phòng; người trực tiếp giám sát dịch tễ hưởng 60–70%). |

Nguồn:
- [Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/276819-thong-tu-lien-tich-01-2016-ttlt-bkhcn-bnv) (2016-01-11 (còn hiệu lực về hệ số); official_scale, tot): "cao cấp A3.1; chính A2.1; hạng III A1"
- [Thông tư 11/2024/TT-BKHCN, Điều 20, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/412429-thong-tu-so-11-2024-tt-bkhcn-ngay-30-12-2024) (2024-12-30; official_scale, tot): "trợ lý nghiên cứu hạng IV áp dụng loại A0"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [Bộ KH&CN, chính sách ưu đãi nhà khoa học, kỹ sư trẻ tài năng (NĐ 263/2025)](https://mst.gov.vn/chinh-sach-uu-dai-moi-danh-cho-nha-khoa-hoc-va-ky-su-tre-tai-nang-197251017211040683.htm) (2025-10-26; news, vua): "phụ cấp 150% lương chỉ cho kỹ sư trẻ tài năng"
- [NĐ 350/2026/NĐ-CP phụ cấp ưu đãi nghề y tế, LuatVietnam](https://luatvietnam.vn/lao-dong/nghi-dinh-350-2026-nd-cp-che-do-phu-cap-uu-dai-nghe-cho-nhan-vien-y-te-447182-d1.html) (2026-09-09; official_scale, vua): "6 mức 80, 70, 60, 50, 40, 30%; thay NĐ 56/2011"
- [Sức khoẻ và Đời sống, chính thức tăng phụ cấp ưu đãi nghề y tế](https://suckhoedoisong.vn/chinh-thuc-tang-phu-cap-uu-dai-nghe-cho-nhan-vien-y-te-169260911150332331.htm) (2026-09-11; news, vua): "trạm y tế xã 70%; hồi sức cấp cứu 80%"

### ONET-19-2012.00 Nhà vật lý — sửa số

Không có phụ cấp ưu đãi chung cho nghiên cứu viên khoa học tự nhiên; số bằng bản trước. Nâng bậc 3 năm/lần; số năm lên hạng II, I là suy luận.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Trợ lý nghiên cứu vật lý (hạng IV) | 10.8 | 5.3 | Ngạch bậc: trợ lý nghiên cứu hạng IV A0 bậc 1, hệ số 2,10 × 2,53 = 5,31tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (Luật KH, CN và ĐMST 2025 không có ưu đãi chung; NĐ 263/2025 chỉ cho kỹ sư trẻ tài năng). |
| 3 | Nghiên cứu viên vật lý (hạng III) | 12.9 | 5.9 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (Luật KH, CN và ĐMST 2025 không có ưu đãi chung; NĐ 263/2025 chỉ cho kỹ sư trẻ tài năng). |
| 4 | Nghiên cứu viên vật lý chủ trì đề tài cấp cơ sở | 15.0 | 6.8 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 2, hệ số 2,67 × 2,53 = 6,76tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (Luật KH, CN và ĐMST 2025 không có ưu đãi chung; NĐ 263/2025 chỉ cho kỹ sư trẻ tài năng). |
| 5 | Nghiên cứu viên vật lý chủ nhiệm đề tài cấp bộ, tỉnh | 17.0 | 7.6 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 3, hệ số 3,00 × 2,53 = 7,59tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (Luật KH, CN và ĐMST 2025 không có ưu đãi chung; NĐ 263/2025 chỉ cho kỹ sư trẻ tài năng). |
| 6 | Nghiên cứu viên chính vật lý (hạng II) | 19.1 | 11.1 | Ngạch bậc: nghiên cứu viên chính hạng II A2.1 bậc 1, hệ số 4,40 × 2,53 = 11,13tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (Luật KH, CN và ĐMST 2025 không có ưu đãi chung; NĐ 263/2025 chỉ cho kỹ sư trẻ tài năng). |
| 7 | Nghiên cứu viên cao cấp vật lý (hạng I) | 21.1 | 15.7 | Ngạch bậc: nghiên cứu viên cao cấp hạng I A3.1 bậc 1, hệ số 6,20 × 2,53 = 15,69tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (Luật KH, CN và ĐMST 2025 không có ưu đãi chung; NĐ 263/2025 chỉ cho kỹ sư trẻ tài năng). |

Nguồn:
- [Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/276819-thong-tu-lien-tich-01-2016-ttlt-bkhcn-bnv) (2016-01-11 (còn hiệu lực về hệ số); official_scale, tot): "cao cấp A3.1; chính A2.1; hạng III A1"
- [Thông tư 11/2024/TT-BKHCN, Điều 20, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/412429-thong-tu-so-11-2024-tt-bkhcn-ngay-30-12-2024) (2024-12-30; official_scale, tot): "trợ lý nghiên cứu hạng IV áp dụng loại A0"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [Bộ KH&CN, chính sách ưu đãi nhà khoa học, kỹ sư trẻ tài năng (NĐ 263/2025)](https://mst.gov.vn/chinh-sach-uu-dai-moi-danh-cho-nha-khoa-hoc-va-ky-su-tre-tai-nang-197251017211040683.htm) (2025-10-26; news, vua): "phụ cấp 150% lương chỉ cho kỹ sư trẻ tài năng"

### ONET-19-2042.00 Nhà khoa học địa chất, khí tượng thuỷ văn — sửa số

Tính theo ngạch nghiên cứu viên, không cộng phụ cấp. Nếu cấp là dự báo viên khí tượng thuỷ văn (hạng IV B, III A1, II A2.1; không có hạng I) thì cộng ưu đãi nghề 20% (dự báo) hoặc 25% (quan trắc) khi không có phụ cấp khu vực, theo QĐ 47/2011/QĐ-TTg (chưa xác nhận còn hiệu lực). Địa chất, điều tra khoáng sản: không tìm thấy phụ cấp.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Trợ lý nghiên cứu địa chất, khí tượng thuỷ văn (hạng IV) | 11.7 | 5.3 | Ngạch bậc: trợ lý nghiên cứu hạng IV A0 bậc 1, hệ số 2,10 × 2,53 = 5,31tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn cho nghiên cứu viên địa chất; dự báo viên khí tượng thuỷ văn hưởng 20–25% theo QĐ 47/2011. |
| 3 | Nghiên cứu viên địa chất, khí tượng thuỷ văn (hạng III) | 13.3 | 5.9 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn cho nghiên cứu viên địa chất; dự báo viên khí tượng thuỷ văn hưởng 20–25% theo QĐ 47/2011. |
| 4 | Dự báo viên chính / chủ trì khảo sát địa chất | 15.0 | 6.8 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 2, hệ số 2,67 × 2,53 = 6,76tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn cho nghiên cứu viên địa chất; dự báo viên khí tượng thuỷ văn hưởng 20–25% theo QĐ 47/2011. |
| 5 | Chủ nhiệm dự án điều tra địa chất, khí tượng thuỷ văn | 16.7 | 7.6 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 3, hệ số 3,00 × 2,53 = 7,59tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn cho nghiên cứu viên địa chất; dự báo viên khí tượng thuỷ văn hưởng 20–25% theo QĐ 47/2011. |
| 6 | Nghiên cứu viên chính địa chất, khí tượng thuỷ văn (hạng II) | 18.3 | 11.1 | Ngạch bậc: nghiên cứu viên chính hạng II A2.1 bậc 1, hệ số 4,40 × 2,53 = 11,13tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn cho nghiên cứu viên địa chất; dự báo viên khí tượng thuỷ văn hưởng 20–25% theo QĐ 47/2011. |
| 7 | Nghiên cứu viên cao cấp địa chất, khí tượng thuỷ văn (hạng I) | 20.0 | 15.7 | Ngạch bậc: nghiên cứu viên cao cấp hạng I A3.1 bậc 1, hệ số 6,20 × 2,53 = 15,69tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn cho nghiên cứu viên địa chất; dự báo viên khí tượng thuỷ văn hưởng 20–25% theo QĐ 47/2011. |

Nguồn:
- [Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/276819-thong-tu-lien-tich-01-2016-ttlt-bkhcn-bnv) (2016-01-11 (còn hiệu lực về hệ số); official_scale, tot): "cao cấp A3.1; chính A2.1; hạng III A1"
- [Thông tư 11/2024/TT-BKHCN, Điều 20, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/412429-thong-tu-so-11-2024-tt-bkhcn-ngay-30-12-2024) (2024-12-30; official_scale, tot): "trợ lý nghiên cứu hạng IV áp dụng loại A0"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [Bộ KH&CN, chính sách ưu đãi nhà khoa học, kỹ sư trẻ tài năng (NĐ 263/2025)](https://mst.gov.vn/chinh-sach-uu-dai-moi-danh-cho-nha-khoa-hoc-va-ky-su-tre-tai-nang-197251017211040683.htm) (2025-10-26; news, vua): "phụ cấp 150% lương chỉ cho kỹ sư trẻ tài năng"
- [QĐ 47/2011/QĐ-TTg ưu đãi nghề khí tượng thuỷ văn, LuatVietnam](https://luatvietnam.vn/chinh-sach/quyet-dinh-47-2011-qd-ttg-thu-tuong-chinh-phu-64038-d1.html) (2011-11-01; official_scale, yeu): "dự báo 20%, quan trắc 25% khi không có phụ cấp khu vực"

### ONET-19-3041.00 Nhà nghiên cứu khoa học xã hội — sửa số

Không có phụ cấp ưu đãi chung cho nghiên cứu viên khoa học xã hội; số bằng bản trước. Chưa cộng thu nhập đề tài, giảng dạy.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Trợ lý nghiên cứu xã hội học (hạng IV) | 10.6 | 5.3 | Ngạch bậc: trợ lý nghiên cứu hạng IV A0 bậc 1, hệ số 2,10 × 2,53 = 5,31tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 3 | Nghiên cứu viên xã hội học (hạng III) | 13.7 | 5.9 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 4 | Nghiên cứu viên xã hội học chủ trì đề tài cấp cơ sở | 16.8 | 6.8 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 2, hệ số 2,67 × 2,53 = 6,76tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 5 | Nghiên cứu viên xã hội học chủ nhiệm đề tài cấp bộ, tỉnh | 19.8 | 7.6 | Ngạch bậc: nghiên cứu viên hạng III A1 bậc 3, hệ số 3,00 × 2,53 = 7,59tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 6 | Nghiên cứu viên chính xã hội học (hạng II) | 22.9 | 11.1 | Ngạch bậc: nghiên cứu viên chính hạng II A2.1 bậc 1, hệ số 4,40 × 2,53 = 11,13tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 7 | Nghiên cứu viên cao cấp xã hội học (hạng I) | 26.0 | 15.7 | Ngạch bậc: nghiên cứu viên cao cấp hạng I A3.1 bậc 1, hệ số 6,20 × 2,53 = 15,69tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |

Nguồn:
- [Thông tư liên tịch 01/2016/TTLT-BKHCN-BNV, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/276819-thong-tu-lien-tich-01-2016-ttlt-bkhcn-bnv) (2016-01-11 (còn hiệu lực về hệ số); official_scale, tot): "cao cấp A3.1; chính A2.1; hạng III A1"
- [Thông tư 11/2024/TT-BKHCN, Điều 20, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/412429-thong-tu-so-11-2024-tt-bkhcn-ngay-30-12-2024) (2024-12-30; official_scale, tot): "trợ lý nghiên cứu hạng IV áp dụng loại A0"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [Bộ KH&CN, chính sách ưu đãi nhà khoa học, kỹ sư trẻ tài năng (NĐ 263/2025)](https://mst.gov.vn/chinh-sach-uu-dai-moi-danh-cho-nha-khoa-hoc-va-ky-su-tre-tai-nang-197251017211040683.htm) (2025-10-26; news, vua): "phụ cấp 150% lương chỉ cho kỹ sư trẻ tài năng"

### ONET-21-1094.00 Nhân viên y tế cộng đồng — sửa số

Cấp 1–2 theo quyết định nhóm 19/11 dùng lương viên chức hạng IV (loại B) bậc 1 thay khoản hỗ trợ 0,5–0,7 lần lương cơ sở của NĐ 192/2026, nên hai cấp bằng nhau. Trạm y tế xã ở biên giới, hải đảo, xã khó khăn hưởng 80% thay 70%. Không cộng phụ cấp đặc thù theo ca (NĐ 192/2026).

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 1 | Cộng tác viên dân số – y tế ở thôn, tổ dân phố | 5.5 | 8.0 | Ngạch bậc: viên chức y tế hạng IV B bậc 1, hệ số 1,86 × 2,53 = 4,71tr. Phụ cấp ưu đãi nghề 70% × (hệ số) × 2,53 = 3,29tr (NĐ 350/2026, trạm y tế xã khu vực thường; theo quyết định nhóm 19/11: dùng lương viên chức hạng IV thay khoản hỗ trợ). |
| 2 | Nhân viên y tế thôn, bản (đã qua đào tạo từ 3 tháng) | 6.3 | 8.0 | Ngạch bậc: viên chức y tế hạng IV B bậc 1, hệ số 1,86 × 2,53 = 4,71tr. Phụ cấp ưu đãi nghề 70% × (hệ số) × 2,53 = 3,29tr (NĐ 350/2026, trạm y tế xã khu vực thường; theo quyết định nhóm 19/11: dùng lương viên chức hạng IV thay khoản hỗ trợ). |
| 3 | Viên chức y tế/dân số tại trạm y tế xã | 7.1 | 10.1 | Ngạch bậc: y tế công cộng hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp ưu đãi nghề 70% × (hệ số) × 2,53 = 4,14tr (NĐ 350/2026, trạm y tế xã khu vực thường). |
| 4 | Cán bộ chuyên trách chương trình y tế cộng đồng/cán bộ dự án chính | 7.9 | 12.2 | Ngạch bậc: y tế công cộng hạng III A1 trung bình bậc 2–3, hệ số 2,83 × 2,53 = 7,17tr. Phụ cấp ưu đãi nghề 70% × (hệ số) × 2,53 = 5,02tr (NĐ 350/2026, trạm y tế xã khu vực thường). |
| 5 | Trưởng trạm y tế xã/điều phối dự án y tế cộng đồng | 8.7 | 14.9 | Ngạch bậc: y tế công cộng hạng III A1 trung bình bậc 3–4, hệ số 3,17 × 2,53 = 8,01tr. Phụ cấp chức vụ 0,30 × 2,53 = 0,76tr (trưởng trạm y tế xã, TT 06/2024). Phụ cấp ưu đãi nghề 70% × (hệ số + chức vụ) × 2,53 = 6,14tr (NĐ 350/2026, trạm y tế xã khu vực thường). |

Nguồn:
- [Văn bản hợp nhất 08/VBHN-BYT, chức danh y tế công cộng](https://luatvietnam.vn/lao-dong/van-ban-hop-nhat-08-vbhn-byt-231833-d5.html) (2022; official_scale, vua): "hạng III áp dụng viên chức loại A1"
- [Văn bản hợp nhất 10/VBHN-BYT, chức danh điều dưỡng](https://luatvietnam.vn/lao-dong/van-ban-hop-nhat-10-vbhn-byt-233099-d5.html) (2022-10-14; official_scale, tot): "hạng III loại A1; hạng IV loại B"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [NĐ 350/2026/NĐ-CP phụ cấp ưu đãi nghề y tế, LuatVietnam](https://luatvietnam.vn/lao-dong/nghi-dinh-350-2026-nd-cp-che-do-phu-cap-uu-dai-nghe-cho-nhan-vien-y-te-447182-d1.html) (2026-09-09; official_scale, vua): "6 mức 80, 70, 60, 50, 40, 30%; thay NĐ 56/2011"
- [Sức khoẻ và Đời sống, chính thức tăng phụ cấp ưu đãi nghề y tế](https://suckhoedoisong.vn/chinh-thuc-tang-phu-cap-uu-dai-nghe-cho-nhan-vien-y-te-169260911150332331.htm) (2026-09-11; news, vua): "trạm y tế xã 70%; hồi sức cấp cứu 80%"
- [LSVN, Bộ Y tế trả lời về trưởng trạm y tế](https://lsvn.vn/bo-y-te-giai-dap-kien-nghi-som-co-co-che-chinh-sach-doi-voi-truong-khoa-truong-phong-lam-tai-tram-y-te-a178926.html) (2026; news, vua): "trưởng trạm 0,3, phó trưởng trạm 0,2"

### ONET-25-4012.00 Chuyên viên bảo tàng — sửa số

Không có phụ cấp ưu đãi, đặc thù cho viên chức bảo tàng, di sản. Phụ cấp chức vụ theo TT 67/2006/TT-BVHTT (chỉ một nguồn ghi còn hiệu lực), giả định bảo tàng cấp tỉnh hạng III; bảo tàng quốc gia hạng I cao hơn (trưởng phòng 0,60, giám đốc 1,00).

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Di sản viên (bậc 3, tương đương hạng III cũ) | 10.6 | 5.9 | Ngạch bậc: di sản viên hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (NQ 28/2026, NĐ 261/2026 chỉ cho nghệ thuật biểu diễn). |
| 3 | Di sản viên phụ trách sưu tập/trưng bày | 13.7 | 7.2 | Ngạch bậc: di sản viên hạng III A1 trung bình bậc 2–3, hệ số 2,83 × 2,53 = 7,17tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 4 | Di sản viên chính (bậc 4, tương đương hạng II cũ) | 16.8 | 10.6 | Ngạch bậc: di sản viên hạng II A2.2 trung bình bậc 1–2, hệ số 4,17 × 2,53 = 10,55tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 5 | Trưởng phòng nghiệp vụ bảo tàng | 19.8 | 11.7 | Ngạch bậc: di sản viên hạng II A2.2 bậc 2, hệ số 4,34 × 2,53 = 10,98tr. Phụ cấp chức vụ 0,30 × 2,53 = 0,76tr (trưởng phòng, bảo tàng hạng III, TT 67/2006; hạng I 0,60). Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 6 | Di sản viên hạng I cũ (bậc 5), chuyên gia di sản | 22.9 | 14.5 | Ngạch bậc: di sản viên hạng I A3.2 bậc 1, hệ số 5,75 × 2,53 = 14,55tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 7 | Giám đốc bảo tàng | 26.0 | 17.1 | Ngạch bậc: di sản viên hạng I A3.2 bậc 2, hệ số 6,11 × 2,53 = 15,46tr. Phụ cấp chức vụ 0,65 × 2,53 = 1,64tr (giám đốc, bảo tàng hạng III, TT 67/2006; hạng I 1,00). Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |

Nguồn:
- [Thông tư 16/2021/TT-BVHTTDL di sản văn hoá, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/401709-thong-tu-so-16-2021-tt-bvhttdl-ngay-22-12-2021-cua-bo-truong-bo-van-hoa-the-thao-va-du-lich-quy-dinh-ve-ma-so-tieu-chuan-chuc-danh-nghe-nghiep-va-xep-luong-vien-chuc-chuyen-nganh-di-san-van-hoa) (2021-12-22 (còn hiệu lực); official_scale, tot): "hạng I A3.2; hạng II A2.2; hạng III A1"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [Thông tư 67/2006/TT-BVHTT phụ cấp chức vụ đơn vị văn hoá thông tin, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/271041-thong-tu-67-2006-tt-bvhtt-huong-dan-phan-hang-va-thuc-hien-che-do-phu-cap-chuc-vu-lanh-dao-trong-cac-to-chuc-su-nghiep-dich-vu-cong-lap-hoat-dong-van-hoa-thong-tin-do-bo-van-hoa-va-thong-tin-ban-hanh) (2006-09-07 (ghi còn hiệu lực); official_scale, yeu): "giám đốc bảo tàng hạng III 0,65; trưởng ban hạng III 0,30"

### ONET-27-2011.00 Diễn viên — sửa số

Lấy loại hình kịch nói (mức thấp nhất của diễn viên sân khấu, 30%); diễn viên chèo, tuồng, cải lương, xiếc, múa rối nước 50%. Từ 1/7/2027 các mức tăng (kịch nói 40%, nghệ sĩ ưu tú 50%). Không cộng bồi dưỡng luyện tập, biểu diễn theo buổi (Điều 5). Diễn viên điện ảnh ở hãng phim không có phụ cấp này.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 1 | Diễn viên hạng IV | 7.5 | 6.4 | Ngạch bậc: diễn viên hạng IV B trung bình bậc 1–2, hệ số 1,96 × 2,53 = 4,96tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 1,49tr (NĐ 261/2026, kịch nói, kịch hình thể (nhóm c), mức đến 30/6/2027; chèo, tuồng, cải lương 50%). |
| 2 | Diễn viên hạng III | 12.1 | 8.2 | Ngạch bậc: diễn viên hạng III A1 trung bình bậc 1–2, hệ số 2,50 × 2,53 = 6,34tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 1,90tr (NĐ 261/2026, kịch nói, kịch hình thể (nhóm c), mức đến 30/6/2027; chèo, tuồng, cải lương 50%). |
| 3 | Diễn viên đóng vai chính | 16.8 | 9.3 | Ngạch bậc: diễn viên hạng III A1 trung bình bậc 2–3, hệ số 2,83 × 2,53 = 7,17tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 2,15tr (NĐ 261/2026, kịch nói, kịch hình thể (nhóm c), mức đến 30/6/2027; chèo, tuồng, cải lương 50%). |
| 4 | Diễn viên hạng II | 21.4 | 13.7 | Ngạch bậc: diễn viên hạng II A2.2 trung bình bậc 1–2, hệ số 4,17 × 2,53 = 10,55tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 3,17tr (NĐ 261/2026, kịch nói, kịch hình thể (nhóm c), mức đến 30/6/2027; chèo, tuồng, cải lương 50%). |
| 5 | Diễn viên hạng I / Nghệ sĩ ưu tú | 26.0 | 22.0 | Ngạch bậc: diễn viên hạng I A3.1 bậc 1, hệ số 6,20 × 2,53 = 15,69tr. Phụ cấp ưu đãi nghề 40% × (hệ số) × 2,53 = 6,27tr (NĐ 261/2026 khoản 4, nghệ sĩ ưu tú 40% (cao hơn mức kịch nói), đến 30/6/2027). |

Nguồn:
- [Văn bản hợp nhất 7173/VBHN-BVHTTDL (TT 10/2022, sửa bởi TT 15/2025)](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/7173-vbhn-bvhttdl.pdf) (2025-12-29; official_scale, tot): "đạo diễn nghệ thuật hạng II A2.1; diễn viên hạng II A2.2"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [NĐ 261/2026/NĐ-CP ưu đãi nghề nghệ thuật biểu diễn, Điều 4](https://hethongphapluat.com/nghi-dinh-261-2026-nd-cp-9181b570e243ff0fc789014c7e8f23bb/dieu-4) (2026-07-01; official_scale, vua): "kịch nói, múa dân gian 30%; ballet, chèo 50%"
- [VOV, phụ cấp ưu đãi nghề trong đơn vị nghệ thuật biểu diễn](https://vov.vn/van-hoa/phu-cap-uu-dai-nghe-voi-nguoi-hoat-dong-dac-thu-trong-don-vi-nghe-thuat-bieu-dien-post1312214.vov) (2026-07; news, vua): "nghệ sĩ ưu tú 40%, nghệ sĩ nhân dân 50%"

### ONET-27-2012.00 Đạo diễn, nhà sản xuất — sửa số

Áp thang viên chức (tên cấp 3, 5, 6 là hạng đạo diễn). Đạo diễn nghệ thuật, kể cả đạo diễn điện ảnh, không có phụ cấp ưu đãi trong NĐ 261/2026 (trừ khi có danh hiệu nghệ sĩ ưu tú, nhân dân). Cấp 7 (nhà sản xuất điều hành, giám đốc hãng phim) chủ yếu ở khu vực tư; số chỉ là sàn của hạng I. Số giảm 40–50% so với bản đang dùng (WageIndicator).

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Trợ lý đạo diễn / trợ lý sản xuất | 10.6 | 4.7 | Ngạch bậc: Ước lượng: trợ lý đạo diễn xếp đạo diễn nghệ thuật hạng IV B bậc 1, hệ số 1,86 × 2,53 = 4,71tr. Phụ cấp: đạo diễn nghệ thuật không có trong danh mục NĐ 261/2026. |
| 3 | Đạo diễn hạng III | 13.7 | 5.9 | Ngạch bậc: đạo diễn nghệ thuật hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp: không có trong NĐ 261/2026. |
| 4 | Đạo diễn chương trình, phim dài | 16.8 | 7.2 | Ngạch bậc: đạo diễn nghệ thuật hạng III A1 trung bình bậc 2–3, hệ số 2,83 × 2,53 = 7,17tr. Phụ cấp: không có trong NĐ 261/2026. |
| 5 | Đạo diễn hạng II | 19.8 | 11.6 | Ngạch bậc: đạo diễn nghệ thuật hạng II A2.1 trung bình bậc 1–2, hệ số 4,57 × 2,53 = 11,56tr. Phụ cấp: không có trong NĐ 261/2026. |
| 6 | Đạo diễn hạng I | 22.9 | 15.7 | Ngạch bậc: đạo diễn nghệ thuật hạng I A3.1 bậc 1, hệ số 6,20 × 2,53 = 15,69tr. Phụ cấp: không có trong NĐ 261/2026. |
| 7 | Nhà sản xuất điều hành / Giám đốc hãng phim | 26.0 | 16.6 | Ngạch bậc: Ước lượng: đạo diễn hạng I A3.1 bậc 2, hệ số 6,56 × 2,53 = 16,60tr. Phụ cấp: chưa cộng phụ cấp chức vụ giám đốc vì hãng phim có thể là doanh nghiệp, không phải đơn vị sự nghiệp. |

Nguồn:
- [Văn bản hợp nhất 7173/VBHN-BVHTTDL (TT 10/2022, sửa bởi TT 15/2025)](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/7173-vbhn-bvhttdl.pdf) (2025-12-29; official_scale, tot): "đạo diễn nghệ thuật hạng II A2.1; diễn viên hạng II A2.2"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [NĐ 261/2026/NĐ-CP ưu đãi nghề nghệ thuật biểu diễn, Điều 4](https://hethongphapluat.com/nghi-dinh-261-2026-nd-cp-9181b570e243ff0fc789014c7e8f23bb/dieu-4) (2026-07-01; official_scale, vua): "kịch nói, múa dân gian 30%; ballet, chèo 50%"

### ONET-27-2042.00 Ca sĩ, nhạc công — sửa số

Áp thang viên chức đơn vị nghệ thuật công lập theo quyết định nhóm (tên cấp là hạng). Ca sĩ, nhạc công xếp ngạch diễn viên. Mức ưu đãi của ca sĩ là ước lượng (30%); hát dân ca 40%, thanh nhạc opera 50%. Cấp 6 tính theo chỉ huy âm nhạc (50%); nếu là nhạc sĩ sáng tác thì không có phụ cấp (≈12tr). Ca sĩ biểu diễn thương mại tư nhân có thu nhập khác hẳn (CareerLink: 10–18tr cho 1–3 năm).

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Ca sĩ, nhạc công hạng IV | 11.2 | 6.4 | Ngạch bậc: diễn viên hạng IV B trung bình bậc 1–2, hệ số 1,96 × 2,53 = 4,96tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 1,49tr (NĐ 261/2026; Ước lượng: ca sĩ xếp vào 'thể hiện ca khúc mới' (nhóm c, 30%), văn bản không có chữ 'ca sĩ'; nhạc công 20–50% tuỳ nhạc cụ). |
| 3 | Ca sĩ, nhạc công hạng III | 14.9 | 8.2 | Ngạch bậc: diễn viên hạng III A1 trung bình bậc 1–2, hệ số 2,50 × 2,53 = 6,34tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 1,90tr (NĐ 261/2026; Ước lượng: ca sĩ xếp vào 'thể hiện ca khúc mới' (nhóm c, 30%), văn bản không có chữ 'ca sĩ'; nhạc công 20–50% tuỳ nhạc cụ). |
| 4 | Ca sĩ, nghệ sĩ độc tấu | 18.6 | 9.3 | Ngạch bậc: diễn viên hạng III A1 trung bình bậc 2–3, hệ số 2,83 × 2,53 = 7,17tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 2,15tr (NĐ 261/2026; Ước lượng: ca sĩ xếp vào 'thể hiện ca khúc mới' (nhóm c, 30%), văn bản không có chữ 'ca sĩ'; nhạc công 20–50% tuỳ nhạc cụ). |
| 5 | Ca sĩ, nhạc công hạng II | 22.3 | 13.7 | Ngạch bậc: diễn viên hạng II A2.2 trung bình bậc 1–2, hệ số 4,17 × 2,53 = 10,55tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 3,17tr (NĐ 261/2026; Ước lượng: ca sĩ xếp vào 'thể hiện ca khúc mới' (nhóm c, 30%), văn bản không có chữ 'ca sĩ'; nhạc công 20–50% tuỳ nhạc cụ). |
| 6 | Nhạc sĩ, chỉ huy âm nhạc | 26.0 | 18.0 | Ngạch bậc: đạo diễn nghệ thuật (chỉ huy âm nhạc) hạng II A2.1 bậc 2, hệ số 4,74 × 2,53 = 11,99tr. Phụ cấp ưu đãi nghề 50% × (hệ số) × 2,53 = 6,00tr (NĐ 261/2026 nhóm a, chỉ huy dàn nhạc và hợp xướng; nhạc sĩ sáng tác không có phụ cấp). |

Nguồn:
- [Văn bản hợp nhất 7173/VBHN-BVHTTDL (TT 10/2022, sửa bởi TT 15/2025)](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/7173-vbhn-bvhttdl.pdf) (2025-12-29; official_scale, tot): "đạo diễn nghệ thuật hạng II A2.1; diễn viên hạng II A2.2"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [NĐ 261/2026/NĐ-CP ưu đãi nghề nghệ thuật biểu diễn, Điều 4](https://hethongphapluat.com/nghi-dinh-261-2026-nd-cp-9181b570e243ff0fc789014c7e8f23bb/dieu-4) (2026-07-01; official_scale, vua): "kịch nói, múa dân gian 30%; ballet, chèo 50%"
- [VOV, phụ cấp ưu đãi nghề trong đơn vị nghệ thuật biểu diễn](https://vov.vn/van-hoa/phu-cap-uu-dai-nghe-voi-nguoi-hoat-dong-dac-thu-trong-don-vi-nghe-thuat-bieu-dien-post1312214.vov) (2026-07; news, vua): "nghệ sĩ ưu tú 40%, nghệ sĩ nhân dân 50%"

### ONET-27-2031.00 Diễn viên múa — sửa số

Diễn viên múa dân gian, đương đại 30%, ballet 50% (đến 30/6/2027; sau đó 40%, 60%). Biên đạo, huấn luyện múa không có trong Điều 4 NĐ 261/2026 nên cấp 5 thấp hơn cấp 4; nếu biên đạo có danh hiệu nghệ sĩ ưu tú thì cộng 40%.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 1 | Diễn viên múa hạng IV | 9.7 | 6.4 | Ngạch bậc: diễn viên hạng IV B trung bình bậc 1–2, hệ số 1,96 × 2,53 = 4,96tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 1,49tr (NĐ 261/2026, múa dân gian, đương đại (nhóm c), mức đến 30/6/2027; ballet 50%). |
| 2 | Diễn viên múa hạng III | 11.2 | 8.2 | Ngạch bậc: diễn viên hạng III A1 trung bình bậc 1–2, hệ số 2,50 × 2,53 = 6,34tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 1,90tr (NĐ 261/2026, múa dân gian, đương đại (nhóm c), mức đến 30/6/2027; ballet 50%). |
| 3 | Diễn viên múa chính (solist) | 12.7 | 9.3 | Ngạch bậc: diễn viên hạng III A1 trung bình bậc 2–3, hệ số 2,83 × 2,53 = 7,17tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 2,15tr (NĐ 261/2026, múa dân gian, đương đại (nhóm c), mức đến 30/6/2027; ballet 50%). |
| 4 | Diễn viên múa hạng II | 14.2 | 13.7 | Ngạch bậc: diễn viên hạng II A2.2 trung bình bậc 1–2, hệ số 4,17 × 2,53 = 10,55tr. Phụ cấp ưu đãi nghề 30% × (hệ số) × 2,53 = 3,17tr (NĐ 261/2026, múa dân gian, đương đại (nhóm c), mức đến 30/6/2027; ballet 50%). |
| 5 | Biên đạo múa / huấn luyện múa | 15.7 | 12.0 | Ngạch bậc: đạo diễn nghệ thuật hạng II A2.1 bậc 2, hệ số 4,74 × 2,53 = 11,99tr. Phụ cấp: biên đạo, huấn luyện múa không có trong danh mục NĐ 261/2026 Điều 4. |

Nguồn:
- [Văn bản hợp nhất 7173/VBHN-BVHTTDL (TT 10/2022, sửa bởi TT 15/2025)](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/7173-vbhn-bvhttdl.pdf) (2025-12-29; official_scale, tot): "đạo diễn nghệ thuật hạng II A2.1; diễn viên hạng II A2.2"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [NĐ 261/2026/NĐ-CP ưu đãi nghề nghệ thuật biểu diễn, Điều 4](https://hethongphapluat.com/nghi-dinh-261-2026-nd-cp-9181b570e243ff0fc789014c7e8f23bb/dieu-4) (2026-07-01; official_scale, vua): "kịch nói, múa dân gian 30%; ballet, chèo 50%"
- [VOV, phụ cấp ưu đãi nghề trong đơn vị nghệ thuật biểu diễn](https://vov.vn/van-hoa/phu-cap-uu-dai-nghe-voi-nguoi-hoat-dong-dac-thu-trong-don-vi-nghe-thuat-bieu-dien-post1312214.vov) (2026-07; news, vua): "nghệ sĩ ưu tú 40%, nghệ sĩ nhân dân 50%"

### ONET-27-2021.00 Vận động viên, huấn luyện viên thể thao — sửa số

Theo luật nhóm cộng tiền công NĐ 349/2025. Văn bản (Điều 4 khoản 1, theo LuatVietnam) không cho HLV viên chức cộng tiền công vào lương mà giữ lương và bù chênh lệch nếu lương bình quân ngày (lương tháng chia 26) thấp hơn mức ngày; tôi áp đúng cơ chế này (lấy max), cộng thẳng sẽ tính dư. VĐV không hưởng lương ngân sách nhận đúng tiền công theo ngày. Số ngày 26/tháng và việc gán hạng VĐV, HLV vào đội nào là ước lượng. Cấp 1–2 thấp (2,9–3,9tr) vì đội năng khiếu, trẻ tỉnh còn được bao ăn ở; tiền ăn không tính.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 1 | Vận động viên năng khiếu | 8.1 | 2.9 | Tiền công tập trung NĐ 349/2025, VĐV đội năng khiếu tỉnh: 110.000 đồng/ngày × 26 ngày = 2,86tr. Ước lượng: 26 ngày tập trung/tháng (NĐ 349/2025 lấy 26 ngày làm mốc tính làm thêm và lương bình quân ngày); VĐV năng khiếu ở đội năng khiếu. VĐV không hưởng lương ngân sách nên không có phần ngạch bậc. |
| 2 | Vận động viên cấp 2 | 8.9 | 3.9 | Tiền công tập trung NĐ 349/2025, VĐV đội tuyển trẻ tỉnh: 150.000 đồng/ngày × 26 ngày = 3,90tr. Ước lượng: 26 ngày tập trung/tháng (NĐ 349/2025 lấy 26 ngày làm mốc tính làm thêm và lương bình quân ngày); VĐV cấp 2 ở đội trẻ tỉnh. VĐV không hưởng lương ngân sách nên không có phần ngạch bậc. |
| 3 | Vận động viên cấp 1 | 9.8 | 9.4 | Tiền công tập trung NĐ 349/2025, VĐV đội tuyển tỉnh, ngành: 360.000 đồng/ngày × 26 ngày = 9,36tr. Ước lượng: 26 ngày tập trung/tháng (NĐ 349/2025 lấy 26 ngày làm mốc tính làm thêm và lương bình quân ngày); VĐV cấp 1 ở đội tuyển tỉnh. VĐV không hưởng lương ngân sách nên không có phần ngạch bậc. |
| 4 | Vận động viên kiện tướng | 10.6 | 14.3 | Tiền công tập trung NĐ 349/2025, VĐV đội tuyển quốc gia: 550.000 đồng/ngày × 26 ngày = 14,30tr. Ước lượng: 26 ngày tập trung/tháng (NĐ 349/2025 lấy 26 ngày làm mốc tính làm thêm và lương bình quân ngày); kiện tướng ở đội tuyển quốc gia; nếu ở đội tuyển tỉnh thì 9,36tr. VĐV không hưởng lương ngân sách nên không có phần ngạch bậc. |
| 5 | Huấn luyện viên (hạng III) | 11.5 | 11.2 | Ngạch bậc: HLV hạng III A1 trung bình bậc 3–4, hệ số 3,17 × 2,53 = 8,01tr. Phụ cấp: không có ưu đãi nghề cho HLV. Tiền công NĐ 349/2025, HLV đội tuyển tỉnh: 430.000 đồng/ngày × 26 = 11,18tr; HLV là viên chức giữ lương và được bù chênh lệch khi lương/26 thấp hơn mức ngày, nên thu nhập khi tập trung = max = 11,18tr. Ước lượng: tập trung đủ 26 ngày/tháng, đội tương ứng với hạng là giả định. |
| 6 | Huấn luyện viên chính (hạng II) | 12.3 | 14.3 | Ngạch bậc: HLV chính hạng II A2.1 trung bình bậc 1–2, hệ số 4,57 × 2,53 = 11,56tr. Phụ cấp: không có ưu đãi nghề cho HLV. Tiền công NĐ 349/2025, HLV đội tuyển trẻ quốc gia: 550.000 đồng/ngày × 26 = 14,30tr; HLV là viên chức giữ lương và được bù chênh lệch khi lương/26 thấp hơn mức ngày, nên thu nhập khi tập trung = max = 14,30tr. Ước lượng: tập trung đủ 26 ngày/tháng, đội tương ứng với hạng là giả định. |
| 7 | Huấn luyện viên cao cấp (hạng I) | 13.2 | 19.5 | Ngạch bậc: HLV cao cấp hạng I A3.1 bậc 1, hệ số 6,20 × 2,53 = 15,69tr. Phụ cấp: không có ưu đãi nghề cho HLV. Tiền công NĐ 349/2025, HLV đội tuyển quốc gia: 750.000 đồng/ngày × 26 = 19,50tr; HLV là viên chức giữ lương và được bù chênh lệch khi lương/26 thấp hơn mức ngày, nên thu nhập khi tập trung = max = 19,50tr. Ước lượng: tập trung đủ 26 ngày/tháng, đội tương ứng với hạng là giả định. |

Nguồn:
- [Thông tư 07/2022/TT-BVHTTDL huấn luyện viên thể thao](https://sonoivu.ninhbinh.gov.vn/img/file/2022/Quy%204/tt07-166668762597116338552.pdf) (2022-10-25; official_scale, tot): "HLV cao cấp A3.1; HLV chính A2.1; HLV A1"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [NĐ 349/2025/NĐ-CP chế độ thành viên đội thể thao, LuatVietnam](https://luatvietnam.vn/chinh-sach/nghi-dinh-349-2025-nd-cp-che-do-chinh-sach-cho-thanh-vien-doi-the-thao-tap-huan-thi-dau-423053-d1.html) (2026-02-15; official_scale, vua): "đội tuyển tỉnh: HLV 430.000, VĐV 360.000 đồng/ngày"
- [Nhân Dân, tăng chế độ cho HLV, VĐV đội tuyển](https://nhandan.vn/tang-che-do-danh-cho-huan-luyen-vien-van-dong-vien-cac-doi-tuyen-duoc-tap-trung-tap-huan-thi-dau-post935517.html) (2026-01; news, vua): "VĐV đội tuyển quốc gia 550.000 đồng/ngày"

### ONET-27-3023.00 Phóng viên, nhà báo — sửa số

Áp thang viên chức (tên cấp 3, 5, 6 là hạng phóng viên). Không có phụ cấp ưu đãi nghề cho báo chí; nhuận bút, thu nhập tăng thêm không tính (CareerLink ghi có thể cộng 30–50%). Cấp 7 thấp hơn cấp 6 vì trưởng ban thường ở hạng II; nhóm cần xem có giữ thứ tự cấp. Số giảm 30–55% so với bản đang dùng.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 3 | Phóng viên (có thẻ nhà báo, hạng III) | 14.6 | 6.3 | Ngạch bậc: phóng viên hạng III A1 trung bình bậc 1–2, hệ số 2,50 × 2,53 = 6,34tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn cho phóng viên, không tính nhuận bút. |
| 4 | Phóng viên chính chuyên mục | 17.8 | 7.2 | Ngạch bậc: phóng viên hạng III A1 trung bình bậc 2–3, hệ số 2,83 × 2,53 = 7,17tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn, không tính nhuận bút. |
| 5 | Phóng viên hạng II | 21.0 | 11.6 | Ngạch bậc: phóng viên hạng II A2.1 trung bình bậc 1–2, hệ số 4,57 × 2,53 = 11,56tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn, không tính nhuận bút. |
| 6 | Phóng viên hạng I / bình luận viên | 24.1 | 15.7 | Ngạch bậc: phóng viên hạng I A3.1 bậc 1, hệ số 6,20 × 2,53 = 15,69tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn, không tính nhuận bút. |
| 7 | Trưởng ban biên tập | 27.3 | 13.6 | Ngạch bậc: Ước lượng ngạch: phóng viên hạng II A2.1 bậc 3, hệ số 5,08 × 2,53 = 12,85tr. Phụ cấp chức vụ 0,30 × 2,53 = 0,76tr (trưởng ban, cơ quan báo chí hạng III (giả định báo tỉnh), TT 67/2006; báo hạng I là 0,60). Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |

Nguồn:
- [Thông tư 13/2022/TT-BTTTT phóng viên, biên tập viên, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/412963-thong-tu-so-13-2022-tt-btttt-ngay-26-08-2022-cua-bo-truong-bo-thong-tin-va-truyen-thong-quy-dinh-ma-so-tieu-chuan-chuc-danh-nghe-nghiep-va-xep-luong-doi-voi-vien-chuc-bien-tap-vien-phong-vien-bien-dich-vien-va-dao-dien-truyen-hinh-thuoc-chuyen-nganh-thong-tin-va-truyen-thong) (2022-10-10; official_scale, tot): "hạng I A3.1; II A2.1; III A1; không có hạng IV"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [Thông tư 67/2006/TT-BVHTT phụ cấp chức vụ đơn vị văn hoá thông tin, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/271041-thong-tu-67-2006-tt-bvhtt-huong-dan-phan-hang-va-thuc-hien-che-do-phu-cap-chuc-vu-lanh-dao-trong-cac-to-chuc-su-nghiep-dich-vu-cong-lap-hoat-dong-van-hoa-thong-tin-do-bo-van-hoa-va-thong-tin-ban-hanh) (2006-09-07 (ghi còn hiệu lực); official_scale, yeu): "giám đốc bảo tàng hạng III 0,65; trưởng ban hạng III 0,30"

### ONET-27-4014.00 Kỹ thuật viên âm thanh, ánh sáng, phát sóng — sửa số

Âm thanh viên hạng I–IV là chức danh phát thanh truyền hình (TT 30/2020/TT-BTTTT), không có phụ cấp ưu đãi; phụ cấp độc hại phát thanh truyền hình (TT 22/2025/TT-BVHTTDL) phụ thuộc thiết bị nên không cộng. Kỹ thuật viên âm thanh, ánh sáng sân khấu ở nhà hát công lập cộng 20% (NĐ 261/2026 nhóm đ). Bản trước giữ số thị trường 8–12tr từ tin tuyển tư nhân; theo luật nhóm số mới thấp hơn 30–45%.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Kỹ thuật viên vận hành âm thanh, ánh sáng | 9.0 | 5.0 | Ngạch bậc: Ước lượng: âm thanh viên hạng IV B trung bình bậc 1–2, hệ số 1,96 × 2,53 = 4,96tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn (nhóm đ 20% của NĐ 261/2026 chỉ cho kỹ thuật viên sân khấu ở đơn vị nghệ thuật biểu diễn). |
| 3 | Âm thanh viên hạng III | 10.0 | 6.3 | Ngạch bậc: âm thanh viên hạng III A1 trung bình bậc 1–2, hệ số 2,50 × 2,53 = 6,34tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn cho âm thanh viên phát thanh truyền hình. |
| 4 | Âm thanh viên hạng II | 11.0 | 10.6 | Ngạch bậc: âm thanh viên hạng II A2.2 trung bình bậc 1–2, hệ số 4,17 × 2,53 = 10,55tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |
| 5 | Âm thanh viên hạng I / Kỹ sư âm thanh trưởng | 12.0 | 14.5 | Ngạch bậc: âm thanh viên hạng I A3.2 bậc 1, hệ số 5,75 × 2,53 = 14,55tr. Phụ cấp: không có phụ cấp ưu đãi, đặc thù chắc chắn. |

Nguồn:
- [Thông tư 30/2020/TT-BTTTT âm thanh viên, phát thanh viên (bản scan Sở Nội vụ Hưng Yên)](https://sonv.hungyen.gov.vn/portal/VanBan/2020-11/da0266d728f3181d[vanbanphapluat.co]%2030-2020-tt-btttt.pdf) (2020-12-12; official_scale, vua): "hạng I A3.2; II A2.2; III A1; IV B"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [NĐ 261/2026/NĐ-CP ưu đãi nghề nghệ thuật biểu diễn, Điều 4](https://hethongphapluat.com/nghi-dinh-261-2026-nd-cp-9181b570e243ff0fc789014c7e8f23bb/dieu-4) (2026-07-01; official_scale, vua): "kịch nói, múa dân gian 30%; ballet, chèo 50%"

### ONET-29-2043.00 Nhân viên cấp cứu ngoại viện — sửa số

Kiểm lại theo luật nhóm 19/11. Bản trước cộng 60% theo NĐ 56/2011; NĐ 350/2026/NĐ-CP (hiệu lực 9/9/2026, áp dụng từ 1/1/2026) đã thay NĐ 56/2011, nhóm hồi sức cấp cứu (gồm cấp cứu) hưởng 80%, viên chức không trực tiếp chuyên môn ở cơ sở cấp cứu ngoại viện 40%. Chưa có câu văn bản nói thẳng nhân viên 115 thuộc nhóm 80%; nếu không thì mức thấp hơn. Không cộng phụ cấp đặc thù NĐ 192/2026 (trực, thủ thuật tính theo ca). Bậc theo năm: 3 năm/bậc.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 1 | Cấp cứu viên ngoại viện thực hành | 6.0 | 10.7 | Ngạch bậc: điều dưỡng hạng III A1 bậc 1, hệ số 2,34 × 2,53 = 5,92tr. Phụ cấp ưu đãi nghề 80% × (hệ số) × 2,53 = 4,74tr (NĐ 350/2026, nhóm hồi sức cấp cứu; nhân viên chuyên môn 115 thuộc nhóm này là suy luận). |
| 2 | Cấp cứu viên ngoại viện (có giấy phép) | 8.2 | 11.4 | Ngạch bậc: điều dưỡng hạng III A1 trung bình bậc 1–2, hệ số 2,50 × 2,53 = 6,34tr. Phụ cấp ưu đãi nghề 80% × (hệ số) × 2,53 = 5,07tr (NĐ 350/2026, nhóm hồi sức cấp cứu; nhân viên chuyên môn 115 thuộc nhóm này là suy luận). |
| 3 | Cấp cứu viên chính / trưởng kíp xe cấp cứu | 10.5 | 12.9 | Ngạch bậc: điều dưỡng hạng III A1 trung bình bậc 2–3, hệ số 2,83 × 2,53 = 7,17tr. Phụ cấp ưu đãi nghề 80% × (hệ số) × 2,53 = 5,74tr (NĐ 350/2026, nhóm hồi sức cấp cứu; nhân viên chuyên môn 115 thuộc nhóm này là suy luận). |
| 4 | Điều phối viên cấp cứu 115 | 12.8 | 14.4 | Ngạch bậc: điều dưỡng hạng III A1 trung bình bậc 3–4, hệ số 3,17 × 2,53 = 8,01tr. Phụ cấp ưu đãi nghề 80% × (hệ số) × 2,53 = 6,41tr (NĐ 350/2026, nhóm hồi sức cấp cứu; nhân viên chuyên môn 115 thuộc nhóm này là suy luận). |
| 5 | Trưởng trạm / đội cấp cứu ngoại viện | 15.0 | 15.9 | Ngạch bậc: điều dưỡng hạng III A1 trung bình bậc 4–5, hệ số 3,50 × 2,53 = 8,84tr. Phụ cấp ưu đãi nghề 80% × (hệ số) × 2,53 = 7,07tr (NĐ 350/2026, nhóm hồi sức cấp cứu; nhân viên chuyên môn 115 thuộc nhóm này là suy luận; chưa cộng phụ cấp chức vụ trưởng trạm vì chưa tìm được hệ số cho trung tâm 115). |

Nguồn:
- [Văn bản hợp nhất 10/VBHN-BYT, chức danh điều dưỡng](https://luatvietnam.vn/lao-dong/van-ban-hop-nhat-10-vbhn-byt-233099-d5.html) (2022-10-14; official_scale, tot): "hạng III loại A1; hạng IV loại B"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [NĐ 350/2026/NĐ-CP phụ cấp ưu đãi nghề y tế, LuatVietnam](https://luatvietnam.vn/lao-dong/nghi-dinh-350-2026-nd-cp-che-do-phu-cap-uu-dai-nghe-cho-nhan-vien-y-te-447182-d1.html) (2026-09-09; official_scale, vua): "6 mức 80, 70, 60, 50, 40, 30%; thay NĐ 56/2011"
- [Sức khoẻ và Đời sống, chính thức tăng phụ cấp ưu đãi nghề y tế](https://suckhoedoisong.vn/chinh-thuc-tang-phu-cap-uu-dai-nghe-cho-nhan-vien-y-te-169260911150332331.htm) (2026-09-11; news, vua): "trạm y tế xã 70%; hồi sức cấp cứu 80%"

### ONET-33-2022.00 Kiểm lâm — sửa số

Ưu đãi nghề kiểm lâm theo QĐ 132/2006/QĐ-TTg và TTLT 64/2006 (caselaw ghi còn hiệu lực, chưa thấy văn bản thay); lấy mức không có phụ cấp khu vực, vùng có phụ cấp khu vực cao hơn (tới 50%). Phụ cấp chức vụ theo TT 14/2006/TT-BNN, chưa chắc còn nguyên sau NĐ 07/2026 và sắp xếp chi cục kiểm lâm năm 2025. Bậc theo năm: 3 năm/bậc (ngạch B 2 năm/bậc).

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 1 | Kiểm lâm viên trung cấp | 5.9 | 5.4 | Ngạch bậc: kiểm lâm viên trung cấp B bậc 1, hệ số 1,86 × 2,53 = 4,71tr. Phụ cấp ưu đãi nghề 15% × (hệ số) × 2,53 = 0,71tr (QĐ 132/2006, kiểm lâm hạt, trạm không phụ cấp khu vực). |
| 2 | Kiểm lâm viên, kiểm lâm địa bàn xã | 7.3 | 7.9 | Ngạch bậc: kiểm lâm viên A1 trung bình bậc 1–2, hệ số 2,50 × 2,53 = 6,34tr. Phụ cấp ưu đãi nghề 25% × (hệ số) × 2,53 = 1,58tr (QĐ 132/2006, kiểm lâm địa bàn xã không phụ cấp khu vực). |
| 3 | Đội trưởng đội kiểm lâm cơ động và PCCC rừng | 8.6 | 10.4 | Ngạch bậc: kiểm lâm viên A1 trung bình bậc 3–4, hệ số 3,17 × 2,53 = 8,01tr. Phụ cấp chức vụ 0,40 × 2,53 = 1,01tr (đội trưởng đội kiểm lâm cơ động, TT 14/2006). Phụ cấp ưu đãi nghề 15% × (hệ số + chức vụ) × 2,53 = 1,35tr (QĐ 132/2006, đội kiểm lâm cơ động). |
| 4 | Kiểm lâm viên chính, hạt phó hạt kiểm lâm | 9.9 | 14.2 | Ngạch bậc: kiểm lâm viên chính A2.1 trung bình bậc 1–2, hệ số 4,57 × 2,53 = 11,56tr. Phụ cấp chức vụ 0,30 × 2,53 = 0,76tr (phó hạt trưởng, TT 14/2006). Phụ cấp ưu đãi nghề 15% × (hệ số + chức vụ) × 2,53 = 1,85tr (QĐ 132/2006, hạt kiểm lâm không phụ cấp khu vực). |
| 5 | Hạt trưởng hạt kiểm lâm | 11.3 | 15.4 | Ngạch bậc: kiểm lâm viên chính A2.1 trung bình bậc 2–3, hệ số 4,91 × 2,53 = 12,42tr. Phụ cấp chức vụ 0,40 × 2,53 = 1,01tr (hạt trưởng, TT 14/2006). Phụ cấp ưu đãi nghề 15% × (hệ số + chức vụ) × 2,53 = 2,02tr (QĐ 132/2006, hạt kiểm lâm không phụ cấp khu vực). |
| 6 | Chi cục trưởng chi cục kiểm lâm | 12.6 | 17.5 | Ngạch bậc: kiểm lâm viên chính A2.1 trung bình bậc 4–5, hệ số 5,59 × 2,53 = 14,14tr. Phụ cấp chức vụ 0,70 × 2,53 = 1,77tr (chi cục trưởng chi cục loại II, TT 14/2006). Phụ cấp ưu đãi nghề 10% × (hệ số + chức vụ) × 2,53 = 1,59tr (QĐ 132/2006, chi cục kiểm lâm). |

Nguồn:
- [Thông tư 08/2022/TT-BNNPTNT ngạch kiểm lâm, LuatVietnam](https://luatvietnam.vn/can-bo/thong-tu-08-2022-tt-bnnptnt-227888-d1.html) (2022-08-11; official_scale, tot): "kiểm lâm viên chính A2.1; kiểm lâm viên A1; trung cấp B"
- [LuatVietnam, Bảng lương cán bộ, công chức, viên chức năm 2026](https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html) (2026-05-17; official_scale, tot): "lương cơ sở 2.530.000 đồng từ 01/7/2026; hệ số từng bậc"
- [TTLT 64/2006 hướng dẫn QĐ 132/2006/QĐ-TTg ưu đãi nghề kiểm lâm, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/277947-thong-tu-lien-tich-64-2006-ttlt-bnn-bnv-btc-huong-dan-quyet-dinh-132-2006-qd-ttg-quy-dinh-che-do-phu-cap-uu-dai-theo-nghe-doi-voi-cong-chuc-vien-chuc-nganh-kiem-lam-bao-ve-thuc-vat-thu-y-va-kiem-soat-de-dieu-do-bo-nong-nghiep-va-phat-trien-nong-thon-bo-noi-vu-bo-tai-chinh-ban-hanh) (2006-09-24 (ghi còn hiệu lực); official_scale, vua): "hạt, trạm không phụ cấp khu vực 15%; chi cục 10%"
- [Thông tư 14/2006/TT-BNN phụ cấp chức vụ kiểm lâm địa phương, caselaw.vn](https://caselaw.vn/van-ban-phap-luat/271195-thong-tu-14-2006-tt-bnn-huong-dan-tam-thoi-che-do-phu-cap-chuc-vu-lanh-dao-nganh-kiem-lam-dia-phuong-do-bo-nong-nghiep-va-phat-trien-nong-thon-ban-hanh) (2006-04-09 (ghi còn hiệu lực); official_scale, yeu): "chi cục trưởng 0,8/0,7; hạt trưởng 0,4"

### ONET-39-5092.00 Thợ làm móng — sửa số

Cấp 4 là cấp làm việc (người đào tạo học viên), không phải cấp đào tạo. 4 tin giáo viên nail có số (3 trên website trung tâm, 1 trên 123job), mẫu nhỏ, thiên về trung tâm đào tạo ở TP.HCM. Cấp 5 (12,0tr) nay thấp hơn cấp 4; số cấp 5 vốn là ước lượng yếu, nhóm cần xem có nâng lên ít nhất 13tr để giữ thứ tự hay không.

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Thợ nail | 6.8 | 7.5 | Giữ theo kiem_luong_nguon_yeu: tin nail TP.HCM 11/2026 (Bình Tân 7–9, 6–10tr; Quận 1 8–10tr). |
| 3 | Thợ nail chính | 7.7 | 10.0 | Giữ theo kiem_luong_nguon_yeu: thợ chính 8–10tr + 10% bill + tip; kinh nghiệm 1–3 năm 10–15tr. |
| 4 | Thợ nail cấp cao/đào tạo học viên | 8.6 | 13.0 | Ước lượng: trung điểm 3 tin giáo viên dạy nail có lương tháng (Lé Charme 10–15 → 12,5; Be You 9–15 → 12; Lynn 12–20 → 16, chưa tính KPI 500 nghìn/học viên) và tin bán thời gian 100–150 nghìn/giờ; trung bình ≈12,9, làm tròn 13,0. |
| 5 | Chủ/quản lý tiệm nail | 9.5 | 12.0 | Giữ theo kiem_luong_nguon_yeu (Ước lượng, yếu: không có tin chủ, quản lý tiệm). |

Nguồn:
- [123job, Giáo viên dạy nail, Lé Charme (TP.HCM)](https://123job.vn/viec-lam/giao-vien-day-nail-j9KQGgRnqA) (2025-12-02 (hạn nộp); job_ads, vua): "10-15 triệu; ít nhất 1 năm dạy nail"
- [Be You Nail Academy, tuyển giáo viên dạy nail](https://beyounail.vn/tuyen-dung-giao-vien-day-nail-chuyen-bot/) (2025-07-08; job_ads, vua): "khoảng 9.000.000đ đến 15.000.000đ/tháng"
- [Lynn Training Academy, tuyển giáo viên dạy nail](https://lynn.com.vn/tuyen-giao-vien-day-nail) (không ghi ngày; job_ads, yeu): "lương 12-20 triệu + KPI 500.000đ/học viên"
- [Việc Làm Tốt, thợ làm nail thu nhập bao nhiêu](https://www.vieclamtot.com/kinh-nghiem/tho-lam-nail-thu-nhap-bao-nhieu.html) (2026-04-28; career_guide, vua): "thợ chính 12-18 triệu/tháng thường"

### ONET-53-4011.00 Lái tàu hoả, tàu điện — giữ số

Bị sót ở lượt trước (cờ nguon_yeu, nguồn 2/2022). Nguồn mới 2025–2026 chỉ có thu nhập bình quân toàn doanh nghiệp: VNR ≈14tr (2025), ≈13tr (2024); Hanoi Metro 13,5tr (2025); Vận tải đường sắt 13,5tr (kế hoạch 2025). Tổng giám đốc Hanoi Metro (11/2022) nói lái tàu đủ ngày công 12–13tr. Số đang dùng 13,4–15,0tr nằm sát và trên bình quân doanh nghiệp, hợp lý cho lái tàu có giấy phép; giữ, nâng lên vừa. Cấp 6 (giám đốc xí nghiệp đầu máy) không có nguồn. Không có tin tuyển lái tàu có lương (123job, Joboko, TopCV, VietnamWorks, CareerViet).

| Cấp | Tên cấp | Đang dùng (tr) | Đề xuất (tr) | Cách |
|---|---|---|---|---|
| 2 | Phụ lái tàu | 13.4 | 13.4 | Giữ số đang dùng; nguồn mới chỉ có thu nhập bình quân toàn doanh nghiệp (13–14tr), không có số theo cấp. |
| 3 | Lái tàu (có giấy phép lái tàu) | 13.8 | 13.8 | Giữ số đang dùng; nguồn mới chỉ có thu nhập bình quân toàn doanh nghiệp (13–14tr), không có số theo cấp. |
| 4 | Lái tàu chính tuyến khách đường dài, lái tàu hướng dẫn | 14.2 | 14.2 | Giữ số đang dùng; nguồn mới chỉ có thu nhập bình quân toàn doanh nghiệp (13–14tr), không có số theo cấp. |
| 5 | Lái tàu giáo viên/đội trưởng đội lái máy | 14.6 | 14.6 | Giữ số đang dùng; nguồn mới chỉ có thu nhập bình quân toàn doanh nghiệp (13–14tr), không có số theo cấp. |
| 6 | Giám đốc xí nghiệp đầu máy | 15.0 | 15.0 | Giữ số đang dùng; nguồn mới chỉ có thu nhập bình quân toàn doanh nghiệp (13–14tr), không có số theo cấp. |

Nguồn:
- [Nhân Dân, ngành đường sắt năm 2025 (tổng kết VNR)](https://nhandan.vn/nam-2025-nganh-duong-sat-dat-loi-nhuan-139-ty-dong-post933551.html) (2025-12-28; statistics, vua): "thu nhập bình quân khoảng 14 triệu đồng/người/tháng"
- [Pháp Luật TP.HCM, lương người lao động đường sắt năm 2024](https://tuoitre.vn/plo/luong-nguoi-lao-dong-duong-sat-nam-2024-tang-115-post828735.html) (2025-01-06; statistics, vua): "thu nhập bình quân gần 13 triệu đồng mỗi người/tháng"
- [VTV, Metro Hà Nội năm 2025](https://vtv.vn/metro-ha-noi-don-gan-21-trieu-luot-khach-nam-2025-100260115143009934.htm) (2026-01-15; statistics, vua): "thu nhập bình quân đạt 13,5 triệu đồng một tháng"
- [VTC News, Tổng giám đốc Hanoi Metro về thu nhập lái tàu](https://vtcnews.vn/metro-cat-linh-ha-dong-da-dan-hinh-thanh-van-hoa-giao-thong-moi-ar713007.html) (2022-11-11; news, vua): "lái tàu đủ ngày công khoảng 12-13 triệu đồng/tháng"
- [Tiền Phong, Công ty CP Vận tải đường sắt kế hoạch 2025](https://tienphong.vn/cong-ty-van-tai-duong-sat-bao-lai-ngay-sau-sap-nhap-post1723915.tpo) (2025-03-11; statistics, vua): "tiền lương bình quân từ 11,8 lên 13,5 triệu"
