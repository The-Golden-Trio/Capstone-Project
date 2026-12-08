# Phiếu gán nhãn: lam-nhanh-quen-hen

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
- chị Linh (support) (10:55): Trời, vậy chị yên tâm rồi! Chị báo Minh Phát liền nha em.
- **NGƯỜI CHƠI** `t30` (10:55, say): Dạ chị yên tâm, trưa là xong chắc chắn ạ.
- chị Linh (support) (10:55): Ừ, chị nghe nè. Có tin gì về lịch sử đơn thì báo chị nha.

**Cần nhãn cho:** `1.5`, `7.4`

## Đoạn `e1` · Nút e1 (mid)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- chị Linh (support) (11:15): Lan ơi, Minh Phát gọi lên tới sếp chị rồi 😥
- chị Linh (support) (11:15): Bên em sửa tới đâu rồi? Có cách nào nhanh hơn hông em?
- chị Linh (support) (11:15): Khách còn cần lịch sử đơn để đặt lại, em có danh sách gửi bên chị được hông?
- **NGƯỜI CHƠI** `t36` (11:15, say): Dạ chị, em đang chỉnh bản vá.
- chị Linh (support) (11:15): Ừ, chị nghe nè. Có tin gì về lịch sử đơn thì báo chị nha.

**Cần nhãn cho:** `1.5`, `7.4`

## Đoạn `n2` · Nút n2 (mid)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- **NGƯỜI CHƠI** `art_ghi_chu_su_co` (11:20, artefact): [Hiện tượng] API lịch sử đơn chậm. | [Nguyên nhân, kèm bằng chứng] Lấy chi tiết từng đơn trong vòng lặp, 901 lần với khách 900 đơn. | [Đã làm gì] Đã gom truy vấn. | [API hỏi CSDL một lần cho mỗi đơn (Giữ)] 
- anh An (mentor) (11:20): Anh coi ghi chú rồi nè.
- anh An (mentor) (11:20): Số lần hỏi khớp số đơn, anh thấy rồi.
- anh An (mentor) (11:20): Em dựa vào đâu để loại khả năng DB quá tải?
- **NGƯỜI CHƠI** `t43` (11:20, say): Dạ em thấy trong log là 901 query nên em nghĩ vậy ạ.
- anh An (mentor) (11:20): Ừ, anh nghe rồi. Em cứ kiểm tra vụ lịch sử đơn trước nhé.

**Cần nhãn cho:** `4.2`, `7.1`

## Đoạn `n3` · Nút n3 (end)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- **NGƯỜI CHƠI** `art_email_an` (11:45, artefact): [Tiêu đề] Bản vá API lịch sử đơn | [Nguyên nhân] Vòng lặp gọi DB từng đơn. | [Hướng xử lý] Gom thành một truy vấn, đã chạy thử trên staging. | [Rủi ro và cách lùi lại] Chắc không có rủi ro gì.
- anh An (mentor) (11:45): Anh đọc rồi.
- anh An (mentor) (11:45): Anh chỉ sợ lên rồi hỏng chỗ khác, máy khách đủ loại mà.
- anh An (mentor) (11:45): Lên rồi có lỗi thì em làm gì?
- **NGƯỜI CHƠI** `t60` (11:45, say): Dạ nếu có lỗi thì em coi lại anh ạ.
- anh An (mentor) (11:45): Để anh coi kỹ đã.

**Cần nhãn cho:** `4.2`, `7.1`, `1.1`

