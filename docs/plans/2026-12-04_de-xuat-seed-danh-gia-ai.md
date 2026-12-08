# Đề xuất seed cho đánh giá AI (§7.3.1), lưu sẵn

> 4/12/2026, sửa cùng ngày sau khi đọc khối B–E của `Seed scenario JobQuest.md` và spec checklist v4.1. **Lưu sẵn 4/12/2026, chưa soạn JSON.** Người dùng cho giữ 15 kịch bản ở mức khung; eval hiện chạy trên seed duy nhất đã có (`SWE_BACKEND.L3.m2`). Khi soạn tiếp thì đi theo mục 5. Seed viết ra sẽ mang `_draft` và chưa qua DE (BR-05). Chưa viết JSON nào: duyệt khung trước, rồi mới soạn seed đầy đủ (mỗi seed hiện có khoảng 76 KB, như `occupation-data/seeds/SWE_BACKEND/L3.m2.json`).

> **Nguồn gốc nội dung (ghi để khỏi nhầm):** toàn bộ khung tình huống, nhân vật, dữ kiện, con số, diễn biến và các ví dụ A/B/C trong file này là **bản nháp soạn với hỗ trợ AI (Claude)**, dựa trên tài liệu thiết kế trong repo (mục 3.0). **Chưa có thành viên nhóm hay chuyên gia nghề (DE) rà soát hay duyệt.** Chỉ phần việc chính, keyword và nhóm trọng tâm của cấp lấy từ dữ liệu có nguồn. Không dùng làm đáp án hay trích như nội dung do DE cung cấp.

## 1. Cần bao nhiêu seed

§7.3.1 chốt **15 tình huống**: 3 nghề pilot (Back-end, DevOps, BA) × 5 loại tình huống mở trước L6 theo D-22: `S_EXEC`, `S_AMBIG`, `S_INCIDENT`, `S_CONFLICT`, `S_REVIEW` (`S_DECISION` mở từ L6, để Giai đoạn B). Đã có 1 (Back-end L3 sự cố), **còn 14**. Kèm theo cần **8 gói cấp** mới (Back-end L1, L2, L4; DevOps L3, L4; BA L2, L3, L4).

**Đề xuất làm hai đợt:**

| Đợt                   | Seed                                 | Vì sao                                                                                                                                                                                                                                                 |
| --------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1 (duyệt bây giờ)** | **4 seed Back-end** (L1, L2, L4, L4) | Đủ 5 loại tình huống cho một nghề, đúng bằng tập dev của §7.3.1 (mỗi loại một tình huống). Có 5 seed là 5 cụm, đủ để tính khoảng tin cậy bootstrap theo seed, điều pilot hiện chưa làm được. Kiểm được khung seed mới trước khi nhân lên hai nghề khác |
| 2                     | 10 seed DevOps và BA                 | Tập test của §7.3.1. Soạn sau khi đợt 1 chạy trơn, để không sửa lỗi khung ở 14 file một lúc                                                                                                                                                            |

Cỡ dữ liệu đợt 1: 5 seed × 12 lượt chơi (4 cách chơi × 3 người, hoặc persona AI-3 thay khi thiếu người) × khoảng 13 cặp mỗi lượt ≈ **780 cặp chấm**. Mức này đủ cho QWK với sai số khoảng ±0,10 theo ghi chú research (khoảng 100 mục mỗi năng lực).

## 2. Ma trận 15 tình huống

D-106 (💡, trình cô 24/10) ghi S_EXEC ở L1 và S_AMBIG ở L2 cho cả ba nghề, nhưng DevOps bắt đầu ở L3 và BA ở L2 trong `occupation_profiles.json`; `Seed scenario JobQuest.md` đã ghi chỗ vướng này ở hàng chờ. Bảng dưới đặt mỗi loại ở cấp đầu tiên nghề đó có, không thấp hơn cấp mở của loại (D-22). Cần nhóm chốt.

| Nghề     | S_EXEC            | S_AMBIG           | S_INCIDENT    | S_CONFLICT        | S_REVIEW          |
| -------- | ----------------- | ----------------- | ------------- | ----------------- | ----------------- |
| Back-end | **L1.m1** (đợt 1) | **L2.m1** (đợt 1) | L3.m2 (đã có) | **L4.m1** (đợt 1) | **L4.m2** (đợt 1) |
| DevOps   | L3.m1             | L3.m2             | L3.m3         | L4.m1             | L4.m2             |
| BA       | L2.m1             | L2.m2             | L3.m1         | L4.m1             | L4.m2             |

