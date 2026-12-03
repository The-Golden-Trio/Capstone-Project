# Kiểm lương: nghề nội suy lệch, ngoại lệ và lệch LFS (19/11/2026)

Phạm vi: 18 nghề cờ `noi_suy_lech`, 2 nghề `ngoai_le`, các nghề ngoài IT cờ `lech_lfs` (`kiem_luong.md`). Bỏ qua cấp đào tạo (`cap_dao_tao` = 1). Kết quả máy đọc: `kiem_luong_noi_suy.json`.

Tổng: 20 nghề; `chua_ro` 1, `giu` 4, `sua` 15.

## Cách gán

- Mỗi cấp làm việc nhận khung của nguồn có nhãn năm kinh nghiệm hoặc chức danh khớp nhất với `years_experience` và `ten_cap`; lấy trung điểm khung.
- Cấp nằm giữa hai khung của nguồn: nội suy tuyến tính theo năm giữa trung điểm hai khung, ghi rõ ở từng cấp.
- Mức hiếm (partner, tổng quản lý khách sạn 5 sao, "có tên tuổi") chỉ cho cấp cuối, lấy trung điểm khung đó; cấp kề cuối cùng khung lấy cận dưới.
- `giu`: mọi cấp làm việc của số nội suy cũ đã nằm trong khung tương ứng của nguồn; `by_level` ghi lại đúng số cũ để gộp không đổi gì.
- Đơn vị triệu đồng/tháng, tổng thu nhập khi nguồn tách lương cơ bản và tổng thu nhập (tiếp viên, khách sạn), vì các nghề khác trong bộ dữ liệu cũng là thu nhập gộp.
- Trang CareerLink mở lại ngày 19/11/2026 bằng công cụ đọc trang; số khớp với số đã ghi trong `salary_reference.json` trừ chỗ ghi ở từng nghề.
- Nguồn thứ hai do agent tra web mở và đọc ngày 19/11/2026. Công cụ đọc trang tóm tắt bằng mô hình nhỏ, nên câu trích có thể lệch vài chữ so với nguyên văn; đối lại trước khi trích vào báo cáo.
- Tỉ giá USD chỉ dùng khi nguồn đã tự quy đổi (CafeF ~26.000 đ/USD); không tự quy đổi số mới.
- Hai nghề trùng phạm vi session nguồn yếu: chăm sóc thú cưng (ONET-39-2021.00), môi giới chứng khoán (ONET-41-3031.00). Khi gộp nên so hai bản, giữ bản có nguồn tốt hơn.

## Tóm tắt

| Mã              | Nghề                                         | Cờ                                         | Kết luận  | Trung vị cũ | Trung vị mới | Cấp thấp · cao mới |
| --------------- | -------------------------------------------- | ------------------------------------------ | --------- | ----------- | ------------ | ------------------ |
| ONET-23-1011.00 | Luật sư                                      | noi_suy_lech dao_tao_cao ngoai_le lech_lfs | `sua`     | 152         | 60           | 30 · 140           |
| ONET-17-2041.00 | Kỹ sư hoá học, vật liệu                      | noi_suy_lech                               | `giu`     | 27.5        | 27.5         | 15 · 40            |
| ONET-17-2151.00 | Kỹ sư mỏ, dầu khí                            | noi_suy_lech                               | `giu`     | 27.5        | 27.5         | 15 · 40            |
| ONET-19-1029.04 | Nhà sinh học, chuyên viên công nghệ sinh học | noi_suy_lech                               | `giu`     | 26.2        | 26.25        | 12.5 · 40          |
| ONET-19-3033.00 | Nhà tâm lý học                               | noi_suy_lech                               | `sua`     | 32.8        | 17.8         | 8.5 · 35           |
| ONET-29-1131.00 | Bác sĩ thú y                                 | noi_suy_lech                               | `giu`     | 20.8        | 20.8         | 11.6 · 30          |
| ONET-29-1291.00 | Y học cổ truyền, châm cứu                    | noi_suy_lech                               | `sua`     | 32.2        | 20           | 8.5 · 30           |
| ONET-39-5091.00 | Chuyên viên trang điểm                       | noi_suy_lech lech_lfs                      | `sua`     | 33.2        | 18.5         | 10 · 40            |
| ONET-41-3021.00 | Tư vấn viên bảo hiểm                         | noi_suy_lech lech_lfs                      | `sua`     | 32.5        | 30           | 5 · 60             |
| ONET-53-2031.00 | Tiếp viên                                    | noi_suy_lech dao_tao_cao lech_lfs          | `sua`     | 55.6        | 45           | 25 · 70            |
| ONET-25-4022.00 | Thủ thư, chuyên viên lưu trữ                 | noi_suy_lech                               | `sua`     | 13.1        | 10.55        | 5.9 · 16.8         |
| ONET-51-9141.00 | Kỹ thuật viên sản xuất bán dẫn               | noi_suy_lech                               | `sua`     | 21.4        | 17.5         | 12.5 · 25          |
| ONET-49-3011.00 | Kỹ thuật viên bảo dưỡng máy bay              | dao_tao_cao lech_lfs                       | `sua`     | 36          | 36           | 17.5 · 50          |
| ONET-41-9022.00 | Nhân viên môi giới bất động sản              | noi_suy_lech lech_lfs                      | `sua`     | 35.9        | 30           | 15 · 60            |
| ONET-19-3051.00 | Chuyên viên quy hoạch đô thị                 | noi_suy_lech                               | `sua`     | 27.5        | 25.5         | 10 · 45            |
| ONET-39-2021.00 | Nhân viên chăm sóc thú cưng và động vật      | nguon_yeu noi_suy_lech lech_lfs            | `sua`     | 28.8        | 17           | 8.5 · 25           |
| ONET-11-9081.00 | Quản lý khách sạn, khu nghỉ dưỡng            | noi_suy_lech lech_lfs                      | `sua`     | 59          | 42.5         | 14.8 · 100         |
| ONET-53-5021.00 | Thuyền viên, sĩ quan hàng hải                | noi_suy_lech lech_lfs                      | `sua`     | 32.1        | 35           | 9.5 · 50           |
| ONET-53-2011.00 | Phi công                                     | dao_tao_cao ngoai_le lech_lfs              | `chua_ro` | 359.6       | 286          | 120 · 468          |
| ONET-41-3031.00 | Nhân viên môi giới chứng khoán               | nguon_yeu noi_suy_lech nam_cu lech_lfs     | `sua`     | 60          | 31           | 9.6 · 115          |

Trung vị cũ: trung vị các cấp làm việc theo `kiem_luong.csv`. Trung vị mới: trung vị các cấp làm việc đã gán ở đây (triệu đồng/tháng).

## Từng nghề

### Luật sư (`ONET-23-1011.00`): `sua`

| Cấp | Tên cấp                                                       | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ------------------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Thực tập sinh pháp lý (sinh viên luật)                        | 0–1    | 8       | (đào tạo, bỏ qua) |
| 2   | Trợ lý luật sư/học viên đào tạo nghề luật sư                  | 0–1    | 40      | (đào tạo, bỏ qua) |
| 3   | Luật sư tập sự                                                | 1–2    | 72      | (đào tạo, bỏ qua) |
| 4   | Luật sư (có chứng chỉ hành nghề), luật sư cộng sự             | 2–5    | 104     | 30                |
| 5   | Luật sư cộng sự cao cấp (senior associate)                    | 5–8    | 136     | 40                |
| 6   | Luật sư thành viên (partner)                                  | 8–15   | 168     | 80                |
| 7   | Luật sư điều hành (managing partner)/trưởng văn phòng luật sư | 15+    | 200     | 140               |

- Cấp 4: Cấp 2–5 năm: cận trên khung 'associate 2–3 năm, hãng Việt Nam 20–30tr', cũng là cận dưới khung 'Senior Associate 3–7 năm 30–50tr'
- Cấp 5: Trung điểm khung 'Senior Associate 3–7 năm 30–50tr' (đúng chức danh của cấp)
- Cấp 6: Cận dưới khung 'Partner 10+ năm 80–200tr'; cấp bắt đầu từ 8 năm nên không lấy trung điểm
- Cấp 7: Trung điểm khung 'Partner 80–200tr'; mức hiếm chỉ cho cấp cuối (luật sư điều hành)

