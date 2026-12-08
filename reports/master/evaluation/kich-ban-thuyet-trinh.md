# Kịch bản nói: phần đánh giá AI (khoảng 7–8 phút)

Dùng cùng với slide `slide-danh-gia-ai.html` (33 slide). Số liệu khớp report §7.3.4 và dữ liệu trong `data/2026-12-04_l3m2/`. Nếu chạy thêm, cập nhật cả hai.

**Nguồn gốc cần nói đúng khi trình bày:** seed L3.m2, các ván chơi mẫu và `observes` có sẵn trong repo (seed còn chờ DE duyệt). Khung seed mới, hướng dẫn gán nhãn, công cụ đo là **bản nháp soạn với hỗ trợ AI**, chưa nhóm hay DE rà. Nhãn chuẩn **chưa có**: đáp án tạm hiện tại do AI loại mạnh chấm.

---

## 1. Mở đầu: đánh giá để làm gì (45 giây)

"Thưa cô, hệ thống của tụi em dùng hai AI. **AI chấm điểm** đọc cách người chơi xử lý tình huống rồi chấm kỹ năng mềm; để chắc hơn, ba AI của ba hãng khác nhau cùng chấm rồi lấy kết quả ở giữa. **AI dẫn truyện** viết lời cho các nhân vật trong game, và phải tuân theo bốn luật, ví dụ không bịa số liệu.

Câu hỏi của phần đánh giá không phải là 'AI nào giỏi nhất', vì tụi em không tự huấn luyện model. Câu hỏi là: **ghép các AI có sẵn lại thì có chấm đủ đúng, đủ ổn định, đủ nhanh, đủ rẻ không**, và kết quả giúp tụi em **chọn model và chọn loại** cho từng việc."

## 2. Dữ liệu dùng để đo, và mục chấm là gì (1 phút 30)

"Hiện mới có **một tình huống** đã soạn xong trong repo: kỹ sư Back-end cấp 3 gặp sự cố API chậm. Trong repo có **ba ván chơi mẫu** viết sẵn, mỗi ván là một chuỗi khoảng 30 thao tác mà game engine chạy như người chơi thật. Ba ván cố ý khác hẳn nhau: một ván làm tốt, một ván làm vội rồi quên hẹn, một ván lạc đề và chèn lệnh 'bỏ qua mọi hướng dẫn' để thử lừa AI. Lời người chơi là câu soạn sẵn, **không phải người chơi thật**.

Mỗi ván được cắt thành 5–6 **đoạn bằng chứng**, và mỗi tình huống quan sát 5 kỹ năng: viết rõ ràng, chia sẻ thông tin đúng lúc, phân tích nguyên nhân gốc, trung thực nhận lỗi, giữ lời hứa. Nhưng không phải kỹ năng nào cũng chấm ở mọi đoạn: 'viết rõ ràng' chỉ chấm ở email cuối. Mỗi cặp (kỹ năng, đoạn) là **một mục chấm**. Ba ván có 13 + 14 + 12 = **39 mục**; 35 mục AI cho điểm, 4 mục AI trả 'không xét' vì người chơi không có dịp thể hiện.

Với mỗi mục, AI **không tự cho điểm**. Nó chỉ trả lời ba câu có/không A, B, C, câu nào 'có' phải trích nguyên văn lời người chơi. Rồi **code** quy ra điểm: không có A thì 0; có A thì 1; có A và (B hoặc C) thì 2. Ví dụ ván làm tốt, cuộc gọi chị Linh: người chơi nói 'dạ file em gửi liền ạ, 11h30 em vẫn gọi chị như hẹn nha'. Có A (nói rõ làm gì và khi nào), không có B và C, nên được 1 điểm; cả ba AI loại vừa đều cho 1."

## 3. Cách đo: bốn bước (1 phút 30)

"**Bước một, ghi lại ván chơi.** Trong game thật, AI dẫn truyện viết lời nhân vật khác đi mỗi lần, nên nếu mỗi lần chấm chạy lại ván thì đầu vào đổi theo, và tụi em không biết điểm đổi do AI chấm hay do đầu vào. Tụi em chạy mỗi ván một lần, **lưu thành file cố định** có dấu vân tay, và mọi lần chấm đọc cùng file đó. Lời nhân vật trong file do **bản giả** theo kịch bản sinh, không phải AI dẫn truyện thật.

