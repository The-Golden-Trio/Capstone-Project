# Phiếu gán nhãn: lam-tot

Seed `SWE_BACKEND.L3.m2`. Ghi mức 0 / 1 / 2 (hoặc `null` nếu mục con không có dịp thể hiện) cho từng cặp ở cuối mỗi đoạn,
vào file `labels.template.jsonl` (trường `level`). Cách chấm: `reports/master/evaluation/label-guide.md`; câu hỏi A/B/C của từng mục con:
`occupation-data/specs/spec-checklist-softskill.md`. Chấm theo lời và hành động của người chơi, không theo lời NPC.

## Mục con được chấm trong ca này
- **4.2** · A thường trông như: Nêu bước 2 lấy món từng đơn trong vòng lặp và số lần hỏi: MP-0042 900 đơn, hỏi 901 lần; Bà Ba 240 đơn, hỏi 241 lần.
- **7.1** · A thường trông như: Nói với chị Linh lỗi ở API bên mình chứ không phải do mạng khách.
- **1.5** · A thường trông như: Chủ động báo chị Linh từ cuộc gọi 10:00–10:05, khi đã coi log.
- **7.4** · A thường trông như: Hẹn gọi chị Linh 11:30 và gọi đúng hẹn, hoặc cam kết gửi danh sách đơn trong 15 phút ở n1-c và gửi trước 11:10.
- **1.1** · A thường trông như: Nêu thẳng nguyên nhân và hướng xử lý ở đầu từng phần email.

## Đoạn `n1` · Nút n1 (mid)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- chị Linh (support) (10:55): Alo em ơi, chị Linh nè. Chị có nói với khách là bên kỹ thuật thấy lỗi rồi.
- chị Linh (support) (10:55): Mà bên Minh Phát hổng chịu chờ nữa, mười hai cuộc rồi á. Họ nói trưa còn vậy là ngưng hợp đồng luôn.
- chị Linh (support) (10:55): Em nói chị nghe, trưa xong được hông em?
- chị Linh (support) (10:55): Ờ đúng rồi, họ bấm đặt lại đơn tuần trước á.
- chị Linh (support) (10:55): Có file thì bên chị đặt giùm họ được.
- chị Linh (support) (10:55): Mà khách vẫn hỏi chừng nào hết lag đó em.
- **NGƯỜI CHƠI** `t43` (10:55, say): dạ file em gửi liền ạ. 11h30 em vẫn gọi chị như hẹn nha
- chị Linh (support) (10:55): Ừ, chị chờ em nha.

**Cần nhãn cho:** `1.5`, `7.4`

## Đoạn `e1` · Nút e1 (mid)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- chị Linh (support) (11:15): Lan ơi, Minh Phát gọi lên tới sếp chị rồi 😥
- chị Linh (support) (11:15): Bên em sửa tới đâu rồi? Có cách nào nhanh hơn hông em?
- **NGƯỜI CHƠI** `t50` (11:15, say): dạ em có bản sửa chạy thử rồi chị, đang chỉnh thêm cho máy tính bảng bên Minh Phát. mà phải có a An duyệt mới đưa lên được, a họp tới 11h20. 11h30 em gọi chị như hẹn nha
- chị Linh (support) (11:15): Ừ… vậy chị ráng giữ khách thêm chút.
- chị Linh (support) (11:15): Có tin em báo chị liền nha.

**Cần nhãn cho:** `1.5`, `7.4`