- Nguồn: CareerLink, "Mức lương ngành Luật" (2026-03-31, career_guide, vua): <https://www.careerlink.vn/cam-nang-luong/muc-luong-nganh-luat/>; "Partner / Luật sư thành viên: 80–200 triệu đồng/tháng trở lên"

Số nội suy cũ trải đều 8→200tr qua 7 cấp nên luật sư 2–5 năm nhận 104tr, gấp 2–3 lần khung 3–7 năm. Bảng của nguồn là lương gross Hà Nội và TP.HCM, nghiêng về hãng luật lớn; luật sư ở tỉnh và cơ quan nhà nước thấp hơn (nguồn ghi 12–25tr). Cấp 1–3 là cấp đào tạo (trợ lý, tập sự), để session đào tạo gán; khung nguồn cho chúng: trợ lý 0–1 năm 8–12tr, luật sư chưa có chứng chỉ 1–3 năm 15–25tr. Sau sửa vẫn cao hơn LFS nhóm chuyên môn bậc cao (~12tr) khoảng 5 lần ở trung vị, do hai cấp partner; đây là lệch thật của nghề.

### Kỹ sư hoá học, vật liệu (`ONET-17-2041.00`): `giu`

| Cấp | Tên cấp                                   | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ----------------------------------------- | ------ | ------- | ----------------- |
| 1   | Thực tập sinh kỹ thuật hoá, vật liệu      | 0      | 10      | (đào tạo, bỏ qua) |
| 2   | Kỹ sư hoá, vật liệu mới ra trường         | 0–1    | 15      | 15                |
| 3   | Kỹ sư hoá, vật liệu (Junior)              | 1–2    | 20      | 20                |
| 4   | Kỹ sư hoá, vật liệu (Middle)              | 2–4    | 25      | 25                |
| 5   | Kỹ sư hoá, vật liệu cao cấp (Senior)      | 4–7    | 30      | 30                |
| 6   | Trưởng nhóm kỹ thuật hoá, vật liệu (Lead) | 6–9    | 35      | 35                |
| 7   | Trưởng phòng công nghệ                    | 8–12   | 40      | 40                |

- Cấp 2: Giữ số cũ; nằm trong khung 'mới ra trường 10–15tr'
- Cấp 3: Giữ số cũ; 1–2 năm, giữa khung mới ra trường và khung '3–5 năm 20–30tr'
- Cấp 4: Giữ số cũ; trung điểm khung '3–5 năm 20–30tr'
- Cấp 5: Giữ số cũ; cận trên khung '3–5 năm 20–30tr', cấp 4–7 năm
- Cấp 6: Giữ số cũ; giữa cận trên 3–5 năm (30) và mốc 'chuyên gia cấp cao trên 40tr'
- Cấp 7: Giữ số cũ; cận dưới 'trên 40tr' (nguồn không cho cận trên)