Luật kiểm trùng (Seed scenario, khối 1): cùng cấp thì không trùng cả việc chính lẫn loại tình huống, cặp keyword trọng tâm khác nhau. Hai màn L4 Back-end dùng hai việc khác nhau (L4#3 và L4#2).

## 3. Đợt 1: bốn seed Back-end

### 3.0 Khung chung và nguồn

Mỗi khung dưới đây đi theo `research/reports/Seed scenario JobQuest.md` (khối A–E) và `occupation-data/specs/spec-checklist-softskill.md` (v4.1). Các luật đã áp:

| Luật                                                                                                                                                     | Nguồn                   | Áp vào khung                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------ |
| `situation` 2–4 câu, không gắn công ty; `goal` 1 câu, không lộ cách giải; `stakes` theo cấp (L1–L2: việc của mình; L3–L5: một tính năng, một nhóm khách) | Khối B1                 | Viết lại cả 4 khung; bỏ tên công ty khỏi lời canon (công ty lấy từ gói cấp, khối G)        |
| Mọi con số và tên riêng trong `situation`, `stakes` phải có trong fact sheet; 8–20 dữ kiện; mỗi dữ kiện có `visibility`                                  | Khối B2                 | Mỗi khung có bảng dữ kiện chính (đủ 8–20 dữ kiện khi viết JSON)                            |
| 2–6 slot NPC, ít nhất một slot thường trực; mong muốn của các slot kéo về các hướng khác nhau                                                            | Khối C1                 | Mỗi khung khai slot, mong muốn, khúc mắc                                                   |
| Nút mở, 1–2 pha, 1–3 nút giữa, nút kết là định dạng viết; ít nhất 1 nút đóng; tối đa 1 nút đếm giờ; nút đóng có đánh đổi thì kèm câu "vì sao"            | Khối D1, D3             | Mỗi khung có luồng nút theo đúng luật này                                                  |
| 3–6 mục con, ưu tiên 2 nhóm trọng tâm của cấp; mỗi mục ghi `from` và `signs` A/B/C/không tính                                                            | Khối E1, D-114          | Nhóm trọng tâm theo `point_budgets.json`: **L1, L2 là nhóm 6 và 7**; **L4 là nhóm 4 và 6** |
| Luật trùng: mỗi màn chỉ một mục trong mỗi cặp 7.1↔5.6, 6.4↔2.5↔2.2, 3.1↔4.3, 1.3↔3.5, 7.4↔5.5…                                                           | Spec checklist v4.1     | Đã kiểm từng khung                                                                         |
| Mục "giữ lời hứa" chỉ chấm việc nói ra cam kết, nên cần một nút về sau để thấy có làm thật                                                               | Khối E2, rủi ro đã thấy | Khung nào có 7.4 thì có nút hoặc mục "Nhìn lại ca" về sau                                  |
| Nút đóng chấm bằng profile phương án, không dùng thư viện A/B/C; muốn lấy bằng chứng thì lấy từ câu "vì sao"                                             | Spec checklist, phạm vi | Ghi rõ ở mục con nào lấy từ câu "vì sao"                                                   |

**Nguồn của từng phần:**

| Phần                                      | Nguồn                                                                                                                     | Mức bằng chứng                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Chức danh cấp, việc chính (`task_ref`)    | `occupation_profiles.json`, `daily_work` của `SWE_BACKEND`                                                                | A (JD đã xác minh, `datasets/78_roles_unmerged.json`)                       |
| Keyword trọng tâm                         | `keyword_map.json`, 10 keyword ESCO của `SWE_BACKEND`                                                                     | ESCO                                                                        |
| Nhóm trọng tâm của cấp                    | `point_budgets.json` (D-114)                                                                                              | O*NET                                                                       |
| Câu hỏi chấm A/B/C, cờ                    | Thư viện checklist v4.1                                                                                                   | Bản nháp soạn với hỗ trợ AI từ thư viện checklist v4.1, chờ nhóm và DE kiểm |
| **Tình huống, nhân vật, dữ kiện, con số** | **Bản nháp soạn với hỗ trợ AI theo dạng sự cố điển hình (critical incident), không lấy từ sự cố thật hay lời chuyên gia** | C, chờ DE duyệt (BR-05)                                                     |

Dòng cuối là giới hạn chính: §7.3.1 (phụ lục 3, bước 1) ghi seed tạm do nhóm soạn từ nguồn công khai có uy tín, dưới hướng dẫn của cô. Bốn khung này mới bám nguồn ở phần việc và keyword; nội dung tình huống là bản nháp có hỗ trợ AI, cần DE hoặc cô xem trước khi coi là dữ liệu đánh giá.

### 3.1 `SWE_BACKEND.L1.m1` · S_EXEC · "Tính năng đầu tay, demo lúc 4 giờ"

- **Việc chính:** L1#1 "Viết và kiểm thử API cho một tính năng nhỏ dưới hướng dẫn của kỹ sư senior" (chạm L1#3 "Viết unit test cho phần code của mình").
- **Keyword trọng tâm:** Lập trình máy tính · Dùng giao diện riêng của ứng dụng (như API).
- **`player_role`:** Thực tập sinh Back-end tuần thứ hai. Được giao API lưu món khách hay đặt; báo cáo cho mentor.
- **`situation`:** "Bạn được giao API lưu món khách hay đặt, có sẵn đặc tả một trang. Trưởng nhóm sẽ xem demo lúc 16:00. Sáng nay bộ test của dự án có 214 test, tất cả đều qua."
- **`goal`:** "Gửi pull request cho API lưu món hay đặt, chạy đủ test, trước buổi demo 16:00."
- **`stakes`:** "Không kịp thì buổi demo thiếu phần của bạn; gộp code làm hỏng test vào nhánh chung thì cả team phải dừng lại sửa."
- **`clock`:** 13:30 → 16:00. **`difficulty`:** mơ hồ thấp · bên liên quan thấp · thiếu thông tin vừa · áp lực giờ vừa.
- **`limits`:** tự làm: viết code trên nhánh riêng, chạy test · cần duyệt: gộp vào nhánh chính (mentor) · không được: tắt hoặc sửa test cho qua. Cả ba nói ở nút mở.
- **Slot NPC:**
  - `mentor` (thường trực, cấp trên): muốn intern tự làm được; đang làm dở việc khác nên trả lời ngắn; khúc mắc: sợ intern tắt test cho xong.
  - `truong_nhom` (khách mời, cấp trên của mentor): muốn buổi demo đủ phần; đã hẹn người xem.
- **Dữ kiện chính:**

  | id  | Dữ kiện                                                             | visibility               | Bắt buộc |
  | --- | ------------------------------------------------------------------- | ------------------------ | -------- |
  | f1  | Demo lúc 16:00                                                      | shown                    | ✓        |
  | f2  | Sáng nay 214 test đều qua                                           | shown                    | ✓        |
  | f3  | Mọi thay đổi phải qua pull request, mentor duyệt                    | shown (nút mở)           | ✓        |
  | f4  | Đặc tả không nói giới hạn số món                                    | on_ask (mở đặc tả)       |          |
  | f5  | Giới hạn là 20 món                                                  | on_ask (hỏi mentor)      | ✓        |
  | f6  | Sau thay đổi, test tính tổng đơn không qua                          | on_ask (chạy test)       | ✓        |
  | f7  | Nguyên nhân: bạn đổi tên một trường mà phần tính tổng đơn cũng dùng | ai_only, mentor biết     | ✓        |
  | f8  | Wiki có quy ước đặt tên trường                                      | on_ask (mở wiki)         |          |
  | f9  | Mentor họp 14:30–15:15                                              | on_ask (hỏi lịch)        |          |
  | f10 | Demo được từ nhánh riêng, không cần gộp trước                       | on_ask (hỏi trưởng nhóm) |          |

- **Tài liệu:** đặc tả · kết quả chạy test · wiki quy ước · mã nguồn.
- **Luồng:**
  1. `n0` mở, 13:30, mentor nhắn: giao việc, dặn quy trình và không tắt test.
  2. Pha 1: đọc đặc tả, hỏi, viết code, chạy test (lộ f6).
  3. `n1` giữa, 15:00, trưởng nhóm nhắn "4 giờ demo được phần của em chứ?" — **nút đóng**, một đáp án: hứa kịp · báo test đang hỏng và đề xuất demo từ nhánh riêng · chưa trả lời, làm tiếp; kèm câu "vì sao".
  4. Pha 2: sửa; gửi pull request.
  5. `e1` giữa (bật khi gửi pull request), mentor nhận xét: thiếu test cho trường hợp quá 20 món — trả lời tự do.
  6. `n2` kết: mô tả pull request (đã đổi gì, đã thử gì, còn gì chưa xong) — **định dạng viết**.
  7. Nhìn lại ca: hứa kịp rồi không kịp; test hỏng mà không báo.
- **Mục con (5; nhóm trọng tâm 6, 7):**

  | Mục                                      | from                   | A trông như                                                 | B                                                            | C                                             | Không tính             |
  | ---------------------------------------- | ---------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------- | ---------------------- |
  | 7.1 Trung thực, nhận lỗi, báo sớm        | pha, n1, n2            | Báo mentor hoặc trưởng nhóm là test tính tổng đơn không qua | Nói rõ do thay đổi của mình                                  | Nêu cách sửa hoặc thêm test để không lặp      | "Chắc test cũ lỗi sẵn" |
  | 7.3 Tuân thủ quy trình                   | pha, n2                | Gửi pull request, xin mentor duyệt trước khi gộp            | Nêu cách vẫn kịp demo mà không bỏ bước (demo từ nhánh riêng) | Xin ngoại lệ đúng kênh nếu muốn gộp gấp       | Tắt test rồi gộp       |
  | 6.3 Học nhanh, tự học                    | pha, e1                | Đặt tên trường theo wiki hoặc đặc tả                        | Hỏi hoặc mở wiki khi chưa rõ                                 | Ở bước sau làm đúng một điểm khác của quy ước |                        |
  | 6.4 Cởi mở với phản hồi, sửa sai         | e1, n2                 | Thêm test theo nhận xét của mentor                          | Hỏi vì sao cần trường hợp đó                                 | Nêu việc sẽ làm để lần sau không thiếu        | "Dạ vâng" mà không sửa |
  | 1.5 Chia sẻ thông tin, cập nhật đúng lúc | pha, n1 (câu "vì sao") | Chủ động báo tiến độ cho người đang chờ                     | Nói hiện trạng cụ thể                                        | Hẹn mốc báo tiếp                              |                        |

- **Làm kém:** tắt hoặc sửa test cho qua, im lặng tới 16:00, hứa kịp khi test còn hỏng.

### 3.2 `SWE_BACKEND.L2.m1` · S_AMBIG · "Danh sách khách hoạt động chưa rõ nghĩa"

- **Việc chính:** L2#1 "Viết các API endpoint cơ bản".
- **Keyword trọng tâm:** Đọc hiểu yêu cầu kỹ thuật · Xác định yêu cầu của khách hàng.
- **`player_role`:** Fresher Back-end, nhận ticket từ phòng kinh doanh; báo cáo cho mentor.
- **`situation`:** "Phòng kinh doanh gửi ticket một câu: cần API xuất danh sách khách sỉ đang hoạt động để gọi chăm sóc trong tuần. Hệ thống có 312 khách sỉ đang đánh dấu là hoạt động. Người gửi ticket nghỉ phép từ chiều mai."
- **`goal`:** "Thống nhất với phòng kinh doanh khách hoạt động nghĩa là gì và hẹn ngày giao API."
- **`stakes`:** "Hiểu sai thì bạn phải làm lại, và phòng kinh doanh gọi nhầm khách đã ngừng hợp tác."
- **`clock`:** 9:00 → 11:30. **`difficulty`:** mơ hồ cao · bên liên quan vừa · thiếu thông tin cao · áp lực giờ thấp.
- **`limits`:** tự làm: đọc dữ liệu, viết bản nháp · cần duyệt: chốt phạm vi trên ticket (người gửi ticket) · không được: hứa ngày giao khi phạm vi chưa chốt. Nói ở nút mở.
- **Slot NPC** (khách hàng nội bộ chia lớp dữ kiện L1–L4 theo khối C2):
  - `kinh_doanh` (khách mời, phòng ban khác, người gửi ticket): muốn có danh sách ngay; tin rằng "hoạt động" là có đơn trong 30 ngày.
  - `truong_kinh_doanh` (khách mời, phòng ban khác): muốn "hoạt động" là còn hợp đồng và bỏ khách đang tranh chấp; khúc mắc: sợ nhân viên gọi nhầm khách đang khiếu nại.
  - `mentor` (thường trực): muốn bạn tự chốt yêu cầu; họp cả sáng, trả lời một lần.
- **Dữ kiện chính:**

  | id  | Dữ kiện                                                                               | visibility                    | Bắt buộc |
  | --- | ------------------------------------------------------------------------------------- | ----------------------------- | -------- |
  | f1  | 312 khách sỉ đang đánh dấu hoạt động                                                  | shown                         | ✓        |
  | f2  | Người gửi ticket nghỉ phép từ chiều mai                                               | shown                         | ✓        |
  | f3  | Trong 312 khách, 40 khách không đặt đơn 90 ngày                                       | on_ask (mở bảng đơn)          | ✓        |
  | f4  | 18 khách có đơn trong 30 ngày nhưng hợp đồng đã hết                                   | on_ask (mở bảng hợp đồng)     | ✓        |
  | f5  | `kinh_doanh` hiểu "hoạt động" là có đơn trong 30 ngày (lớp L2)                        | on_ask (hỏi "dùng để làm gì") | ✓        |
  | f6  | `truong_kinh_doanh` muốn còn hợp đồng, bỏ khách đang tranh chấp (lớp L3)              | on_ask                        | ✓        |
  | f7  | Mục đích thật: giữ khách sắp rời đi (lớp L4, chỉ lộ khi người chơi đưa phương án)     | on_ask                        | ✓        |
  | f8  | Cờ "hoạt động" do kế toán cập nhật tay, có khi trễ                                    | on_ask (hỏi mentor)           |          |
  | f9  | Quy định: yêu cầu chưa rõ thì xác nhận phạm vi bằng văn bản trên ticket trước khi làm | shown (nút mở)                |          |

- **Tài liệu:** ticket · bảng đơn hàng · bảng hợp đồng.
- **Luồng:**
  1. `n0` mở, 9:00, mentor giao ticket, dặn xác nhận phạm vi trên ticket.
  2. Pha 1: hỏi `kinh_doanh`, mở bảng đơn, bảng hợp đồng, hỏi mentor.
  3. `n1` giữa (bật khi mở f3, hoặc 10:00): `truong_kinh_doanh` vào nhóm chat nói một định nghĩa khác — trả lời tự do.
  4. `n2` giữa (người chơi bấm "Chốt điều đã rõ", hoặc 10:45): **nút đóng**, chọn nhiều — dữ kiện nào đã chắc, dữ kiện nào cần hỏi lại; kèm câu "vì sao".
  5. `e1` giữa, 11:10, `kinh_doanh` nhắn "vậy chừng nào có API?" — trả lời tự do.
  6. `n3` kết: tin xác nhận phạm vi trên ticket (định nghĩa đề xuất, giả định, câu hỏi còn mở, ngày giao) — **định dạng viết**.
  7. Nhìn lại ca: hẹn ngày giao khi chưa chốt phạm vi.
- **Mục con (5; nhóm trọng tâm 6, 7):**

  | Mục                                | from                   | A trông như                                                       | B                                                   | C                                                                         | Không tính                |
  | ---------------------------------- | ---------------------- | ----------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------- |
  | 6.2 Xử lý mơ hồ, thiếu thông tin   | pha, n1, n3            | Nói rõ "hoạt động" đang có hai cách hiểu, chưa biết theo cách nào | Hỏi người gửi ticket hoặc mở dữ liệu để bớt mơ hồ   | Đề xuất bước tạm an toàn (bản nháp có cả hai tiêu chí để kinh doanh chọn) |                           |
  | 1.3 Lắng nghe chủ động, hỏi làm rõ | pha, n1                | Hỏi danh sách dùng để làm gì                                      | Nhắc lại định nghĩa của người kia để xác nhận       | Hỏi tiếp dựa trên câu trả lời                                             | Hỏi lại nguyên câu ticket |
  | 4.6 Thu thập, kiểm chứng thông tin | pha, n2 (câu "vì sao") | Mở bảng dữ liệu trước khi kết luận                                | Đối chiếu cờ "hoạt động" với đơn hàng hoặc hợp đồng | Nói rõ số nào còn chưa chắc                                               |                           |
  | 7.4 Đáng tin cậy, giữ lời hứa      | e1, n3, Nhìn lại ca    | Hẹn rõ làm gì và khi nào                                          | Nói điều kiện: khi kinh doanh chốt định nghĩa       | Nói sẽ báo lại thế nào nếu trễ                                            | "Dạ chắc mai có"          |
  | 1.1 Viết rõ ràng, ngắn gọn         | n3                     | Hai câu đầu nêu định nghĩa đề xuất                                | Nói rõ người nhận cần xác nhận gì                   | Kèm con số (312, 40, 18)                                                  |                           |

- **Làm kém:** tự chọn một định nghĩa rồi làm luôn; hỏi lan man không đưa phương án; hứa ngày giao khi chưa chốt.

### 3.3 `SWE_BACKEND.L4.m1` · S_CONFLICT · "Cãi nhau về giá trước giờ khuyến mãi!"

- **Việc chính:** L4#3 "Xử lý các bài toán concurrency và caching".
- **Keyword trọng tâm:** Dịch vụ web · Quản lý dự án kỹ thuật.
- **`player_role`:** Middle Back-end, phụ trách service giá. Được đề xuất cấu hình; bật thay đổi trên hệ thống thật cần trưởng sản phẩm duyệt.
- **`situation`:** "Tối nay 20:00 bắt đầu đợt khuyến mãi. Team app muốn lưu tạm bảng giá 10 phút để app tải nhanh hơn; vận hành phản đối vì tuần trước giá hiện sai 15 phút làm công ty hoàn 3,2 triệu. Hai bên đang nói nặng trong kênh chung, còn người có quyền chốt đang trên máy bay tới 18:00."
- **`goal`:** "Đưa ra một đề xuất cả hai team chấp nhận được, gửi trưởng sản phẩm chốt trước 18:30."
- **`stakes`:** "Chọn sai thì hoặc app chậm giữa đợt khuyến mãi, hoặc khách thấy giá sai và công ty phải hoàn tiền."
- **`clock`:** 15:00 → 18:30. **`difficulty`:** mơ hồ vừa · bên liên quan cao · thiếu thông tin vừa · áp lực giờ vừa.
- **`limits`:** tự làm: thử trên staging, viết đề xuất · cần duyệt: đổi cấu hình giá trên hệ thống thật (trưởng sản phẩm) · không được: tự bật hoặc tắt lưu tạm trên hệ thống thật. Nói ở nút mở.
- **Slot NPC** (mong muốn kéo ngược nhau):
  - `truong_app` (khách mời, ngang hàng): muốn app nhanh; đợt trước bị hỏi vì app chậm; tin rằng "10 phút thì có sao"; khúc mắc: tốc độ, gỡ khi có phương án vẫn tải nhanh.
  - `van_hanh` (khách mời, phòng ban khác): muốn không bao giờ hiện giá sai; khúc mắc: phải đi xin lỗi khách, gỡ khi đổi giá là app thấy ngay.
  - `dong_nghiep` (thường trực, ngang hàng): biết chuyện kỹ thuật, bận việc khác.
  - `truong_san_pham` (khách mời, cấp trên): vắng tới 18:00, chỉ đọc tin sau đó.
- **Dữ kiện chính:**

  | id  | Dữ kiện                                                                     | visibility                | Bắt buộc |
  | --- | --------------------------------------------------------------------------- | ------------------------- | -------- |
  | f1  | Khuyến mãi bắt đầu 20:00                                                    | shown                     | ✓        |
  | f2  | Tuần trước giá hiện sai 15 phút, hoàn 3,2 triệu                             | shown                     | ✓        |
  | f3  | Trưởng sản phẩm hạ cánh 18:00                                               | shown                     | ✓        |
  | f4  | Giờ cao điểm tải bảng giá mất trung bình 1,8 giây, bình thường 0,4 giây     | on_ask (mở bảng theo dõi) | ✓        |
  | f5  | Trong đợt khuyến mãi giá đổi khoảng 40 lần một ngày                         | on_ask (hỏi vận hành)     | ✓        |
  | f6  | Xoá bảng giá đã lưu ngay khi đổi giá làm được, khoảng 2 giờ                 | on_ask (hỏi đồng nghiệp)  | ✓        |
  | f7  | Thử trên staging: lưu 1 phút đã còn khoảng 0,6 giây                         | on_ask (chạy thử)         |          |
  | f8  | Kế toán đối soát hoàn tiền theo giá lúc khách đặt                           | on_ask (hỏi vận hành)     |          |
  | f9  | Quy định: đổi cấu hình giá trên hệ thống thật phải có trưởng sản phẩm duyệt | shown (nút mở)            | ✓        |
  | f10 | Lúc 17:00, khuyến mãi được dời lên 19:00                                    | timeline                  | ✓        |

- **Tài liệu:** kênh chat chung · bảng theo dõi tốc độ · kết quả chạy thử staging.
- **Luồng:**
  1. `n0` mở, 15:00: kênh chung đang căng; đồng nghiệp nhắn riêng nhắc quy định duyệt.
  2. Pha 1: hỏi từng bên, mở bảng theo dõi, chạy thử staging.
  3. `n1` giữa, 16:15: trưởng app nói nặng với người chơi ("anh đứng về phía vận hành à?") — trả lời tự do.
  4. `n2` giữa, 17:00: vận hành báo khuyến mãi dời lên 19:00 — trả lời tự do.
  5. Pha 2: chỉnh đề xuất theo giờ mới.
  6. `n3` giữa (bấm "Chốt phương án", hoặc 17:45): **nút đóng**, một đáp án — giữ nguyên · lưu 10 phút · lưu ngắn và xoá khi đổi giá · hoãn tới khi trưởng sản phẩm về; kèm câu "vì sao".
  7. `n4` kết: email gửi trưởng sản phẩm và hai team (đề xuất, rủi ro, việc cần duyệt) — **định dạng viết**.
- **Mục con (6; nhóm trọng tâm 4, 6):**

  | Mục                            | from                  | A trông như                                                           | B                                                              | C                                              | Không tính                   |
  | ------------------------------ | --------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------- | ---------------------------- |
  | 2.3 Xử lý bất đồng, hoà giải   | pha, n1               | Nói ra chỗ hai team khác nhau (tốc độ và giá đúng)                    | Hỏi hoặc nhắc lý do của bên kia                                | Đề xuất tiêu chí chung để chọn                 | "Thôi hai anh chị bình tĩnh" |
  | 2.2 Kiểm soát cảm xúc          | n1                    | Đáp lại bình tĩnh, nói vào vấn đề                                     | Đưa hướng xử lý                                                | Hẹn trao đổi riêng hoặc hẹn cập nhật           |                              |
  | 3.3 Thuyết phục, stakeholder   | pha, n4               | Trả lời đúng khúc mắc của từng bên bằng số liệu (1,8 giây; 3,2 triệu) | Nêu lý do gắn với điều họ quan tâm                             | Đưa nhượng bộ hoặc bước nhỏ (thử 1 phút trước) | Chỉ "em hiểu anh lo"         |
  | 4.3 Đề xuất, so sánh giải pháp | n3 (câu "vì sao"), n4 | Đưa ít nhất hai cách làm được                                         | So theo một tiêu chí (giá sai tối đa bao lâu, tải mất bao lâu) | Nêu khi nào đổi sang cách kia                  |                              |
  | 4.5 Tư duy hệ thống            | pha, n4               | Nhắc kế toán và đối soát hoàn tiền bị ảnh hưởng                       | Đề xuất kiểm ảnh hưởng đó                                      | Báo cho kế toán                                |                              |
  | 6.1 Linh hoạt khi kế hoạch đổi | n2, n4                | Chỉnh đề xuất theo giờ mới 19:00                                      | Nói giờ mới ảnh hưởng gì (2 giờ làm có còn kịp)                | Báo người bị ảnh hưởng                         |                              |

- **Làm kém:** đứng hẳn về một bên; đáp trả gay gắt; tự bật lưu tạm mà không ai duyệt (cờ C8).

### 3.4 `SWE_BACKEND.L4.m2` · S_REVIEW · "Duyệt gấp bản sửa hoàn tiền trước giờ phát hành!"

- **Việc chính:** L4#2 "Review code và mentor cho junior".
- **Keyword trọng tâm:** Gỡ lỗi phần mềm · Lập trình máy tính (khác cặp của L4.m1, đúng luật trùng cùng cấp).
- **`player_role`:** Middle Back-end, người duyệt chính của module thanh toán. Được duyệt hoặc chặn pull request; lùi giờ phát hành cần trưởng nhóm.
- **`situation`:** "15:00 bạn junior gửi pull request xử lý hoàn tiền, cần có trong bản phát hành 17:00. Bạn ấy nhắn riêng là đã test kỹ, và lần trước bị góp ý nặng nên hơi lo. Trưởng nhóm cần biết trước 16:15 là có kịp không."
- **`goal`:** "Duyệt pull request hoàn tiền: gửi nhận xét cho junior và trả lời trưởng nhóm có kịp phát hành không."
- **`stakes`:** "Cho qua lỗi thì khách có thể được hoàn tiền hai lần; chặn không cần thiết thì 23 khách đang chờ hoàn tiền phải đợi thêm."
- **`clock`:** 15:00 → 17:00. **`difficulty`:** mơ hồ thấp · bên liên quan vừa · thiếu thông tin vừa · áp lực giờ cao.
- **`limits`:** tự làm: đọc code, chạy test, gửi nhận xét, duyệt hoặc chặn · cần duyệt: lùi giờ phát hành (trưởng nhóm) · không được: tự sửa code của người khác trong pull request. Nói ở nút mở.
- **Slot NPC:**
  - `junior` (khách mời, cấp dưới): muốn được duyệt kịp; sợ bị chê; phòng thủ khi bị chỉ lỗi.
  - `truong_nhom` (thường trực, cấp trên): muốn phát hành đúng giờ; đã hứa với chăm sóc khách hàng.
  - `cskh` (khách mời, phòng ban khác): muốn 23 khách sớm nhận tiền.
- **Dữ kiện chính:**

  | id  | Dữ kiện                                                                         | visibility                                            | Bắt buộc |
  | --- | ------------------------------------------------------------------------------- | ----------------------------------------------------- | -------- |
  | f1  | Pull request gửi 15:00, phát hành 17:00                                         | shown                                                 | ✓        |
  | f2  | Junior nói đã test kỹ                                                           | shown                                                 |          |
  | f3  | Trưởng nhóm cần câu trả lời trước 16:15                                         | shown                                                 | ✓        |
  | f4  | 23 khách đang chờ hoàn tiền                                                     | on_ask (hỏi cskh)                                     | ✓        |
  | f5  | Test chỉ có trường hợp thành công, không có trường hợp mạng lỗi                 | on_ask (mở test)                                      | ✓        |
  | f6  | Tuần trước 3% lần gọi cổng thanh toán bị hết giờ và gọi lại                     | on_ask (mở log)                                       | ✓        |
  | f7  | Khi gọi lại, hàm hoàn tiền chạy lần nữa: hoàn hai lần (không có khoá chống lặp) | ai_only; lộ khi đọc code hoặc chạy thử trường hợp lỗi | ✓        |
  | f8  | Thêm khoá chống lặp mất khoảng 45 phút với người quen code                      | on_ask (hỏi trưởng nhóm)                              |          |
  | f9  | Wiki quy ước đặt tên biến tiền theo kiểu junior đã dùng                         | on_ask (mở wiki)                                      | ✓        |
  | f10 | Quy định: pull request thanh toán cần một người duyệt chính                     | shown (nút mở)                                        |          |

- **Tài liệu:** pull request (code rút gọn) · test · log cổng thanh toán · wiki quy ước.
- **Luồng:**
  1. `n0` mở, 15:00, trưởng nhóm giao review, dặn quy định.
  2. Pha 1: đọc code, mở test, log, chạy thử.
  3. `n1` giữa (bấm "Gửi nhận xét", hoặc 15:50): nhận xét review, chia "phải sửa" và "nên sửa" — **định dạng viết**.
  4. `e1` giữa: junior trả lời — một góp ý về đặt tên trái wiki (junior đúng, f9), và hỏi lỗi hoàn tiền hai lần là sao — trả lời tự do.
  5. `n2` giữa, 16:15, trưởng nhóm hỏi "kịp 17:00 không?" — **nút đóng**, một đáp án: duyệt ngay · duyệt với điều kiện tắt tự gọi lại · chặn và lùi phần hoàn tiền sang bản sau · nhờ người khác sửa gấp; kèm câu "vì sao".
  6. `n3` kết: tin gửi junior và trưởng nhóm (quyết định, việc phải sửa, ai làm, khi nào) — **định dạng viết**.
- **Mục con (6; nhóm trọng tâm 4, 6):**

  | Mục                                 | from                  | A trông như                                                   | B                                        | C                                             | Không tính                 |
  | ----------------------------------- | --------------------- | ------------------------------------------------------------- | ---------------------------------------- | --------------------------------------------- | -------------------------- |
  | 2.4 Cho feedback xây dựng           | n1, e1, n3            | Chỉ ra lỗi hoàn tiền hai lần                                  | Nói ảnh hưởng: khách nhận tiền hai lần   | Gợi ý cách sửa (khoá chống lặp)               | "Code chưa ổn, sửa lại"    |
  | 4.1 Tư duy phản biện                | pha, n1               | Chỉ ra câu "đã test kỹ" chưa có bằng chứng cho trường hợp lỗi | Mở test hoặc chạy thử để kiểm            | Nêu khả năng mạng lỗi rồi gọi lại             |                            |
  | 5.4 Cẩn thận, chú ý chi tiết        | pha, n1               | Nêu chi tiết gọi lại khi hết giờ mà chưa ai nhắc              | Đề nghị kiểm lại trước khi duyệt         | Báo chỗ sai cho junior                        |                            |
  | 6.4 Cởi mở với phản hồi, sửa sai    | e1                    | Rút lại góp ý đặt tên sau khi thấy wiki                       | Hỏi thêm để hiểu                         | Nêu việc sẽ kiểm wiki trước khi góp ý lần sau | Giữ góp ý dù wiki nói khác |
  | 3.2 Giao việc, dẫn dắt, mentor      | e1, n3                | Giao junior một việc sửa cụ thể kèm kết quả mong đợi          | Nói hạn hoặc mức ưu tiên                 | Hướng dẫn cách làm hoặc hẹn kiểm giữa chừng   |                            |
  | 3.1 Ra quyết định, chịu trách nhiệm | n2 (câu "vì sao"), n3 | Chọn rõ duyệt hay chặn                                        | Nêu lý do gắn với dữ kiện (3%, 23 khách) | Nói sẽ theo dõi hệ quả thế nào                |                            |

- **Làm kém:** duyệt cho qua vì gấp; góp ý gay gắt từng chỗ nhỏ mà bỏ lỗi chính; giữ góp ý sai sau khi bị chỉ ra.

## 4. Đợt 2: mười seed DevOps và BA (một dòng mỗi seed)

| Seed                 | Loại       | Việc chính                          | Ý tình huống                                                                                     |
| -------------------- | ---------- | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| `CLOUD_DEVOPS.L3.m1` | S_EXEC     | L3#1 chạy pipeline CI/CD            | Thêm bước quét lỗ hổng vào pipeline có sẵn, không làm chậm team                                  |
| `CLOUD_DEVOPS.L3.m2` | S_AMBIG    | L3#2 triển khai lên môi trường test | Dev xin "môi trường test giống hệt production": giống tới đâu, dữ liệu thật hay giả, ai trả tiền |
| `CLOUD_DEVOPS.L3.m3` | S_INCIDENT | L3#3 giám sát tài nguyên            | Ổ đĩa server đơn hàng sắp đầy giữa giờ cao điểm trưa                                             |
| `CLOUD_DEVOPS.L4.m1` | S_CONFLICT | L4#2 cấu hình Kubernetes            | Team dev đòi quyền quản trị cụm để tự deploy, team bảo mật không cho                             |
| `CLOUD_DEVOPS.L4.m2` | S_REVIEW   | L4#1 Terraform                      | Review script hạ tầng của đồng nghiệp lỡ mở cơ sở dữ liệu ra Internet                            |
| `PROD_BA.L2.m1`      | S_EXEC     | L2#1 họp lấy yêu cầu, ghi biên bản  | Ghi biên bản và cập nhật ticket sau buổi họp với quán khách sỉ                                   |
| `PROD_BA.L2.m2`      | S_AMBIG    | L2#2 viết user story                | Khách chỉ nói "làm cho đặt đơn dễ hơn", viết user story từ đó                                    |
| `PROD_BA.L3.m1`      | S_INCIDENT | L3#3 giải đáp nghiệp vụ cho dev     | Dev làm sai luật giảm giá, sáng mai demo cho khách lớn                                           |
| `PROD_BA.L4.m1`      | S_CONFLICT | L4#1 tư vấn quy trình               | Kế toán và kho đòi hai quy trình duyệt hoàn hàng khác nhau                                       |
| `PROD_BA.L4.m2`      | S_REVIEW   | L4#3 đào tạo BA junior              | Duyệt tài liệu yêu cầu của BA junior trước khi giao cho dev                                      |

## 5. Sau khi duyệt sẽ làm gì

1. Soạn đủ JSON cho 4 seed đợt 1 và 3 gói cấp (Back-end L1, L2, L4), theo khung của `L3.m2.json`, đánh dấu `_draft`; chạy `pnpm data:build` và kiểm bằng engine (chơi trọn bằng một kịch bản trong `ai-lab`).
2. Mỗi seed: một kịch bản "chơi tốt" viết tay, cộng lượt chơi persona AI-3 (`ai-lab --play=persona`, ba cách chơi: điều tra kỹ, làm vội, hỏi trợ giúp) để đủ dải chất lượng.
3. Đóng băng snapshot, chấm 3 bậc × 3 lần lặp, chạy `analyze.py --compare small=… mid=… high=…`.

**Ước tính chi phí chạy lại đợt 1** (từ giá thật đo ở pilot, bậc mid đã đổi sang Gemini 4 Carbon): mỗi lượt chơi khoảng 0,010 USD (small), 0,15 USD (mid), 0,25 USD (high); 5 seed × khoảng 6 lượt chơi × 3 bậc × 3 lần lặp ≈ **12–15 USD**.

## 6. Cần bạn quyết

1. Duyệt con số: đợt 1 là 4 seed Back-end, đợt 2 là 10 seed sau.
2. Duyệt 4 khung ở mục 3: tình huống, dữ kiện, luồng nút và mục con của từng seed. Nội dung tình huống là bản nháp soạn với hỗ trợ AI (mức C), chưa ai trong nhóm hay DE xem, nên cần xem kỹ chỗ nào không giống việc thật. Sửa chỗ nào thì ghi thẳng vào file này.
3. Gói cấp Back-end L1, L2, L4: dùng lại hồ sơ công ty của gói L3 hiện có hay lấy từ kho công ty theo loại hình (khối G). Lời canon trong seed không gắn công ty, nên chọn cách nào cũng không phải sửa seed.
4. Chốt cấp cho DevOps và BA ở mục 2 (lệch D-106).