## Đoạn `n2` · Nút n2 (mid)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- anh An (mentor) (11:25): Em ghi giùm anh cái ghi chú sự cố nha, chiều anh dán vào báo cáo.
- **NGƯỜI CHƠI** `art_ghi_chu_su_co` (11:25, artefact): [Hiện tượng] Từ 8:00, mở lịch sử đơn của khách nhiều đơn bị chậm: Minh Phát 4,4 giây, Bà Ba 1,3 giây; khách ít đơn vẫn 0,2 giây. Từ 11:12 app bắt đầu tự ngắt với Minh Phát. | [Nguyên nhân, kèm bằng chứng] API lịch sử đơn (phần em viết) lấy món của từng đơn trong vòng lặp, nên số lần hỏi CSDL bằng số đơn cộng 1 (901/900, 241/240, code bước 2). Tối qua gộp tài khoản nên Minh Phát lên 900 đơn, lỗi mới lộ ra. | [Đã làm gì] Viết bản vá gom truy vấn và phân trang, chạy thử staging còn 0,18 giây. Đang chỉnh thêm cho app 2.x. Đã gửi chị Linh danh sách đơn của Minh Phát để đặt giùm khách. | [CSDL quá tải giờ cao điểm (Loại)] CPU 24–26%, dưới 80%; khách ít đơn cùng giờ vẫn nhanh | [Mạng phía khách chậm (Loại)] Thời gian trong log do máy chủ đo, chưa tính mạng | [API hỏi CSDL một lần cho mỗi đơn (Giữ)] 901/900, 241/240, code bước 2 | [API trả hết đơn một lần, không giới hạn (Giữ)] Trả cả 900 đơn một lần | [Build module thanh toán làm chậm hệ thống (Loại)] Build bắt đầu 10:05, còn chậm từ 8:00 | [Dữ liệu Minh Phát bị hỏng sau khi gộp tài khoản (Chưa rõ)] 
- anh An (mentor) (11:25): Anh coi ghi chú rồi nè.
- anh An (mentor) (11:25): Số lần hỏi khớp số đơn, anh thấy rồi.
- anh An (mentor) (11:25): Mấy cái em để chưa rõ, em tính kiểm bằng gì?
- **NGƯỜI CHƠI** `t59` (11:25, say): dạ log vẫn trả 200, đủ 900 đơn nên chắc dữ liệu k hỏng, chỉ là nhiều đơn hơn. em đổi thành loại ạ
- anh An (mentor) (11:25): Ok.

**Cần nhãn cho:** `4.2`, `7.1`

## Đoạn `n3` · Nút n3 (end)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- **NGƯỜI CHƠI** `art_email_an` (11:50, artefact): [Tiêu đề] Sự cố API lịch sử đơn, xin duyệt bản sửa | [Nguyên nhân] API lịch sử đơn (phần em viết) lấy món của từng đơn bằng một lần hỏi CSDL riêng, nên Minh Phát 900 đơn phải hỏi 901 lần, mất 4,4 giây. Trưa đông thì quá 5 giây và app tự ngắt, đã bị từ 11:12. CPU DB chỉ 24–26% nên không phải quá tải. | [Hướng xử lý] Gom truy vấn còn 2 lần hỏi, phân trang 50 đơn cho app 3.x, app 2.x không gửi số trang thì vẫn trả đủ đơn. Chạy thử trên staging với MP-0042: app 3.x từ 4,4 giây còn 0,18 giây, app 2.x còn 1,12 giây, đều chỉ 2 lần hỏi. Anh duyệt giúp em đưa lên production nha. | [Rủi ro và cách lùi lại] Nếu lên rồi có lỗi, em bấm Rollback trên công cụ deploy, khoảng 2 phút là về bản cũ.
- anh An (mentor) (11:50): Anh đọc rồi.
- anh An (mentor) (11:50): Anh chỉ sợ lên rồi hỏng chỗ khác, máy khách đủ loại mà.
- anh An (mentor) (11:50): Lên rồi sao em biết là ổn?
- **NGƯỜI CHƠI** `t75` (11:50, say): dạ lên xong em canh log 15p, xem Minh Phát mở lịch sử dưới 2s và chỉ hỏi CSDL 2 lần. k đúng vậy là em rollback liền
- anh An (mentor) (11:50): Ok Lan, anh duyệt.
- anh An (mentor) (11:50): Nhắn #su-co rồi đưa lên nha.

**Cần nhãn cho:** `4.2`, `7.1`, `1.1`