- Nguồn: CareerLink, "Kỹ sư hóa học là gì" (2026-03-27, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/ky-su-hoa-hoc-la-gi>; "Trên 40 triệu VNĐ/tháng"

Cờ do high/low = 4, nhưng high của nguồn là 40tr cho chuyên gia cấp cao, không phải mức hiếm; nội suy đều 10→40 rơi đúng khung từng mốc năm. Không cần sửa.

### Kỹ sư mỏ, dầu khí (`ONET-17-2151.00`): `giu`

| Cấp | Tên cấp                            | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ---------------------------------- | ------ | ------- | ----------------- |
| 1   | Thực tập sinh kỹ thuật mỏ, dầu khí | 0      | 10      | (đào tạo, bỏ qua) |
| 2   | Kỹ sư mỏ, dầu khí mới ra trường    | 0–1    | 15      | 15                |
| 3   | Kỹ sư mỏ, dầu khí (Junior)         | 1–2    | 20      | 20                |
| 4   | Kỹ sư mỏ, dầu khí (Middle)         | 2–4    | 25      | 25                |
| 5   | Kỹ sư mỏ, dầu khí cao cấp (Senior) | 4–7    | 30      | 30                |
| 6   | Quản đốc mỏ / kỹ sư trưởng giàn    | 6–9    | 35      | 35                |
| 7   | Giám đốc điều hành mỏ              | 8–12   | 40      | 40                |

- Cấp 2: Giữ số cũ; trong khung 'mới ra trường 10–18tr'
- Cấp 3: Giữ số cũ; 1–2 năm, giữa khung mới ra trường và '3–5 năm 25–40tr'
- Cấp 4: Giữ số cũ; cận dưới khung '3–5 năm 25–40tr chưa gồm phụ cấp'
- Cấp 5: Giữ số cũ; trong khung '3–5 năm 25–40tr'
- Cấp 6: Giữ số cũ; trong khung 25–40tr; thấp hơn mốc kỹ sư trưởng 2.000–5.000 USD
- Cấp 7: Giữ số cũ; cận trên 25–40tr; thấp hơn mốc quản lý 2.000–5.000 USD

- Nguồn: CareerLink, "Kỹ sư dầu khí là gì" (2026-03-25, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/ky-su-dau-khi-la-gi>; "thu nhập có thể đạt từ 2.000 – 5.000 USD/tháng"

Nội suy cũ không vượt khung; ngược lại cấp 6–7 thấp hơn mốc kỹ sư trưởng/quản lý 2.000–5.000 USD (~52–130tr) mà nguồn ghi cho dự án nước ngoài, giàn khoan. Giữ vì nghề gộp cả kỹ sư mỏ (TKV) có lương thấp hơn dầu khí, và số ngoại tệ của nguồn không ghi là lương hay tổng thu nhập.

### Nhà sinh học, chuyên viên công nghệ sinh học (`ONET-19-1029.04`): `giu`

| Cấp | Tên cấp                                                | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ------------------------------------------------------ | ------ | ------- | ----------------- |
| 1   | Sinh viên nghiên cứu / thực tập sinh học               | 0      | 7       | (đào tạo, bỏ qua) |
| 2   | Trợ lý nghiên cứu sinh học (hạng IV)                   | 0–2    | 12.5    | 12.5              |
| 3   | Nghiên cứu viên sinh học (hạng III)                    | 1–4    | 18      | 18                |
| 4   | Nghiên cứu viên sinh học chủ trì đề tài cấp cơ sở      | 3–6    | 23.5    | 23.5              |
| 5   | Nghiên cứu viên sinh học chủ nhiệm đề tài cấp bộ, tỉnh | 6–10   | 29      | 29                |
| 6   | Nghiên cứu viên chính sinh học (hạng II)               | 10–15  | 34.5    | 34.5              |
| 7   | Nghiên cứu viên cao cấp sinh học (hạng I)              | 16+    | 40      | 40                |

- Cấp 2: Giữ số cũ; cận trên khung 'cơ sở nghiên cứu lớn 10–12tr', cao hơn 'mới ra trường 7–10tr'
- Cấp 3: Giữ số cũ; cận trên khung '2–3 năm 12–18tr'
- Cấp 4: Giữ số cũ; khớp 'R&D 20 triệu trở lên'
- Cấp 5: Giữ số cũ; trong khung 'trưởng nhóm nghiên cứu 25–40tr'
- Cấp 6: Giữ số cũ; trong khung 25–40tr
- Cấp 7: Giữ số cũ; cận trên 25–40tr, cấp cuối

- Nguồn: CareerLink, "Học công nghệ sinh học ra làm gì" (2026-04-10, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/hoc-cong-nghe-sinh-hoc-ra-lam-gi>; "mức lương khởi điểm thường dao động từ 7–10 triệu đồng/tháng"

Số cũ nằm trong hoặc sát cận trên các khung của nguồn; chỉ cấp 2 nhỉnh hơn khung khởi điểm phổ biến 7–10tr (nguồn có khung 10–12tr cho cơ sở nghiên cứu lớn). Lưu ý: tên cấp là chức danh viên chức nghiên cứu (hạng IV→I), trong khi số của CareerLink là thị trường tư nhân/R&D; nếu muốn bám thang viên chức thì số sẽ thấp hơn nhiều. Để nhóm chọn, chưa đổi.

### Nhà tâm lý học (`ONET-19-3033.00`): `sua`

| Cấp | Tên cấp                                            | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | -------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Sinh viên tâm lý thực tập                          | 0      | 7       | (đào tạo, bỏ qua) |
| 2   | Chuyên viên tâm lý thực hành                       | 0–1    | 15.6    | 8.5               |
| 3   | Chuyên viên tâm lý lâm sàng (có giấy phép)         | 1–3    | 24.2    | 12.5              |
| 4   | Nhà tâm lý trị liệu                                | 3–6    | 32.8    | 17.8              |
| 5   | Chuyên gia tâm lý lâm sàng / giám sát lâm sàng     | 6–10   | 41.4    | 31                |
| 6   | Trưởng đơn vị tâm lý / giám đốc trung tâm tham vấn | 10+    | 50      | 35                |

- Cấp 2: Trung điểm '0–2 năm 7–10tr' (CareerLink), trùng 'mới tốt nghiệp 7–10tr' (RMIT dẫn Navigos 2024)
- Cấp 3: Trung điểm 'nhân viên tâm lý 1–3 năm 9–16tr' (CareerViet)
- Cấp 4: Trung bình trung điểm 'chuyên viên 3–6 năm 14–25tr' (CareerViet) và 'có chứng chỉ 3–5 năm 12–20tr' (CareerLink)
- Cấp 5: Nửa dưới khung 'chuyên gia 5+ năm 25–50tr' (CareerLink), lấy giữa
- Cấp 6: Trung điểm 'trưởng bộ phận/giám đốc trung tâm 25–45tr' (CareerViet); cấp cuối

- Nguồn: CareerLink, "Ngành Tâm lý học là gì" (2026-10-07, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/nganh-tam-ly-hoc-la-gi-ra-truong-lam-gi>; "khoảng 7 – 10 triệu đồng/tháng."
- Nguồn: CareerViet, trang việc làm "Tâm lý học" (phần mô tả lương) (2026-11-19, career_guide, vua): <https://careerviet.vn/viec-lam/tam-ly-hoc-k-vi.html>; "Nhân viên tâm lý (1–3 năm kinh nghiệm): khoảng 9 – 16 triệu/tháng"
- Nguồn: RMIT Việt Nam, mức lương ngành tâm lý học (dẫn Navigos 2024) (2025-11-20, career_guide, vua): <https://www.rmit.edu.vn/vi/hoc-tap-tai-rmit/chuong-trinh-hoc-theo-linh-vuc/tam-ly-hoc/muc-luong-nganh-tam-ly-hoc-o-viet-nam>; "mức lương từ 7-10 triệu đồng/tháng"

Nội suy cũ cho chuyên viên 0–1 năm 15,6tr và nhà trị liệu 3–6 năm 32,8tr, gấp đôi khung nguồn. Khung chuyên gia 25–50tr nguồn ghi cho người có chứng chỉ quốc tế, kinh nghiệm dài hoặc quản lý. Hai nguồn thêm (CareerViet, RMIT) cho khung gần giống CareerLink; RMIT có mốc "trên 100tr" cho chuyên gia ở tổ chức quốc tế, không dùng.

### Bác sĩ thú y (`ONET-29-1131.00`): `giu`

| Cấp | Tên cấp                                                        | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | -------------------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Sinh viên thú y thực tập                                       | 0      | 7       | (đào tạo, bỏ qua) |
| 2   | Bác sĩ thú y mới / trợ lý phòng khám                           | 0–1    | 11.6    | 11.6              |
| 3   | Chẩn đoán viên bệnh động vật hạng III / bác sĩ thú y hành nghề | 1–4    | 16.2    | 16.2              |
| 4   | Bác sĩ thú y chính                                             | 3–7    | 20.8    | 20.8              |
| 5   | Chẩn đoán viên bệnh động vật hạng II                           | 8–12   | 25.4    | 25.4              |
| 6   | Trưởng phòng khám / giám đốc kỹ thuật thú y                    | 10+    | 30      | 30                |

- Cấp 2: Giữ số cũ; trong khung '0–2 năm 7–12tr'
- Cấp 3: Giữ số cũ; trong khung '3–5 năm 12–20tr' (cấp 1–4 năm)
- Cấp 4: Giữ số cũ; sát cận trên 3–5 năm, cận dưới 'trên 5 năm 20–30tr'
- Cấp 5: Giữ số cũ; trung điểm 'trên 5 năm hoặc quản lý 20–30tr'
- Cấp 6: Giữ số cũ; cận trên 20–30tr, cấp cuối (trưởng phòng khám)

- Nguồn: CareerLink, "Ngành thú y là gì" (dẫn JobsGO, Luong.com.vn 2025) (2026-05-28, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/nganh-thu-y-la-gi-ra-truong-lam-gi>; "khoảng 7–12 triệu đồng/tháng"

Số cũ đều nằm trong khung theo năm của nguồn; cờ chỉ do high/low = 4,3. Không cần sửa.

### Y học cổ truyền, châm cứu (`ONET-29-1291.00`): `sua`

| Cấp | Tên cấp                                         | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ----------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Sinh viên y học cổ truyền thực tập              | 0      | 5.5     | (đào tạo, bỏ qua) |
| 2   | Bác sĩ y học cổ truyền thực hành                | 0–1    | 14.4    | 8.5               |
| 3   | Bác sĩ y học cổ truyền (có giấy phép hành nghề) | 1–4    | 23.3    | 15                |
| 4   | Bác sĩ chuyên khoa I y học cổ truyền            | 3–7    | 32.2    | 20                |
| 5   | Bác sĩ chính y học cổ truyền (hạng II)          | 10–14  | 41.1    | 25                |
| 6   | Trưởng khoa y học cổ truyền                     | 12+    | 50      | 30                |

- Cấp 2: Công lập mới ra trường: lương 5,5tr × (1 + phụ cấp ưu đãi 55%, trung điểm 40–70%)
- Cấp 3: Nội suy theo năm giữa 8,5 (mới ra trường) và trung điểm 'tư nhân 3–5 năm 15–25tr' (20 tại 4 năm), tại 2,5 năm
- Cấp 4: Trung điểm khung 'chuyên khoa I/II 15–25tr' (đúng chức danh), trùng 'tư nhân 3–5 năm 15–25tr'
- Cấp 5: Cận trên khung 'chuyên khoa I/II 15–25tr'; nguồn không có khung công lập trên 10 năm
- Cấp 6: Cận dưới khung 'có tiếng 30–50tr'; cấp cuối (trưởng khoa)

- Nguồn: CareerLink, "Có nên học ngành Y học cổ truyền" (2026-10-02, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/co-nen-hoc-nganh-y-hoc-co-truyen>; "Thu nhập tổng 10–18 triệu đồng/tháng"
- Nguồn: WageIndicator Việt Nam, "Chuyên viên y tế truyền thống và bổ trợ" (2026, modelled, yeu): <https://wageindicator.org/vi-vn/cong-viec-tai-viet-nam/viec-lam-va-luong/chuyen-vien-y-te-truyen-thong-va-bo-tro>; "con số này là từ 9.107.082 ₫ đến 24.606.633 ₫"

Nội suy cũ cho bác sĩ 0–1 năm 14,4tr và chuyên khoa I 32,2tr, gấp 1,5–2 lần khung. Khung "có tiếng 30–50tr" và "phòng khám riêng 50–100tr" là mức hiếm của tư nhân; trưởng khoa (thường ở bệnh viện công) lấy cận dưới. Nguồn có số lệch nhẹ: khởi điểm tổng thu nhập 5–8tr ở mục khó khăn. Đối chiếu WageIndicator (số mô hình, net): mới vào 6,2–13,5tr, sau 5 năm 9,1–24,6tr; khớp cấp 2–4 đã gán. VnEconomy 4/2026: bác sĩ YHCT tuyển từ 2026 xếp hạng III bậc 2 (2,67 × 2,53 = 6,8tr chưa phụ cấp), khớp cấp 2.

### Chuyên viên trang điểm (`ONET-39-5091.00`): `sua`

| Cấp | Tên cấp                                               | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ----------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Học viên trang điểm                                   | 0–0,5  | 8       | (đào tạo, bỏ qua) |
| 2   | Trợ lý trang điểm (assistant)                         | 0–1    | 16.4    | 10                |
| 3   | Chuyên viên trang điểm (makeup artist)                | 1–3    | 24.8    | 11.5              |
| 4   | Makeup artist cao cấp                                 | 3–6    | 33.2    | 18.5              |
| 5   | Trưởng nhóm trang điểm (key makeup artist)            | 5+     | 41.6    | 25                |
| 6   | Giám đốc trang điểm/chủ studio và học viện trang điểm | 8+     | 50      | 40                |

- Cấp 2: Trung điểm khung 'khởi điểm 8–12tr'
- Cấp 3: Trung điểm khung 'tiệm/studio 8–15tr', nơi làm phổ biến của makeup artist 1–3 năm
- Cấp 4: Trung điểm khung 'phim, truyền hình 12–25tr' (việc đòi tay nghề cao hơn)
- Cấp 5: Cận trên khung 'phim, truyền hình 12–25tr'; trưởng nhóm trang điểm đoàn phim
- Cấp 6: Trung điểm khung 'có tên tuổi 30–50tr'; mức hiếm chỉ cho cấp cuối (chủ studio)

- Nguồn: CareerLink, "Makeup artist là gì" (2026-05-30, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/tu-van-nghe-nghiep/makeup-artist-la-gi>; "Thu nhập khởi điểm 8–12 triệu đồng/tháng"

Nguồn chia khung theo nơi làm (tiệm, quầy hãng 10–18tr, phim 12–25tr, freelance 10–50tr), không theo năm; gán theo nơi làm khớp tên cấp. Nội suy cũ cho trợ lý 0–1 năm 16,4tr và makeup artist 1–3 năm 24,8tr, gấp đôi khung. Sau sửa trung vị vẫn ~2,5 lần LFS nhóm dịch vụ cá nhân (~7,3tr), do nguồn là thị trường Hà Nội/TP.HCM.

### Tư vấn viên bảo hiểm (`ONET-41-3021.00`): `sua`

| Cấp | Tên cấp                                                  | Năm KN | Cũ (tr) | Mới (tr) |
| --- | -------------------------------------------------------- | ------ | ------- | -------- |
| 1   | Ứng viên đại lý bảo hiểm (học và thi chứng chỉ)          | 0–0,5  | 5       | 5        |
| 2   | Tư vấn viên bảo hiểm (đại lý có chứng chỉ)               | 0–1    | 14.2    | 7.5      |
| 3   | Tư vấn viên tài chính cấp cao                            | 1–3    | 23.3    | 17.5     |
| 4   | Trưởng nhóm kinh doanh (UM)                              | 2–4    | 32.5    | 30       |
| 5   | Trưởng ban/trưởng phòng kinh doanh đại lý (SM/DM)        | 4–7    | 41.7    | 37.5     |
| 6   | Giám đốc kinh doanh khu vực                              | 7+     | 50.8    | 45       |
| 7   | Giám đốc văn phòng tổng đại lý/giám đốc kênh đại lý vùng | 10+    | 60      | 60       |

- Cấp 1: Cận dưới khung 'dưới 1 năm 5–10tr'; ứng viên chưa có chứng chỉ nên chưa có hoa hồng (cấp này có `cap_dao_tao` = 0 nhưng tên là cấp học)
- Cấp 2: Trung điểm khung 'dưới 1 năm 5–10tr'
- Cấp 3: Trung điểm khung '1–3 năm 10–25tr'
- Cấp 4: Trung điểm '3–5 năm 20–40tr', trùng cận dưới 'trưởng nhóm 30–60tr' (UM 2–4 năm)
- Cấp 5: Nửa dưới khung 'trưởng nhóm/quản lý trên 5 năm 30–60tr', lấy giữa
- Cấp 6: Trung điểm khung 'trưởng nhóm/quản lý 30–60tr'
- Cấp 7: Cận trên 30–60tr; cấp cuối, giám đốc vùng vượt nhãn cao nhất của nguồn

- Nguồn: CareerLink, "Chuyên viên tư vấn bảo hiểm là gì" (2026-04-03, career_guide, vua): <https://www.careerlink.vn/cam-nang-luong/?p=3517>; "5 – 10 triệu đồng"
- Nguồn: VTC News (dẫn VietNamNet), thu nhập đại lý bảo hiểm (2023-04-14, news, yeu): <https://vtcnews.vn/phia-sau-thu-nhap-tien-ty-muc-hoa-hong-van-nguoi-mo-cua-nhan-vien-bao-hiem-ar765657.html>; "tương ứng khoảng 10 triệu đồng/đại lý/tháng"
- Nguồn: CareerLink, cẩm nang tư vấn bảo hiểm (Unit Manager) (2026-05-29, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/?p=18941>; "Sales Manager (Unit Manager) | Quản lý team 8–15 agent | 25–48"

Thu nhập chủ yếu là hoa hồng; nguồn ghi "vài chục triệu ngay từ đầu" chỉ là nhóm bán giỏi nhất. Nội suy cũ cho tư vấn viên 0–1 năm 14,2tr (khung 5–10tr). Đối chiếu: một đại lý tự tính thu nhập bình quân đại lý Manulife ~10tr/tháng từ báo cáo tài chính 2022 (gồm cả bán thời gian), khớp cấp 2–3; CareerLink 5/2026 ghi Unit Manager 25–48tr, khớp cấp 4 (30tr). Số "trên 100tr/tháng" hay dẫn trên báo là lương nhân viên văn phòng công ty bảo hiểm, không phải đại lý. Cấp 6–7 (giám đốc vùng) vượt nhãn của nguồn, lấy theo khung quản lý 30–60tr.

### Tiếp viên (`ONET-53-2031.00`): `sua`

| Cấp | Tên cấp                                          | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ------------------------------------------------ | ------ | ------- | ----------------- |
| 1   | Học viên tiếp viên hàng không                    | 0–0,5  | 15      | (đào tạo, bỏ qua) |
| 2   | Tiếp viên hạng phổ thông                         | 0–2    | 31.2    | 25                |
| 3   | Tiếp viên hạng thương gia                        | 2–5    | 47.5    | 37.5              |
| 4   | Tiếp viên trưởng                                 | 5–10   | 63.8    | 52.5              |
| 5   | Tiếp viên trưởng huấn luyện/đội trưởng tiếp viên | 8+     | 80      | 70                |

- Cấp 2: Trung điểm khung 'Junior 6 tháng–3 năm: tổng 20–30tr'
- Cấp 3: Trung điểm khung 'Senior 3–7 năm: tổng 30–45tr' (cấp 2–5 năm)
- Cấp 4: Trung điểm khung 'Purser 7–12 năm: tổng 45–60tr' (tiếp viên trưởng)
- Cấp 5: Trung điểm khung 'Chief Purser trên 12 năm: tổng 60–80tr'; cấp cuối

- Nguồn: CareerLink, "Mức lương tiếp viên hàng không" (2026-03-31, career_guide, vua): <https://www.careerlink.vn/cam-nang-luong/muc-luong-tiep-vien-hang-khong/>; "Tiếp viên trưởng (Purser): 45–60 triệu đồng/tháng"

Dùng tổng thu nhập (gồm phụ cấp bay, công tác phí); lương cơ bản của nguồn chỉ 12–15tr (junior) đến 30–40tr (chief purser). Nội suy cũ dồn đều 15→80 nên tiếp viên thương gia 2–5 năm 47,5tr (khung 30–45). Sau sửa trung vị vẫn ~6 lần LFS nhóm dịch vụ cá nhân: lệch thật của ngành hàng không, giữ.

### Thủ thư, chuyên viên lưu trữ (`ONET-25-4022.00`): `sua`

| Cấp | Tên cấp                                              | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ---------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Thực tập sinh/cộng tác viên thư viện                 | 0–1    | 4.7     | (đào tạo, bỏ qua) |
| 2   | Thư viện viên (bậc 3, tương đương hạng III cũ)       | 0–3    | 7.1     | 5.9               |
| 3   | Thư viện viên phụ trách mảng nghiệp vụ               | 3–6    | 9.5     | 6.8               |
| 4   | Thư viện viên chính (bậc 4, tương đương hạng II cũ)  | 6–10   | 11.9    | 10.1              |
| 5   | Trưởng phòng nghiệp vụ thư viện/lưu trữ              | 8+     | 14.3    | 11                |
| 6   | Thư viện viên hạng I cũ (bậc 5), chuyên gia thư viện | 12+    | 16.7    | 14.5              |
| 7   | Giám đốc thư viện (tỉnh, trường đại học)             | 15+    | 19.1    | 16.8              |

- Cấp 2: Hạng III (A1) bậc 1: hệ số 2,34 × lương cơ sở 2,53tr; 0–3 năm chưa đủ kỳ nâng bậc 3 năm
- Cấp 3: Hạng III (A1) bậc 2: 2,67 × 2,53tr; 3–6 năm = một lần nâng bậc
- Cấp 4: Hạng II (A2.2) bậc 1: 4,00 × 2,53tr; thư viện viên chính mới bổ nhiệm
- Cấp 5: Hạng II (A2.2) bậc 2: 4,34 × 2,53tr; chưa gồm phụ cấp chức vụ trưởng phòng
- Cấp 6: Hạng I (A3.2) bậc 1: 5,75 × 2,53tr
- Cấp 7: Trung điểm thang hạng I (A3.2) bậc 1–6: 14,5–19,1tr; cấp cuối (giám đốc thư viện)

- Nguồn: LuatVietnam, bảng lương viên chức 2026 (NĐ 204/2004, lương cơ sở 2,53tr từ 1/7/2026); hạng theo TT 02/2022/TT-BVHTTDL (2026-05-17, official_scale, tot): <https://luatvietnam.vn/can-bo-cong-chuc/bang-luong-can-bo-cong-chuc-vien-chuc-nam-2026-566-107608-article.html>; "Mức lương cơ sở chính thức tăng lên 2.530.000 đồng/tháng từ 01/7/2026."

Nội suy cũ trải đều từ bậc thấp nhất hạng IV (4,7tr) tới bậc cao nhất hạng I (19,1tr) nên thư viện viên 3–6 năm nhận 9,5tr trong khi thang hạng III bậc 2 là 6,8tr. Gán theo hạng và bậc khớp tên cấp, nâng bậc 3 năm một lần. Chưa gồm phụ cấp chức vụ, thâm niên; thủ thư ngoài công lập không có trong nguồn. Hệ số A1/A2.2/A3.2 đọc trên trang LuatVietnam ngày 19/11/2026.

### Kỹ thuật viên sản xuất bán dẫn (`ONET-51-9141.00`): `sua`

| Cấp | Tên cấp                                   | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ----------------------------------------- | ------ | ------- | ----------------- |
| 1   | Học viên kỹ thuật phòng sạch              | 0–0,5  | 7       | (đào tạo, bỏ qua) |
| 2   | Kỹ thuật viên vận hành máy (Operator)     | 0–1    | 12.8    | 12.5              |
| 3   | Kỹ thuật viên thiết bị (Technician)       | 1–3    | 18.5    | 15                |
| 4   | Kỹ thuật viên cao cấp (Senior Technician) | 3–6    | 24.2    | 20                |
| 5   | Trưởng ca kỹ thuật                        | 6+     | 30      | 25                |

- Cấp 2: Trung điểm khung '3 tháng đến 1 năm 10–15tr' của nhóm sản xuất, kiểm thử, bảo trì
- Cấp 3: Cận trên khung 3 tháng–1 năm; nguồn không có khung 1–3 năm
- Cấp 4: Cận dưới khung 'bậc cao nhất 20–30tr'
- Cấp 5: Trung điểm khung 'bậc cao nhất 20–30tr'; cấp cuối (trưởng ca)

- Nguồn: Sài Gòn Giải Phóng, dẫn khảo sát Hội Vi mạch bán dẫn TP.HCM (2024-07-31, survey, tot): <https://www.sggp.org.vn/nganh-cong-nghe-ban-dan-khat-nguoi-hoc-post751800.html>; "thử việc 7–10 triệu; 3 tháng đến 1 năm 10–15 triệu"

Khung 20–30tr là bậc cao nhất của nhóm lao động sản xuất, kiểm thử, bảo trì (không phải kỹ sư); nội suy cũ cho trưởng ca 30tr và kỹ thuật viên 1–3 năm 18,5tr. Trích dẫn là tóm tắt khung của bài, không phải nguyên văn.

### Kỹ thuật viên bảo dưỡng máy bay (`ONET-49-3011.00`): `sua`

| Cấp | Tên cấp                                           | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Học viên kỹ thuật bảo dưỡng tàu bay               | 0–2    | 15      | (đào tạo, bỏ qua) |
| 2   | Thợ máy bảo dưỡng tàu bay                         | 0–3    | 22      | 17.5              |
| 3   | Kỹ thuật viên bảo dưỡng có năng định loại tàu bay | 3–6    | 29      | 29                |
| 4   | Nhân viên xác nhận bảo dưỡng (giấy phép B1/B2)    | 6–10   | 36      | 36                |
| 5   | Trưởng kíp/trưởng ca bảo dưỡng                    | 8+     | 43      | 43                |
| 6   | Giám đốc trung tâm/xưởng bảo dưỡng tàu bay        | 15+    | 50      | 50                |

- Cấp 2: Trung điểm khung 'mới vào nghề 15–20tr' (nội suy cũ 22tr vượt khung)
- Cấp 3: Giữ số cũ; giữa khung mới vào nghề và 'B1/B2 có kinh nghiệm 35–50tr'
- Cấp 4: Giữ số cũ; trong khung 'B1/B2 35–50tr' (nhân viên xác nhận bảo dưỡng vừa có giấy phép)
- Cấp 5: Giữ số cũ; trong khung 35–50tr
- Cấp 6: Giữ số cũ; cận trên 35–50tr, cấp cuối; nguồn ghi 'có thể cao hơn'

- Nguồn: CafeF, dẫn lời ông Tạ Minh Trọng (Cục Hàng không Việt Nam) (2026-08-05, news, vua): <https://cafef.vn/viet-nam-co-nganh-hoc-khong-lo-that-nghiep-ai-kho-thay-the-luong-len-den-50-trieu-dong-thang-co-hoi-lam-viec-rong-mo-o-moi-truong-quoc-te-188260805003701266.chn>; "kỹ thuật viên mới vào nghề có mức thu nhập khoảng 15–20 triệu"

Cờ lech_lfs (4,4 lần LFS nhóm thợ thủ công) là lệch thật: nghề cần giấy phép B1/B2 của ngành hàng không, so với nhóm thợ chung. Chỉ sửa cấp 2; các cấp khác nằm trong khung nguồn.

### Nhân viên môi giới bất động sản (`ONET-41-9022.00`): `sua`

| Cấp | Tên cấp                                                    | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ---------------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Cộng tác viên/thực tập sinh môi giới bất động sản          | 0–0,5  | 12      | (đào tạo, bỏ qua) |
| 2   | Chuyên viên môi giới bất động sản (có chứng chỉ hành nghề) | 0–2    | 20      | 15                |
| 3   | Chuyên viên kinh doanh bất động sản cao cấp                | 2–4    | 28      | 22.5              |
| 4   | Trưởng nhóm kinh doanh bất động sản                        | 3–6    | 35.9    | 30                |
| 5   | Trưởng phòng/giám đốc kinh doanh sàn                       | 5+     | 43.9    | 45                |
| 6   | Giám đốc sàn giao dịch bất động sản                        | 8+     | 51.9    | 60                |

- Cấp 2: Cận dưới khung tổng thu nhập 'Sales Executive BĐS 1–3 năm 15–60tr' (CareerLink lương ngành Sales); lương cứng người mới 5–10tr, phần lớn chưa chốt được giao dịch
- Cấp 3: Trung điểm khung 'Senior 15–30tr' (CareerLink môi giới BĐS)
- Cấp 4: Cận trên 'Senior 15–30tr', trùng cận dưới 'Manager 30–60tr'; trưởng nhóm 3–6 năm
- Cấp 5: Trung điểm khung 'Manager 30–60tr'
- Cấp 6: Cận trên 'Manager 30–60tr', cũng là cận dưới 'Sales Director 60–120tr' (gộp BĐS và B2B); cấp cuối

- Nguồn: CareerLink, cẩm nang nghề môi giới bất động sản (2026-07-16, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/?p=17348>; "Manager 30–60 triệu/tháng"
- Nguồn: CareerLink, "Mức lương ngành Sales" (2026-03-31, career_guide, vua): <https://www.careerlink.vn/cam-nang-luong/muc-luong-nganh-sales/>; "có thể đạt 60–120 triệu đồng/tháng trở lên"
- Nguồn: Báo Đầu tư, "Áp lực trên vai môi giới bất động sản" (2025-05-21, news, vua): <https://baodautu.vn/ap-luc-tren-vai-moi-gioi-bat-dong-san-d283761.html>; "với chỉ 4 triệu tiền lương"

Nguồn cũ là lương rao trên 112 tin VietJobs (P25 12, trung vị 22,5, P75 51,9tr), không có năm kinh nghiệm; nội suy P25→P75 cho trưởng nhóm 35,9tr. Tin tuyển BĐS thường rao tổng thu nhập kỳ vọng gồm hoa hồng; Báo Đầu tư ghi nhiều công ty không trả lương cứng, người mới chỉ 4tr lương. Thu nhập thực phân tán rất rộng; số gán là mức điển hình theo cấp, không phải mức của người bán giỏi.

### Chuyên viên quy hoạch đô thị (`ONET-19-3051.00`): `sua`

| Cấp | Tên cấp                                                      | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ------------------------------------------------------------ | ------ | ------- | ----------------- |
| 1   | Thực tập sinh quy hoạch                                      | 0      | 10      | (đào tạo, bỏ qua) |
| 2   | Chuyên viên quy hoạch mới                                    | 0–1    | 15      | 10                |
| 3   | Chuyên viên quy hoạch                                        | 1–2    | 20      | 15                |
| 4   | Chủ trì lĩnh vực quy hoạch hạng III (có chứng chỉ hành nghề) | 2–4    | 25      | 21                |
| 5   | Chủ nhiệm lập quy hoạch hạng II                              | 4–7    | 30      | 30                |
| 6   | Chủ nhiệm lập quy hoạch hạng I                               | 7–10   | 35      | 35                |
| 7   | Giám đốc trung tâm / viện quy hoạch                          | 10+    | 40      | 45                |

- Cấp 2: Trung điểm khung kiến trúc sư 'fresher 8–12tr' (JobOKO)
- Cấp 3: Trung điểm khung kiến trúc sư '1–3 năm 12–18tr'
- Cấp 4: Nội suy theo năm giữa trung điểm 1–3 năm (15 tại 2 năm) và 'senior 3–5 năm 20–35tr' (27,5 tại 4 năm), tại 3 năm
- Cấp 5: Khớp 'kiến trúc sư quy hoạch trên 4 năm ở tập đoàn lớn: trên 30tr'
- Cấp 6: Cận trên dải lương kiến trúc sư quy hoạch 10–35tr
- Cấp 7: Cận dưới 'lead/quản lý trên 5 năm: trên 45tr'; cấp cuối (giám đốc trung tâm/viện)

- Nguồn: JobOKO, "Lương của kiến trúc sư có cao không" (dẫn khảo sát 2025 và tin tuyển 2025–26) (2025, job_ads, yeu): <https://vn.joboko.com/blog/luong-cua-kien-truc-su-co-cao-khong-nwi3650>; "Dải lương dao động từ 10.000.000 - 35.000.000 VNĐ/tháng"
- Nguồn: Joboko, tin tuyển "kiến trúc sư quy hoạch" (10 tin có lương, mở 19/11/2026) (2026, job_ads, vua): <https://vn.joboko.com/tim-viec-lam-kien-truc-su-quy-hoach>; "Chúng tôi cần tuyển gấp Kiến trúc sư quy hoạch có năng lực"

Nguồn cũ (7 tin Joboko, 10–40tr) không có năm kinh nghiệm; trang tin mở lại ngày 19/11 cho 10 tin có lương 15–50tr (trung vị trung điểm ~27tr), không ghi kinh nghiệm, ngày đăng lạ (nhiều ngày ở tương lai). Khung theo năm lấy từ bài JobOKO cho kiến trúc sư nói chung (không ghi ngày đăng, dẫn số liệu 2025, nên quality yeu). Tên cấp theo chứng chỉ hành nghề quy hoạch hạng III→I; số là thị trường tư nhân, viện quy hoạch công lập theo thang viên chức thấp hơn. Thay đổi nhỏ: chủ yếu hạ cấp 2–3.

### Nhân viên chăm sóc thú cưng và động vật (`ONET-39-2021.00`): `sua`

| Cấp | Tên cấp                              | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | ------------------------------------ | ------ | ------- | ----------------- |
| 1   | Nhân viên thực tập chăm sóc thú cưng | 0–0,5  | 10      | (đào tạo, bỏ qua) |
| 2   | Nhân viên chăm sóc thú cưng          | 0–1    | 17.5    | 8.5               |
| 3   | Chuyên viên cắt tỉa lông (groomer)   | 1–3    | 25      | 14                |
| 4   | Groomer chính/trưởng nhóm chăm sóc   | 3–5    | 32.5    | 20                |
| 5   | Quản lý cửa hàng/khách sạn thú cưng  | 4+     | 40      | 25                |

- Cấp 2: Trung điểm khung 'groomer mới vào nghề 7–10tr' (CareerLink 8/2026)
- Cấp 3: Nội suy giữa trung điểm người mới (8,5) và 'thợ vững tay nghề 15–25tr' (20), cấp 1–3 năm
- Cấp 4: Trung điểm khung 'thợ vững tay nghề 15–25tr'
- Cấp 5: Cận trên 'thợ vững tay nghề 15–25tr'; cấp cuối (quản lý cửa hàng). Mốc VOH 30–40tr là ước tính một chuyên gia, không dùng

- Nguồn: CareerLink, cẩm nang nghề groomer (2026-08-04, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/?p=27056>; "người mới vào nghề thường nhận khoảng 7–10 triệu đồng mỗi tháng"
- Nguồn: VOH, dẫn lời trưởng khoa Thú y HUTECH (2025-08-18, news, yeu): <https://voh.com.vn/huong-nghiep/nganh-cham-soc-tham-my-thu-cung-thu-nhap-co-the-toi-40-trieu-dongthang-611289.html>; "dao động từ 10 – 15 triệu đồng/tháng"

Nguồn cũ (VOH) là ước tính của một trưởng khoa, khung "khởi điểm 10–15tr" gộp cả quản lý cửa hàng và chủ cơ sở. Thay bằng CareerLink 8/2026 có khung người mới và thợ vững. Sau sửa trung vị ~17tr, vẫn ~2,3 lần LFS nhóm dịch vụ cá nhân; nguồn là thị trường thành phố lớn. Trùng với phạm vi session nguồn yếu (cờ nguon_yeu): cần gộp một bản.

### Quản lý khách sạn, khu nghỉ dưỡng (`ONET-11-9081.00`): `sua`

| Cấp | Tên cấp                                         | Năm KN | Cũ (tr) | Mới (tr) |
| --- | ----------------------------------------------- | ------ | ------- | -------- |
| 1   | Giám sát lễ tân (Front Office Supervisor)       | 1–3    | 18      | 14.8     |
| 2   | Trợ lý trưởng bộ phận tiền sảnh                 | 2–4    | 31.7    | 17.5     |
| 3   | Trưởng bộ phận tiền sảnh (Front Office Manager) | 4–7    | 45.3    | 26       |
| 4   | Giám đốc khối phòng (Rooms Division Manager)    | 6–9    | 59      | 42.5     |
| 5   | Giám đốc điều hành khách sạn (Hotel Manager)    | 8–12   | 72.7    | 45       |
| 6   | Tổng giám đốc khách sạn (General Manager)       | 12–18  | 86.3    | 70       |
| 7   | Giám đốc vùng / cụm khách sạn                   | 15+    | 100     | 100      |

- Cấp 1: Trung bình trung điểm 'FO Supervisor 12–15tr' (ITVmax) và 'Supervisor 3–5 năm 12–20tr' (HIC)
- Cấp 2: Trung điểm 'Assistant FO Manager 15–20tr' (ITVmax)
- Cấp 3: Trung bình trung điểm 'FOM 25–35tr' (ITVmax), 'trưởng/phó bộ phận 20–30tr' (HIC), 'quản lý bộ phận 4 sao 18–28tr' (CareerLink)
- Cấp 4: Trung điểm 'Director of Rooms 35–50tr' (ITVmax)
- Cấp 5: Trung điểm 'Hotel Manager 30–60tr' (HIC)
- Cấp 6: Trung điểm 'GM 40–100tr' (CareerLink), trùng cận dưới 'GM 70–150tr' (HIC)
- Cấp 7: Trung điểm 'GM resort 5 sao, quốc tế 80–120tr' (CareerLink); mức hiếm chỉ cho cấp cuối

- Nguồn: CareerLink, "Mức lương ngành Khách sạn" (2026-03-31, career_guide, vua): <https://www.careerlink.vn/cam-nang-luong/muc-luong-nganh-khach-san/>; "General Manager (GM): 40–100 triệu đồng/tháng trở lên"
- Nguồn: ITVmax, cơ cấu phòng tiền sảnh khách sạn 4–5 sao (2025-04-16, career_guide, yeu): <https://itvmax.org/co-cau-phong-tien-sanh-trong-khach-san-45-sao-vai-tro-nhan-su-fo.html>; "bảng Mức lương: FO Supervisor 12–15 triệu"
- Nguồn: HIC, "Mức lương của ngành quản trị khách sạn" (2025-06-09, career_guide, yeu): <https://hic.com.vn/muc-luong-cua-nganh-quan-tri-khach-san/>; "Tổng quản lý khách sạn (General Manager): 70 – 150 triệu đồng/tháng"

Nguồn cũ chỉ có hai mốc (quản lý bộ phận 4 sao 18–28tr, GM 40–100tr) nên nội suy cho trợ lý trưởng tiền sảnh 31,7tr, trưởng tiền sảnh 45,3tr. Hai nguồn thêm (ITVmax, HIC) là bài hướng nghiệp không nêu nguồn số, nhưng cho thang chức danh khớp tên cấp. Sau sửa trung vị vẫn ~3 lần LFS nhóm nhà lãnh đạo (~14tr): lệch thật, nghề là quản lý khách sạn 4–5 sao ở thành phố du lịch.

### Thuyền viên, sĩ quan hàng hải (`ONET-53-5021.00`): `sua`

| Cấp | Tên cấp                                                  | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | -------------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Sinh viên thực tập sĩ quan (cadet)                       | 0–1    | 7       | (đào tạo, bỏ qua) |
| 2   | Thủy thủ trực ca (OS/AB)                                 | 0–2    | 14.2    | 9.5               |
| 3   | Sĩ quan boong (sĩ quan trực ca, phó ba/phó hai)          | 1–4    | 21.3    | 16                |
| 4   | Đại phó                                                  | 4–8    | 28.5    | 30                |
| 5   | Thuyền trưởng                                            | 7–12   | 35.7    | 40                |
| 6   | Thuyền trưởng tàu lớn/giám sát hàng hải (superintendent) | 12+    | 42.8    | 45                |
| 7   | Giám đốc khai thác tàu/quản lý thuyền viên               | 15+    | 50      | 50                |

- Cấp 2: Trung điểm 'thủy thủ, thuyền viên phổ thông 7–12tr' (CareerViet)
- Cấp 3: Trung điểm 'thuyền viên có chứng chỉ boong/máy 12–20tr' (CareerViet)
- Cấp 4: Cận dưới 'cấp quản lý trên tàu (máy phó, đại phó, thuyền trưởng) 30–50tr' (CareerViet)
- Cấp 5: Trung điểm 'cấp quản lý trên tàu 30–50tr'
- Cấp 6: Nửa trên khung 30–50tr, lấy giữa; nguồn ghi tàu quốc tế có thể cao hơn
- Cấp 7: Cận trên 30–50tr; cấp cuối (quản lý khai thác ở bờ), nguồn không có số riêng

- Nguồn: CareerViet, trang việc làm "Thuyền viên" (phần mô tả lương) (2026-11-19, career_guide, vua): <https://careerviet.vn/viec-lam/thuyen-vien-k-vi.html>; "cấp quản lý trên tàu 30–50 triệu, tàu quốc tế có thể cao hơn"
- Nguồn: Tuổi Trẻ, dẫn các công ty cung ứng thuyền viên (2026-06-29, news, vua): <https://tuoitre.vn/thu-nhap-rat-hap-dan-nhung-nganh-bien-van-thieu-nhan-luc-100260629075543712.htm>; "thuyền trưởng, máy trưởng tàu quốc tế 6.000–8.000 USD"

Chọn thang CareerViet (thị trường trong nước, VND). Thuyền viên làm cho chủ tàu nước ngoài qua công ty cung ứng nhận cao hơn 3–4 lần (Tuổi Trẻ 6/2026: AB/OS 1.300–1.500 USD, sĩ quan 2.500–4.000, đại phó 4.000–5.000, thuyền trưởng tàu quốc tế 6.000–8.000 USD, tức ~34–208tr theo tỉ giá ~26.000 đ/USD CafeF dùng). Nếu nhóm muốn nghề là thuyền viên tàu viễn dương thì dùng thang này; cần chốt. Nội suy cũ cho thủy thủ 14,2tr, sĩ quan trực ca 21,3tr (vượt khung trong nước). Trích dẫn CareerViet và Tuổi Trẻ là tóm tắt, chưa đối nguyên văn. Thu nhập tính theo tháng trên tàu, không tính tháng nghỉ bờ.

### Phi công (`ONET-53-2011.00`): `chua_ro`

| Cấp | Tên cấp                           | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | --------------------------------- | ------ | ------- | ----------------- |
| 1   | Học viên phi công                 | 0–2    | 208     | (đào tạo, bỏ qua) |
| 2   | Cơ phó mới (bay kèm huấn luyện)   | 0–1    | 251.3   | 120               |
| 3   | Phi công cơ phó                   | 1–6    | 294.7   | 156               |
| 4   | Cơ trưởng                         | 6–12   | 338     | 260               |
| 5   | Cơ trưởng giáo viên/kiểm tra viên | 10+    | 381.3   | 312               |
| 6   | Trưởng phi đội/đội bay            | 12+    | 424.7   | 364               |
| 7   | Giám đốc khai thác bay/đoàn bay   | 15+    | 468     | 468               |

- Cấp 2: Lương cơ phó Vietravel Airlines công bố trong tin tuyển 9/2025: 120tr/tháng sau thuế ước tính, khoảng 70 giờ bay/tháng (Znews, CafeF)
- Cấp 3: Ước lượng: 0,6 × cơ trưởng cấp 4 (260tr). Tỉ lệ cơ phó/cơ trưởng 0,6 lấy từ hai nguồn cùng hãng: Vietravel 2025 (120/202) và Bamboo 2022 (6.300/10.450 USD, mức trần chào tuyển)
- Cấp 4: Trung điểm 'cơ trưởng Vietjet 8.000–12.000 USD' (208–312tr), trùng cận dưới Vietnam Airlines 260tr
- Cấp 5: Cận trên khung Vietjet, trong khung Vietnam Airlines 260–468tr
- Cấp 6: Trung điểm 'cơ trưởng Vietnam Airlines 10.000–18.000 USD' (260–468tr)
- Cấp 7: Cận trên khung Vietnam Airlines; mức hiếm chỉ cho cấp cuối

- Nguồn: CafeF, dẫn Aviation A2Z (2026-10-02, news, vua): <https://cafef.vn/muc-luong-phi-cong-o-viet-nam-va-the-gioi-188261002110711701.chn>; "các hãng hàng không trong nước chưa xác nhận việc này"
- Nguồn: Znews, "Một hãng bay tuyển phi công lương 200-300 triệu/tháng sau thuế" (tin tuyển Vietravel Airlines) (2025-09-11, job_ads, vua): <https://znews.vn/mot-hang-bay-tuyen-phi-cong-luong-200-300-trieuthang-sau-thue-post1584196.html>; "công khai mức lương cho vị trí cơ phó là 120 triệu đồng/tháng"
- Nguồn: CafeF, Vietravel Airlines tuyển cơ trưởng, cơ phó (2025-09-11, job_ads, vua): <https://cafef.vn/vietravel-airlines-tuyen-co-truong-co-pho-luong-120-200-trieu-thang-uu-dai-vay-mua-nha-van-thap-hon-han-vietnam-airlines-va-vietjet-air-188250910225942993.chn>; "mức lương lần lượt là 202 triệu đồng và 120 triệu đồng/tháng"
- Nguồn: VietNamNet (tiếng Anh), Bamboo Airways chào lương tuyển phi công (2022-03-05, news, vua): <https://vietnamnet.vn/en/local-airlines-to-pay-high-salary-to-recruit-pilots-flight-attendants-820504.html>; "USD13,300 and USD8,000 per month for a captain and co-pilot"
- Nguồn: VnExpress, lương phi công Việt bằng 43–48% đồng nghiệp nước ngoài cùng hãng (2023-05-10, news, vua): <https://vnexpress.net/luong-phi-cong-viet-bang-59-dong-nghiep-nuoc-ngoai-cung-hang-4603506.html>; "chỉ bằng 43-48% lương đồng nghiệp nước ngoài"

Ngoại lệ thật ở cấp cơ trưởng: 8.000–18.000 USD/tháng (CafeF 10/2026, Znews 2/2025 cùng dẫn Aviation A2Z; hãng chưa xác nhận, CafeF ghi số chủ yếu của cơ trưởng và một số phi công nước ngoài). Cơ phó: Vietravel 2025 công bố 120tr sau thuế (cơ trưởng 202tr), Bamboo 3/2022 chào trần 6.300 USD cho cơ phó thân hẹp (cơ trưởng 10.450), 8.000 USD cho B787 (cơ trưởng 13.300); cả hai cho tỉ lệ cơ phó/cơ trưởng ≈ 0,6. Cấp 2 lấy thẳng số Vietravel; cấp 3 là ước lượng theo tỉ lệ này. Timviec365: mở 5 trang, không thấy mốc "cơ phó 120–140tr"; mốc này nhiều khả năng là số Vietjet 2018 (VietNamNet 8/2018), quá cũ. Cảnh báo cho cấp 4–7: VnExpress 5/2023 (dẫn dự thảo của Bộ LĐ-TB&XH) ghi phi công Việt ở Vietnam Airlines bình quân 85tr/tháng năm 2022, nước ngoài ~145tr; Tiền Phong 4/2024 ghi dự kiến 115,6–134,8tr (2023–2025) cho phi công Việt. Như vậy khung cơ trưởng 260–468tr của Aviation A2Z có thể gần lương phi công nước ngoài hơn lương phi công Việt; nếu nhóm hạ cấp 4–7 thì nên lấy cơ trưởng Vietravel 202tr làm mốc và giữ tỉ lệ 0,6 cho cơ phó (cấp 3 ≈ 121tr). Giữ `chua_ro` vì cấp 3 là ước lượng và khung cơ trưởng chưa được hãng xác nhận.

### Nhân viên môi giới chứng khoán (`ONET-41-3031.00`): `sua`

| Cấp | Tên cấp                                                  | Năm KN | Cũ (tr) | Mới (tr)          |
| --- | -------------------------------------------------------- | ------ | ------- | ----------------- |
| 1   | Thực tập sinh môi giới chứng khoán                       | 0–0,5  | 4       | (đào tạo, bỏ qua) |
| 2   | Chuyên viên môi giới (có chứng chỉ hành nghề môi giới)   | 0–2    | 20      | 9.6               |
| 3   | Chuyên viên tư vấn đầu tư                                | 2–4    | 36      | 13.1              |
| 4   | Chuyên viên tư vấn đầu tư cao cấp/quản lý khách hàng VIP | 4–7    | 52      | 22                |
| 5   | Trưởng nhóm môi giới                                     | 5–8    | 68      | 40                |
| 6   | Giám đốc phòng môi giới/giám đốc chi nhánh               | 8–12   | 84      | 50                |
| 7   | Giám đốc khối môi giới                                   | 12+    | 100     | 115               |

- Cấp 2: Lương trung bình chuyên viên môi giới 9,6tr (khoảng 6,1–13,1tr), NhanSu.vn 5/2025
- Cấp 3: Cận trên khoảng trung bình 6,1–13,1tr (NhanSu.vn)
- Cấp 4: Lương cố định công ty mới đề nghị cho môi giới gần 5 năm kinh nghiệm (CafeBiz 2/2025)
- Cấp 5: Trung điểm 'Senior Broker/Team Leader 3–5 năm 30–50tr' (CareerLink 2026); tin tuyển trưởng nhóm dịch vụ chứng khoán T-CAP 34–40tr
- Cấp 6: Cận dưới 'Branch Manager/Director 5+ năm: từ 50 triệu trở lên' (CareerLink 2026; nguồn không cho cận trên)
- Cấp 7: Trung điểm 'Head of Brokerage 5+ năm 80–150tr' (Adecco Vietnam Salary Guide 2026, lương cơ bản gross); cấp cuối

- Nguồn: NhanSu.vn, bảng lương chuyên viên môi giới chứng khoán 2025 (2025-05-02, job_ads, vua): <https://nhansu.vn/huong-nghiep-viec-lam/xu-huong-viec-lam/cap-nhat-bang-luong-chuyen-vien-moi-gioi-chung-khoan-nam-2025-23997.html>; "lương trung bình 9,6 triệu, thấp 6,1, cao 13,1 triệu"
- Nguồn: CafeBiz (đăng lại Đại Việt/VTC), môi giới bỏ việc vì thu nhập giảm (2025-02-14, news, yeu): <https://cafebiz.vn/thu-nhap-giam-manh-moi-gioi-chung-khoan-luc-tuc-bo-viec-176250214084802351.chn>; "Công ty mới có mức lương thỏa thuận ổn định"
- Nguồn: CareerLink, "Sales Chứng Khoán Là Gì?" (2026-07-16, career_guide, vua): <https://www.careerlink.vn/cam-nang-viec-lam/?p=15762>; "thu nhập từ 50 triệu trở lên tùy quy mô CTCK"
- Nguồn: Adecco Vietnam Salary Guide 2026, mục Securities & Fund Management (tr. 27) (2026, survey, tot): <https://www.adecco.com/-/jssmedia/project/adecco/adeccovn/pdf/adecco-vietnam-salary-guide-2026.pdf>; "Head of Brokerage 70 - 100 80 - 150"

Nguồn cũ (JobOKO) không ghi ngày nên không đạt luật nguồn; nội suy từ lương cứng 4tr tới mốc "trên 10 năm 50–100tr" cho chuyên viên 2–4 năm 36tr. Thu nhập nghề dao động mạnh theo thanh khoản: một môi giới gần 5 năm nhận 40–50tr năm 2021–22 nhưng 12–13tr năm 2023–24 (CafeBiz). Cấp 2–4 theo NhanSu.vn 2025 và CafeBiz (thời kỳ thị trường trầm), cấp 5–7 theo CareerLink 2026 và Adecco 2026, nên có bước nhảy giữa cấp 4 (22tr) và cấp 5 (40tr). Adecco là lương cơ bản, không gồm hoa hồng; số Adecco 2024 và 2026 giống nhau nên không phải hai lần xác nhận độc lập. Đối chiếu: thu nhập bình quân toàn bộ nhân viên VNDirect 2024 ~36tr/tháng (Người Quan Sát 4/2025). Tin tuyển trưởng phòng, giám đốc chi nhánh ở HDS, NSI, PVS đều ghi lương thỏa thuận. Trùng phạm vi session nguồn yếu (cờ nguon_yeu, nam_cu).