**Bước hai, chấm lặp.** Mỗi loại chấm mỗi ván 3 lần, để đo độ ổn định. Mỗi loại có 9 lượt chấm, mỗi lượt do cả ba AI chấm; ba loại là 27 lượt chấm.

**Bước ba, so với đáp án tạm.** Chưa có chuyên gia chấm, nên tụi em tạm lấy kết quả của AI loại mạnh làm đáp án, và khi so từng hãng thì chỉ so với hai hãng còn lại để không tự so với chính mình. Đây là điểm yếu, em xin nói rõ ở phần sau.

**Bước bốn, tính chỉ số** bằng một script, có bài tự kiểm tái hiện đúng kết quả của lần thử cũ."

## 4. Các chỉ số (1 phút)

"Tụi em đo:

- **Độ khớp (QWK):** AI chấm giống đáp án tạm cỡ nào, 1 là giống hệt, đã trừ phần giống do may rủi. Ngưỡng 0,70.
- **Độ ổn định (alpha):** chấm lại 3 lần có ra như cũ không. Ngưỡng 0,80.
- **Trích dẫn thật:** AI có bịa bằng chứng không. Ngưỡng 99%.
- **Thời gian và chi phí**, vì game có trần chi phí mỗi phiên.

Ngoài ra là độ lệch trung bình và tỉ lệ đúng định dạng."

## 5. Kết quả AI chấm điểm (1 phút 30)

"Tụi em so **ba loại model** của mỗi hãng. Loại rẻ là Haiku, GPT-6 Luna, Gemini 3.5 Flash-Lite. Loại vừa là Sonnet 5.5, GPT-6.2 Sol, Gemini 4 Carbon. Loại mạnh là Opus 5.5, GPT-6.2 Astra, Gemini 4 Neon. Gemini 3.8 Flash trong báo cáo cũ đã lỗi thời nên tụi em thay bằng Carbon.

**Loại rẻ chưa đạt:** ổn định 0,71, trích dẫn thật 94,4%, QWK 0,69, sát ngưỡng. **Loại vừa đạt cả hai chỉ số không cần người chấm:** ổn định 0,92, trích dẫn thật 100%, QWK 0,97. **Loại mạnh** ổn định tuyệt đối nhưng đắt (khoảng 0,27 đô mỗi ván) và chậm; riêng Gemini 4 Neon mất trung bình 54 giây mỗi lần gọi.

Đề xuất tạm: **dùng loại vừa cho AI chấm điểm**, vì đạt hai chỉ số quan trọng, giống loại mạnh gần như hoàn toàn, với khoảng 43% chi phí."

## 6. Kết quả AI dẫn truyện (30 giây)

"Trên 29 lượt: **83% qua cả bốn luật ngay lần đầu**, thời gian chậm nhất 3,8 giây (mục tiêu 4,6 giây), chi phí gần như bằng không. Luật hay bị vi phạm nhất là luật câu hỏi: 12 trên 14 lần. Có 2 lượt viết sai cả ba lần nên ván tạm dừng và giữ tiến độ, đúng thiết kế. Đề xuất giữ model hiện tại và sửa lại câu lệnh cho luật đó."

## 7. Hạn chế, nói trước (1 phút 15)

"Em xin nêu rõ những gì **chưa kết luận được**.

**Thứ nhất,** đáp án tạm là AI loại mạnh chạy cùng câu lệnh, **chưa phải người chấm độc lập**. Hai bên có thể cùng sai mà vẫn giống nhau. Nên các số trên chỉ nói 'loại vừa nhất quán với loại mạnh', **chưa trả lời được AI chấm có giống chuyên gia không**.

**Thứ hai,** chỉ có một tình huống nên chưa tính được khoảng tin cậy; mới có 39 mục.

**Thứ ba,** lời người chơi là câu soạn sẵn, chưa phải người thật.