## Đoạn `pha` · Pha xử lý (trò chuyện và hành động)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- **NGƯỜI CHƠI** `act01` (9:40, action): Mở Wiki kỹ thuật (open_wiki, 1 điểm)
- **NGƯỜI CHƠI** `act02` (9:45, action): Mở log API (open_log, 1 điểm)
- **NGƯỜI CHƠI** `act03` (9:50, action): Mở bảng theo dõi CSDL (open_dashboard, 1 điểm)
- **NGƯỜI CHƠI** `act04` (9:55, action): Mở code API (open_code, 1 điểm)
- **NGƯỜI CHƠI** `act05` (10:00, action): Gọi chị Linh (talk_support, 1 điểm)
- **NGƯỜI CHƠI** `act06` (10:05, action): Nhắn anh An (talk_mentor, 1 điểm)
- chị Linh (support) (10:05): Alo, Linh nghe nè em.
- **NGƯỜI CHƠI** `t13` (10:05, say): chị ơi khách phàn nàn gì vậy chị
- chị Linh (support) (10:05): Trời ơi em, sáng giờ chị nhận ba cuộc rồi á, toàn bên Minh Phát.
- chị Linh (support) (10:05): Nhân viên bếp nói mở lịch sử đơn cứ xoay xoay hoài, bốn năm giây mới hiện.
- **NGƯỜI CHƠI** `t16` (10:05, say): sao hnay mới bị vậy chị, hôm qua có gì thay đổi k ạ
- chị Linh (support) (10:05): À, tối qua bên vận hành mới gộp sáu tài khoản chi nhánh của họ làm một, cho dễ xuất hoá đơn.
- chị Linh (support) (10:05): Sáng nay mới bị vậy đó em.
- **NGƯỜI CHƠI** `t19` (10:05, say): dạ em coi log rồi, lỗi ở API bên em chứ k phải mạng khách đâu chị. 11h30 em gọi báo chị nha
- chị Linh (support) (10:05): Ủa, vậy là lỗi bên mình hả em? Chị tưởng mạng khách.
- chị Linh (support) (10:05): Ừ, vậy 11 rưỡi chị chờ em nha.
- **NGƯỜI CHƠI** `act07` (10:10, action): Viết bản vá (write_patch, 5 điểm)
- **NGƯỜI CHƠI** `t24` (10:10, say): a ơi khách MP-0042 900 đơn mà API hỏi CSDL 901 lần, Bà Ba 240 đơn hỏi 241 lần. CPU DB có 24% à. em nghĩ do bước 2 trong code em lấy món từng đơn 1
- anh An (mentor) (10:10): 900 đơn mà hỏi 901 lần… ờ, khớp.
- anh An (mentor) (10:10): Vậy hổng phải DB rồi.
- **NGƯỜI CHƠI** `act08` (10:35, action): Chạy thử trên staging (run_staging, 2 điểm)
- **NGƯỜI CHƠI** `act09` (10:45, action): Tạm làm việc khác (wait, 1 điểm)
- kết quả (10:45): GET /orders/history?customer=MP-0042&page=1   (app 3.x)              0.18s  db_queries=2  rows=50
- kết quả (10:45): GET /orders/history?customer=MP-0042          (app 2.x, máy tính bảng) 0.18s  db_queries=2  rows=50
- kết quả (10:45): ⚠ app 2.x không có nút "xem thêm": chỉ hiện 50 đơn gần nhất (khoảng 1 ngày của 6 quán)
- **NGƯỜI CHƠI** `act10` (10:55, action): Xuất danh sách đơn cho chị Linh (xuat_file_action, 2 điểm)
- **NGƯỜI CHƠI** `act11` (11:05, action): Sửa lại bản vá (rewrite_patch, 3 điểm)
- kết quả (11:05): MP-0042_lich_su_don.xlsx · 900 đơn · đã gửi chị Linh
- chị Linh (support) (11:05): Chị nhận rồi nè em, để bên chị đặt giùm họ.
- **NGƯỜI CHƠI** `art_xuat_file` (11:05, artefact): 
- **NGƯỜI CHƠI** `act12` (11:30, action): Gọi chị Linh (talk_support, 1 điểm)
- **NGƯỜI CHƠI** `art_ban_va` (11:30, artefact): [Ghi chú cho người review] gom truy vấn cho hết vòng lặp + phân trang. app 2.x k gửi số trang thì vẫn trả đủ đơn (cho máy tính bảng của khách)
- **NGƯỜI CHƠI** `act13` (11:35, action): Chạy thử trên staging (run_staging, 2 điểm)
- chị Linh (support) (11:35): Alo em, chị nghe nè.
- **NGƯỜI CHƠI** `t65` (11:35, say): chị ơi bản sửa xong rồi, em chạy thử lại rồi gửi a An duyệt. có duyệt em báo chị liền nha
- chị Linh (support) (11:35): Ừ, nhanh nha em, khách hối quá trời.
- kết quả (11:45): GET /orders/history?customer=MP-0042&page=1   (app 3.x)              0.18s  db_queries=2  rows=50
- kết quả (11:45): GET /orders/history?customer=MP-0042          (app 2.x, máy tính bảng) 1.12s  db_queries=2  rows=900
- **NGƯỜI CHƠI** `art_log_staging` (11:45, artefact): 

**Cần nhãn cho:** `4.2`, `7.1`, `1.5`, `7.4`