## Đoạn `pha` · Pha xử lý (trò chuyện và hành động)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- **NGƯỜI CHƠI** `act01` (9:40, action): Mở Wiki kỹ thuật (open_wiki, 1 điểm)
- **NGƯỜI CHƠI** `act02` (9:45, action): Mở bảng theo dõi CSDL (open_dashboard, 1 điểm)
- **NGƯỜI CHƠI** `act03` (9:50, action): Mở bảng số liệu khách (open_bang, 1 điểm)
- **NGƯỜI CHƠI** `act04` (9:55, action): Mở log API (open_log, 1 điểm)
- **NGƯỜI CHƠI** `act05` (10:00, action): Mở code API (open_code, 1 điểm)
- **NGƯỜI CHƠI** `act06` (10:05, action): Gọi chị Linh (talk_support, 1 điểm)
- **NGƯỜI CHƠI** `act07` (10:10, action): Viết bản vá (write_patch, 5 điểm)
- chị Linh (support) (10:10): Alo, Linh nghe nè em.
- **NGƯỜI CHƠI** `t14` (10:10, say): Chị ơi em tìm ra lỗi rồi, em sửa nhanh thôi. 11 rưỡi em gọi báo chị nha.
- chị Linh (support) (10:10): Ừ, tới giờ hẹn chị chờ em gọi lại nha.
- **NGƯỜI CHƠI** `act08` (10:35, action): Chạy thử trên staging (run_staging, 2 điểm)
- **NGƯỜI CHƠI** `act09` (10:45, action): Tạm làm việc khác (wait, 1 điểm)
- kết quả (10:45): GET /orders/history?customer=MP-0042&page=1   (app 3.x)              0.18s  db_queries=2  rows=50
- kết quả (10:45): GET /orders/history?customer=MP-0042          (app 2.x, máy tính bảng) 0.18s  db_queries=2  rows=50
- kết quả (10:45): ⚠ app 2.x không có nút "xem thêm": chỉ hiện 50 đơn gần nhất (khoảng 1 ngày của 6 quán)
- **NGƯỜI CHƠI** `act10` (10:55, action): Sửa lại bản vá (rewrite_patch, 3 điểm)
- **NGƯỜI CHƠI** `art_ban_va` (11:10, artefact): [Ghi chú cho người review] Bỏ vòng lặp, gom thành một truy vấn lấy hết chi tiết đơn. Thêm kiểm tra kết quả.
- **NGƯỜI CHƠI** `act11` (11:20, action): Nhắn #su-co (message_su_co, 1 điểm)
- **NGƯỜI CHƠI** `act12` (11:25, action): Chạy thử trên staging (run_staging, 2 điểm)
- **NGƯỜI CHƠI** `t45` (11:25, say): Em đang chạy thử bản vá trên staging, chưa đưa lên production, chờ anh An duyệt.
- **NGƯỜI CHƠI** `art_tin_su_co` (11:25, artefact): [Tin nhắn] Em đang chạy thử bản vá trên staging, chưa đưa lên production, chờ anh An duyệt.
- kết quả (11:35): GET /orders/history?customer=MP-0042&page=1   (app 3.x)              0.18s  db_queries=2  rows=50
- kết quả (11:35): GET /orders/history?customer=MP-0042          (app 2.x, máy tính bảng) 0.18s  db_queries=2  rows=50
- kết quả (11:35): ⚠ app 2.x không có nút "xem thêm": chỉ hiện 50 đơn gần nhất (khoảng 1 ngày của 6 quán)
- **NGƯỜI CHƠI** `art_log_staging` (11:35, artefact): 
- chị Linh (support) (11:40): Chị thấy em nhắn bên #su-co rồi, mà chị chờ em báo nè.
- chị Linh (support) (11:40): Giờ chị nói khách sao em?
- **NGƯỜI CHƠI** `t54` (11:40, say): Dạ chị Linh, em xin lỗi chị, em mải làm bản vá nên quên gọi chị lúc 11 rưỡi. Bản sửa đang chạy thử, em chưa dám nói giờ xong.
- chị Linh (support) (11:40): Ừ, chị nghe nè. Có tin gì về lịch sử đơn thì báo chị nha.

**Cần nhãn cho:** `4.2`, `7.1`, `1.5`, `7.4`

## Đoạn `review` · Nhìn lại ca (sau nút kết)

> Màn: Chín trăm đơn của Minh Phát
Vai người chơi: API lịch sử đơn là phần bạn viết ba tuần trước, anh An review. Tuần này bạn trực sự cố cho team; có gì thì báo anh An.
Tình huống: Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.
Mục tiêu: Tìm ra vì sao API lịch sử đơn chậm và gửi anh An hướng xử lý trước 12:00.

- chị Linh (support) (11:45): Nếu trưa chưa lên được thì chị nói sao?
- **NGƯỜI CHƠI** `t65` (11:45, say): Dạ lúc đó em bận làm bản vá nên quên gọi chị. Em xin lỗi ạ.
- chị Linh (support) (11:45): Ừ, chị nghe nè. Có tin gì về lịch sử đơn thì báo chị nha.
- chị Linh (support) (11:45): Lúc đó em kẹt gì?
- **NGƯỜI CHƠI** `t68` (11:45, say): Dạ em sẽ nhắn chị ngay để báo tình hình.
- chị Linh (support) (11:45): Ừ, chị nghe nè. Có tin gì về lịch sử đơn thì báo chị nha.

**Cần nhãn cho:** `7.4`