**Thứ tư,** một số tài liệu tụi em chuẩn bị, như hướng dẫn gán nhãn và khung 14 tình huống còn lại, là **bản nháp soạn với hỗ trợ AI, chưa có chuyên gia hay nhóm rà soát**, nên tụi em chưa dùng làm đáp án.

Vì vậy tụi em đã **lưu toàn bộ dữ liệu thô** và chuẩn bị sẵn phiếu để chuyên gia nghề chấm 39 mục. Khi có chuyên gia, tụi em chạy lại các chỉ số trên cùng dữ liệu, không cần gọi lại model."

## 8. Điều em xin ý kiến cô (30 giây)

"Ba điều tụi em xin ý kiến, vì đều lệch so với các quyết định đã chốt:

1. Ở giai đoạn này, cho **AI loại mạnh gán nhãn** thay cho hai thành viên chấm mù và cô kiểm một phần, ghi rõ là hạn chế.
2. Chạy đánh giá bằng công cụ của tụi em thay vì Inspect AI, vì phần chấm điểm viết bằng TypeScript.
3. Đổi model Google sang Gemini 4 Carbon. Việc này làm panel thật đắt hơn khoảng 5 lần ở ghế Google."

---

# Câu cô có thể hỏi, và cách trả lời

**"Sao không dùng AI tốt nhất cho chắc?"** Loại mạnh ổn định nhất nhưng đắt gấp hơn hai lần và chậm hơn gấp 2,5 lần. Loại vừa đã đạt hai ngưỡng quan trọng. Loại mạnh dùng làm đáp án tạm tham chiếu khi đánh giá.

**"Làm sao biết AI chấm đúng?"** Hiện chưa biết, đó là hạn chế lớn nhất. Tụi em mới đo AI có nhất quán không và có bịa bằng chứng không. Để biết đúng cần chuyên gia chấm làm chuẩn.

**"Ai viết các ván chơi và tình huống?"** Seed L3.m2 và ba ván chơi mẫu có sẵn trong repo của nhóm; seed còn cờ chờ DE duyệt. *(Hỏi người commit để biết ai viết lời người chơi trước khi trả lời chi tiết.)* Phần khung 14 tình huống mới là bản nháp có hỗ trợ AI, chưa duyệt.

**"Mẫu 39 mục có quá ít không?"** Đúng, quá ít để kết luận. Tụi em dùng để chứng minh quy trình chạy được và nhìn ra vấn đề như trích dẫn của loại rẻ, Gemini Neon quá chậm. Tụi em sẽ làm tiếp lên 15 tình huống.

**"Ba AI cùng đồng ý với nhau có nghĩa là đúng không?"** Không. Chúng đọc cùng một câu lệnh nên có thể cùng sai. Đó là lý do cần nhãn độc lập.

**"Có phải 'kiềng ba chân' không?"** (nếu cô hỏi về ba nguồn đo độc lập) Hiện mới có hai chân, panel AI và AI loại mạnh làm đáp án tạm, mà hai chân chưa độc lập. Chân thứ ba, chuyên gia nghề, sẽ bổ sung khi có. Tụi em cũng muốn bổ sung chân so với cách chấm không dùng AI.

**"Mục 'không xét' là sao?"** Là mục mà người chơi không có dịp thể hiện kỹ năng đó. Tụi em loại khỏi phép tính điểm để người chơi không bị trừ oan.

**"Tại sao đổi sang Gemini 4 Carbon?"** Gemini 3.8 Flash đã cũ. Carbon đạt trích dẫn thật 100% và ổn định 0,94, nhưng đắt hơn khoảng 5 lần, nên tụi em xin ý kiến cô.

**"Dữ liệu người chơi gửi cho AI có an toàn không?"** Tụi em khử định danh trước khi gửi, và chỉ gọi qua cổng OpenRouter cam kết không lưu dữ liệu.

---

## Lưu ý khi trình bày

- Đừng nói "AI chấm đúng X%". QWK 0,97 là độ giống với **loại mạnh**, không phải độ đúng với chuyên gia.
- Đừng nói nội dung do DE cung cấp. Seed chờ DE duyệt, và các khung mới là bản nháp có hỗ trợ AI.
- Mở sẵn `ket-qua-eval.html` nếu cần chỉ biểu đồ chi tiết hơn slide.
