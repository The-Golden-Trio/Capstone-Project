# Kinh tế và sức khoẻ JobQuest: lương thật, sức có hạn

JobQuest thêm một lớp **đời sống** quanh công việc:

- **Xu** kiếm bằng việc chơi, tỉ lệ thẳng với lương thật của nghề và cấp (bản 2).
- **Lịch** (bản 2.1): **một cấp là một tuần**. Các màn rải vào các ngày làm; mọi buổi tối và các ngày nghỉ là ô rảnh. Lịch chạy liền qua mọi nghề, chỉ hiện ngày và tháng, bắt đầu 9/4; 27 dịp trong năm, Tết ở tuần 42.
- **Cửa hàng sáu nhóm**: vật phẩm buff, vé nhiệm vụ phụ, thân mật và mở khoá nhân vật, món đời sống, hồi sức khoẻ, decor góc làm việc. Một bảng giá chung cho mọi nghề (bản 2).
- **Sức khoẻ bốn mức** hiện bằng thanh (bản 2.4, 19/11; bản 2 là ba mức), tiêu và hồi theo từng buổi trong ngày như một thanh năng lượng.
- **Làm thêm giờ (OT)** chỉ ở buổi tối hoặc ngày nghỉ (bản 2); có lương hay không tuỳ loại công ty.
- **Nhiệm vụ phụ** chiếm trọn một buổi tối hay một ngày nghỉ, tốn sức khoẻ, cho điểm soft skill và tình thân (bản 2).
- **22 NPC tarot** mở dần bằng việc chơi hoặc bằng xu.
- **124 thành tựu**, gộp cả 17 cột mốc cuộc sống và thêm loại Dịp (26 huy hiệu) (bản 2.2, file riêng `Thành tựu JobQuest.md`).

Hai nguyên tắc (bản 2, sửa theo góp ý W45 của cô):

- **Tiền mua tốc độ, không mua trần.** Người nhiều tiền mua nhiều buff hơn và qua cấp nhanh hơn, như ngoài đời. Không còn trần chung +50%, nhưng điểm sau buff vẫn không vượt trần của màn.
- **Không ai bị khoá vì nghèo** (viết lại 19/11, bản 2.3b). Chơi lại một màn không tốn xu và không chạy lịch. Trước mỗi lượt có màn hình chuẩn bị: đồ hồi sức rẻ nhất 5–10 xu, nên người lương thấp vẫn chơi lại được ở mức Khoẻ. Tiền chỉ mua thêm buff, tức mua tốc độ, không mua quyền qua cấp. Không còn lưới đỡ và tuần ở lại có lương (Phúc bỏ 18/11). Người chơi có thể kẹt vì chơi chưa tốt, không vì nghèo: chấm nguyên lượt (V15, Phúc chốt 19/11) làm người yếu kẹt 95–98% ở cả bảy nghề, người trung bình 0% ở mọi nghề và mọi kiểu chơi (B2.8).

Mô phỏng bản 2.1: 5 nghề × 3 mức chơi × 4 kiểu người chơi, 300 lượt mỗi tổ hợp. Người chơi trung bình đi hết một nghề trong 5–7 tuần; người chơi yếu kiểu cân bằng mất 8–11 tuần và kẹt 0–1% ở mọi nghề. Cày OT tốn sức khoẻ nhất và làm người yếu kẹt 17–28%. Mọi số trong file là số tạm. _Đoạn này là số bản 2.1; bản 2.3 (18/11) đổi cách chơi lại và bỏ lưới đỡ nên số kẹt đã đổi, xem B2.8._

> **Đọc bản 2 trước.** Mục "Bản 2 · Sửa theo góp ý W45" ngay dưới đây thay các phần tương ứng của khối 1–8. Mỗi khối cũ có dòng ghi chú chỉ phần nào đã bị thay.

## Cách đọc file này

File chia **tám khối**. Mỗi khối đi theo thứ tự **Đề xuất** → **Chi tiết** → **Mượn từ game** → **Chỗ căng** → **Căn cứ** → **Cần chốt** (khối nào không có phần nào thì bỏ phần đó). Việc cần chốt đánh số theo khối (K, C, S, N, L, B).

| Khối | Nội dung                                         |
| ---- | ------------------------------------------------ |
| 1–5  | Thiết kế: tiền, cửa hàng, sức khoẻ, NPC, cột mốc |
| 6    | Kết quả mô phỏng cân bằng                        |
| 7    | Quyết định cũ đề xuất sửa                        |
| 8    | Các móc mà seed màn cần chừa                     |

**Trạng thái:**

- **3/11/2026:** bản đề xuất đầu.
- **4/11/2026:** ghép phần Phúc đã chốt ở session walkthrough seed (bốn cơ chế thêm, cửa hàng 6 nhóm, 17 cột mốc, lịch) và chạy mô phỏng cân bằng.
- **4/11/2026, lượt hai:** Phúc chốt sáu điểm còn mở, bỏ chi cố định, chốt nhánh rẻ (L2) và nhiệm vụ phụ không chấm (N5); mô phỏng chạy lại với các thay đổi đó.
- **12/11/2026, bản 2.1:** Phúc đổi lịch: một cấp là một tuần, bỏ năm, bắt đầu 9/4; thêm 54 dịp (18/11 lọc còn 27), hồi tưởng dịp tốn gấp đôi sức khoẻ, lương trả theo tuần. Viết lại B2.1, sửa B2.2–B2.5, B2.8; mô phỏng chạy lại.
- **18/11/2026, bản 2.2:** mô phỏng thêm ngày nghỉ lễ (theo Điều 112), nghỉ bù, nơi làm theo ca có thể đi làm ngày lễ với lương 300%, số màn của tuần theo số ngày làm thực, thưởng Tết tuần 42, và tham số tuần bắt đầu của nghề. Thêm luật vào B2.1, kết quả vào B2.8, hai việc cần chốt V12 và V13 vào B2.11. Đều là đề xuất. Cùng ngày, Phúc duyệt lọc lịch dịp từ 54 còn 27 dịp thân thuộc với người Việt (bỏ nhóm Ngày của nghề, giữ Quốc tế Lao động cho mọi nghề, tách 30/4 và 1/5); ngày nghỉ không đổi nên kết quả mô phỏng giữ nguyên, đã chạy lại để kiểm.
- **18/11/2026, bản 2.3:** Phúc chốt luật buff cách B (mỗi màn tối đa một món nhẹ, một vừa, một mạnh và lá Vận may, mỗi món một nhóm), thử lại cùng ngày mất buff, điểm màn lấy theo lượt cao nhất, hồi tưởng không có buff, **bỏ hẳn lưới đỡ**, **chơi lại theo kiểu cỗ máy thời gian** (thay phần tuần ở lại của D-137; lịch đứng yên, không lương, khôi phục sức khoẻ lúc chơi lần đầu) và **tách hai sổ điểm** (sổ có buff cho biểu đồ, mở cấp, ô "bạn làm tốt" của gợi ý nghề; sổ gốc cho nhận xét cuối game, điểm mạnh, điểm cần luyện, hướng dẫn cải thiện). Sửa B2.1 luật 3, B2.4, B2.8, B2.9, B2.11; thêm B2.12 (tiền và cái giá của nghề: tương quan lương, độ khó k, chỉ số áp lực a, lương nghi lỗi nội suy) và chín việc cần chốt V14–V22. Mô phỏng thêm cách B, cỗ máy thời gian, hệ số áp lực α và hai nghề lệch; "kẹt" đổi thành phân bố số lần chơi lại để lên cấp. α, trọng số a, sàn độ khó seed, cách sửa lương lỗi, xu chơi lại không được nhận là đề xuất.
- **19/11/2026, bản 2.3b:** Phúc chốt V14: trước mỗi lượt chơi lại có màn hình chuẩn bị hiện sức khoẻ lúc chơi lần đầu, mua đồ hồi sức và buff bằng ví hiện tại; mô phỏng chạy lại (B2.8). Cùng ngày: đổi tên bốn mức thân thành Quen biết · Bạn bè · Thân thiết · Tri kỷ, chốt ngưỡng 3 / 10 / 20, thêm phần thưởng của từng mức và luật không cộng điểm thân khi cư xử tệ (B2.6); năng lực của 22 lá để bàn sau (V23).
- **19/11/2026, bản 2.4:** Phúc chốt ý 8 (sức khoẻ): bốn mức Khoẻ mạnh · Bình thường · Mệt · Kiệt sức (+10% / 0% / −10% / −25%), α = 0,15 với trọng số 2:2:1:1:1, nhiệm vụ phụ hồi phục +20 khi Kiệt sức, ngủ hồi giữ, UI ghi tác động mỗi mức bằng chữ. Mô phỏng chạy lại (B2.8, bản 2.4).
- **11/11/2026, bản 2:** sửa theo 10 góp ý của cô ở buổi gặp W45, Phúc đã duyệt hướng sửa. Gồm: lịch theo ngày trong tuần, OT chỉ buổi tối và ngày nghỉ, sức khoẻ ba mức tính theo buổi, nhiệm vụ phụ tốn sức khoẻ, giá chung, bỏ trần +50%, lương tỉ lệ thẳng, bảng mốc mở NPC, 100 thành tựu. Mô phỏng viết lại thành bản 2.

Phần đã chốt ghi **(đã chốt)**; phần còn lại là đề xuất. Chưa sửa `docs/project-hub/02-quyet-dinh.md`.

### Cách đọc nguồn

Ghi chú nguồn ở `research/research_notes/Kinh tế và sức khoẻ/`:

| File                                          | Nội dung                                                                                                                                                                                                                                                                                       |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cua_hang_buff_game_that.md`                  | Cửa hàng và buff trong Persona 3/4/5, The Sims 4, Stardew Valley, Fire Emblem: Three Houses, Princess Maker 2, Hades, Slay the Spire, Disco Elysium, Animal Crossing                                                                                                                           |
| `suc_khoe_cang_thang_game.md`                 | Mệt, ốm, căng thẳng trong Persona 3, The Sims 4, Stardew, Darkest Dungeon, Frostpunk, Papers, Please, Spent; mẫu chống phạt (Celeste, Hades)                                                                                                                                                   |
| `kinh_te_game_dong_luc.md`                    | Nguồn tiền vào và nơi tiêu tiền, nén chênh lệch lương, công bằng, phần thưởng bên ngoài và động lực, cày cuốc                                                                                                                                                                                  |
| `ot_suc_khoe_xem_truoc_cong_viec.md`          | Xem trước công việc thật (RJP), giờ làm dài và sức khoẻ (WHO/ILO), Bộ luật Lao động 2019, lương và giờ làm ở Việt Nam                                                                                                                                                                          |
| `luong_quy_xu.csv`, `luong_quy_xu.py`         | Lương ước theo cấp và xu mỗi màn cho 1.318 cấp của 221 nghề; cột `xu_ban2` (tỉ lệ thẳng) và `cap_dao_tao` thêm ở bản 2                                                                                                                                                                         |
| `lich_cap_man.py`, `lich_cap_man.csv`         | Số tháng mỗi cấp ngoài đời và số màn cho 1.318 cấp. Bản 2.1 chỉ dùng cột tháng cho dòng "ngoài đời lên cấp này mất bao lâu"; cột tuần giữa hai màn là của bản 2, đã bỏ                                                                                                                         |
| `lich_dip.py`, `lich_dip.csv`                 | Bản 2.2: 27 dịp của năm chơi đầu (ngày, thứ, tuần, ngày nghỉ lễ, nhiệm vụ phụ gợi ý, huy hiệu); tự tính âm lịch                                                                                                                                                                                |
| `mo_phong_can_bang.py`, `ket_qua_mo_phong.md` | Mô phỏng cân bằng bản 2.3 (một cấp một tuần, ngày nghỉ lễ và thưởng Tết, cách B, chơi lại kiểu cỗ máy thời gian, hệ số áp lực; mọi tuỳ chọn mới tắt thì ra đúng bản 2.2, tắt lễ thì ra đúng bản 2.1) và bảng kết quả đầy đủ, so bốn cấu hình, so có lễ không lễ, so cách B và cỗ máy thời gian |
| `ap_luc_nghe.py`, `ap_luc_nghe.csv`           | Bản 2.3: chỉ số áp lực a của 217 nghề (O\*NET Work Context), tương quan a, k, lương, cờ lương nghi lỗi nội suy; B2.12                                                                                                                                                                          |

Mức kiểm chứng ghi cạnh nguồn như ở `Hồ sơ JobQuest cơ chế game.md`: **toàn văn**, **tóm tắt**, **thứ cấp**, **trang chính thức**, **wiki người hâm mộ**, **chưa xác nhận**.

- Phần lớn số liệu game lấy từ wiki người hâm mộ và hướng dẫn của người chơi. Nhiều wiki chặn công cụ đọc trang, nên một số số chỉ thấy qua trích đoạn tìm kiếm. Giá trong game là để so tỉ lệ, không trích như sự thật.
- Bộ luật Lao động đọc trên bản ký đăng ở cổng Chính phủ. Phần pháp lý là đọc văn bản, không phải tư vấn pháp lý.

## Bản 2 · Sửa theo góp ý W45 (11/11/2026)

### B2.0 · Góp ý và chỗ sửa

| #   | Góp ý của cô                                                                                | Sửa thế nào                                                                                                                                                                                                                                                                                                                         | Mục                           |
| --- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| 1   | OT chỉ vào chiều tối hoặc cuối tuần, không tính buổi trưa                                   | Một cấp là một tuần có buổi tối và ngày nghỉ (bản 2.1). "Ở lại làm nốt" chỉ có ở màn kết thúc lúc tan ca. OT do công ty yêu cầu chiếm buổi tối hoặc một ngày nghỉ                                                                                                                                                                   | B2.1, B2.3                    |
| 2   | Buff và vật phẩm khác giá giữa các nghề, khác band; xem lại u và X                          | Bỏ hai thước u và X. **Một bảng giá xu chung** cho mọi nghề, mọi cấp                                                                                                                                                                                                                                                                | B2.4                          |
| 3   | Nhiệm vụ phụ cũng mất máu; mặc định hết một màn; có nhà hay tương tác thì mở cảnh tương ứng | Nhiệm vụ phụ là một màn phụ trọn vẹn, chiếm một buổi tối hay một ngày nghỉ, tốn sức khoẻ. Đổi lại, nó cho **điểm soft skill và tình thân**. Có nhà, xe, thú cưng hay NPC thân thì mở thêm cảnh                                                                                                                                      | B2.5                          |
| 4   | Mỗi màn, mỗi cấp qua mấy ngày hay tuần; nhiệm vụ phụ xếp vào cấp theo quy luật nào          | Bản 2.1: **một cấp là một tuần**, mỗi màn là một ngày làm; lịch chạy liền, chỉ hiện ngày tháng. Dòng "ngoài đời lên cấp này mất bao lâu" lấy từ số năm thật (trung vị 24 tháng). Có luật xếp nhiệm vụ phụ vào 8–9 ô rảnh mỗi tuần                                                                                                   | B2.1, B2.5                    |
| 5   | Nhắc lại các mốc mở NPC: mở thế nào, để làm gì                                              | Ba bảng: mức thân, đường mở lá, 22 lá                                                                                                                                                                                                                                                                                               | B2.6                          |
| 6   | Máu là mana, chia cho hợp với thời gian trong ngày                                          | Sức khoẻ là thanh năng lượng: ngày làm tiêu, tối và ngày nghỉ tiêu hay hồi tuỳ việc, ngủ hồi. Mỗi lối chơi hao khác nhau                                                                                                                                                                                                            | B2.2                          |
| 7   | Bỏ giới hạn 50% khi dùng xu cho buff; nhiều tiền thì buff nhanh hơn                         | Bỏ trần chung và bỏ luật một ô. Mỗi nhóm soft skill dùng được một vật phẩm mỗi màn. Vẫn giữ luật điểm không vượt trần màn. **Bản 2.3 (18/11):** cách B, mỗi màn tối đa một món mỗi bậc, mỗi món một nhóm                                                                                                                            | B2.4                          |
| 8   | Sức khoẻ ba mức, UI hiện thanh, ghi rõ mỗi mức cộng trừ bao nhiêu                           | Khoẻ, Mệt, Kiệt sức; 19/11 Phúc đổi thành bốn mức Khoẻ mạnh, Bình thường, Mệt, Kiệt sức. Bảng tác động của từng mức và lượng cộng trừ của từng việc                                                                                                                                                                                 | B2.2                          |
| 9   | Lương phải như thực tế dù chênh lớn                                                         | Xu tỉ lệ thẳng với lương, sàn 30, không trần. **19/11 Phúc đổi thành số mũ 0,7** để chênh lệch giữa các nghề bớt gắt (lệch góp ý, cần báo cô), và mọi số lương được kiểm nguồn. Phản biện của nhóm "nghề lương cao đòi học vấn trước" xử lý bằng **cấp đào tạo lương thấp**, không bằng chi phí học (người mới vào game chưa có xu) | B2.4, B2.12 mục 5             |
| 10  | Các cột mốc chuyển thành thành tựu                                                          | 17 cột mốc gộp vào 124 thành tựu, loại Đời sống (15) và Dịp (mốc Tết)                                                                                                                                                                                                                                                               | B2.7, `Thành tựu JobQuest.md` |

### B2.1 · Lịch: một cấp là một tuần

> **Bản 2.1 (12/11).** Thay bản 11/11 ("mỗi màn một tuần chơi, giữa hai màn tua theo số năm thật của cấp"). Phúc chốt: bỏ năm, chỉ quan tâm ngày và tháng; một cấp là một tuần; ai muốn xem dịp đặc biệt thì chơi tiếp nghề khác, nên phải đổi cấp và đổi nghề nhiều mới đi hết một năm.

**Luật lịch.**

1. **Một cấp là một tuần lịch**, thứ Hai đến Chủ nhật. Các màn chính của cấp rải vào các ngày làm trong tuần. Ngày làm không có màn hiện một dòng (_"Thứ Tư làm như thường"_) và vẫn hao sức khoẻ như một ngày làm.
2. **Số màn tối đa bằng số ngày làm của nơi làm** (5 hay 6). Cấp có nhiều keyword hơn thì một màn nâng hai keyword; tổng quỹ điểm của cấp không đổi. Hiện 65 cấp có 6 màn (49 nghề, phần lớn làm ca hoặc làm 6 ngày); ở nơi làm nghỉ cả thứ Bảy và Chủ nhật, các cấp này gộp còn 5 màn. Đây là sửa nhỏ của D-119 (số màn = số keyword đầu ra + 1).
3. **Chơi lại = cỗ máy thời gian (Phúc chốt 18/11, thay phần "tuần ở lại" của D-137; bản 2.1–2.2 cho ở lại cấp thêm tuần có lương, có ô rảnh, có lưới đỡ, nay bỏ).**
   - **Mỗi màn luôn qua**, dù người chơi làm tốt hay kém.
   - **Hết tuần mà chưa đủ điểm lên cấp** thì người chơi quay về chơi lại màn của cấp đó. **Lịch đứng yên**: không sang tuần mới, không có ô rảnh mới, **không nhận lương**.
   - **Mỗi lượt chơi lại khôi phục trạng thái lúc chơi màn đó lần đầu**: sức khoẻ, ngày giờ, tình huống. Lượt chơi lại **không hao sức và không tốn xu**. **Đề xuất (cách 1 Phúc đã đồng ý): xu chơi lại không được nhận thêm.**
   - **Buff của lượt trước mất.** Muốn có buff thì mua lại theo cách B, trừ vào **ví xu hiện tại**; ví không được khôi phục.
   - **Điểm của màn lấy theo lượt cao nhất.** Đủ điểm lên cấp thì sang thứ Hai kế tiếp, vào cấp mới. Một cấp vì vậy luôn dài đúng một tuần.
   - Thử lại cùng ngày chỉ là một trường hợp của luật này.
   - Chơi lại một cấp đã qua là **hồi tưởng**: không chạy lịch, không có ô rảnh, không có buff, trừ hồi tưởng dịp (B2.5).
   - **Phúc chốt 19/11 (V14): màn hình chuẩn bị trước mỗi lượt chơi lại.** Màn hình hiện thanh sức khoẻ của màn lúc chơi lần đầu và ví xu hiện tại; người chơi mua đồ hồi sức (nước dừa, phở, massage…) và buff như trước một màn thường, trả bằng ví hiện tại. Đồ hồi, như buff, chỉ dùng cho lượt đó (suy ra từ "mua thêm năng lượng như buff"); xong lượt thì về hiện tại với sức khoẻ hiện tại. Mô phỏng 19/11: nếu chấm từng nhóm, người yếu kiểu cân bằng kẹt 0–2% ở cả bảy nghề, gần bằng chơi lại ở mức Khoẻ; Phúc chốt chấm nguyên lượt (V15) nên con số là 95–98% (B2.8, bản 2.3b). Trước đó (18/11), khôi phục nguyên trạng làm màn chơi lần đầu ở mức Mệt kéo theo mọi lượt chơi lại bị −10% ngân sách, và 14–25% người yếu cân bằng ở nhà hàng, điều dưỡng, bác sĩ, hộ sinh chạm trần 40 lần chơi lại.
4. **Lịch chạy liền qua mọi nghề.** Nhảy nghề thì vào thứ Hai kế tiếp. Một nghề trung vị có 6 cấp, tức khoảng 6 tuần; mỗi cấp đúng một tuần, chơi lại không chạy lịch (luật 3). Muốn đi hết 52 tuần, người chơi cần khoảng 9 nghề.
5. **UI chỉ hiện ngày và tháng**, không hiện năm, không hiện tuổi.
   - Ngày bắt đầu: người chơi đến nơi ở mới thứ Bảy 9/4, đi làm từ thứ Hai 11/4 (cùng ngày bắt đầu lịch của Persona 5). Tết rơi vào tuần 42, nên người chơi phải ở lại lâu mới tới Tết.
   - Code dùng **năm ẩn** 2016–2017 (năm 2016 có 9/4 là thứ Bảy) để biết thứ trong tuần và ngày âm. Hết 52 tuần thì sang năm chơi thứ hai, dùng lịch 2017–2018, cứ thế.
6. **Vẫn nói thật về nghề.** Màn lên cấp có một dòng: _"Ngoài đời, lên cấp này thường mất khoảng 2 năm"_, lấy từ cột `thang` của `lich_cap_man.csv` (trung vị 24 tháng, từ 6 tới 108 tháng). Game chạy nhanh, nhưng không để người chơi nghĩ một tuần là lên chức.

**Một tuần trong game.** Mỗi ngày ba buổi: ban ngày, tối, đêm. Đêm là ngủ, code tự tính. **Ô rảnh** là buổi người chơi không đi làm và tự chọn làm gì: nghỉ, nhiệm vụ phụ, OT, việc của món đời sống. Tính như một tuần ngoài đời:

| `weekend` của nơi làm             | Số loại hình | Ngày làm       | Ô rảnh mỗi tuần                                 |
| --------------------------------- | ------------ | -------------- | ----------------------------------------------- |
| `nghi`                            | 13           | T2–T6          | 7 buổi tối + ban ngày T7, CN = **9**            |
| `sang_thu_7`                      | 16           | T2–T6, sáng T7 | 7 buổi tối + chiều T7 + ban ngày CN = **9**     |
| `xoay_ca_ca_tuan`                 | 39           | 5 ca           | 7 buổi sau ca + ban ngày 2 ngày nghỉ bù = **9** |
| `thu_7`, `theo_lich`, `theo_viec` | 42           | 6 ngày         | 7 buổi tối + ban ngày 1 ngày nghỉ = **8**       |

Nhiệm vụ phụ và OT chỉ rơi vào ô rảnh, không rơi vào giờ làm. Có nút **"Nghỉ tới hết tuần"** để bỏ qua các ô không dùng.

**Ba tầng thời gian trên UI:**

| Tầng              | Hiện gì                                                                                                                                                 | Lúc nào                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Đồng hồ trong màn | Giờ:phút theo điểm thời gian (D-127)                                                                                                                    | Trong màn chính và màn phụ |
| Dải tuần          | 7 ô T2–CN: ô làm tô đậm, ô tối và ô nghỉ để chọn, ô đã dùng có icon; dòng dịp sắp tới (_"Thứ Năm này sinh nhật Lan"_, _"Còn 3 tuần nữa tới Trung thu"_) | Đầu tuần và giữa hai màn   |
| Dòng cấp          | `Cấp 2 · Điều dưỡng hạng III · tuần 1` và `Thứ Sáu 15/4`                                                                                                | Luôn hiện ở góc            |

**Lịch dịp** (`lich_dip.py`, `lich_dip.csv`): **27 dịp** trong năm chơi đầu, năm nhóm. Bản 18/11 lọc từ 54 dịp: chỉ giữ dịp mà phần đông người Việt đều biết; bỏ 20 ngày của nghề (giữ Quốc tế Lao động cho mọi nghề), Tết Hàn thực, Ngày Gia đình, Halloween, mùa sale 11/11, Giờ Trái Đất, Cá tháng Tư, mùa hè, mùa nồm. Ngày âm tính bằng thuật toán âm lịch Việt Nam của Hồ Ngọc Đức (múi giờ +7), đã kiểm khớp với ngày Tết 2016, 2017, 2024, 2025 và Trung thu 2016. "Cần khoảng" là số nghề phải đi qua để tới tuần đó, với 6 cấp một nghề.

| Nhóm                                 | Số dịp | Dịp                                                                                                    |
| ------------------------------------ | ------ | ------------------------------------------------------------------------------------------------------ |
| Lễ có ngày nghỉ (Điều 112 BLLĐ 2019) | 6      | Giỗ Tổ, Giải phóng miền Nam 30/4, Quốc tế Lao động 1/5, Quốc khánh 2/9, Tết Dương lịch, Tết Nguyên đán |
| Lễ theo âm lịch                      | 7      | Phật đản, Đoan Ngọ, Vu Lan, Trung thu, ông Công ông Táo, tất niên, Rằm tháng Giêng                     |
| Kỷ niệm, ngày xã hội                 | 8      | 1/6, mùa thi THPT, khai giảng, 20/10, 20/11, Giáng sinh, Valentine, 8/3                                |
| Mùa                                  | 3      | Tháng cô hồn, mùa mưa bão miền Trung, mùa cưới                                                         |
| Cá nhân                              | 3      | Ngày đầu đi làm, sinh nhật người chơi (theo ngày sinh đã khai cho chòm sao, D-113), sinh nhật NPC      |

| Tuần  | Ngày             | Dịp                                   | Cần khoảng |
| ----- | ---------------- | ------------------------------------- | ---------- |
| 1     | T7 16/4          | Giỗ Tổ Hùng Vương                     | 1 nghề     |
| 3     | T7 30/4, CN 1/5  | Giải phóng miền Nam, Quốc tế Lao động | 1 nghề     |
| 6     | T7 21/5          | Phật đản                              | 1 nghề     |
| 8–9   | 1/6, 9/6         | Quốc tế Thiếu nhi, Đoan Ngọ           | 2 nghề     |
| 12    | 27/6             | Mùa thi THPT                          | 2 nghề     |
| 19    | T4 17/8          | Vu Lan                                | 4 nghề     |
| 21–23 | 2/9, 5/9, 15/9   | Quốc khánh, khai giảng, Trung thu     | 4 nghề     |
| 25–32 | 1/10 → 20/11     | Mùa bão, mùa cưới, 20/10, 20/11       | 5–6 nghề   |
| 37–38 | 24/12, 1/1       | Giáng sinh, Tết Dương lịch            | 7 nghề     |
| 41–42 | 20/1, 21/1, 28/1 | Ông Táo, tất niên, **Tết Nguyên đán** | 7 nghề     |
| 44–48 | 11/2 → 8/3       | Rằm tháng Giêng, Valentine, 8/3       | 8 nghề     |

**Luật dịp:**

- **Kỳ nghỉ lễ** thành ô rảnh thêm của tuần đó. Nơi làm nghỉ lễ thì màn rơi vào ngày làm trước kỳ nghỉ (tất niên, chạy việc trước Tết). Nơi làm theo ca hay theo lịch (y tế, nhà hàng, vận tải) có thể có màn đúng ngày lễ; công ty trả lương thì ít nhất 300% (Điều 98). Lễ trùng ngày nghỉ hằng tuần thì nghỉ bù vào ngày làm kế tiếp (Điều 111).
  - **Lễ rơi vào ngày làm (đề xuất, mô phỏng 18/11):** ngày đó thành ngày nghỉ, ban ngày là ô rảnh như ngày nghỉ hằng tuần. Lễ rơi vào ngày nghỉ hằng tuần thì nghỉ bù vào ngày làm kế tiếp, có thể sang tuần sau; ví dụ 30/4 và 1/5 là T7 và CN, nơi làm 5 ngày nghỉ bù T2 và T3 của tuần 4, còn Tết Nguyên đán kéo từ T6 27/1 tới T3 31/1, nên nơi làm 5 ngày nghỉ T2, T3 (lễ) và T4, T5 (bù) của tuần 43, chỉ còn thứ Sáu đi làm. Kỳ nghỉ Tết tính từ một ngày trước mùng 1 (Điều 112).
  - **Nơi làm theo ca hoặc theo lịch (đề xuất, số tạm):** mỗi ngày lễ rơi vào ngày làm có xác suất 0,5 vẫn đi làm; khi đó không nghỉ, không nghỉ bù, và được thêm 200% lương ngày (tổng 300%, Điều 98). Lễ rơi vào ngày nghỉ hằng tuần của nơi làm 5 ngày thì chỉ nghỉ bù.
  - **Số màn của tuần theo số ngày làm thực (đề xuất):** số màn = min(số màn của cấp, số ngày làm thực trong tuần); dư thì gộp keyword như luật 2 (quỹ điểm không đổi). Ngày lễ trả nguyên lương nên lương tuần vẫn là xu × m. Áp cho cả tuần đầu của cấp lẫn tuần ở lại (bản 2.2; bản 2.3 bỏ tuần ở lại, màn chơi lại giữ cách gộp của tuần đầu). Tuần không có ngày làm thì chỉ có ô rảnh, vẫn đủ lương, cấp dời sang tuần sau (trường hợp này chưa gặp ở 5 nghề mô phỏng).
- **Mùa** kéo dài nhiều tuần, đổi lời mời và đổi giá. Ví dụ tháng cô hồn thì NPC kiêng chuyển nhà, mua xe; mùa cưới thì NPC mời cưới.
- **Sinh nhật** đến thì đến, vì lịch chạy liền. Dải tuần báo trước một tuần.
- **Dịp đã qua mà chưa làm** thì lấy lại bằng hồi tưởng, tốn gấp đôi sức khoẻ (B2.5). Thành tựu của dịp ở `Thành tựu JobQuest.md` loại Dịp.

**Chỗ căng.** Người chơi chỉ 1–2 nghề thấy được 6–12 tuần, tức tháng 4 tới tháng 6: Giỗ Tổ, 30/4, 1/5, Phật đản, 1/6, Đoan Ngọ, mùa thi. Phần lớn dịp lớn là phần thưởng cho người đi xa, đúng ý "giữ chân lâu". Bản ĐATN viết trước nội dung dịp tháng 4–6, các tháng sau viết dần.

### B2.2 · Sức khoẻ: bốn mức, tiêu theo buổi

**Thang** 0–100, số chỉ nằm trong code. UI hiện **một thanh bốn đoạn màu** và tên mức. Trước mỗi lựa chọn có tốn sức (OT, nhiệm vụ phụ), thanh hiện **phần mờ** đúng bằng lượng sẽ mất, để người chơi thấy giá trước khi chọn.

| Mức             | Khoảng (nội bộ) | Màu      | Trong màn chính                         | Buổi tối và ngày nghỉ                                                              | Lời dẫn        |
| --------------- | --------------- | -------- | --------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| **Khoẻ mạnh**   | 85–100          | Xanh đậm | Ngân sách điểm thời gian **+10%**       | Có mọi lời mời                                                                     | Bình thường    |
| **Bình thường** | 70–84           | Xanh     | Ngân sách **0%**                        | Có mọi lời mời                                                                     | Bình thường    |
| **Mệt**         | 35–69           | Vàng     | Ngân sách **−10%**                      | Có mọi lời mời; NPC đã thân hỏi han (cảnh ngắn, tăng tình thân)                    | Giọng mệt      |
| **Kiệt sức**    | 0–34            | Đỏ       | Ngân sách **−25%**; không có lời mời OT | Chỉ nghỉ, hoặc nhiệm vụ phụ hồi phục của Sức Mạnh, Tiết Độ; game đề nghị nghỉ phép | Giọng kiệt sức |

**Phúc chốt 19/11 (bản 2.4):** bốn mức thay ba mức, vì phải có một mức bình thường không cộng không trừ; mức cộng gọi là **Khoẻ mạnh**. Ngưỡng 85 (Phúc chốt 19/11, V4): tách khoảng Khoẻ cũ 70–100 làm hai để Mệt và Kiệt sức giữ nguyên. Góp ý 7/11 của cô là ba mức, nên cần báo cô ở buổi gặp tới. Bản 1 cũng có bốn mức (Sung sức · Ổn · Mệt · Kiệt sức, khối 3).

**Hiện trên UI (Phúc chốt 19/11):** không hiện số sức khoẻ. Mỗi mức có một dòng tác động bằng chữ, ví dụ _"Mệt: thời gian mỗi màn −10%"_, hiện khi rê vào thanh và trên màn hình chuẩn bị trước lượt chơi lại.

Lint seed đòi ngân sách bằng đường ngắn nhất cộng ít nhất 30% dư (Luật dẫn truyện A1). Vì vậy người Mệt vẫn đi hết đường ngắn nhất. Người Kiệt sức đi chậm thì có thể không kịp, và mục chưa kịp làm không bị trừ điểm (móc 4).

**Cộng trừ theo buổi** (số tạm, đã qua mô phỏng bản 2.1; ngủ hồi nhiều hơn bản 2 vì nay ngủ sau mỗi ngày và không còn tua):

| Việc                                 | Sức khoẻ                                                         | Ghi chú                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------ | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Một ngày làm việc                    | −(6 + lịch ca + rủi ro thể chất + tiếp xúc khách) × (1 + 0,15·a) | Lịch ca xoay, trực, theo chuyến, khung đêm +3; rủi ro vừa +3, cao +6; khách vừa +1, cao +3. Dải −6 tới −18 trước hệ số áp lực; a là chỉ số áp lực của nghề (B2.12), α = 0,15 Phúc chốt 19/11, nên điều dưỡng (a 0,59) hao thêm 9%, Back-end (a 0,26) thêm 4%. Back-end ở công ty product −6; lao động trồng trọt ở nông hộ −9; phục vụ nhà hàng chuỗi −15; điều dưỡng bệnh viện công −15 |
| Ngày làm không có màn                | Như một ngày làm việc                                            | Hiện một dòng _"Thứ Tư làm như thường"_                                                                                                                                                                                                                                                                                                                                                  |
| OT buổi tối, lần 1                   | −10                                                              | Quỹ dự phòng 6 tháng: ×0,8                                                                                                                                                                                                                                                                                                                                                               |
| OT buổi tối, lần 2                   | −14                                                              | Lần sau mệt hơn lần trước                                                                                                                                                                                                                                                                                                                                                                |
| OT một ngày nghỉ                     | −16                                                              | Lương 200% ngày nghỉ hằng tuần (Điều 98)                                                                                                                                                                                                                                                                                                                                                 |
| Nhiệm vụ phụ buổi tối                | −4                                                               | Karaoke, xem phim, ăn tối                                                                                                                                                                                                                                                                                                                                                                |
| Nhiệm vụ phụ cả ngày                 | −6                                                               | Đi chơi xa, phượt (−10), lớp nấu ăn                                                                                                                                                                                                                                                                                                                                                      |
| Nhiệm vụ phụ nhẹ                     | −2                                                               | Cà phê, đi bộ                                                                                                                                                                                                                                                                                                                                                                            |
| Việc tốn suất của món đời sống       | −2                                                               | Tập chạy, CLB, làm portfolio                                                                                                                                                                                                                                                                                                                                                             |
| Nghỉ ở nhà một ngày nghỉ             | +12                                                              |                                                                                                                                                                                                                                                                                                                                                                                          |
| Ngủ sau buổi tối nghỉ                | +14                                                              | Bản 2: +10                                                                                                                                                                                                                                                                                                                                                                               |
| Ngủ sau buổi tối có nhiệm vụ phụ     | +10                                                              | Ngủ muộn. Bản 2: +6                                                                                                                                                                                                                                                                                                                                                                      |
| Ngủ sau buổi tối OT                  | +6                                                               | Ngủ ít. Bản 2: +4                                                                                                                                                                                                                                                                                                                                                                        |
| OT ở 3 tuần liền                     | Ban ngày của ngày nghỉ chỉ hồi một nửa                           | Gỡ như cũ: khám, nghỉ phép, hoặc một tuần không OT. Bản 2: tua chỉ còn +7. Bản 2.1 bỏ hẳn khoản +15 khi tua                                                                                                                                                                                                                                                                              |
| Đồ hồi, căn hộ, gym, khám, nghỉ phép | Như khối 2 nhóm 5                                                | Căn hộ +5 mỗi sáng thứ Hai; gym +5 mỗi sáng thứ Hai trong 4 tuần. Đồ hồi mua tối Chủ nhật sau khi nhận lương. Bản 2.1 bỏ luật "vào cấp mới nâng lên ít nhất 70", vì nay cấp đổi mỗi tuần                                                                                                                                                                                                 |
| Nghỉ một buổi khi Kiệt sức           | +35                                                              | Như cũ; Tiết Độ thân thì +45                                                                                                                                                                                                                                                                                                                                                             |

**Một tuần điển hình** (bản 2.4, đã tính α = 0,15; chưa tính trần 100):

| Nghề, lối chơi                                                                                | Một ngày làm, tối nghỉ                           | Cả tuần                                                          | Đọc                                                                |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| Back-end ở công ty product (−6,2 một ngày, nghỉ T7, CN), 2 tối và 1 ngày nghỉ có nhiệm vụ phụ | −6,2 rồi ngủ +14: **+8**                         | khoảng +57, chạm trần                                            | Luôn Khoẻ mạnh; dư sức cho nhiệm vụ phụ                            |
| Điều dưỡng bệnh viện tư (−16,3, làm cả thứ Bảy), 1 tối có nhiệm vụ phụ                        | −16,3 rồi ngủ +14: **−2**                        | 5 ngày −2,3, 1 ngày −10,3, Chủ nhật nghỉ +12 rồi ngủ +14: **+4** | Giữ mức Bình thường, giữa tuần sát vạch Mệt                        |
| Điều dưỡng bệnh viện tư, OT hai tối                                                           | Ngày OT: −16,3, −10 rồi ngủ +6 = −20; lần 2: −24 | 4 ngày −2,3, hai ngày OT, Chủ nhật +26: **−28**                  | Mệt từ giữa tuần sau; OT 3 tuần liền thì ngày nghỉ chỉ hồi một nửa |

Nghề nặng vì vậy còn ít sức cho buổi tối hơn nghề nhẹ: điều dưỡng làm một nhiệm vụ phụ buổi tối là tối đó gần như không hồi. Đó là cái giá của nghề, đúng góp ý "máu đo ra mana".

**Đo theo lối chơi** (mô phỏng bản 2.1, người chơi trung bình): kiểu cày OT bắt đầu màn ở mức Mệt 36–61% số màn ở nghề trồng trọt, nhà hàng, điều dưỡng, bác sĩ, và 7% ở Back-end; 0–8% số màn ở mức Kiệt sức. Kiểu cân bằng Mệt 1–10%. Kiểu tiết kiệm không mua đồ hồi nên Mệt nhiều ở nghề nặng (điều dưỡng 51%). Chỉ kiểu cày OT chạm Kiệt sức. **Bản 2.4** (bốn mức, α 0,15): người trung bình cân bằng ở mức Bình thường 71% số màn ở điều dưỡng, 64% ở bác sĩ và hộ sinh; Back-end 87% số màn Khoẻ mạnh (B2.8).

### B2.3 · OT: chỉ buổi tối và ngày nghỉ

| Loại                           | Khi nào có                                                                                                                                 | Được gì                                                                       | Mất gì                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ------------------------------------- |
| **Ở lại làm nốt**              | Chỉ ở màn có hạn chót trùng giờ tan ca (seed ghi `context.clock.ends_at_shift_end: true`), khi còn việc chưa xong, và không ở mức Kiệt sức | Lần 1: **+20% ngân sách điểm**; lần 2: **+10%**. Lương OT theo `overtime_pay` | −10, rồi −14 sức khoẻ; mất ô buổi tối |
| **Công ty yêu cầu, buổi tối**  | Theo `overtime_level` (`it` 10%, `theo_dot` 35%, `thuong_xuyen` 80% số tuần); NPC quản lý mời cuối một màn trong tuần                      | Lương OT (nếu có)                                                             | −10; mất ô buổi tối                   |
| **Công ty yêu cầu, ngày nghỉ** | Mùa cao điểm của nghề (`peak_season`), lời mời tối thứ Sáu                                                                                 | Lương 200% (Điều 98) nếu công ty trả                                          | −16; mất một ô ngày nghỉ              |

- **Màn hết giờ trước tan ca** (ví dụ hạn chót lúc trưa như seed Back-end L3 m2) **không có lời mời OT**. Việc dở thành "chưa kịp làm", không bị trừ. Tổng kết ghi: _"Chiều bạn làm tiếp phần còn lại trong giờ."_
- **Giờ trong truyện của ca tối.** Ca tối chậm hơn ban ngày: lần 1, mỗi điểm thời gian bằng 2 lần số phút ban ngày; lần 2, bằng 4 lần ([Pencavel 2014](https://docs.iza.org/dp8129.pdf): quá một ngưỡng giờ làm, sản lượng tăng chậm dần). Ví dụ màn văn phòng IT 28 điểm, 1 điểm = 5 phút: lần 1 được 6 điểm × 10 phút = 1 giờ, lần 2 được 3 điểm × 20 phút = 1 giờ. Tổng 2 giờ, dưới trần 4 giờ một ngày của Điều 107.
- Giữ nguyên các luật cũ: lời mời ghi đủ giá; lựa chọn OT không chấm; sự kiện ép OT quá trần; dòng bằng chứng WHO/ILO.

### B2.4 · Tiền và giá

**Bản 2.5 (Phúc chốt 19/11): xu mỗi màn = 100 × (lương tháng của cấp ÷ 13 triệu)^0,7**, làm tròn, sàn 30, không trần (cột `xu_ban25` của `luong_quy_xu.csv`). Lương là **số đã kiểm nguồn** (cột `luong_kiem_trieu`, B2.12 mục 5). Bản 2 dùng tỉ lệ thẳng (`xu_ban2`) với lương chưa kiểm.

- Số mũ 0,7 nén chênh lệch: lương gấp đôi thì xu gấp 1,62 lần, lương gấp 10 thì xu gấp 5.
- **Lệch góp ý của cô** (lương như thực tế dù chênh lớn). Lý do của Phúc: để trải nghiệm các nghề không quá lệch nhau. Lương thật vẫn ghi trên phiếu lương. Cần báo cô (07 B35).

| Phép quy                                      | Thấp nhất | P5  | Trung vị | P95 | Cao nhất |
| --------------------------------------------- | --------- | --- | -------- | --- | -------- |
| Bản 1: căn bậc hai, sàn 60, trần 250          | 60        | 72  | 103      | 189 | 250      |
| Bản 2: tỉ lệ thẳng, sàn 30, lương chưa kiểm   | 31        | 52  | 105      | 352 | 3.600    |
| **Bản 2.5: số mũ 0,7, sàn 30, lương đã kiểm** | 30        | 40  | 102      | 236 | 1.229    |

Tính trên trung vị xu của các cấp làm việc trong từng nghề (221 nghề), nghề ở P95 kiếm gấp 6,2 lần nghề ở P5 ở bản 2, còn 3,3 lần ở bản 2.5; nghề cao nhất so với nghề thấp nhất từ 63 lần còn 15,5 lần. 34 cấp chạm sàn 30, phần lớn là cấp đào tạo.

| Nghề                       | Lương đã kiểm, cấp đầu → cấp cuối (triệu/tháng) | Xu mỗi màn bản 2 | **Xu mỗi màn bản 2.5** |
| -------------------------- | ----------------------------------------------- | ---------------- | ---------------------- |
| Lao động trồng trọt        | 4,3 → 7,0                                       | 33 → 54          | **46 → 65**            |
| Nhân viên phục vụ nhà hàng | 7,5 → 11,0                                      | 58 → 85          | **68 → 89**            |
| Điều dưỡng                 | 1,0 (thực hành trước giấy phép) → 14,8          | 81 → 114         | **30 → 110**           |
| Bác sĩ                     | 1,0 (thực hành trước giấy phép) → 38,8          | 131 → 298        | **30 → 215**           |
| Lập trình viên Back-end    | 4,3 (intern) → 54,9                             | 145 → 422        | **46 → 274**           |
| Luật sư                    | 3,0 (trợ lý) → 140                              | 62 → 1.538       | **36 → 528**           |
| Phi công                   | 4,0 (học viên, tạm) → 468                       | 1.600 → 3.600    | **44 → 1.229**         |

**Lương trả theo tuần** (bản 2.1). Tối Chủ nhật có phiếu lương: xu một màn × số màn của cấp, cộng tiền OT của tuần. Tổng xu của một cấp vì vậy giữ như bản 2; chỉ đổi lúc nhận, để người chơi lên cấp hay đổi nghề vẫn còn tiền mua đồ dự trữ cho tuần sau.

- **Tuần ở lại có lương: bỏ (Phúc chốt 18/11).** Chơi lại theo cỗ máy thời gian không chạy lịch nên không có lương (B2.1 luật 3). Bản 2.1–2.2 coi tuần ở lại có đủ lương là một lưới đỡ tự nhiên cho người chơi yếu; nay người yếu mất 26–45% xu cả nghề (B2.8).
- Phiếu lương ghi thêm số tiền thật quy theo tuần (lương tháng ÷ 4,33) để giữ ý "lương như thực tế".
- **Tuần đầu chưa có xu**, nên cấp đầu không mua được buff. Cấp đầu là cấp dễ; mô phỏng cho thấy người chơi yếu vẫn qua được (B2.8).
- Bỏ khoản thưởng "Tết, lương tháng 13" 0,5 màn lương mỗi lần vào cấp mới của bản 2. Thay bằng **thưởng Tết vào tuần Tết** (tuần 42), đề xuất bằng một tháng lương, chỉ người đi xa mới nhận (V9).

**Phản biện "nghề lương cao đòi học vấn trước".** Bỏ ý thu chi phí học bằng xu, vì người mới vào game chưa có xu nào. Cái giá của học vấn đã nằm sẵn trong thang cấp:

- Nghề cần học dài bắt đầu ở **cấp đào tạo**: sinh viên y thực tập, học viên phi công, luật sư tập sự. Lương thật của cấp này là trợ cấp thực tập, nên xu thấp. Lương cao chỉ đến sau vài cấp, tức sau vài năm trong lịch game.
- 12 nghề cấp cao không mở sẵn cấp đầu (D-121).
- **Lỗi dữ liệu cần sửa trước (K3).** 156 cấp có tên đào tạo (cờ `cap_dao_tao`), 150 cấp trong số đó là cấp 1. Lương của 36 cấp hiện trên 12 triệu, vì nội suy từ mức thấp của cả nghề. Ví dụ "Học viên phi công" 208 triệu (1.600 xu một màn), "Luật sư tập sự" 72 triệu, các cấp Intern của IT 15–20 triệu (lấy mức "dưới 1 năm" của ITviec). Đề xuất: cấp đào tạo dùng mức trợ cấp thực tập có nguồn; khi chưa có thì tạm 4 triệu (31 xu). **Đã sửa ở bản 2.5 (19/11, V3):** 113 cấp có trợ cấp từ nguồn, 14 cấp thực hành ngành y trước giấy phép 1 triệu, 12 cấp intern IT 4,3 triệu, 30 cấp còn tạm 4 triệu (B2.12 mục 5).

**Một bảng giá chung** (xu, mọi nghề như nhau). Bậc giá đổi từ "u" sang xu theo trung vị cũ, 1 u = 100 xu:

| Món                                                                       | Giá                                                                           |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Vật phẩm buff nhẹ · vừa · mạnh (+10 · +20 · +30%)                         | 25 · 50 · 90                                                                  |
| Lá Vận may (+50%)                                                         | 150                                                                           |
| Nước dừa · phở · massage · khám · nghỉ phép 3 ngày                        | 5 · 10 · 50 · 80 · 100                                                        |
| Gym (mua 4 tuần một lần)                                                  | 30 một tuần                                                                   |
| Cà phê mời NPC · quà đúng gu · quà sinh nhật                              | 5 · 30 · 50                                                                   |
| Vé nhiệm vụ phụ (phim 20, karaoke 30, nấu ăn 60, concert 100, chợ hoa 40) | 20–100; một nửa nhiệm vụ phụ không tốn xu                                     |
| Danh thiếp (lá thường · lá hiếm)                                          | 100 · 300                                                                     |
| Món đời sống (khối 5)                                                     | Như cột "Giá" × 100: phòng riêng 300, xe máy 400, căn hộ 800 (bố mẹ góp 400)… |
| Decor                                                                     | 30–300                                                                        |

Với 33 xu một màn, một vật phẩm nhẹ ở nghề trồng trọt tốn gần một màn lương; ở Back-end cấp cuối thì chưa tới 0,1 màn. Đó chính là "người nhiều tiền buff nhanh hơn".

**Luật buff bản 2** (thay luật 1 và 3 của khối 2):

1. **Mỗi nhóm soft skill dùng tối đa một vật phẩm mỗi màn**, tức tối đa 7 món một màn. Lá Vận may tính là món của nhóm nó chọn. **Bản 2.3 (18/11) thay luật này bằng cách B, ngay dưới.**
2. **Không còn trần chung +50%.** Chòm sao (12%), buff món đời sống (5%), vật phẩm và Vận may cộng thẳng.
3. **Giữ:** nhân sau khi judge chấm, chỉ nhân phần dương; **điểm sau buff không vượt trần của nhóm trong màn**; hai sổ điểm (bản 2.3 tách đôi theo công dụng, xem Q6).
4. ~~**Lưới đỡ (mới).**~~ **Phúc chốt 18/11: bỏ hẳn lưới đỡ.** Luật cũ: chơi lại từ lần thứ 3 liền mà chưa mở được cấp kế thì người kèm tặng một vật phẩm vừa cho nhóm thấp nhất, mỗi lần chơi lại một món. Lý do của Phúc: người chơi yếu phải tự chơi tốt hơn, vì cuối game đã có nhận xét và hướng dẫn cải thiện.

**Luật buff bản 2.3: cách B và cỗ máy thời gian (Phúc chốt 18/11).** Thay luật 1 của "Luật buff bản 2" ở trên và bỏ luật 4 (lưới đỡ). Luật 2 (không còn trần chung) giữ nguyên; luật 3 giữ, trừ chỗ hai sổ điểm, sửa ở Q6.

1. **Q1. Chọn buff trước khi bắt đầu màn, cách B.** Mỗi màn dùng tối đa **một món nhẹ (+10%, 25 xu), một món vừa (+20%, 50 xu), một món mạnh (+30%, 90 xu) và lá Vận may (+50%, 150 xu)**; mỗi món đặt vào một nhóm soft skill khác nhau. Như vậy một nhóm nhận tối đa một món mỗi màn, và một màn có tối đa bốn món (165 xu không có Vận may) thay vì bảy. Chòm sao (12%) và buff món đời sống (5%) vẫn cộng thẳng, không tính là một món.
2. **Q2. Thử lại cùng ngày thì mất buff của lượt trước.** Muốn có buff ở lượt mới thì phải chọn và mua lại. Lý do: để người chơi thấy quý đồng tiền và cơ hội. Thử lại cùng ngày nay chỉ là một trường hợp của cỗ máy thời gian (B2.1 luật 3).
3. **Q3. Điểm của màn lấy theo lượt có điểm cao nhất**, có buff hay không đều được, và vẫn trong quỹ điểm của màn đó. **Phúc chốt 19/11 (V15): nguyên lượt.** Màn lấy trọn điểm bảy nhóm của lượt có tổng điểm (có buff) cao nhất, không ghép nhóm tốt của các lượt khác nhau; giữ ngưỡng 60% mọi nhóm của D-114. **Xu:** lương tuần trả một lần ở phiếu lương tối Chủ nhật, xu một màn × số màn, không đổi theo điểm; chơi lại không nhận thêm xu (Phúc chốt 19/11).
4. **Q4. Hồi tưởng (chơi lại cấp đã qua) không có buff.**
5. **Q5. Chơi lại theo kiểu cỗ máy thời gian** (đủ luật ở B2.1 luật 3). Phần liên quan tới tiền: lượt chơi lại không tốn xu và không nhận xu; buff của lượt trước mất, muốn có buff thì **mua lại theo cách B, trừ vào ví xu hiện tại**, ví không được khôi phục. Nghĩa là người ít xu chơi lại ít buff hơn người nhiều xu, như ngoài đời.
6. **Q6. Hai sổ điểm tách đôi.**
   - **Sổ có buff** (điểm gốc nhân buff, không vượt trần màn): biểu đồ 7 góc, điều kiện mở cấp, ô "bạn làm tốt" của gợi ý nghề (D-111).
   - **Sổ gốc** (điểm gốc của nguyên lượt có tổng điểm gốc cao nhất, chọn độc lập với sổ có buff; **Phúc chốt 21/11 nguyên lượt**, giống Q3, không ghép nhóm tốt của các lượt khác nhau): nhận xét cuối game, điểm mạnh, điểm cần luyện, hướng dẫn cải thiện (D-105).
   - Lý do: nhận xét cuối game phải nói thật, nhất là khi đã bỏ lưới đỡ. Điểm gốc không phụ thuộc buff, nên chọn lượt theo tổng điểm có buff sẽ làm sổ gốc phụ thuộc vào chuyện người chơi có tiền mua buff hay không.
   - Hệ quả cần theo dõi: ô "bạn làm tốt" của gợi ý nghề nay dùng điểm có buff, nên người mua nhiều buff có thể thấy "bạn làm tốt" ở nhóm mình chỉ làm tốt nhờ buff. Khối 2 "Chỗ căng" đã nêu rủi ro này theo hướng ngược lại (gợi ý dùng điểm gốc). **21/11 Phúc giữ** ô "bạn làm tốt" ở sổ có buff; rủi ro theo dõi ở 07 H17.
7. **Q7. Bỏ lưới đỡ** (luật 4 ở trên). Lý do của Phúc: người chơi yếu phải tự chơi tốt hơn, vì cuối game đã có nhận xét và hướng dẫn cải thiện. Tuần ở lại có lương cũng bỏ (cỗ máy thời gian không chạy lịch). Nguyên tắc "Không ai bị khoá vì nghèo" ở đầu file cần viết lại; các mục có số đo khoá-vì-nghèo ở B2.8 (bản 2.3) cho thấy người yếu ở nghề nặng chạm trần chơi lại 14–25%, phần lớn do khôi phục sức khoẻ chứ không do lương (V14). Phúc chốt 19/11: màn hình chuẩn bị trước lượt chơi lại cho mua đồ hồi sức (V14); người yếu cân bằng kẹt còn 0–2%.

### B2.5 · Nhiệm vụ phụ bản 2

| Phần                                     | Bản 2                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dạng**                                 | Một **màn phụ trọn vẹn** với một NPC, như confidant của Persona: có mở, có diễn biến, có kết, không chấm. Mặc định dài một màn phụ, chiếm **một ô**: buổi tối hoặc một ngày nghỉ                                                                                                                                  |
| **Tốn**                                  | Sức khoẻ (bảng B2.2). Một nửa nhiệm vụ phụ không tốn xu (đi bộ, ăn cơm nhà, giúp chuyển nhà); nửa còn lại tốn vé hay bữa ăn như ngoài đời                                                                                                                                                                         |
| **Cho**                                  | (1) **Điểm soft skill cố định**: mỗi nhiệm vụ phụ gắn 1–2 nhóm theo nội dung, xong được +2,5% quỹ của nhóm đó; tổng không quá quỹ 10% của cấp, nên mỗi cấp tối đa 4 nhiệm vụ phụ có điểm. (2) **Điểm thân** với NPC đó (B2.6). (3) Một ký ức hay tấm ảnh trong sổ tay. Vẫn không chấm: xong là nhận đủ            |
| **Cảnh mở thêm**                         | Seed nhiệm vụ phụ khai `cutscene_variants[]`, mỗi biến thể có điều kiện: có phòng riêng hay căn hộ thì "rủ về nhà mình nấu lẩu"; có xe máy thì "chở bạn về"; có ô tô thì đi xa hơn; có thú cưng thì "mèo ra đón"; có NPC khác đã thân thì người đó ghé ngang; đúng dịp thì cảnh của dịp. Cảnh thêm không đổi điểm |
| **Sau 4 nhiệm vụ phụ có điểm trong cấp** | Vẫn chơi được, vẫn cho điểm thân và ký ức, không cho điểm soft skill                                                                                                                                                                                                                                              |

**Luật xếp nhiệm vụ phụ vào cấp:**

1. **Ô:** mỗi tuần có 8–9 ô rảnh (B2.1, bản 2.1). Một ô một việc.
2. **Lời mời mỗi tuần:** tối đa bằng số ô rảnh. Thứ tự ưu tiên:
   1. Chương tuyến truyện của NPC đã đủ điểm thân (B2.6).
   2. Nhiệm vụ phụ của dịp, nếu tuần đó có dịp (B2.1).
   3. Nhiệm vụ phụ ngoài tuyến (cà phê, đi ăn) với NPC đã ở mức Quen biết, ưu tiên hai vai cố định của cấp.
3. **Nhịp:** mỗi cấp tối đa 4 nhiệm vụ phụ có điểm trong 8–9 ô của tuần. Ô còn lại cho nghỉ, OT, việc của món đời sống, hay nhiệm vụ phụ chỉ cho tình thân và ký ức. Người chơi tự chọn làm dồn hay rải. Mô phỏng: người chơi trung bình kiểu cân bằng làm 19–28 nhiệm vụ phụ có điểm cả nghề.
4. **Báo trước khi cửa sổ sắp đóng:** dịp, sinh nhật NPC, chương có hạn hiện ở dải tuần từ tuần trước đó (gợi ý 0b của `Hồ sơ NPC JobQuest.md`).
5. **Chương 1 của một NPC** mở sớm nhất ở tuần ngay sau lần đầu gặp trong màn.
6. **Kiệt sức:** chỉ còn lời mời hồi phục của Sức Mạnh hoặc Tiết Độ (nếu đã ở mức Quen biết). Đây là ngoại lệ duy nhất cộng sức khoẻ (+20) thay vì trừ.
7. **Hồi tưởng dịp** (bản 2.1). Dịp đã qua mà người chơi chưa làm nhiệm vụ phụ của dịp đó (bận OT, Kiệt sức, hay chọn việc khác) thì làm lại được bằng hồi tưởng cấp chứa tuần đó.
   - Sức khoẻ trừ **gấp đôi** mức của nhiệm vụ phụ đó, trừ vào sức khoẻ hiện tại. Không vào được khi đang Kiệt sức.
   - Đề xuất thêm: hồi tưởng chiếm **một ô rảnh của tuần đang chơi**, để không thành việc miễn phí (V7).
   - Được huy hiệu của dịp, ký ức và điểm thân. Điểm soft skill tính vào trần 4 nhiệm vụ phụ của cấp cũ, nên không cộng hai lần.
   - Chỉ hồi tưởng được tuần đã qua; dịp chưa tới thì phải chơi tới.

**Lượng nội dung cần viết.** Một người đi hết một năm dùng chừng 150 lượt nhiệm vụ phụ (52 tuần × khoảng 3 ô). Phần lớn nhiệm vụ phụ thuộc thế giới đời sống, không gắn với nghề, nên viết một lần là dùng cho cả 221 nghề.

| Tầng                                          | Số lượng                        | Cách làm                                                                                  | Bản ĐATN                         |
| --------------------------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------- |
| Tuyến truyện NPC                              | 22 lá × 3 chương = 66 chương    | Viết tay, có móc cuối chương                                                              | 6 lá mở sẵn = 18 chương          |
| Nhiệm vụ phụ theo dịp                         | 27 dịp, mỗi dịp 1–2             | Viết tay                                                                                  | Dịp tuần 1–12 (tháng 4–6), 8 dịp |
| Ngoài tuyến (cà phê, đi ăn, giúp chuyển nhà…) | 20–30 mẫu × `cutscene_variants` | Seed do quản trị nội dung duyệt; lời có thể để AI-4 viết theo seed vì phần này không chấm | 10 mẫu                           |

Phần níu chân nằm ở lịch: dải tuần báo dịp và sinh nhật sắp tới, thành tựu loại Dịp, Tết ở tuần 42. Giữ chân bằng thứ người chơi muốn thấy tiếp, không bằng phạt khi nghỉ chơi; lịch game không chạy theo giờ thật nên không có sự kiện hết hạn ngoài đời.

### B2.6 · Các mốc mở NPC: mở thế nào, để làm gì

Gộp khối 4 với luật đã chốt ở `Hồ sơ NPC JobQuest.md`: hai thế giới tách nhau, 3 chương tuyến truyện mỗi lá, không bao giờ mất mức.

**19/11, Phúc chốt:** bốn mức đổi tên thành **Quen biết · Bạn bè · Thân thiết · Tri kỷ** (trước là Gặp · Thân · Gắn bó · Tri kỷ; khoá trong hồ sơ NPC: `quen_biet`, `ban_be`, `than_thiet`, `tri_ky`). Chơi lại một màn bằng cỗ máy thời gian không cộng thêm điểm thân. Ngưỡng 3 / 10 / 20 giữ nguyên (V6). Năng lực của cả 22 lá để bàn lại sau khi chốt trải nghiệm chính (V23), nên bảng 3 dưới đây vẫn là bản cũ.

**Bảng 1. Bốn mức thân**

| Mức            | Vào mức khi                             | Mở gì                                                                                                                       | Năng lực       | Để làm gì cho người chơi                                |
| -------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------- |
| **Quen biết**  | Lá được bốc vào màn và cùng làm một màn | Trang sổ tay: tên, mặt, mô tả ngắn, nơi gặp. Lời mời nhiệm vụ phụ ngoài tuyến. Chương 1 mở khi đủ **3 điểm thân**           | Không          | Biết người đó là ai; móc của tuyến truyện               |
| **Bạn bè**     | Xong chương 1                           | Sinh nhật, một phần danh sách thích; lá ở lại bộ bài vĩnh viễn (lá vào từ ô người mới); chương 2 mở khi đủ **10 điểm thân** | Không          | NPC rủ đi chơi; có thể tặng quà sinh nhật               |
| **Thân thiết** | Xong chương 2                           | NPC gọi người chơi bằng tên ở nhiệm vụ phụ; đủ danh sách thích; chương 3 mở khi đủ **20 điểm thân**                         | **Năng lực 1** | Lợi ích nhỏ gắn với nghề hay tính của người đó (bảng 3) |
| **Tri kỷ**     | Xong chương 3                           | Cảnh kết của người đó, ký ức cuối                                                                                           | **Năng lực 2** | Kết một tuyến truyện; mở thành tựu GK03                 |

**Điểm thân** (không bao giờ giảm, không cộng theo "câu trả lời đúng"):

| Nguồn                                                                                                           | Điểm thân                                 |
| --------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Cùng làm một màn (tối đa một lần mỗi màn; chơi lại màn không cộng thêm; không cộng nếu màn có cờ phản tác dụng) | +1                                        |
| Nhiệm vụ phụ ngoài tuyến                                                                                        | +3                                        |
| Cà phê                                                                                                          | +1                                        |
| Quà thường · quà đúng gu · quà sinh nhật đúng dịp                                                               | +1 · +3 · +4 (quà NPC ghét: 0, không trừ) |
| Hỏi han khi người chơi Mệt                                                                                      | +1                                        |
| Lá Duyên (màn kế) · họp mặt hội bạn                                                                             | ×2 · ×1,25                                |

Nhịp ước tính: NPC ở vai cố định gặp mọi màn, cộng một nhiệm vụ phụ mỗi cấp, được khoảng 7 điểm mỗi cấp. Vậy họ lên Bạn bè trong cấp đầu, Thân thiết sau khoảng 2 cấp, Tri kỷ sau 3–4 cấp; với một cấp một tuần (bản 2.1), tức tuần 1, tuần 2–3 và tuần 3–4 của nghề. NPC ở vai random chậm hơn. Quà chỉ làm nhanh hơn, không mở được chương khi chưa đủ điểm.

**Đối xử tệ trong màn (Phúc duyệt 19/11).** Màn nào judge gắn cờ phản tác dụng (đổ lỗi, xúc phạm, gay gắt) thì mọi NPC cùng màn không được +1 của màn ấy; không cần biết cờ nhắm vào ai (Phúc 19/11, V24). Không trừ điểm, không mất mức; lời NPC trong màn không đổi, nên vẫn giữ luật hai thế giới. Làm việc cùng thì cộng, cư xử tệ thì không cộng, giống hỗ trợ trong _Fire Emblem: Three Houses_ tăng khi đánh cạnh nhau và không bao giờ giảm. Không trừ điểm vì trừ điểm làm người chơi lo lắng và trái luật "không bao giờ mất mức"; _Persona 3 Reload_ cũng đã bỏ trạng thái quan hệ bị đứt ([VGC](https://www.videogameschronicle.com/news/persona-3-reload-will-no-longer-break-social-links-between-characters)).

**Nhịp so với đời thật.** Từ bạn lên bạn thân cần khoảng 90 rồi hơn 200 giờ ở bên nhau, tức khoảng gấp đôi (Hall 2019, _Journal of Social and Personal Relationships_; số lấy qua [tóm tắt](https://www.simplypsychology.org/news/how-many-hours-does-it-take-to-make-a-friend/), chưa kiểm bài gốc). Ngưỡng 10 → 20 điểm cũng gấp đôi. Ba chương lộ chuyện riêng dần dần, đúng hướng tự bộc lộ làm người ta thân hơn (Aron và cộng sự 1997).

**Bảng 1b. Phần thưởng thêm của từng mức (Phúc duyệt 19/11, ngoài năng lực)**

Người chơi cố gắng vì cảnh truyện riêng và cảm giác NPC nhớ mình; nhu cầu gắn bó với người khác dự đoán việc chơi tiếp (Ryan, Rigby và Przybylski 2006, _Motivation and Emotion_). Nhiệm vụ phụ vẫn là phần thưởng chính; các món dưới đây cho mỗi lần lên mức một thứ giữ lại được.

| Mức        | Thêm                                                                                                                                                                                                                                                | Chi phí làm                                                                                        |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Bạn bè     | **Thư tay** của NPC sau mỗi chương, lưu trong sổ tay                                                                                                                                                                                                | Văn bản ngắn                                                                                       |
| Thân thiết | **Ảnh chụp chung** có dòng chữ mặt sau, lưu trong sổ tay (như ảnh cư dân của _Animal Crossing: New Horizons_). **Một món lưu niệm** đặt được ở góc làm việc (nhóm 6, decor). **NPC kể chuyện thật về nghề của họ**, ví dụ lá XII kể chuyện đổi nghề | Ảnh ghép từ asset NPC có sẵn; món lưu niệm là một món decor; chuyện nghề lấy từ hồ sơ nghề của NPC |
| Tri kỷ     | **Đoạn kết riêng ở màn tổng kết nghề** (như epilogue theo người thân nhất của _Fire Emblem: Three Houses_), cùng cảnh kết đã có                                                                                                                     | Một đoạn văn mỗi lá                                                                                |

Chuyện nghề của NPC là phần thưởng riêng của JobQuest: nó phục vụ đúng mục tiêu khám phá nghề. Chuyện phải lấy từ hồ sơ NPC đã duyệt, không để AI tự bịa.

**Bảng 2. Bốn đường đưa lá vào bộ bài công ty**

| Đường       | Lá                                                                                                                      | Giá                 | Để làm gì                                               |
| ----------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------- |
| Mở sẵn      | 0, II, III, IV, VI, XIX                                                                                                 | 0                   | Có đủ người cho hai vai cố định và đời sống ngay từ đầu |
| Ô người mới | Mỗi cấp bốc một lá chưa mở, ngẫu nhiên                                                                                  | 0                   | Ai cũng mở dần được, không cần xu                       |
| Danh thiếp  | Người chơi chọn lá                                                                                                      | 100 xu, lá hiếm 300 | Người có tiền chọn người muốn gặp sớm                   |
| Theo mốc    | X khi trả phí xem bài lần đầu (500 xu, hoàn lại khi Tri kỷ); XIII khi nhảy nghề lần đầu; XXI khi xong cấp cuối một nghề | Như cột Lá          | Lá gắn với một bước ngoặt nghề nghiệp                   |

**Bảng 3. 22 lá: mở bằng gì, năng lực, để làm gì** (số theo thang bản 2; dòng có ✱ đổi số so với khối 4)

| Lá                   | Vai gợi ý                          | Mở                    | Thân thiết · Tri kỷ                                                                      | Để làm gì                                               |
| -------------------- | ---------------------------------- | --------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 0 Chàng Khờ          | Bạn cùng đợt vào nghề              | Sẵn                   | +10% ngân sách khi cùng màn · đi cùng khi nhảy nghề                                      | Người đồng hành xuyên nghề                              |
| I Nhà Ảo Thuật       | Đồng nghiệp rành công cụ           | Danh thiếp, người mới | Vật phẩm nhẹ −30% · mỗi cấp một lần hỏi nhanh như gợi ý                                  | Buff rẻ hơn, gỡ bí                                      |
| II Nữ Tư Tế          | Người kèm việc                     | Sẵn                   | Vật phẩm Tư duy, Thích ứng −30% · bậc vừa của hai nhóm này kéo dài thêm 1 màn            | Ba cấp đầu là người kèm việc (lưới đỡ đã bỏ ngày 18/11) |
| III Hoàng Hậu        | Cô chủ quán cơm                    | Sẵn                   | Đồ ăn −30% · phở hồi thêm +5                                                             | Hồi sức rẻ                                              |
| IV Hoàng Đế ✱        | Quản lý trực tiếp                  | Sẵn                   | Lời mời OT báo trước sớm hơn · OT tối lần 1 chỉ −7                                       | OT đỡ hại                                               |
| V Giáo Hoàng         | Thầy cũ, người hướng nghiệp        | Danh thiếp, người mới | Xem lộ trình nghề sâu hơn · gợi ý nghề kèm một câu vì sao                                | Định hướng nghề                                         |
| VI Tình Nhân ✱       | Bạn thân ngoài công việc           | Sẵn                   | Cà phê hồi gấp đôi · mỗi cấp một nhiệm vụ phụ ngày nghỉ không tốn xu, không trừ sức khoẻ | Đời sống ngoài giờ                                      |
| VII Cỗ Xe ✱          | Bạn tập thể thao                   | Danh thiếp, người mới | Gym −30% · ngày làm việc −2 hao tổn                                                      | Bền sức                                                 |
| VIII Sức Mạnh ✱      | Điều dưỡng, huấn luyện viên        | Danh thiếp, người mới | Khám −50% · đi bơi hồi phục khi Kiệt sức (+20)                                           | Thoát Kiệt sức                                          |
| IX Ẩn Sĩ             | Người ít nói, giỏi một việc        | Danh thiếp, người mới | Lá Xem trước miễn phí mỗi cấp một lần                                                    | Biết trước nhóm trọng tâm                               |
| X Bánh Xe Số Phận    | Người đọc bài                      | Theo mốc              | Bán bốn lá · Vận may −30%                                                                | Lá bài                                                  |
| XI Công Lý           | Người làm công đoàn, luật          | Danh thiếp, người mới | Giải thích quyền khi làm thêm · đỡ sự kiện ép OT quá trần                                | Biết quyền của mình                                     |
| XII Người Treo Ngược | Người đã đổi nghề                  | Danh thiếp, người mới | Màn nhảy nghề kể thêm kinh nghiệm                                                        | Đổi nghề tự tin hơn                                     |
| XIII Cái Chết        | Người vừa nghỉ việc                | Theo mốc              | Cảnh "nhìn lại" khi rời một nghề                                                         | Khép một chặng                                          |
| XIV Tiết Độ          | Bạn tập yoga, thiền                | Danh thiếp, người mới | Massage −30% · nghỉ một buổi +45 thay vì +35                                             | Hồi sâu                                                 |
| XV Ác Quỷ            | Người rủ "kiếm nhanh"              | Danh thiếp, người mới | Mời OT trả cao hơn, trừ sức khoẻ nhiều hơn; luôn từ chối được                            | Cám dỗ có giá                                           |
| XVI Toà Tháp         | Đồng nghiệp hay gặp sự cố          | Danh thiếp, người mới | Nhiệm vụ phụ "xử lý khủng hoảng"                                                         | Luyện xử lý sự cố ngoài màn                             |
| XVII Ngôi Sao        | Người truyền cảm hứng, mê nhạc     | Danh thiếp, người mới | Decor −30% · cảnh concert; đọc thẻ mục tiêu để động viên                                 | Giữ động lực                                            |
| XVIII Mặt Trăng ✱    | Người làm ca đêm                   | Danh thiếp, người mới | Ngày làm ca đêm −3 hao tổn                                                               | Đỡ nghề ca đêm                                          |
| XIX Mặt Trời         | Em trong nhà                       | Sẵn                   | Về quê hồi thêm, cảnh báo hiếu                                                           | Gia đình                                                |
| XX Phán Xét          | Người làm tuyển dụng               | Danh thiếp, người mới | Thi thử phỏng vấn trước cấp mới (màn luyện, không tính điểm)                             | Chuẩn bị lên cấp                                        |
| XXI Thế Giới         | Người đã đi hết một con đường nghề | Theo mốc              | Cảnh kết; thành tựu TT03                                                                 | Ghi nhận xong một nghề                                  |

Năm dòng ✱ đổi số nên phải báo luồng NPC viết lại `mo_ta_so_tay` (mục 8 của `Hồ sơ NPC JobQuest.md`).

### B2.7 · Cột mốc thành thành tựu

17 cột mốc cuộc sống nay là 15 thành tựu loại **Đời sống** và một thành tựu loại **Dịp** (DP20 Tết sum vầy, vì gắn với tuần 42 của lịch), nằm trong bảng 124 thành tựu ở `Thành tựu JobQuest.md`. Cưới và nuôi thú cưng gộp làm một huy hiệu, vì là nhánh thay thế; hai mốc của bố mẹ cũng gộp làm một.

- Món tốn xu (phòng, xe, căn hộ, chứng chỉ…) vẫn bán ở cửa hàng nhóm 4, nay gọi là **món đời sống**, và giữ nguyên tác dụng: buff +5% một nhóm, căn hộ +5 sức khoẻ mỗi tuần (bản 2.1), xe máy −20% chi tiêu đi lại…
- Có món thì mở huy hiệu. Huy hiệu chỉ ghi nhận, không cho thêm gì.
- Cảnh độc quyền của mỗi mốc giữ nguyên, và nay còn là điều kiện mở cảnh thêm ở nhiệm vụ phụ (B2.5).

### B2.8 · Mô phỏng bản 2.1

`mo_phong_can_bang.py` viết lại theo luật bản 2.1 (12/11): một cấp là một tuần, các màn rải vào ngày làm, ngày làm không có màn vẫn hao sức, ô rảnh là mọi buổi tối cộng ban ngày của ngày nghỉ, ngủ sau mỗi ngày, lương trả tối Chủ nhật, tuần ở lại vẫn đủ lương. Giữ luật bản 2: OT chỉ buổi tối và ngày nghỉ (50% số màn kết thúc lúc tan ca), nhiệm vụ phụ tốn sức khoẻ và một nửa không tốn xu, lưới đỡ từ lần chơi lại thứ 3. Bảng đầy đủ ở `ket_qua_mo_phong.md`.

Hai chỗ đổi cách đo:

- **Kẹt** (bản 2.1–2.2; **bản 2.3 thay bằng phân bố số lần chơi lại, V11 bỏ**) là sau 2 tuần ở lại một cấp vẫn chưa đủ điểm lên cấp, tức 10–12 lần chơi lại. Bản 2 đo sau 8 lần chơi lại. Con số nhạy với mốc này: nếu chỉ cho 1 tuần ở lại, người yếu chơi cân bằng kẹt 32–56%. Nghĩa là người yếu thường phải ở lại hai tuần ở một vài cấp, rồi mới qua.
- Người chơi theo kiểu cân bằng và tiết kiệm không làm nhiệm vụ phụ buổi tối nếu sáng mai đi làm mà sẽ tụt khỏi mức Khoẻ. Đó là cách chơi hợp lý; không có luật này, người chơi mô phỏng hay đi làm trong tình trạng Mệt và kẹt nhiều hơn hẳn.

**Người chơi yếu, kiểu cân bằng: tỉ lệ kẹt · số lần chơi lại cả nghề · số tuần cả nghề**

| Cấu hình                                                      | Trồng trọt          | Nhà hàng            | Điều dưỡng           | Bác sĩ               | Back-end            |
| ------------------------------------------------------------- | ------------------- | ------------------- | -------------------- | -------------------- | ------------------- |
| Luật giá bản 1 (giá theo nghề, căn bậc hai, một ô, trần +50%) | 5% · 20,1 · 8,2     | 11% · 19,0 · 9,2    | 9% · 21,7 · 10,6     | 2% · 23,1 · 11,3     | 15% · 19,8 · 10,1   |
| Theo góp ý, chưa có lưới đỡ                                   | 16% · 21,3 · 7,9    | 14% · 18,1 · 8,9    | 9% · 20,6 · 10,4     | 6% · 19,7 · 10,4     | 8% · 15,8 · 9,7     |
| Giá chung, bỏ trần, giữ căn bậc hai, có lưới đỡ               | 0% · 18,0 · 8,0     | 1% · 16,3 · 9,2     | 0% · 19,4 · 10,7     | 0% · 18,2 · 10,4     | 1% · 16,4 · 10,2    |
| **Đề xuất: giá chung, bỏ trần, tỉ lệ thẳng, có lưới đỡ**      | **1% · 19,4 · 8,2** | **1% · 17,0 · 9,4** | **0% · 19,4 · 10,7** | **1% · 18,5 · 10,5** | **1% · 14,7 · 9,9** |

Số cấp: trồng trọt 5, nhà hàng 6, ba nghề còn lại 7. Người chơi trung bình đi hết một nghề trong 5,1 · 6,1 · 7,1 · 7,1 · 7,1 tuần.

**Người chơi trung bình, cấu hình đề xuất**

| Nghề       | % quỹ: cày OT / cân bằng / tiết kiệm / tiêu hết | Màn Mệt khi cày OT | Phòng riêng · xe máy · căn hộ (cân bằng; tiết kiệm) | Buff vĩnh viễn (cân bằng) |
| ---------- | ----------------------------------------------- | ------------------ | --------------------------------------------------- | ------------------------- |
| Trồng trọt | 73 / 76 / 75 / 74                               | 36%                | phòng cấp 5 (44% lượt); phòng cấp 3                 | 4,4 / 7                   |
| Nhà hàng   | 73 / 76 / 74 / 74                               | 55%                | phòng cấp 4, xe cấp 6 (56%); phòng cấp 2, xe cấp 6  | 4,1 / 7                   |
| Điều dưỡng | 73 / 76 / 72 / 73                               | 59%                | phòng cấp 3, xe cấp 6; thêm căn hộ cấp 7 (70%)      | 4,6 / 7                   |
| Bác sĩ     | 76 / 78 / 75 / 74                               | 61%                | phòng cấp 2, xe cấp 1, căn hộ cấp 5; căn hộ cấp 4   | 6,2 / 7                   |
| Back-end   | 81 / 80 / 77 / 75                               | 7%                 | phòng cấp 2, xe cấp 1, căn hộ cấp 5; căn hộ cấp 4   | 7 / 7                     |

**Đọc kết quả:**

1. **Không ai bị khoá vì nghèo** _(bản 2.1; 18/11 Phúc bỏ lưới đỡ và tuần ở lại có lương, nguyên tắc cần viết lại, xem bản 2.3 dưới)_. Với lưới đỡ, người yếu chơi cân bằng kẹt 0–1% ở mọi nghề. Tuần ở lại vẫn có đủ lương, nên nghề lương thấp cũng có xu mua buff khi chơi lại.
2. **Cấp đầu là cấp khó nhất**, vì tuần đầu chưa có lương nên chưa mua được buff. Các lượt kẹt còn lại gần như đều ở lần mở cấp 2. _(Đề xuất cũ cho người kèm đỡ sớm hơn ở cấp đầu đã hết hiệu lực vì lưới đỡ bỏ.)_
3. **Tiền vẫn mua tốc độ, nhưng chênh ít hơn bản 2.** Người yếu ở nghề trồng trọt chơi lại 19,4 lần cả nghề, ở Back-end 14,7 lần: chênh 1,3 lần (bản 2: 3,4 lần), vì lương tuần ở lại bù cho nghề nghèo. Chênh lệch lương hiện rõ hơn ở mức sống: Back-end và Bác sĩ có xe ngay cấp 1 và căn hộ ở cấp 4–5; trồng trọt chơi cân bằng chỉ 44% lượt thuê nổi phòng riêng.
4. **Cày OT tệ cho người yếu.** Người yếu cày OT kẹt 17–28% ở bốn nghề hao tổn cao (1% ở Back-end): OT làm Mệt, Mệt làm thiếu lượt. Người chơi trung bình cày OT được ít hơn kiểu cân bằng 2–3 điểm, trừ Back-end hơn 1 điểm.
5. **Nghề nặng còn ít sức cho buổi tối.** Điều dưỡng chơi cân bằng có 10% số màn bắt đầu ở mức Mệt, Back-end 1%.

**Mục tiêu cân bằng bản 2 (đề xuất thay B1), đo lại ở bản 2.1:**

| #   | Mục tiêu                                                                                       | Cách đo                                                                                                                                                         | Bản 2.1                                                                                     |
| --- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 1   | Không kiểu chơi nào áp đảo mà không phải trả giá                                               | Cùng mức chơi, kiểu cao nhất hơn kiểu thấp nhất ≤ 5 điểm % quỹ                                                                                                  | ≤ 4 điểm ở bốn nghề; **Back-end 6 điểm**, vì kiểu tiêu hết dồn xu vào decor (75%) · gần đạt |
| 2   | Nghề lương thấp vẫn qua được cấp, chỉ chậm hơn _(bản 2.3 đo lại theo phân bố số lần chơi lại)_ | Người yếu chơi cân bằng kẹt ≤ 5% ở mọi nghề; số lần chơi lại ở nghề lương thấp nhất ≤ 4 lần nghề lương cao nhất                                                 | 0–1%; 1,3 lần · đạt                                                                         |
| 3   | Cày OT không phải cách tốt nhất                                                                | % quỹ của cày OT không hơn cân bằng quá 2 điểm, và luôn tốn sức khoẻ hơn                                                                                        | +1 điểm ở Back-end, thấp hơn ở nghề khác; Mệt 7–61% · đạt                                   |
| 4   | Lương thật hiện ở mức sống                                                                     | Nghề lương trung vị trở lên (người chơi trung bình) mua căn hộ trong nghề đầu nếu tiết kiệm; nghề lương thấp có ít nhất 3 buff vĩnh viễn qua đường không tốn xu | Điều dưỡng cấp 7 (70% lượt), Bác sĩ và Back-end cấp 4; trồng trọt 4,4 · đạt                 |
| 5   | Kinh tế căng ở nghề lương trung vị                                                             | Cuối nghề dư ≤ 10 màn lương ở nghề lương trung vị; nghề lương cao dư nhiều hơn và tiêu vào decor                                                                | Điều dưỡng dư khoảng 2–3 màn; Back-end tiết kiệm dư khoảng 14 màn · đạt                     |

**Giới hạn:** như khối 6, cộng thêm: tỉ lệ 50% màn kết thúc lúc tan ca là giả định; bản 2.1 chạy một nghề từ tuần 1 nên chưa có dịp, kỳ nghỉ lễ và thưởng Tết (kỳ nghỉ lễ và thưởng Tết do bản 2.2 thêm, ngay dưới đây; các dịp khác vẫn chưa mô phỏng); lỗi lương cấp đào tạo (B2.4) chưa sửa. Kiểu chơi là luật đơn giản, người chơi thật sẽ khôn hơn.

**Bản 2.2 (18/11): ngày nghỉ lễ và thưởng Tết.** Mô phỏng thêm luật lễ ở B2.1 (đề xuất), thưởng Tết 4,3 × xu × m ở tuần 42 (V9), và tham số tuần bắt đầu của nghề. Chạy cấu hình đề xuất với lễ tắt (đúng từng số với bản 2.1, so 62 dòng của bảng đầy đủ) và lễ bật ở ba tuần bắt đầu: **1** (nghề đầu: Giỗ Tổ, 30/4 và 1/5), **19** (nghề thứ 4: Quốc khánh tuần 21), **37** (nghề thứ 7: Tết Dương lịch tuần 38, Tết Nguyên đán tuần 42). Mọi số là số tạm; sai số mẫu của 300 lượt xem `ket_qua_mo_phong.md`.

Ô là _tỉ lệ kẹt · số lần chơi lại cả nghề_ của người yếu kiểu cân bằng, rồi _xu kiếm cả nghề_ của người trung bình kiểu cân bằng:

| Cấu hình               | Trồng trọt       | Nhà hàng         | Điều dưỡng       | Bác sĩ            | Back-end          |
| ---------------------- | ---------------- | ---------------- | ---------------- | ----------------- | ----------------- |
| Không lễ (bản 2.1)     | 1% · 19,4 · 1161 | 1% · 17,0 · 1960 | 0% · 19,4 · 2775 | 1% · 18,5 · 6103  | 1% · 14,7 · 7551  |
| Có lễ, bắt đầu tuần 1  | 0% · 19,0 · 1212 | 2% · 16,1 · 1960 | 1% · 18,3 · 2767 | 1% · 17,2 · 6094  | 2% · 13,8 · 7554  |
| Có lễ, bắt đầu tuần 19 | 2% · 18,4 · 1216 | 2% · 16,2 · 2020 | 1% · 18,7 · 2834 | 1% · 17,1 · 6228  | 2% · 13,8 · 7554  |
| Có lễ, bắt đầu tuần 37 | 2% · 18,1 · 1282 | 3% · 15,3 · 3843 | 1% · 15,9 · 4836 | 3% · 14,2 · 11230 | 2% · 13,0 · 12819 |

- **Kẹt không đổi:** 0–3% ở mọi nghề và mọi tuần bắt đầu, trong khoảng sai số. Số lần chơi lại giảm 0,4–1,3 ở tuần bắt đầu 1, vì mỗi lượt mất 2,2–3,0 ngày làm vào lễ và nghỉ bù và mỗi ngày làm chỉ chơi lại một màn.
- **% quỹ của người trung bình** chênh tối đa 2 điểm ở tuần 1 và 19; ở tuần 37 điều dưỡng và bác sĩ cày OT và cân bằng cao hơn 3–4 điểm (73 → 77, 76 → 79 ở điều dưỡng). Tỉ lệ màn Mệt khi cày OT giảm 2–8 điểm ở bốn nghề hao tổn cao ở tuần 1 và 19.
- **Lương 300% nhỏ** (cộng khoảng 2–5% xu ở tuần 19). **Thưởng Tết lớn:** một lượt chơi từ tuần 37 kiếm gấp 1,7–2,0 lần ở nhà hàng, điều dưỡng, bác sĩ và Back-end, vì thưởng Tết 4,3 tuần lương trong khi cả nghề chỉ 6–7 tuần. Nếu nhóm không muốn xu phình ở nghề rơi vào tuần Tết, có thể giảm V9 hoặc tính thưởng theo thời gian trong game thay vì theo tháng ngoài đời.
- Một lỗi đo suýt đưa vào: nếu chia lại quỹ mỗi màn theo số ngày làm của tuần ở lại, màn chơi lại khác thang với màn gốc của tuần đầu bị nghỉ lễ và người yếu ở nhà hàng kẹt 45%. Luật V12 vì vậy ghi rõ màn chơi lại giữ cách gộp của tuần đầu.

**Bản 2.3 (18/11): cách B, cỗ máy thời gian, bỏ lưới đỡ, hệ số áp lực.** `mo_phong_can_bang.py` thêm các luật Phúc chốt 18/11: **cách B** (Q1), **chơi lại = cỗ máy thời gian** (hết tuần chưa đủ điểm thì quay về chơi lại màn của cấp, lịch đứng yên, không lương, khôi phục sức khoẻ lúc chơi lần đầu, không hao sức, buff mua lại bằng ví hiện tại; B2.1 luật 3) và **bỏ lưới đỡ**; cộng đề xuất **hệ số áp lực α** (hao tổn một ngày làm nhân 1 + α·a, a ở B2.12) và hai nghề lệch (kỹ thuật viên bán dẫn: k thấp, lương cao; hộ sinh: áp lực cao, lương thấp). Mốc so là bản 2.2 (lưới đỡ, tuần ở lại có lương). Khi mọi tuỳ chọn tắt, output khớp từng ký tự với bản 2.2 và 2.1. Lệnh chạy, giả định tự đặt và bảng đầy đủ ở `ket_qua_mo_phong.md`, mục "Cách B, cỗ máy thời gian và hệ số áp lực". Mọi số là số tạm.

**Định nghĩa lại "kẹt" (V11 bỏ).** Không còn tuần ở lại nên không còn "sau 2 tuần ở lại". Đề xuất đo **phân bố số lần chơi lại để lên một cấp**: trung vị, P90, tỉ lệ cấp cần **hơn 10 lần** (ngưỡng 10 chọn vì bằng khoảng hai tuần ở lại của bản 2.2, 5–6 ngày làm mỗi tuần), và tỉ lệ chạm trần 40 lần (vẫn gọi là kẹt khi nói gọn). Mốc 2.2 bị cắt ở khoảng 12 lần nên so bằng chạm trần và tổng lần chơi lại.

**Nguyên tắc "Không ai bị khoá vì nghèo" (đầu file, và mục 1 của "Đọc kết quả" ở bản 2.1 ngay trên) cần viết lại**: nó dựa vào lưới đỡ và tuần ở lại có lương, đã bỏ.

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

**Mục tiêu cân bằng, đo lại ở bản 2.3** (mục tiêu 2 theo định nghĩa mới ở trên: người yếu cân bằng chạm trần ≤ 5% và ≤ 10% số lần chuyển cấp cần hơn 10 lần, mọi nghề)

| Mục tiêu                                                                                                   | 2.2 (mốc)                                    | 2.2 bỏ lưới đỡ          | Cách B, bỏ lưới, tuần ở lại              | Cách B + cỗ máy                                                       | Cỗ máy, chơi lại ở mức Khoẻ               | Cỗ máy + α 0,15                     | Cỗ máy + α 0,3     | Cỗ máy, chấm theo lượt   |
| ---------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ----------------------- | ---------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------- | ------------------ | ------------------------ |
| 1. Chênh giữa kiểu chơi ≤ 5 điểm                                                                           | **Trượt** (Back-end 6)                       | **Trượt** (6)           | Đạt (4)                                  | Đạt (4)                                                               | Đạt (4)                                   | Đạt (4)                             | Đạt (4)            | Đạt (4)                  |
| 2. Người yếu cân bằng: chạm trần ≤ 5%, cấp hơn 10 lần ≤ 10%; chơi lại nghề thấp nhất ≤ 4 lần nghề cao nhất | **Trượt nhẹ** (bán dẫn 6%; trồng trọt 11,7%) | **Trượt** (chạm 11–29%) | **Trượt** (chạm 2–12%; trồng trọt 26,6%) | **Trượt**: chạm nhà hàng 14%, điều dưỡng 20%, bác sĩ 22%, hộ sinh 25% | Đạt trừ trồng trọt (cấp hơn 10 lần 12,6%) | **Trượt** (bác sĩ 28%, hộ sinh 45%) | **Trượt** (38–51%) | **Trượt nặng** (96–100%) |
| 3. Cày OT hơn cân bằng ≤ 2 điểm, luôn Mệt hơn                                                              | Đạt                                          | Đạt                     | Đạt                                      | Đạt                                                                   | Đạt                                       | Đạt                                 | Đạt                | Đạt                      |
| 4. Lương thật hiện ở mức sống                                                                              | Đạt                                          | Đạt                     | Đạt                                      | Đạt (điều dưỡng 50% lượt mua căn hộ)                                  | Đạt                                       | Đạt                                 | Đạt                | Đạt                      |
| 5. Nghề trung vị dư ≤ 10 màn lương; nghề lương cao dư nhiều hơn                                            | Đạt (Back-end 7,6 màn)                       | Đạt                     | Đạt (10,9)                               | Đạt (10,7)                                                            | Đạt                                       | Đạt                                 | Đạt                | Đạt                      |

**Đọc kết quả bản 2.3:**

1. **Bỏ lưới đỡ là thay đổi lớn nhất với người yếu.** Ngay ở luật bản 2.2, bỏ lưới đỡ làm người yếu cân bằng chạm trần từ 0–6% lên 11–29% ở cả bảy nghề. Cách B giảm lại còn 2–12%.
2. **Cỗ máy thời gian đưa chạm trần của người yếu ở nghề nặng lên 14–25%** (nhà hàng, điều dưỡng, bác sĩ, hộ sinh; mốc 1–2%), trồng trọt chỉ 3%, Back-end 5%. Trung vị chỉ 1–4 lần mỗi cấp, nhưng P90 8–28 lần và 6,5–24% số lần chuyển cấp cần hơn 10 lần.
3. **Nguyên nhân là khôi phục sức khoẻ lúc chơi lần đầu, không phải lương.** Màn chơi lần đầu ở mức Mệt (ngân sách −10%) thì mọi lượt chơi lại bị −10%; chơi lại ở mức Khoẻ làm chạm trần về 0% ở cả bảy nghề. Cần chốt (V14). **19/11:** Phúc chốt màn hình chuẩn bị (V14), xem bản 2.3b ngay dưới.
4. **Người yếu mất 26–45% xu cả nghề** vì không còn lương tuần ở lại, nhưng nghề lương cao vẫn dư xu.
5. **Người trung bình gần như không đổi** (% quỹ chênh tối đa 3 điểm, hầu như không cần chơi lại); Back-end cân bằng dư xu hơn (7,6 → 10,7 màn lương) vì cách B giảm xu buff (V21).
6. **α tác động qua Mệt ở lần chơi đầu rồi khoá vào chơi lại.** α 0,15: màn Mệt của người trung bình cân bằng điều dưỡng 8% → 19%, bác sĩ 6% → 19%, hộ sinh 8% → 29%. Nếu giữ khôi phục nguyên trạng, chạm trần của người yếu ở bác sĩ và hộ sinh lên 28–51% (không đơn điệu theo α); nếu chơi lại ở mức Khoẻ thì α không làm kẹt (V17).
7. **Cách đọc Q3 vẫn quyết định kẹt:** giữ nguyên lượt cao nhất (thay vì cao nhất từng nhóm) làm người yếu cân bằng chạm trần 96–100% ở mọi nghề (V15). **19/11 Phúc chốt nguyên lượt**, xem bản 2.3b ngay dưới.

**Bản 2.3b (19/11): màn hình chuẩn bị trước lượt chơi lại (V14, Phúc chốt).** Mô phỏng thêm đối số chơi lại `may_an`: như cỗ máy thời gian, nhưng trước mỗi lượt người chơi mua đồ hồi sức (nước dừa, phở, massage) bằng ví hiện tại tới mục tiêu sức khoẻ của kiểu chơi (cân bằng 70, tiêu hết 75, tiết kiệm 45, cày OT 40, như tối Chủ nhật), rồi mua buff theo cách B. Kiểm hồi quy: với mọi tuỳ chọn mới tắt, output khớp từng ký tự bản 2.2 và bản 2.1 của commit trước; chạy `may` cho đúng số của bản 2.3.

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

**Bản 2.3b, chấm nguyên lượt (19/11, V15 Phúc chốt).** Cùng luật với bảng trên, nhưng điểm màn lấy trọn lượt có tổng điểm cao nhất (`chấm lại = luot`).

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

**Bản 2.4 (19/11): bốn mức sức khoẻ (Phúc chốt).** Khoẻ mạnh 85–100 +10% thời gian màn, Bình thường 70–84 0%, Mệt 35–69 −10%, Kiệt sức 0–34 −25%; α = 0,15; chấm nguyên lượt; màn hình chuẩn bị. Đối số mới `mức = bon`. Kiểm hồi quy: với `mức = ba`, output khớp từng ký tự bản 2.2 (`chung tuyen khong co co 1`) và bản 2.3b (`… may_an 0.15 lech luot`). Mục tiêu hồi sức của các kiểu chơi giữ như cũ (cân bằng 70, tiêu hết 75), tức kiểu cân bằng chỉ hồi tới Bình thường.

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

**Bản 2.5 (19/11): lương đã kiểm, số mũ 0,7 (Phúc chốt).** Cấu hình như bản 2.4, đổi đối số lương thành `nen` (đọc cột `xu_ban25`). Kiểm hồi quy: với lương `tuyen`, output khớp từng ký tự bản 2.2 (`chung tuyen khong co co 1`) và bản 2.4. Bảy nghề mẫu không có nghề nào trong phiên viên chức, nên quyết định viên chức (B2.12 mục 5) không đổi số ở đây.

```
python -X utf8 -I "research/research_notes/Kinh tế và sức khoẻ/mo_phong_can_bang.py" chung nen bac khong co 1 may_an 0.15 lech luot bon
```

**Kiểu cân bằng, bản 2.4 → 2.5: xu kiếm cả nghề · xu còn cuối nghề · cấp mua căn hộ (tỉ lệ lượt mua)**

| Nghề       | Yếu                 | Trung bình                                               | Giỏi                                                |
| ---------- | ------------------- | -------------------------------------------------------- | --------------------------------------------------- |
| Trồng trọt | 190 → 264 · 17 → 15 | 1.195 → 1.529 · 157 → 370 · không mua                    | 1.196 → 1.528 · 96 → 312 · không mua                |
| Nhà hàng   | 234 → 274 · 8 → 9   | 1.933 → 2.133 · 138 → 99 · không mua                     | 1.932 → 2.132 · 112 → 157 · không mua               |
| Điều dưỡng | 326 → 121 · 13 → 9  | 2.735 → 2.289 · 186 → 188 · không mua                    | 2.725 → 2.281 · 165 → 170 · không mua               |
| Bác sĩ     | 528 → 121 · 10 → 8  | 6.040 → 3.966 · 1.289 → 219 · cấp 5 (100%) → cấp 7 (83%) | 6.021 → 3.954 · 1.512 → 166 · cấp 5 → cấp 7 (98%)   |
| Back-end   | 602 → 191 · 31 → 32 | 7.472 → 4.824 · 2.465 → 438 · cấp 5 → cấp 7 (100%)       | 7.469 → 4.823 · 2.822 → 295 · cấp 5 → cấp 7 (100%)  |
| Bán dẫn    | 283 → 267 · 8 → 6   | 3.822 → 2.944 · 243 → 544 · cấp 5 (80%) → không mua      | 3.817 → 2.939 · 267 → 178 · cấp 5 (95%) → không mua |
| Hộ sinh    | 165 → 121 · 8 → 6   | 2.371 → 2.139 · 343 → 289 · không mua                    | 2.364 → 2.133 · 368 → 285 · không mua               |

**Đọc kết quả bản 2.5:**

1. **Chênh lệch xu giữa các nghề giảm một nửa:** người trung bình cân bằng, nghề kiếm nhiều nhất gấp 6,3 lần nghề ít nhất ở bản 2.4 (Back-end 7.472 so với trồng trọt 1.195), còn 3,2 lần (4.824 so với 1.529).
2. **% quỹ, số lần chơi lại và kẹt không đổi** (chênh tối đa 1 điểm %), vì xu chỉ đổi lượng buff mua được.
3. **Xu dư của nghề lương cao giảm mạnh (V21):** Back-end còn 438 xu cuối nghề (bản 2.4: 2.465), bác sĩ 219 (1.289). Nghề lương cao vẫn mua được căn hộ, nhưng ở cấp 7 thay vì cấp 5. Nghề lương thấp mua sớm hơn: trồng trọt mua phòng riêng ở cấp 4 thay vì cấp 5, có lượt mua được xe máy.
4. **Người yếu ở nghề có cấp đào tạo kiếm ít hơn hẳn** (bác sĩ 528 → 121, Back-end 602 → 191), vì họ kẹt ở cấp đào tạo, mà lương cấp này nay là trợ cấp thật (1 triệu, 4,3 triệu). Người yếu vẫn kẹt 100% như bản 2.4.
5. Thưởng Tết không xuất hiện ở tuần bắt đầu 1 (nghề xong trước tuần 42), như bản 2.2.

### B2.9 · Quyết định cần sửa thêm (chưa ghi vào `02-quyet-dinh.md`, trừ các dòng có mũi tên tới D mới)

19/11 đã ghi vào `02`: D-138 (cách B), D-139 (cỗ máy thời gian và màn hình chuẩn bị), D-140 (bỏ lưới đỡ), D-141 (hai sổ điểm), D-142 (mức thân NPC, B2.6).

| ID                                              | Sửa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-110 → **D-146** (ghi 19/11)                   | Sức khoẻ **ba mức** hiện bằng thanh: Khoẻ +10% · Mệt −10% · Kiệt sức −25% ngân sách điểm; tiêu và hồi theo buổi. 19/11: bốn mức, thêm Bình thường 0%                                                                                                                                                                                                                                                                                                                                                                                                                 |
| D-113                                           | Chòm sao cộng thẳng, không còn trần chung; vẫn không vượt trần màn                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| D-114 → **D-138** (ghi 19/11)                   | Ngoại lệ "buff mua được": **mỗi màn tối đa một vật phẩm mỗi bậc (nhẹ, vừa, mạnh) cộng lá Vận may, mỗi món một nhóm (cách B, Phúc chốt 18/11), không trần chung**; thử lại cùng ngày mất buff; hồi tưởng không có buff. **Bỏ lưới đỡ** (Phúc chốt 18/11)                                                                                                                                                                                                                                                                                                              |
| D-137 (phần tuần ở lại) → **D-139** (ghi 19/11) | **Chơi lại = cỗ máy thời gian (Phúc chốt 18/11):** mỗi màn luôn qua; hết tuần chưa đủ điểm thì chơi lại màn của cấp, lịch đứng yên, không lương, không ô rảnh; mỗi lượt khôi phục sức khoẻ, ngày giờ, tình huống lúc chơi lần đầu, không hao sức, không tốn xu; xu chơi lại không được nhận thêm (đề xuất); buff mua lại bằng ví hiện tại; đủ điểm thì sang thứ Hai kế tiếp. Thay luật "chưa đủ điểm thì tuần sau vẫn ở cấp đó". Trước mỗi lượt có màn hình chuẩn bị: hiện sức khoẻ lúc chơi lần đầu, mua đồ hồi sức và buff bằng ví hiện tại (Phúc chốt 19/11, V14) |
| D-111, D-105 → **D-141** (ghi 19/11)            | **Hai sổ điểm tách đôi (Phúc chốt 18/11):** điểm có buff cho biểu đồ 7 góc, điều kiện mở cấp, ô "bạn làm tốt" của gợi ý nghề (D-111); điểm gốc cao nhất qua các lượt, độc lập với sổ có buff, cho nhận xét cuối game, điểm mạnh, điểm cần luyện, hướng dẫn cải thiện (D-105)                                                                                                                                                                                                                                                                                         |
| D-17                                            | Giữ miễn phí, không quy đổi xu ra tiền thật. Bỏ "món tiến độ tính giá theo xu của nghề"; thay bằng **giá chung** và **lưới đỡ**, để mở cấp không bị khoá vì tiền dù chậm hơn                                                                                                                                                                                                                                                                                                                                                                                         |
| D-119                                           | Nhiệm vụ phụ **chiếm một ô** (buổi tối hay ngày nghỉ), **tốn sức khoẻ**, cho điểm soft skill cố định (tối đa 4 mỗi cấp, trong quỹ 10%) và điểm thân; cảnh thêm theo món đời sống; số màn tối đa bằng số ngày làm của nơi làm (bản 2.1)                                                                                                                                                                                                                                                                                                                               |
| D-127                                           | Thêm: OT "ở lại làm nốt" chỉ ở màn có hạn chót trùng giờ tan ca; ca tối 1 điểm = 2 lần (lần 1), 4 lần (lần 2) số phút ban ngày                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| K2, K6                                          | Xu tỉ lệ thẳng với lương, sàn 30, không trần; bỏ hai thước u và X                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| B1                                              | Năm mục tiêu cân bằng bản 2 (B2.8)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Lịch (khối 1)                                   | Đã ghi D-137 (12/11), thay phần lịch của D-150. Bản 2.1: một cấp là một tuần; lịch chạy liền qua mọi nghề, chỉ hiện ngày tháng, bắt đầu 9/4; 27 dịp (`lich_dip.csv`); hồi tưởng dịp tốn gấp đôi sức khoẻ; lương trả theo tuần                                                                                                                                                                                                                                                                                                                                        |
| Cột mốc (khối 5)                                | 17 cột mốc thành 15 thành tựu Đời sống và DP20; món vẫn bán, huy hiệu chỉ ghi nhận                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

### B2.10 · Móc seed sửa và thêm (khối 8)

| #        | Móc            | Sửa                                                                                                                                                                  |
| -------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2        | Đồng hồ        | Thêm `context.clock.ends_at_shift_end` (true thì màn có lời mời "ở lại làm nốt")                                                                                     |
| 3        | Điểm mời OT    | `ot_offers[].kind: deadline` chỉ hợp lệ khi `ends_at_shift_end`; `kind: company` đặt ở cuối màn (buổi tối) hoặc lời mời tối thứ Sáu (ngày nghỉ)                      |
| 11       | Dịp trong lịch | Thêm `context.calendar.weekday`                                                                                                                                      |
| 14 (mới) | Ô rảnh         | Code tính từ `weekend` và `schedule_type` của loại hình nơi làm; seed không ghi                                                                                      |
| 15 (mới) | Nhiệm vụ phụ   | Seed nhiệm vụ phụ khai `slot: toi\|ngay_nghi`, `health_cost`, `skill_groups[]` (1–2 nhóm), `ticket` (0 nếu miễn phí), `cutscene_variants[]` = `{requires, scene_id}` |

**Lint thêm:** màn có `ot_offers` kiểu `deadline` mà `ends_at_shift_end` là false thì báo lỗi. Nhiệm vụ phụ không có `health_cost` thì báo lỗi.

### B2.11 · Cần chốt ở bản 2

| #   | Việc                                                                          | Đề xuất                                                                                                                                                                                                                                                                                                                                                                      |
| --- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| V1  | Phép quy lương                                                                | **Phúc chốt 19/11 (bản 2.5): xu = 100 × (lương ÷ 13 triệu)^0,7, sàn 30, không trần**, dùng lương đã kiểm (B2.12 mục 5). Thay tỉ lệ thẳng của bản 2. Lệch góp ý của cô (lương như thực tế dù chênh lớn), cần báo cô (07 B35)                                                                                                                                                  |
| V2  | Lưới đỡ                                                                       | **Phúc chốt 18/11: bỏ hẳn lưới đỡ.** Luật cũ: từ lần chơi lại thứ 3 liền, một vật phẩm vừa mỗi lần                                                                                                                                                                                                                                                                           |
| V3  | Lương cấp đào tạo                                                             | **Phúc chốt 19/11, đã sửa CSV:** trợ cấp có nguồn (113 cấp); thực hành ngành y trước giấy phép 1 triệu (14 cấp, Phúc duyệt 19/11); intern IT 4,3 triệu (12 cấp); còn lại tạm 4 triệu (30 cấp); phóng viên tập sự 85% lương bậc 1 viên chức                                                                                                                                   |
| V4  | Ngưỡng và tác động các mức                                                    | **Phúc chốt 19/11: bốn mức** Khoẻ mạnh +10%, Bình thường 0%, Mệt −10%, Kiệt sức −25%. Ngưỡng 85 / 70 / 35 (Phúc chốt 19/11). Lệch góp ý "ba mức" của cô, cần báo cô                                                                                                                                                                                                          |
| V5  | Nhiệm vụ phụ hồi phục khi Kiệt sức                                            | **Phúc chốt 19/11:** +20, ngoại lệ duy nhất của D-135 (nhiệm vụ phụ luôn tốn sức)                                                                                                                                                                                                                                                                                            |
| V6  | Ngưỡng điểm thân của ba chương                                                | **Phúc chốt 19/11: 3 / 10 / 20.** Chơi lại màn không cộng thêm điểm thân                                                                                                                                                                                                                                                                                                     |
| V7  | Hồi tưởng dịp có chiếm thêm một ô rảnh của tuần đang chơi không               | Có (bản 2.1)                                                                                                                                                                                                                                                                                                                                                                 |
| V8  | Ngủ hồi +14 / +10 / +6 (tối nghỉ, nhiệm vụ phụ, OT)                           | **Phúc chốt 19/11: giữ**; thay +10 / +6 / +4 của bản 2 vì nay ngủ sau mỗi ngày                                                                                                                                                                                                                                                                                               |
| V9  | Thưởng Tết vào tuần 42                                                        | **Phúc chốt 19/11:** một tháng lương (khoảng 4,3 tuần lương)                                                                                                                                                                                                                                                                                                                 |
| V10 | Mùa sale giảm giá món đời sống                                                | Bỏ 18/11: mùa sale 11/11 không còn trong lịch dịp                                                                                                                                                                                                                                                                                                                            |
| V11 | ~~Kẹt được đo sau mấy tuần ở lại~~                                            | **Bỏ (18/11):** không còn tuần ở lại. Thay bằng phân bố số lần chơi lại để lên cấp (B2.8, bản 2.3)                                                                                                                                                                                                                                                                           |
| V12 | Tuần có lễ thì gộp màn theo số ngày làm thực                                  | Số màn của tuần = min(số màn của cấp, số ngày làm thực); dư thì gộp keyword, quỹ điểm không đổi; lương tuần giữ nguyên. Màn chơi lại giữ cách gộp của tuần đầu. Mô phỏng 18/11: kẹt không đổi (0–3%)                                                                                                                                                                         |
| V13 | Nơi làm theo ca hoặc theo lịch làm ngày lễ                                    | Mỗi ngày lễ rơi vào ngày làm, xác suất 0,5 vẫn đi làm, lương 300% (thêm 200% lương ngày), không nghỉ bù. Số 0,5 là giả định; lương 300% cộng thêm khoảng 2–5% xu cả nghề                                                                                                                                                                                                     |
| V14 | Cỗ máy thời gian khôi phục sức khoẻ lúc chơi lần đầu có khoá cả mức Mệt không | **Phúc chốt 19/11:** khôi phục nguyên trạng, nhưng trước mỗi lượt có màn hình chuẩn bị để mua đồ hồi sức và buff bằng ví hiện tại. Người yếu cân bằng kẹt 0–2% ở cả bảy nghề khi chấm từng nhóm, 95–98% khi chấm nguyên lượt (V15) (B2.8, bản 2.3b)                                                                                                                          |
| V15 | Q3 "lượt có điểm cao nhất" là cao nhất từng nhóm hay nguyên lượt              | **Phúc chốt 19/11: nguyên lượt**, giữ ngưỡng 60% mọi nhóm (D-114). Người yếu kẹt 95–98% ở cả bảy nghề (kiểu cân bằng), người trung bình 0%; Phúc chấp nhận vì người yếu phải chơi tốt hơn. Cận trên, vì mô phỏng chưa có việc người chơi tiến bộ qua các lượt (B2.8, bản 2.3b). Cùng ngày: chơi lại không nhận thêm xu, lương tuần trả một lần theo số màn                   |
| V16 | Định nghĩa lại "kẹt" và mục tiêu cân bằng 2                                   | Đề xuất: người yếu cân bằng chạm trần 40 lần ≤ 5%, tỉ lệ lần chuyển cấp cần hơn 10 lần ≤ 10%, mọi nghề; ngưỡng 10 bằng khoảng hai tuần ở lại của bản 2.2. Trần 40 lần chơi lại trong mô phỏng là số tạm                                                                                                                                                                      |
| V17 | Hệ số áp lực α                                                                | **Phúc chốt 19/11: 0,15.** Người trung bình cân bằng Mệt nhiều hơn ở điều dưỡng, bác sĩ, hộ sinh; không đổi tỉ lệ kẹt (B2.8, bản 2.3b và 2.4)                                                                                                                                                                                                                                |
| V18 | Trọng số của a                                                                | **Phúc chốt 19/11:** Time Pressure : giờ làm : lịch : sai sót : xung đột = 2:2:1:1:1; trọng số đều cho a trùng 0,96 và cùng kết luận                                                                                                                                                                                                                                         |
| V19 | Sàn độ khó seed theo hạng k                                                   | **Phúc chốt 19/11:** nghề hạng khó và rất khó (k ≥ 1,75; 78 nghề) có ít nhất 2 trong 4 biến `difficulty` ở mức "vừa" từ cấp 1; thêm lint. Lint chưa viết, chưa kiểm seed hiện có, chưa mô phỏng                                                                                                                                                                              |
| V20 | Sửa lương nghi lỗi nội suy (K3b)                                              | **Phúc chốt 19/11, đã làm:** kiểm nguồn mọi nghề có cờ (102 nghề) qua năm phiên kiểm; còn 23 nghề có cờ, đều đã ghi lý do (B2.12 mục 5)                                                                                                                                                                                                                                      |
| V21 | Xu dư của nghề lương cao tăng dưới cách B                                     | **Phúc chốt 19/11:** xử lý bằng nén lương (V1), chưa thêm chỗ tiêu. Bản 2.5: Back-end cân bằng còn 438 xu cuối nghề (bản 2.4: 2.465), bác sĩ 219 (1.289)                                                                                                                                                                                                                     |
| V22 | Lá Vận may: mở khi nào, có giữ giá 150 xu không                               | Cần NPC Bánh Xe Số Phận (X) đã thân, mở bằng phí xem bài đầu (B2.6). Mô phỏng giả định dùng được từ cấp 3 cho cày OT và tiêu hết; xu buff tăng 3–47% (nhiều nhất Back-end cày OT), % quỹ tăng tối đa 2 điểm                                                                                                                                                                  |
| V23 | Năng lực của 22 lá NPC                                                        | **Để bàn sau** (Phúc 19/11: chốt trải nghiệm chính trước, vài tuần sau bàn lại năng lực của mọi NPC). Đã ghi hai chỗ cần xem: (1) lá II "bậc vừa kéo dài thêm 1 màn" phải khớp luật mất buff mỗi lượt của cỗ máy thời gian; đề xuất chỉ áp vào lượt đầu của màn kế. (2) lá VI "nhiệm vụ phụ ngày nghỉ không trừ sức khoẻ" trái D-135; đề xuất tốn nửa sức khoẻ, không tốn xu |
| V24 | Cờ phản tác dụng của judge có ghi thêm nhắm vào ai không                      | **Phúc chốt 19/11: không cần.** Màn có cờ phản tác dụng thì mọi NPC cùng màn không được +1; judge panel không phải đổi                                                                                                                                                                                                                                                       |

### B2.12 · Tiền và cái giá của nghề (nghiên cứu 18/11)

**Câu hỏi.** Xu tỉ lệ thẳng với lương (góp ý 9 của cô). Nghề lương cao ngoài đời thường đòi cái giá gì, và JobQuest nên đưa cái giá đó vào đâu? **Ràng buộc:** không hạ hay nâng độ khó chấm theo lương, vì làm vậy nói sai về nghề (điều dưỡng khó hơn Back-end mà lương thấp hơn). Độ khó của nghề giữ ở k, tính từ O\*NET, không dính vào lương.

Việc làm: đo lại tương quan lương–k; tính chỉ số áp lực a của từng nghề từ O\*NET; đề xuất hai cơ chế. Script `ap_luc_nghe.py` và bảng `ap_luc_nghe.csv` ở `research/research_notes/Kinh tế và sức khoẻ/`. **Không sửa số nào trong `luong_quy_xu.csv`.** Mọi đề xuất dưới đây chờ nhóm duyệt. **19/11:** Phúc chốt α, trọng số a và sàn độ khó (V17–V19); số lương đã kiểm và sửa ở mục 5. Số ở mục 1 tính trên lương chưa kiểm.

#### 1. Lương và độ khó k

217 nghề có lương (4 nghề chưa có lương bị bỏ). Lương của một nghề là trung vị các cấp không phải cấp đào tạo (cột `cap_dao_tao` = 0).

| Phép đo                                                       | Giá trị             |
| ------------------------------------------------------------- | ------------------- |
| Tương quan hạng (Spearman) k – lương trung vị                 | **0,54**            |
| Spearman k – lương cấp đầu không phải đào tạo                 | 0,43                |
| Pearson k – log lương                                         | 0,46                |
| Spearman k – lương, bỏ 18 nghề nghi lỗi nội suy (`hi/lo` ≥ 4) | 0,57 (cấp đầu 0,44) |

| Hạng k          | Số nghề | a trung bình | Lương trung vị (triệu/tháng) |
| --------------- | ------- | ------------ | ---------------------------- |
| Dễ (k < 1,4)    | 64      | 0,42         | 11,5                         |
| Vừa (1,4–1,75)  | 78      | 0,54         | 14,1                         |
| Khó (1,75–1,9)  | 45      | 0,53         | 16,4                         |
| Rất khó (≥ 1,9) | 30      | 0,53         | 17,9                         |

k và lương cùng chiều nhưng chỉ ở mức vừa. **Phần lớn độ lệch là thật của thị trường, không phải lỗi dữ liệu:** bỏ 18 nghề nghi lỗi chỉ nâng tương quan từ 0,54 lên 0,57.

**Các nghề lệch nhiều nhất và nguyên nhân** (lệch = hạng phần trăm của lương trừ hạng phần trăm của k; `a` là chỉ số áp lực ở mục 2):

| Nghề                                                                            | k         | a         | Lương trung vị (triệu) | Phân loại            | Lý do                                                                                                                                         |
| ------------------------------------------------------------------------------- | --------- | --------- | ---------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lương cao hơn hạng k**                                                        |           |           |                        |                      |                                                                                                                                               |
| Chăm sóc thú cưng                                                               | 1,00      | 0,27      | 28,8                   | **Nghi lỗi nội suy** | Nguồn yếu: một lời chuyên gia trên VOH (mới vào 10–15 triệu, tay nghề cao 30–40 triệu); nội suy đều gán 40 triệu cho cấp 5 "quản lý cửa hàng" |
| Trang điểm                                                                      | 1,35      | 0,66      | 33,2                   | **Nghi lỗi nội suy** | Nguồn có khung từng bậc (tiệm 8–15, quầy hãng 10–18, phim 12–25, có tên tuổi 30–50 triệu); nội suy đều đẩy cấp 2–4 lên 1,5–2 lần khung        |
| Tiếp viên hàng không                                                            | 1,41      | 0,70      | 55,6                   | Lệch thật một phần   | Nghề trả cao thật; nhưng nguồn là tổng thu nhập gồm phụ cấp bay (lương cứng 8–40 triệu) và nội suy lấy đầu trên của khung (80 triệu)          |
| Kỹ thuật viên bán dẫn                                                           | 1,26      | 0,53      | 21,4                   | Lệch thật            | Nguồn tốt (khảo sát Hội Vi mạch bán dẫn TP.HCM, bậc cao nhất 20–30 triệu); k theo O\*NET Mỹ thấp hơn thực tế nhà máy FDI                      |
| Ca sĩ, nhạc công                                                                | 1,25      | 0,31      | 18,6                   | **Nghi lỗi**         | "Số mô hình" của WageIndicator, thu nhập thật theo show; nguồn yếu                                                                            |
| Khai thác mỏ, dầu khí                                                           | 1,33      | 0,51      | 21,4                   | Lệch thật            | Chỉ trong Tập đoàn TKV; nghề nguy hiểm, đúng kiểu bù đắp rủi ro. Chỉ số a không thấy rủi ro thể chất                                          |
| Giao dịch viên ngân hàng                                                        | 1,35      | 0,37      | 21,8                   | Lệch cấu trúc        | Thang cấp lên tới Giám đốc phòng giao dịch (30,6 triệu), nên trung vị cao; k tính theo nghề, không theo cấp                                   |
| Tài xế xe tải                                                                   | 1,25      | 0,76      | 17,5                   | Lệch thật            | Khung nguồn 10–25 triệu theo loại xe và quãng đường; a cao                                                                                    |
| **Lương thấp hơn hạng k**                                                       |           |           |                        |                      |                                                                                                                                               |
| Nhân viên y tế cộng đồng                                                        | 1,80      | 0,32      | 7,1                    | Chưa kết luận        | Nguồn yếu (khoảng); có thể là thang công lập                                                                                                  |
| Thống kê, toán ứng dụng; hoá học, kiểm nghiệm; kỹ sư nông nghiệp; biên tập viên | 1,79–1,94 | 0,36–0,55 | 10,2–14,3              | Lệch thật            | Lương rao tuyển dụng (VietJobs) hoặc số tham khảo của bài báo; k tính trên O\*NET Mỹ, thị trường Việt trả thấp hơn                            |
| Thẩm phán; giảng viên đại học                                                   | 1,95–2,00 | 0,51–0,76 | 13,1                   | Lệch thật            | Thang lương công chức, viên chức (5,9–20,2 triệu); phụ cấp và thu nhập ngoài không tính                                                       |
| Kỹ thuật viên gây mê hồi sức; hộ sinh; điều dưỡng                               | 1,79–1,83 | 0,59–0,78 | 12,4–13,0              | Lệch thật            | Thang viên chức y tế hoặc lương rao tuyển dụng. Phù hợp với phát hiện rằng nghề chăm sóc (care) trả thấp hơn nghề tương đương                 |
| Nhân viên dịch vụ tang lễ                                                       | 1,71      | 0,57      | 7,7                    | **Nghi**             | Lương lấy trung bình của nhóm ngành (`group_average`), không phải của nghề                                                                    |

**Lỗi nội suy (K3b, cùng loại với K3 ở B2.4).** 1.215 trong 1.318 cấp có lương ước bằng nội suy đều từ mức `low` tới mức `high` của nguồn (`noi_suy_thap_cao`). Khi nguồn ghi `high` là mức hiếm (partner, giám đốc, "có tên tuổi", "tay nghề cao") và đồng thời có khung lương từng bậc theo số năm (`by_experience`), nội suy đều lấy các cấp giữa cao hơn khung vài lần. Trường hợp nặng nhất: **luật sư**, lương trung vị 152 triệu (nguồn: trợ lý 8–12, 1–3 năm 15–25, 3–7 năm 30–50, nội bộ cấp cao 40–80, partner từ 10 năm 80–200 triệu; cấp 2 hiện 40 triệu, cấp 3 72 triệu).

- Dấu hiệu dễ quét: tỉ số `high / low` ≥ 4 (P90 của 179 nghề nội suy là 4,0; trung vị 1,7). 18 nghề vượt ngưỡng; đã đối chiếu mức lương từng cấp của từng nghề với khung `by_experience` của nguồn: **6 nghề chắc chắn lệch khung** (luật sư, môi giới chứng khoán, chăm sóc thú cưng, trang điểm, nhà tâm lý học, y học cổ truyền) và 12 nghề khớp khung (lệch thật hoặc thang cấp có cả quản lý). Thêm ca sĩ, nhạc công vì nguồn yếu. Tỉ số này chỉ là dấu hiệu, không phải kiểm chứng.
- **Cách sửa có nguồn (đề xuất, chưa làm):** gán lương từng cấp theo khung `by_experience` của chính nguồn đã lưu trong `occupation_profiles.json` (trung điểm của khung theo số năm kinh nghiệm của cấp), không nội suy đều; mức "có tên tuổi", "partner" chỉ dùng cho cấp cuối. Nghề nguồn yếu thì ghi cờ `quality` và dùng sàn/trần thận trọng tới khi có nguồn thứ hai (tin tuyển dụng VietJobs).
- Nguy cơ cùng họ: 11 nghề dùng trung bình nhóm ngành (tang lễ, thợ làm tóc, thợ làm móng, người mẫu, thợ kim hoàn, vận động viên và huấn luyện viên thể thao, diễn viên múa, nhà thiết kế sản phẩm công nghiệp, thợ sửa máy công trình, kỹ thuật viên lắp đặt viễn thông, vận hành nhà máy hoá chất); 34 nghề có `quality` yếu; 36 cấp đào tạo trên 12 triệu (K3).

#### 2. Chỉ số áp lực a

a ∈ [0, 1], tính từ năm mục của O\*NET 31.0 `Work Context`, mỗi mục chuẩn hoá theo phân vị 5–95 trên 911 nghề O\*NET (giống cách tính k ở `build_point_budgets.py`), rồi lấy trung bình có trọng số. Nghề IT ánh xạ qua mã O\*NET trong `point_budgets.json`; nghề có nhiều mã lấy trung bình các mã.

| Mục                                                | ID        | Thang  | p5 – p95    | Trọng số đề xuất |
| -------------------------------------------------- | --------- | ------ | ----------- | ---------------- |
| Time Pressure (áp lực thời gian)                   | 4.C.3.d.1 | CX 1–5 | 2,96 – 4,61 | 2                |
| Duration of Typical Work Week (giờ làm trong tuần) | 4.C.3.d.8 | CT 1–3 | 1,55 – 2,83 | 2                |
| Work Schedules (lịch làm không đều)                | 4.C.3.d.4 | CT 1–3 | 1,00 – 1,80 | 1                |
| Consequence of Error (hậu quả của sai sót)         | 4.C.3.a.1 | CX 1–5 | 1,90 – 4,33 | 1                |
| Conflict Situations (tình huống xung đột)          | 4.C.1.d.1 | CX 1–5 | 2,00 – 3,92 | 1                |

**Lưu ý thang:** Duration và Work Schedules không có thang CX trong O\*NET mà có thang CT (hạng 1–3, lấy trung bình hạng). Duration: 1 dưới 40 giờ, 2 đúng 40 giờ, 3 trên 40 giờ; Work Schedules: 1 đều, 2 không đều (đổi theo thời tiết, sản xuất, hợp đồng), 3 theo mùa ([Duration](https://www.onetonline.org/find/descriptor/result/4.C.3.d.8), [Work Schedules](https://www.onetonline.org/find/descriptor/result/4.C.3.d.4)).

**Tương quan hạng (Spearman, 217 nghề):**

| Cách đặt trọng số               | a – lương | a – k    | a so với a(2:2:1:1:1) |
| ------------------------------- | --------- | -------- | --------------------- |
| Đều (1:1:1:1:1)                 | 0,09      | 0,18     | 0,96                  |
| **2:2:1:1:1 (đề xuất)**         | **0,10**  | **0,20** | 1,00                  |
| Chỉ ba mục CX                   | 0,08      | 0,13     | 0,79                  |
| Chỉ áp lực thời gian và giờ làm | 0,13      | 0,22     | 0,87                  |

| Mục                  | Với lương | Với k |
| -------------------- | --------- | ----- |
| Time Pressure        | 0,06      | 0,04  |
| Duration             | 0,21      | 0,42  |
| Work Schedules       | −0,13     | −0,20 |
| Consequence of Error | 0,10      | 0,05  |
| Conflict Situations  | 0,05      | 0,23  |

**Phát hiện chính: áp lực gần như không đi theo lương.** a – lương là 0,10 (với 217 nghề, không khác 0 có ý nghĩa thống kê), a – k là 0,20. Kết quả không đổi khi đổi trọng số (0,08–0,13 và 0,13–0,22). Chỉ giờ làm đi cùng k (0,42) và lương (0,21); lịch không đều (nghề theo mùa) đi ngược chiều lương. Nghĩa là **không thể giải thích "lương cao thì áp lực cao" bằng dữ liệu O\*NET**; cái giá của nghề lương cao nằm ở độ khó k (nghề khó, đòi học dài) hơn là ở áp lực. Vì vậy a phải đứng độc lập với lương và với k.

**Trọng số 2:2:1:1:1 (Phúc chốt 19/11, V18) và lý do.** Áp lực thời gian và giờ làm là hai mục đo thẳng khối lượng việc trong một ngày và một tuần, nên là đầu vào tự nhiên của hao sức (giờ làm dài hại sức khoẻ đã có ở `ot_suc_khoe_xem_truoc_cong_viec.md`: WHO/ILO, Pencavel 2014); ba mục còn lại là bối cảnh nên một nửa trọng số. Không chọn trọng số theo tương quan với lương, vì sẽ lặp luận (chỉnh trọng số cho tới khi áp lực "giải thích" lương). Kiểm độ nhạy: trọng số đều cho a gần như trùng (0,96) và cùng kết luận.

| Nghề                       | k    | a        | Time Pressure | Giờ  | Lịch | Sai sót | Xung đột |
| -------------------------- | ---- | -------- | ------------- | ---- | ---- | ------- | -------- |
| Nhân viên phục vụ nhà hàng | 1,03 | **0,06** | 0,00          | 0,00 | 0,11 | 0,00    | 0,34     |
| Lập trình viên Back-end    | 1,70 | **0,26** | 0,33          | 0,40 | 0,03 | 0,35    | 0,00     |
| Lao động trồng trọt        | 1,12 | **0,51** | 0,47          | 0,69 | 1,00 | 0,28    | 0,00     |
| Điều dưỡng                 | 1,79 | **0,59** | 0,62          | 0,48 | 0,16 | 0,84    | 0,95     |
| Bác sĩ                     | 2,00 | **0,67** | 1,00          | 0,43 | 0,00 | 1,00    | 0,82     |

**Giới hạn:** O\*NET là dữ liệu Mỹ (nhân viên phục vụ nhà hàng ở Mỹ làm dưới 40 giờ nên a = 0,06; ở Việt Nam thường 6 ngày một tuần, phần này đã có trong loại hình nơi làm); Work Context không thấy rủi ro thể chất (thợ mỏ, tài xế); không có số liệu Việt Nam để kiểm; `Work Schedules` chồng lấn nhỏ với lịch ca đã có trong hao tổn ngày làm (B2.2).

#### 3. Hai cơ chế đề xuất

**(a) Hao sức ngày làm nhân với (1 + α·a).** Hao tổn một ngày làm hiện là 6 + lịch ca + rủi ro thể chất + tiếp xúc khách (B2.2); thêm hệ số theo a của nghề, nên nghề áp lực cao phải tiêu thêm vào hồi sức (gym, massage, khám, nghỉ phép) hoặc chấp nhận Mệt. Không đụng vào độ khó chấm, không đụng vào xu.

- **α = 0,15 (Phúc chốt 19/11, V17).** 19/11 Phúc chốt màn hình chuẩn bị trước lượt chơi lại (V14), nên chơi lại không còn khoá mức Mệt với người chịu mua đồ hồi; mô phỏng bản 2.3b ở B2.8 cho người yếu cân bằng kẹt 0–3% ở α 0,15 khi chấm từng nhóm; chấm nguyên lượt (V15) thì 92–99%, α không đổi kết luận. Số cũ 18/11: Mô phỏng ở B2.8 (bản 2.3): α làm nghề a cao Mệt nhiều hơn ở lần chơi đầu. Người trung bình cân bằng, tỉ lệ màn bắt đầu ở mức Mệt: điều dưỡng 8% → 19% (α 0,15) → 32% (0,3), bác sĩ 6% → 19% → 30%, hộ sinh 8% → 29% → 39%; Back-end, trồng trọt và nhà hàng gần như không đổi (1–5%). Không mục tiêu nào trượt vì α nếu chơi lại ở mức Khoẻ (chạm trần 0%, cấp hơn 10 lần 4,6–12,3%).
- **Nếu khôi phục sức khoẻ nguyên trạng (Phúc chốt 18/11), α làm xấu thêm cái kẹt vốn đã có:** chạm trần của người yếu cân bằng ở bác sĩ và hộ sinh 28–51% ở α 0,15–0,3 (mốc α = 0: 22% và 25%), vì lần chơi đầu Mệt thì mọi lượt chơi lại bị −10% ngân sách. Số này không đơn điệu theo α (kiểu cân bằng đổi thói quen mua đồ hồi), nên đọc theo khoảng.
- **Giới hạn:** cái giá hiện ở thanh sức khoẻ, ít ở xu (điều dưỡng chỉ tiêu thêm khoảng 35 xu cho hồi sức trên 2.730 xu kiếm) vì giá hồi sức thấp. Nếu nhóm muốn "nghề áp lực cao phải tiêu xu", cần đổi giá hồi sức theo nghề hoặc thêm khoản chi; chưa làm.
- Tần suất OT theo a (nghề a cao ít OT hơn hay nhiều hơn) chưa xét; chưa có căn cứ.

**(b) Sàn độ khó seed theo hạng k (chỉ ghi vào tài liệu, không mô phỏng).** Nghề hạng **khó** (k 1,75–1,9, 48 nghề) và **rất khó** (k ≥ 1,9, 30 nghề), tổng 78 trong 221 nghề, có **ít nhất 2 trong 4 biến `difficulty`** (độ mơ hồ, số bên liên quan, thông tin thiếu, áp lực giờ; `Seed scenario JobQuest.md`) ở mức "vừa" ngay từ cấp 1; các cấp sau tăng dần như luật 3 của mục `difficulty`. Thêm một lint vào Lint seed. Lý do: cái giá của nghề khó là chính những màn khó, theo k, không theo lương. Điều dưỡng (k 1,79) có sàn này dù lương thấp, Back-end (k 1,70, hạng vừa) không. Chưa kiểm số màn nào của seed hiện có thoả sàn.

#### 4. Căn cứ

- **Chênh lệch bù đắp (equalizing differences).** Lý thuyết nói nghề khó chịu hơn phải trả lương cao hơn để có người làm, các điều khác như nhau ([Rosen 1986](<https://doi.org/10.1016/S1573-4463(86)01015-5>), _Handbook of Labor Economics_ tập 1, tr. 641–692). Đây là lý do chính để cân nhắc đưa cái giá của nghề lương cao vào game. **Nhưng bằng chứng thực nghiệm lẫn lộn:** Brown (1980) tìm thấy ủng hộ khá hạn chế, theo tóm tắt của [BLS 2013](https://www.bls.gov/osmr/research-papers/2013/pdf/ec130100.pdf). Dữ liệu O\*NET ở trên cũng không thấy áp lực đi theo lương (ρ = 0,10).
- **Lương và điều kiện làm việc thường đi cùng chiều.** [Maestas và cộng sự (2023)](https://doi.org/10.1257/aer.20190846), _American Economic Review_ 113(7), tr. 2007–2047: điều chỉnh lương theo điều kiện làm việc (qua mức sẵn lòng trả của người lao động) thường làm chênh lệch lương rộng thêm, không thu hẹp. Hợp với việc a – lương thấp. Chỉ đọc tóm tắt, chưa đọc toàn văn.
- **Nghề chăm sóc trả thấp hơn nghề tương đương.** [England, Budig và Folbre (2002)](https://www.ipr.northwestern.edu/our-work/working-papers/2002/ipr-wp-02-07.html), "Wages of Virtue: The Relative Pay of Care Work", _Social Problems_ 49(4), tr. 455–473: nghề chăm sóc (giáo dục, tư vấn, y tế, trông trẻ) trả thấp hơn nghề tương đương ở Mỹ. Giải thích một phần vì sao điều dưỡng, hộ sinh, tâm lý có k cao mà lương thấp. Đây là kết quả ở Mỹ, chưa kiểm ở Việt Nam. Chỉ đọc tóm tắt, chưa đọc toàn văn.

#### 5. Kiểm lương 19/11 (ý 9, Phúc duyệt)

**Yêu cầu của Phúc:** mọi số lương có nguồn và ở mức hợp lý, cả dữ liệu nghề lẫn phần quy ra xu. Kết quả là cột `luong_kiem_trieu`, `cach_kiem`, `nguon_kiem`, `xu_ban25` của `luong_quy_xu.csv`; cột cũ giữ nguyên để so.

**Cách làm.**

- `kiem_luong.py` gắn 10 loại cờ cho từng nghề (chưa có lương, nguồn yếu, trung bình nhóm ngành, nội suy lệch, cấp đào tạo trên 12 triệu, ngoại lệ, số cũ, phẳng, lên cấp mà lương giảm, lệch xa LFS). Lần đầu 102 trong 221 nghề có cờ.
- Năm phiên kiểm, mỗi phiên ghi một file `kiem_luong_<nhóm>.json` và `.md` (nguồn, ngày, câu trích, cách ra số từng cấp) trong `research/research_notes/Kinh tế và sức khoẻ/`:

| Phiên                                            | Số nghề | Sửa · giữ · chưa rõ |
| ------------------------------------------------ | ------- | ------------------- |
| IT (`it`)                                        | 22      | 20 · 0 · 2          |
| Cấp đào tạo (`dao_tao`)                          | 140     | 107 · 3 · 30        |
| Nội suy lệch và ngoại lệ (`noi_suy`)             | 20      | 15 · 4 · 1          |
| Nguồn yếu và trung bình nhóm ngành (`nguon_yeu`) | 42      | 22 · 10 · 10        |
| Nghề theo hạng viên chức (`vien_chuc`)           | 20      | 19 · 1 · 0          |

- `luong_quy_xu.py` gộp lần lượt nguồn yếu, IT, nội suy, viên chức; phiên sau đè phiên trước. Cấp đào tạo lấy riêng từ phiên `dao_tao`. "Chưa rõ" giữ số cũ, trừ cấp đã có số trong file.

**Luật gộp (Phúc chốt 19/11):**

1. **Cấp đào tạo:** trợ cấp có nguồn. Thực hành ngành y trước giấy phép (Nghị định 96/2023) 1 triệu, intern IT 4,3 triệu, còn lại tạm 4 triệu (V3). Phóng viên tập sự 85% lương bậc 1 hạng III (Nghị định 115/2020 Điều 23), 5,0 triệu.
2. **Nghề có cấp theo hạng viên chức** (nghiên cứu viên, bảo tàng, diễn viên, múa, lâm nghiệp, kiểm lâm, y tế cộng đồng, cấp cứu ngoại viện, quản lý giáo dục và y tế, HLV, phóng viên…): thu nhập = lương ngạch bậc (2,53 triệu × hệ số) + phụ cấp có văn bản 2025–2026 mà người ở cấp đó chắc chắn nhận (ưu đãi nghề, đặc thù). Không cộng thâm niên. Phụ cấp chức vụ chỉ cộng ở cấp có tên là chức vụ đó. Ví dụ: ưu đãi nghề y tế 30–80% (Nghị định 350/2026, thay Nghị định 56/2011), nghệ thuật biểu diễn 20–50% (Nghị định 261/2026). HLV viên chức lấy mức cao hơn giữa lương và tiền công tập luyện (Nghị định 349/2025). Nghiên cứu, bảo tàng, báo chí, vườn quốc gia, địa chất không có phụ cấp ưu đãi chắc chắn, nên chỉ có ngạch bậc.
3. **Y tế cộng đồng cấp 1–2** dùng lương viên chức hạng IV thay khoản hỗ trợ 1,3–1,8 triệu của y tế thôn bản (Nghị định 192/2026). Tên hai cấp đã đổi theo (19/11, `thang_cap_nhom_B.csv`): "Nhân viên y tế hạng IV mới vào ở trạm y tế xã", "Nhân viên y tế hạng IV phụ trách y tế thôn, bản".
4. **Cấp chưa có số trong nghề đã có cấp kiểm:** nằm giữa hai cấp kiểm thì nội suy thẳng (1 cấp); cao hơn cấp kiểm cao nhất thì giữ tỉ lệ cũ, neo vào cấp đó (3 cấp, nhà thiết kế sản phẩm công nghiệp cấp 5–7).
5. **Lên cấp không giảm lương:** số nguồn thấp hơn cấp trước thì lấy bằng cấp trước, ghi `+giu_thu_tu` (6 cấp: trưởng phòng Sở GD&ĐT, giám đốc Sở Y tế, HLV hạng III, biên đạo múa, trưởng ban biên tập, chủ tiệm nail). Lý do: số thấp vì rời vị trí có phụ cấp ưu đãi hoặc vì hạng thấp hơn, nhưng trong game lên cấp không nên bị trừ lương.

**Kết quả.**

| Cờ                                                    | Trước           | Sau           |
| ----------------------------------------------------- | --------------- | ------------- |
| Nghề có ít nhất một cờ                                | 102             | 23            |
| `chua_co_luong` · `nguon_yeu` · `tb_nhom_nganh`       | 4 · 34 · 11     | 0 · 4 · 3     |
| `noi_suy_lech` · `dao_tao_cao` · `phang` · `giam_cap` | 18 · 34 · 2 · 1 | 0 · 1 · 0 · 0 |
| `ngoai_le` · `nam_cu` · `lech_lfs`                    | 2 · 1 · 19      | 5 · 1 · 15    |

- **Hai chiều sửa ngược nhau.** Lao động chân tay, kỹ thuật, dịch vụ đang dùng trung bình nhóm nghề đều tăng khi so với tin tuyển 2025–2026 (chăn nuôi, lâm nghiệp, ngư dân, viễn thông, thợ sửa máy +35% đến +186%). Nghề theo hạng viên chức đang dùng số mô hình hay số thị trường thì giảm khi theo thang nhà nước. Luật sư giảm mạnh nhất (trung vị 152 → 60 triệu), vì nội suy cũ lấy mức partner cho các cấp giữa.
- **Cờ còn lại đều có lý do:**
  - `lech_lfs` (15) là nghề lương cao có nguồn (IT, phi công, luật sư, tiếp viên, thuyền viên). LFS là bình quân cả nhóm nghề cấp 1, nên lệch là đúng.
  - `nguon_yeu` (4) và `tb_nhom_nganh` (3): phiên kiểm không tìm được nguồn tốt hơn.
  - `ngoai_le` (5) gồm luật sư 140, phi công 468, môi giới chứng khoán 115, trưởng phòng kỹ thuật IT 101 triệu ở cấp cuối, và VĐV năng khiếu 2,9 triệu (được bao ăn ở).
  - `dao_tao_cao` (1): KTV bảo dưỡng máy bay cấp đào tạo 17,5 triệu, có nguồn.
- **Phi công cấp 3 (cơ phó nhiều năm) là ước lượng:** 0,6 × cơ trưởng, tỉ lệ cơ phó/cơ trưởng trong tin tuyển của Vietravel 2025 và Bamboo 2022.

**Vào dữ liệu nghề (19/11).** `luong_quy_xu.py` ghi thêm `occupation-data/datasets/vn/salary_by_level.json` (221 nghề, 1.318 cấp, mỗi cấp có số, cách ra số và nguồn của nghề). `build_occupation_profiles.py` đọc file này vào `pay.by_level` của mọi hồ sơ nghề; 4 nghề IT trước chưa có lương (UI/UX, DevOps, Cloud, Mạng) nay có `pay` chỉ gồm số theo cấp. Khuôn ở `occupation-data/JSON_SCHEMA.md` mục 13.

**Đã đối chiếu lại (19/11):**

- Toàn văn Nghị định 350/2026 trên LuatVietnam: sáu mức 80–30%; trạm y tế xã 70% ở khu vực thường, 80% ở biên giới, hải đảo, xã khó khăn; hồi sức cấp cứu (gồm cấp cứu) 80%; viên chức không trực tiếp làm chuyên môn 30%. Mức đã dùng khớp, theo luật lấy mức thấp nhất chắc chắn nhận.
- Câu trích CafeBiz (14/2/2025) của môi giới chứng khoán: đúng nguyên văn, lương cố định 22 triệu ở nơi làm mới. Đây là lời kể của một người, không phải số thống kê.

**Giới hạn:**

- `salary_by_band` của 9 nghề IT trong `game-data.json` (số app web đang hiện) đã đồng bộ ngày 20/11: `docs/data/build.mjs` đọc `occupation-data/datasets/vn/salary_by_level.json` thay cho `final_22_roles.json`. Ví dụ Back-end L1 từ 6,9 xuống 4,3 triệu; Engineering Manager có thêm L9 (101,2 triệu) mà số cũ không có.
- Hạng viên chức của từng cấp và số năm lên hạng một phần là suy luận. Nhà nghiên cứu y sinh, dịch tễ lấy ưu đãi 30% là ước lượng; người làm chuyên môn ở viện y tế dự phòng được 70%.
- 26 ngày tập trung mỗi tháng khi tính tiền công VĐV là giả định.

## Bức tranh chung

> Bảng dưới là bản 1 (4/11). Những dòng đã đổi ở bản 2: khối 1 (B2.1, B2.4), khối 2 (B2.4), khối 3 (B2.2, B2.3), khối 4 (B2.5, B2.6), khối 5 (B2.7), khối 6 (B2.8).

Câu đó là: _"Nghề nào cũng có lương và có giá phải trả. Bạn chọn tiêu sức và tiêu tiền vào đâu."_

| Khối                             | Một dòng                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Tiền và lịch**              | Xu mỗi màn = 100 × √(lương cấp ÷ 13 triệu), sàn 60, trần 250. Một màn là một ngày làm việc; giữa hai màn là vài tuần nghỉ. Giá theo hai thước: **u** (xu một màn của nghề đang chơi) cho món tiến độ, **X** (xu chuẩn của band) cho món đời sống                                                                                         |
| **2. Cửa hàng**                  | Sáu nhóm (đã chốt) cộng nhóm phụ là lá bài của NPC Bánh Xe Số Phận. Buff vật phẩm ba bậc +10 / +20 / +30%; trần chung +50% gồm chòm sao, cột mốc, vật phẩm; điểm không vượt trần màn                                                                                                                                                     |
| **3. Sức khoẻ và OT**            | Thang 0–100, bốn mức; chỉ đổi lượt và lời dẫn. OT hai lần mỗi màn (+2 lượt −12, +1 lượt −18; tổng 4 giờ, đúng trần trong ngày của Điều 107). OT ba màn liền thì hồi chậm lại; dễ sinh thói quen nghề hai mặt                                                                                                                             |
| **4. NPC tarot và nhiệm vụ phụ** | 6 lá mở sẵn; danh thiếp đưa lá mới vào bộ bài; quà đúng gu, sinh nhật NPC; cốt truyện riêng mở theo ngưỡng thân, quà chỉ làm nhanh hơn                                                                                                                                                                                                   |
| **5. Cột mốc, lịch, sự kiện**    | 17 cột mốc (đã chốt), mỗi mốc một cảnh và một buff nhỏ; nhánh thay thế thưởng ngang; dịp trong năm có lời mời riêng; mọi cột mốc trả một lần, không có chi cố định                                                                                                                                                                       |
| **6. Cân bằng**                  | Cùng mức chơi, bốn kiểu chênh nhau không quá 2 điểm % quỹ; người chơi cân bằng kẹt 1–2% ở mọi nghề; cày OT tệ nhất; người chơi trung bình chơi cân bằng có đủ 7 trên 7 buff vĩnh viễn ở mọi nghề; căn hộ: Back-end cấp 4–6, Điều dưỡng cấp 7 nếu tiết kiệm, nghề lương thấp nhờ bố mẹ góp hoặc ở nghề sau. Năm mục tiêu cân bằng đều đạt |
| **7. Quyết định cũ đề xuất sửa** | D-110, D-114, D-111, D-105, D-113, D-119; giữ D-17, D-86, D-27                                                                                                                                                                                                                                                                           |
| **8. Móc cho seed màn**          | 13 móc: hao tổn sức khoẻ, đồng hồ có dự phòng, điểm mời OT, mục chưa kịp làm, vai NPC, nhiệm vụ phụ, luật hôm nay, dữ kiện cho mini note, dịp trong lịch…                                                                                                                                                                                |

---

## Khối 1 · Tiền và lịch

> **Bản 2 thay:** phép quy lương (tỉ lệ thẳng, sàn 30), hai thước u và X (bỏ; giá chung), lịch (bản 2.1: một cấp là một tuần, lịch chạy liền, chỉ hiện ngày tháng). Xem B2.1, B2.4. Phần "Không có", chơi lại, cách hiện lương bằng đồng giữ nguyên.

### Đề xuất

| Phần                   | Đề xuất                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tên**                | **Xu** (tạm, K1). Chỉ có trong game, kiếm bằng việc chơi; không bán, không quy đổi ra tiền thật hay quà thật (D-17)                                                                                                                                                                                                                                      |
| **Kiếm từ đâu**        | (1) Xong một màn chính: **xu của cấp**. (2) OT ở công ty có trả. (3) Thưởng của công ty theo lịch: lương tháng 13, thưởng Tết, thưởng dự án, mức theo loại hình công ty. (4) Lá "Tiền công" của NPC Bánh Xe Số Phận. (5) Sổ tiết kiệm: +3% thu nhập. Không kiếm được bằng đăng nhập hằng ngày hay xem quảng cáo                                          |
| **Theo lương thế nào** | **Xu mỗi màn = 100 × √(lương tháng của cấp ÷ 13 triệu)**, làm tròn, sàn 60, trần 250. 13 triệu là trung vị lương của 217 nghề có số                                                                                                                                                                                                                      |
| **Chơi lại**           | Lần đầu xong màn 100%, lần hai 50%, từ lần ba 25%. Kết quả điểm theo D-119                                                                                                                                                                                                                                                                               |
| **Lịch** (đã chốt)     | Mỗi màn chính = một ngày làm việc. Giữa hai màn lịch nhảy vài tuần. Một cấp dài gần bằng thời gian thật: thực tập vài tháng, từ junior trở lên khoảng một năm. Khoảng nghỉ có **2 suất hoạt động** (nhiệm vụ phụ, nghỉ, cảnh cột mốc)                                                                                                                    |
| **Hai thước giá**      | **u** = xu một màn của nghề và cấp đang chơi (60–250). **X** = xu chuẩn của band, là trung vị xu của mọi nghề ở band đó: L1 84 · L2 92 · L3 98 · L4 103 · L5 107 · L6 114 · L7 124 · L8 131 · L9 149. Món **tiến độ** (buff, hồi sức khoẻ, vé nhiệm vụ phụ, quà NPC) tính theo u; món **đời sống** (cột mốc, decor) tính theo X. Cả hai tự tăng theo cấp |
| **Hiện thế nào**       | Màn chọn cấp và màn tổng kết luôn hiện **lương tham khảo bằng đồng**, kèm nguồn và năm số liệu, cạnh số xu. Xu hiện sau màn như "lương kỳ này", không hứa trước "làm X được Y xu". Ngày lương có thư báo, cửa hàng giảm giá (đã chốt)                                                                                                                    |
| **Không có**           | Chi cố định (tiền phòng, trả góp, báo hiếu hằng tháng; đã chốt bỏ cho đỡ phức tạp), bảng xếp hạng tài sản, chuyển xu giữa người chơi, xu mua mở cấp hay gợi ý nghề, phạt trừ xu (email "luật hôm nay" chỉ mang thông tin, đã chốt)                                                                                                                       |

### Chi tiết: quy lương ra xu

Lương mỗi cấp ước từ trường `pay` của `occupation_profiles.json`:

- **Nghề IT có số theo năm kinh nghiệm của ITviec:** lấy mức gần nhất với số năm của cấp.
- **Nghề khác:** nội suy đều từ mức thấp (P25 hoặc low) ở cấp đầu tới mức cao (P75 hoặc high) ở cấp cuối. Đây là ước lượng thô (K3).

| Phép quy                                    | Thấp nhất | P5     | Trung vị | P95     | Cao nhất | Cao nhất ÷ thấp nhất | P95 ÷ P5 |
| ------------------------------------------- | --------- | ------ | -------- | ------- | -------- | -------------------- | -------- |
| Tuyến tính (100 × lương ÷ 13 triệu)         | 31        | 52     | 105      | 356     | 3.600    | 117                  | 6,8      |
| **Căn bậc hai, sàn 60, trần 250 (đề xuất)** | **60**    | **72** | **103**  | **189** | **250**  | **4,2**              | **2,6**  |
| Sàn 60 + 40 × căn bậc hai                   | 82        | 89     | 101      | 134     | 300      | 3,7                  | 1,5      |

Bảng tính trên 1.294 cấp có lương. 24 cấp của 4 nghề IT chưa có lương: UI/UX, DevOps, Cloud, Mạng.

- **Tuyến tính** làm Phi công (lương tham khảo 208–468 triệu) gấp 117 lần nghề thấp nhất, trong khi màn của hai nghề dài như nhau.
- **Căn bậc hai** giữ thứ tự và giữ cảm giác "nghề này lương cao hơn hẳn": khoảng giữa 90% vẫn chênh 2,6 lần. 7 cấp chạm sàn, 15 cấp chạm trần.
- **Sàn cố định cộng phần nén** làm khác biệt gần như biến mất (1,5 lần).

| Nghề                       | Xu mỗi màn từ cấp đầu tới cấp cuối | Lương tham khảo (triệu/tháng) | Xu cả nghề (mô phỏng, khối 6) |
| -------------------------- | ---------------------------------- | ----------------------------- | ----------------------------- |
| Lao động trồng trọt        | 60 → 73                            | 4,3 → 7,0                     | khoảng 1.900                  |
| Nhân viên phục vụ nhà hàng | 76 → 92                            | 7,5 → 11,0                    | khoảng 2.500                  |
| Điều dưỡng                 | 90 → 107                           | 10,5 → 14,8                   | khoảng 3.100                  |
| Lập trình viên Back-end    | 121 → 206                          | 18,9 → 54,9                   | khoảng 5.100                  |
| Phi công                   | 250 (chạm trần)                    | 208 → 468                     |                               |

Bảng đủ 1.318 cấp ở `luong_quy_xu.csv`.

### Chi tiết: vì sao hai thước giá

Phúc đề nghị tính giá theo số xu một màn trả để giá tự tăng theo cấp. Mô phỏng (khối 6) cho thấy:

- **Món tiến độ tính theo X của band:** nghề lương cao mua buff nhiều hơn. Người chơi yếu chơi cân bằng kẹt ở 4% lượt chơi ở nghề trồng trọt so với 1% ở Back-end. Như vậy tiền đổi được một phần khả năng qua cấp, trái D-17 (mở cấp theo năng lực, không theo tiền).
- **Món tiến độ tính theo u của chính nghề đó:** tỉ lệ kẹt là 1–2% ở cả bốn nghề. Một lá buff vừa luôn bằng nửa lương một màn, ở nghề nào cũng thế.

Món đời sống thì tính theo X: phòng riêng, xe máy, căn hộ có giá như nhau với mọi nghề cùng band, nên nghề lương cao mua được sớm hơn. **Chênh lệch lương hiện ra ở mức sống, không ở chỗ ai qua cấp được.**

### Chi tiết: thưởng và OT ra xu

| Loại trả OT của công ty (`overtime_pay`) | Mỗi lần nhận OT trong màn             | Lời dẫn                                              |
| ---------------------------------------- | ------------------------------------- | ---------------------------------------------------- |
| `tra_them` (trả theo giờ)                | +15% xu của màn                       | _"Tối nay tính 150% lương giờ."_                     |
| `theo_san_pham`                          | +10% xu của màn                       | _"Làm thêm được thêm sản phẩm, tính theo sản phẩm."_ |
| `phu_cap_co_dinh`                        | 0; phụ cấp cố định đã nằm trong lương | _"Phụ cấp trực cố định, làm thêm không tính thêm."_  |
| `luong_tron_goi`, `ap_luc_khong_luong`   | 0                                     | _"Lương trọn gói, giờ thêm không tính tiền."_        |
| `nghi_bu`                                | 0 xu, khoảng nghỉ sau +10 sức khoẻ    | _"Được nghỉ bù nửa buổi."_                           |

Thưởng công ty là sự kiện ở màn tổng kết hoặc thư trong lịch, mức theo loại hình công ty (doanh nghiệp lớn có lương tháng 13, startup có thể không). Mô phỏng tính gộp 0,5 u mỗi năm.

### Mượn từ game

| #   | Mẫu                         | Game và mức kiểm chứng                                                                                                                                                                              | Mượn gì                                                                 | Tránh gì                                                                                    |
| --- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 1   | Lương theo nghề và cấp      | The Sims 4: bảng lương theo cấp, nghề cao gấp nhiều lần nghề thấp ([Sims Community, wiki người hâm mộ](https://simscommunity.info/2023/01/13/highest-paid-careers-in-the-sims-4/))                  | Lương khác nhau thật giữa nghề                                          | Chênh không nén: ở JobQuest tiền mua được buff, nên chênh lương phải nén trước khi thành xu |
| 2   | Giá tính theo ca làm        | Persona 5 Royal: một ca cửa hàng tiện lợi ¥3.500, một lá bài của Chihaya ¥5.000 ([RPG Site, hướng dẫn](https://www.rpgsite.net/feature/5481-persona-5-royal-jobs-guide-part-time-job-list-unlocks)) | Món buff ≈ một màn lương (thước u)                                      |                                                                                             |
| 3   | Kinh tế căng, nguồn có trần | Daniel Cook, "Value chains" ([Lostgarden, toàn văn](https://lostgarden.com/2021/12/12/value-chains/)): nơi tiêu nhỉnh hơn nguồn vào; nguồn cày được phải có trần                                    | Chơi lại giảm xu; chỗ tiêu lặp lại (ăn, buff) và chỗ tiêu lớn (cột mốc) | Tiền dồn đống: 10 vàng mỗi ngày thành 7.300 sau hai năm                                     |

### Chỗ căng

| Chỗ căng                                    | Bằng chứng                                                                                                                                                                                                                                                     | Cách xử lý                                                                                                                                                                                                                           |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Nghề lương thấp thành "chơi khổ"**        | Spent (giả lập nghèo đói) cố ý khó thắng để tạo đồng cảm ([Next Avenue, thứ cấp](https://www.nextavenue.org/what-online-poverty-game-can-teach-you/)); JobQuest là công cụ khám phá (D-86), không phải trò chơi về nghèo                                       | Món tiến độ theo u; sàn 60 xu; không có chi cố định; hồi sức khoẻ cơ bản miễn phí; mở cấp không cần xu                                                                                                                               |
| **Nén lương thì kém trung thực**            | Mục tiêu của D-02, BR-07 là cho thấy nghề thật                                                                                                                                                                                                                 | Trung thực nằm ở **lương bằng đồng luôn hiện**, ở chuyện OT có lương hay không, ở mức sống khác nhau (cột mốc theo X) và ở đánh giá nghề theo lương của D-27. Xu là luật chơi, ghi rõ _"xu đã nén chênh lệch để mọi nghề chơi được"_ |
| **Phần thưởng bên ngoài làm giảm hứng thú** | Phần thưởng hữu hình hứa trước làm giảm động lực tự thân; thưởng theo mức hoàn thành d = −0,36, theo kết quả d = −0,28 ([Deci, Koestner và Ryan 1999, tóm tắt](https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf)) | Xu hiện sau màn như lương, không hứa trước; không bảng xếp hạng; điểm soft skill vẫn là thứ chính hiện ra sau màn                                                                                                                    |
| **Lương cấp ước thô**                       | Nội suy thấp–cao không phản ánh bậc lương thật; IT cấp thực tập ước 50% trung vị (Back-end L1 ra 18,9 triệu, cao hơn lương thực tập thật)                                                                                                                      | Ghi "tham khảo"; sửa dần khi có số theo cấp (K3)                                                                                                                                                                                     |

### Cần chốt

| #   | Việc                                  | Đề xuất                                                                                           |
| --- | ------------------------------------- | ------------------------------------------------------------------------------------------------- |
| K1  | Tên đơn vị tiền                       | "Xu"                                                                                              |
| K2  | Cách nén                              | Căn bậc hai, sàn 60, trần 250 **(đã chốt 4/11)**                                                  |
| K3  | Lương theo cấp                        | Giữ nội suy tạm; cấp thực tập dùng số riêng khi có; 4 nghề IT thiếu lương tạm lấy trung bình nhóm |
| K4  | Có hiện lương bằng đồng cạnh xu không | Có, luôn kèm nguồn và năm                                                                         |
| K5  | Tỉ lệ chơi lại                        | 100 / 50 / 25%                                                                                    |
| K6  | **Hai thước giá**                     | Món tiến độ theo u, món đời sống theo X **(đã chốt 4/11)**                                        |

---

## Khối 2 · Cửa hàng

> **Bản 2 thay:** luật 1 (một ô) và luật 3 (trần chung +50%); mọi giá theo u hay X đổi sang bảng giá xu chung; thêm lưới đỡ (**bỏ ngày 18/11**). Xem B2.4. Sáu nhóm, luật chung và danh sách "Không bán" giữ nguyên; nhóm 4 nay gọi là món đời sống.
>
> **Bản 2.3 (18/11), Phúc chốt:** cách B thay luật "mỗi nhóm một món" (mỗi màn tối đa một món nhẹ, một vừa, một mạnh và lá Vận may, mỗi món một nhóm); thử lại cùng ngày mất buff; chơi lại theo cỗ máy thời gian, buff mua lại bằng ví hiện tại; điểm màn theo lượt cao nhất; hồi tưởng không có buff; **bỏ lưới đỡ**; hai sổ điểm tách đôi (sổ có buff cho biểu đồ, mở cấp, ô "bạn làm tốt" của gợi ý nghề; sổ gốc cho nhận xét cuối game, điểm mạnh, điểm cần luyện). Đầy đủ ở B2.4. "Chỗ căng" dưới về gợi ý nghề dùng điểm gốc đã đổi theo Q6.

### Đề xuất

**Luật chung (đã chốt):**

- Mọi thứ trong cửa hàng nằm ngoài phần chấm; judge không biết người chơi có món gì.
- Không món nào khoá thông tin nghề hay màn chính.
- Chỉ dùng xu trong game, không tiền thật.
- Cảnh đời sống không chứa việc, không chấm soft skill.
- Không nội dung nào mất vĩnh viễn.

| Nhóm                                | Gồm                                                                                                                                                                                                                                                                                                                           | Chạm điểm soft skill?                                                                      |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **1. Vật phẩm buff**                | 7 nhóm soft skill × 3 bậc, dùng một màn (bảng dưới)                                                                                                                                                                                                                                                                           | Có, theo luật buff và trần chung                                                           |
| **2. Vé nhiệm vụ phụ đặc biệt**     | Xem phim suất khuya, karaoke cả phòng, concert (mở cảnh của NPC mê nhạc), lớp nấu ăn cuối tuần, chợ hoa Tết (chỉ bán dịp Tết)                                                                                                                                                                                                 | Không chấm; xong nhiệm vụ phụ thì cộng một lượng thưởng cố định từ quỹ 10% của cấp (D-119) |
| **3. Thân mật và mở khoá nhân vật** | Cà phê sữa đá (ai cũng nhận), quà đúng gu theo danh sách thích và ghét trong hồ sơ lá (mở cảnh riêng), quà sinh nhật NPC theo lịch, **danh thiếp** (đưa một lá tarot mới vào bộ bài để bốc ở công ty sau; lá hiếm giá cao)                                                                                                    | Không trực tiếp                                                                            |
| **4. Cột mốc cuộc sống**            | 17 mốc (khối 5)                                                                                                                                                                                                                                                                                                               | Buff vĩnh viễn +5% một nhóm, trong trần chung                                              |
| **5. Buff sức khoẻ**                | Tô phở sáng, nước dừa (hồi nhẹ); gói gym tháng (hồi đều mỗi khoảng nghỉ); massage cổ vai gáy (hồi nhiều); khám sức khoẻ định kỳ (gỡ hồi chậm do OT dài); nghỉ phép 3 ngày (hồi đầy, lịch trôi thêm 3 ngày)                                                                                                                    | Không                                                                                      |
| **6. Decor góc làm việc**           | Chia ô (mặt bàn, kệ, tường, màn hình) để tự sắp: sen đá, ly in tên, figure, đèn bàn, bàn phím cơ, màn hình phụ, lịch để bàn, poster; đồ theo dịp (đèn lồng Trung thu, bao lì xì); khung ảnh tự sinh từ nhiệm vụ phụ đã chơi; mang theo khi chuyển công ty; NPC thỉnh thoảng bình luận. Chỉ đồ nhìn thấy được, thuần trang trí | Không                                                                                      |
| **Nhóm phụ: lá bài**                | Bốn lá của NPC Bánh Xe Số Phận: Vận may (+50% một nhóm, màn kế), Tiền công (xu màn kế ×1,5), Duyên (tình thân với một NPC ×2 ở màn kế), Xem trước (hiện hai nhóm trọng tâm của màn kế)                                                                                                                                        | Vận may: có, trong trần chung                                                              |

### Chi tiết: luật buff và trần chung

1. **Một ô chuẩn bị mỗi màn.** Trước màn chọn tối đa một vật phẩm buff hoặc lá Vận may (Stardew chỉ cho một buff đồ ăn một lúc; Chihaya chỉ đọc bài vài tối mỗi tuần).
2. **Nhân điểm đã kiếm, chỉ phần dương.** Code nhân sau khi judge chấm (judge không biết có buff), giống buff chòm sao (D-113, D-116).
3. **Trần chung của một nhóm trong một màn:** phần cộng thêm = chòm sao (12% nếu nhóm thuộc cung) + buff vĩnh viễn của cột mốc (5%, các mốc cùng nhóm không cộng dồn) + vật phẩm (10 / 20 / 30%, Vận may 50%), **tối đa +50%**. Tổ hợp mạnh nhất không dùng lá là 12 + 5 + 30 = 47%; có lá Vận may thì chạm trần 50%.
4. **Điểm sau buff không vượt trần của nhóm trong màn** (phần hoạt động đã kịp làm). Buff giúp người chơi chưa hoàn hảo tới gần trần, không đẩy ai vượt điều một người chơi hoàn hảo có được. Luật này áp cho cả chòm sao: một người chơi đạt 100% không còn phần dư của chòm sao (sửa D-113, khối 7).
5. **Hai sổ điểm.** Engine giữ **điểm** (có buff, dùng mở cấp, hiện trên biểu đồ 7 góc) và **điểm gốc** (không buff nào). Gợi ý "bạn làm tốt" (D-111), điểm mạnh và điểm cần luyện (D-105) tính trên điểm gốc (bản 2; D-141 chuyển ô "bạn làm tốt" sang sổ có buff, xem B2.4 Q6). Ô thông tin của biểu đồ ghi _"+180 Giao tiếp · gồm +60 từ buff"_.

**Ví dụ.** Màn L3, trần Giao tiếp 240, người chơi cung Song Tử (chòm sao buff Giao tiếp), có chứng chỉ ngoại ngữ (cột mốc +5% Giao tiếp), dùng bình trà mời cả nhóm (+30%).

- Phần cộng thêm là 12 + 5 + 30 = 47%.
- Đạt 55% thì được 132 × 1,47 = 194 điểm, dưới trần nên giữ.
- Đạt 100% (240 điểm) thì vẫn 240.

**Ví dụ cách B (bản 2.3).** Cùng màn L3 và người chơi Song Tử có chứng chỉ ngoại ngữ (12% + 5% luôn có). Trước màn, người chơi có 165 xu và ba nhóm thấp nhất là Giao tiếp (trần 240), Tự quản lý (trần 180), Thích ứng (trần 200):

- Chọn **mạnh (90 xu) cho Giao tiếp, vừa (50 xu) cho Tự quản lý, nhẹ (25 xu) cho Thích ứng**; không đặt được hai món lên cùng một nhóm, và không có món vừa thứ hai cho nhóm khác.
- Giao tiếp đạt 55% (132): phần cộng thêm 12 + 5 + 30 = 47%, được 194. Tự quản lý đạt 60% (108): 108 × 1,20 = 130. Thích ứng đạt 70% (140): 140 × 1,10 = 154.
- Hết tuần chưa đủ điểm lên cấp, người chơi chơi lại màn này (cỗ máy thời gian): ba buff mất, sức khoẻ và giờ giấc về lúc chơi lần đầu, ví xu giữ nguyên ở mức hiện tại (còn 0 xu thì không mua được). Lượt hai mua lại chỉ món mạnh cho Giao tiếp (90 xu), Giao tiếp đạt 62% (149): 149 × 1,47 = 219, dưới trần 240 nên giữ. Màn lấy nguyên lượt có tổng điểm cao nhất (Q3, V15): nếu Tự quản lý và Thích ứng vẫn đạt 60% và 70% thì lượt hai được 219 + 108 + 140 = 467, thấp hơn lượt một (194 + 130 + 154 = 478), nên màn giữ lượt một. Muốn lượt hai thắng, người chơi phải chơi tốt hơn hoặc mua lại cả ba món.

### Chi tiết: bảng giá

Giá ghi theo **u** (món tiến độ) hoặc **X** (món đời sống). Ở trung vị u ≈ X ≈ 100, nên "0,5 u" nghĩa là khoảng nửa lương một màn. Mỗi bậc giá có một nhiệm vụ trong nền kinh tế:

| Bậc         | Giá       | Vai trò                        |
| ----------- | --------- | ------------------------------ |
| **Rẻ**      | ≤ 0,1 u   | Mua mỗi khoảng nghỉ không nghĩ |
| **Trung**   | 0,2–0,5 u | Cân nhắc mỗi màn               |
| **Đắt**     | 0,6–1,5 u | Để dành vài màn                |
| **Cột mốc** | 2–8 X     | Để dành một hai cấp            |

**1. Vật phẩm buff** (một ô chuẩn bị mỗi màn, dùng một màn)

| Nhóm soft skill                   | Nhẹ +10% · 0,25 u    | Vừa +20% · 0,5 u     | Mạnh +30% · 0,9 u      |
| --------------------------------- | -------------------- | -------------------- | ---------------------- |
| Tư duy và giải quyết vấn đề       | Giấy note vàng       | Bảng trắng mini      | Sổ sơ đồ tư duy bìa da |
| Thích ứng và học hỏi              | Bộ thẻ ghi nhớ       | Tai nghe podcast     | Thẻ thư viện năm       |
| Tự quản lý và chịu áp lực         | Ly cà phê đen        | Đồng hồ cát Pomodoro | Sổ kế hoạch tuần       |
| Giao tiếp và hợp tác              | Kẹo bạc hà           | Xấp thiệp "cảm ơn"   | Bình trà mời cả nhóm   |
| Trí tuệ cảm xúc và xử lý xung đột | Bóng bóp giảm stress | Túi trà hoa cúc      | Sổ nhật ký cảm xúc     |
| Lãnh đạo và tư duy kinh doanh     | Báo kinh tế sáng nay | Cây bút ký           | Áo blazer              |
| Đạo đức và chuyên nghiệp          | Bìa hồ sơ trong suốt | Sổ checklist         | Con dấu "Đã kiểm tra"  |

Lá Vận may (+50%) giá 1,5 u, chỉ có khi NPC Bánh Xe Số Phận đã thân. Bậc mạnh đắt gấp 3,6 lần bậc nhẹ nhưng chỉ mạnh gấp 3 lần, nên dùng bậc nhẹ đều đặn rẻ hơn mỗi phần trăm; bậc mạnh đáng mua khi một nhóm đang nghẽn sát ngưỡng mở cấp.

**2–3. Vé nhiệm vụ phụ và thân mật** (theo u)

| Món                   | Giá                  | Ghi chú                                                 |
| --------------------- | -------------------- | ------------------------------------------------------- |
| Cà phê sữa đá mời NPC | 0,05 u               | Ai cũng nhận; tình thân nhỏ                             |
| Vé phim suất khuya    | 0,2 u                | Nhiệm vụ phụ với một NPC đã thân                        |
| Karaoke cả phòng      | 0,3 u                | Nhiệm vụ phụ nhóm                                       |
| Quà đúng gu           | 0,3 u                | Mở cảnh riêng nếu đúng danh sách thích                  |
| Quà sinh nhật NPC     | 0,5 u                | Mốc cốt truyện, chỉ trong khoảng nghỉ có ngày sinh nhật |
| Lớp nấu ăn cuối tuần  | 0,6 u                | Nhiệm vụ phụ; cần chỗ ở có bếp để nấu lại ở nhà         |
| Chợ hoa Tết           | 0,4 u                | Chỉ bán dịp Tết                                         |
| Concert               | 1,0 u                | Mở cảnh cốt truyện của NPC mê nhạc                      |
| Danh thiếp            | 1,0 u, lá hiếm 3,0 u | Đưa một lá tarot chưa mở vào bộ bài công ty             |

Trung bình mỗi nhiệm vụ phụ trong mô phỏng tốn 0,2 u; mức này giữ để người tiết kiệm ở nghề trung vị vẫn mua được căn hộ trong nghề đầu (khối 6).

**5. Buff sức khoẻ** (theo u)

| Món                   | Giá                                              | Tác dụng                                    |
| --------------------- | ------------------------------------------------ | ------------------------------------------- |
| Nước dừa              | 0,05 u                                           | +5                                          |
| Tô phở sáng           | 0,1 u                                            | +8                                          |
| Gói gym tháng         | 0,3 u mỗi khoảng nghỉ, mua 4 khoảng              | +5 mỗi khoảng nghỉ                          |
| Massage cổ vai gáy    | 0,5 u                                            | +25                                         |
| Khám sức khoẻ định kỳ | 0,8 u                                            | Gỡ "hồi chậm do OT dài", +15                |
| Nghỉ phép 3 ngày      | 1,0 u (chi phí đi chơi; phép năm không mất tiền) | Hồi đầy, gỡ hồi chậm; lịch trôi thêm 3 ngày |

**6. Decor** (theo X): món thường 0,3–1 X, món lớn (bàn phím cơ, màn hình phụ) 2–3 X, đồ theo dịp 0,5–1,5 X. Decor là nơi tiêu tiền lớn duy nhất không có trần, để người tiêu hết và người nghề lương cao có chỗ dùng xu (Cook: cần chỗ tiêu lặp lại để tiền không dồn đống).

**Không bán:**

- Món cộng thẳng điểm, vì đi vòng qua việc chơi.
- Món nâng trần cấp hay hạ ngưỡng mở cấp.
- Món đổi kết quả judge.
- Món mở cấp, mở nghề hay mở gợi ý nghề.
- Bảo hiểm và vay nợ, vì thêm luật mà không thêm nhu cầu.
- Đồ có tác dụng ngầm (ghế công thái học đã bỏ, đã chốt).

### Mượn từ game

| #   | Mẫu                                           | Game và mức kiểm chứng                                                                                                                                                                                                                                                                                                                                                                                 | Mượn gì                                                            | Tránh gì                                |
| --- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | --------------------------------------- |
| 4   | Buff trong ngày bán bởi một nhân vật          | Persona 5: Luck Reading ×1,5 một chỉ số xã hội trong ngày, ¥5.000; chỉ tối thứ Ba, Năm, Bảy, Chủ nhật; quan hệ mở bằng Holy Stone ¥100.000, hoàn lại ở rank 9 ([samurai-gamers, hướng dẫn](https://samurai-gamers.com/persona-5/fortune-confidant-chihaya-mifune/); [RPG Site, hướng dẫn](https://www.rpgsite.net/feature/5472-persona-5-chihaya-mifune-fortune-confidant-choices-relationship-guide)) | Lá bài của NPC Bánh Xe Số Phận                                     |                                         |
| 5   | Một ô buff                                    | Stardew Valley: một buff đồ ăn một lúc, đồ uống ô riêng, hết khi ngủ ([wiki người hâm mộ, trích đoạn](https://stardewvalleywiki.com/Food))                                                                                                                                                                                                                                                             | Ô chuẩn bị                                                         | Buff xếp chồng làm người giàu vượt nhịp |
| 6   | Buff lớn trả bằng tiền khác, không bằng lương | The Sims 4: trait học nhanh mua bằng Satisfaction Points kiếm từ mong muốn, không từ lương ([Sims Community, wiki người hâm mộ](https://simscommunity.info/2022/05/23/guide-to-satisfaction-points-rewards-in-the-sims-4/))                                                                                                                                                                            | Lý do món tiến độ tính theo u của nghề, không theo lương tuyệt đối |                                         |
| 7   | Giá tăng dần                                  | Slay the Spire: xoá bài 75 vàng, mỗi lần +25 ([wiki.gg, wiki người hâm mộ](https://slaythespire.wiki.gg/wiki/Shop))                                                                                                                                                                                                                                                                                    | Dự phòng nếu chơi thử thấy buff bị lạm dụng                        |                                         |
| 8   | Món rẻ mà có ý nghĩa                          | Persona 3 Reload: cà phê ¥500 +2 Charm ([megatenwiki, wiki người hâm mộ](https://megatenwiki.com/wiki/Chagall_Cafe))                                                                                                                                                                                                                                                                                   | Bậc rẻ ≤ 0,1 u                                                     |                                         |

### Chỗ căng

| Chỗ căng                                                     | Bằng chứng                                                                                                                                                                                                                                                              | Cách xử lý                                                                                                                                                                    |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Buff thổi phồng soft skill, mà soft skill mở cấp (D-114)** | Mua sức mạnh bằng tiền kiếm trong game được chấp nhận ở game một người chơi vì ai cũng đối mặt cùng một nền kinh tế; cảm giác bất công đến khi nguồn tiền không đều giữa người chơi ([Freeman và cộng sự 2022, tóm tắt](https://digitalcommons.njit.edu/fac_pubs/2577)) | Trần chung +50%; không vượt trần màn; món tiến độ theo u; mô phỏng: buff thêm khoảng 6 điểm % quỹ ở mọi mức chơi (khối 6)                                                     |
| **Buff làm sai gợi ý nghề (D-111)**                          | Gợi ý "bạn làm tốt" là phép đo                                                                                                                                                                                                                                          | Hai sổ điểm; điểm mạnh và điểm cần luyện dùng điểm gốc. Ô "bạn làm tốt" dùng sổ có buff theo D-141 (Phúc giữ 21/11), rủi ro còn mở ở 07 H17                                   |
| **Chòm sao mất phần dư ở người chơi giỏi**                   | Trần màn áp cho mọi buff                                                                                                                                                                                                                                                | Có chủ ý: chòm sao vẫn giúp người sát ngưỡng (đúng ý "lợi thế nhỏ" ở khối F · Hoàng đạo của `Hồ sơ JobQuest cơ chế game.md`), không còn đẩy ai quá điều chơi hoàn hảo có được |

### Cần chốt

| #   | Việc                                         | Đề xuất                                                                   |
| --- | -------------------------------------------- | ------------------------------------------------------------------------- |
| C1  | Buff mua được có chạm điểm không             | Có, theo năm luật trên **(đã chốt 4/11)**                                 |
| C2  | Mức buff                                     | Vật phẩm +10 / +20 / +30%; Vận may +50%; cột mốc +5% **(đã chốt 4/11)**   |
| C3  | **Trần chung**                               | Phần cộng thêm ≤ +50%, điểm ≤ trần màn, áp cả chòm sao **(đã chốt 4/11)** |
| C4  | Biểu đồ 7 góc hiện điểm có buff hay điểm gốc | Điểm có buff, ô thông tin tách phần buff                                  |
| C5  | Giá                                          | Bảng trên, chỉnh khi chơi thử                                             |

---

## Khối 3 · Sức khoẻ và làm thêm giờ

> **Bản 2 thay:** bốn mức thành ba mức hiện bằng thanh, tác động tính theo % ngân sách điểm, hao tổn và hồi tính theo buổi, OT chỉ buổi tối và ngày nghỉ. Xem B2.2, B2.3. Phần OT dài, thói quen nghề, tổng kết cuối màn, căn cứ pháp lý giữ nguyên.

### Đề xuất

| Phần         | Đề xuất                                                                                                                                                                                            |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Thang**    | 0–100 (giải 10K đầu tiên nâng trần lên 110), bốn mức hiện bằng chữ và màu: **Sung sức** 80+ · **Ổn** 50–79 · **Mệt** 25–49 · **Kiệt sức** 0–24. Không bao giờ dưới 0, không có thua                |
| **Tác động** | Chỉ đổi **số lượt** và **lời dẫn**; không đổi điểm, trần, thang chấm hay judge. Sung sức +1 lượt dự phòng · Ổn bình thường · Mệt −1 lượt · Kiệt sức −2 lượt, không có lời mời OT                   |
| **Giảm vì**  | (1) **Hao tổn nền** của màn 2–9, tính từ môi trường công ty, hiện trước khi vào màn. (2) **OT** do người chơi chọn. (3) Sự kiện người chơi chọn. Không giảm ngẫu nhiên                             |
| **Hồi**      | Mỗi khoảng nghỉ +10 miễn phí; mỗi suất nghỉ +8; nhiệm vụ phụ +6; vào cấp mới và Tết về quê nâng lên ít nhất 70 (về quê ăn Tết: hồi đầy); đồ ăn, gym, massage, nghỉ phép; căn hộ +5 mỗi khoảng nghỉ |
| **Kiệt sức** | Trước màn kế, game đề nghị **nghỉ một buổi**: cảnh ngắn miễn phí, +35. Người chơi được từ chối                                                                                                     |

**Hao tổn nền** = 2 + lịch (ca xoay, trực, theo chuyến +2) + rủi ro thể chất (vừa +2, cao +4) + tiếp xúc khách (vừa +1, cao +2) + làm cuối tuần +1. Ví dụ:

- Back-end ở công ty product: 2.
- Lao động trồng trọt ở nông hộ: 5.
- Phục vụ nhà hàng chuỗi: 9.
- Điều dưỡng bệnh viện công: 9.

### Chi tiết: OT đổi lượt

Có hai cách gặp OT, cả hai đều là lựa chọn và báo giá trước:

1. **Hết giờ mà chưa xong:** _"Ở lại làm nốt?"_ Lời mời này luôn có, trừ khi Kiệt sức.
2. **Công ty yêu cầu:** NPC ở vai quản lý đề nghị ở lại. Tần suất theo `overtime_level` của loại hình công ty:
   - `it`: khoảng 10% số màn;
   - `theo_dot`: khoảng 35%, dồn vào mùa cao điểm của lịch;
   - `thuong_xuyen`: khoảng 80%.

   Theo dữ liệu môi trường làm việc, 119/221 nghề có loại hình OT thường xuyên; với 85 nghề, đó là loại hình chính.

| Lần nhận OT trong màn | Lượt                                                                | Sức khoẻ | Giờ   |
| --------------------- | ------------------------------------------------------------------- | -------- | ----- |
| Lần 1                 | +2                                                                  | −12      | 2 giờ |
| Lần 2                 | +1                                                                  | −18      | 2 giờ |
| Lần 3                 | Không có lời mời thường; nếu công ty vẫn ép thì là sự kiện quá trần |          |       |

- **Trần trong ngày.** Một màn là một ngày, nên hai lần OT là 4 giờ, đúng mức _"không quá 50% số giờ làm việc bình thường trong 01 ngày"_ của Điều 107 với ngày 8 giờ. Vì vậy trần luật nằm ngay trong luật chơi.
- **Lần sau lời ít hơn lần trước.** Quá một ngưỡng giờ làm, sản lượng tăng chậm dần ([Pencavel 2014, tóm tắt](https://docs.iza.org/dp8129.pdf)).
- **Lời mời ghi đủ giá.** Ví dụ: _"Ở lại tới 20:00: +2 lượt · −12 sức khoẻ · công ty trả 150% lương giờ."_
- **Quỹ dự phòng 6 tháng** (cột mốc) làm OT hao ít hơn 20%.
- **Không chấm lựa chọn OT.** Nhận hay từ chối là chuyện giá trị cá nhân; judge không thấy lựa chọn này. Từ chối OT thì việc dở được ghi là chưa kịp làm (móc 4, khối 8): không bị trừ, phần quỹ đó lấy được khi chơi lại.
- **Ép làm quá trần.** Công ty yêu cầu lần ba trong cùng ngày, hoặc mùa cao điểm kéo dài, thì có sự kiện riêng với ba lựa chọn:
  - từ chối (hợp pháp, lời dẫn trích Điều 107);
  - nhận (sức khoẻ trừ gấp đôi, không thêm lượt);
  - gọi NPC Công Lý nếu đã thân.

  Ngành được làm tới 300 giờ/năm (dệt may, da giày, điện tử, chế biến nông lâm thuỷ sản, điện, viễn thông…) ghi rõ trong lời dẫn.

### Chi tiết: OT dài và thói quen nghề

- **OT dài:** nhận OT ở 3 màn liền thì hồi miễn phí mỗi khoảng nghỉ còn một nửa. Gỡ bằng một trong ba cách: khám sức khoẻ, nghỉ phép 3 ngày, hoặc một màn không OT.
- **Thói quen nghề hai mặt (đã chốt):** sau nhiều OT hoặc sự cố, người chơi nhận một thói quen có cả mặt tốt và mặt xấu. Có 3 ô; thói quen hình thành qua vài màn; đổi được bằng nghỉ ngơi hoặc xu.
  - Ví dụ: _"Cú đêm"_ (OT lần một chỉ −8, nhưng hồi mỗi khoảng nghỉ −3); _"Phản xạ sự cố"_ (+1 lượt dự phòng ở màn có sự cố, nhưng lời dẫn căng hơn ở màn thường).
  - Luật: chỉ đổi lượt, lời dẫn, tiện ích; không đổi điểm judge; không khoá vĩnh viễn. Mô phỏng chưa tính thói quen nghề.

### Chi tiết: tổng kết cuối màn

Ví dụ: _"Hôm nay bạn làm 12 tiếng, 4 tiếng là làm thêm (được trả 150%). Sức khoẻ 64 → 25, mức Mệt."_

- **Dòng bằng chứng:** khi người chơi nhận OT ở ba màn liền, tổng kết thêm một dòng, không lên lớp: _"Làm từ 55 giờ một tuần trở lên làm nguy cơ đột quỵ cao hơn khoảng 35% (WHO và ILO, 2021)."_ Mỗi nghề hiện dòng này tối đa một lần.
- **Mỗi mức có lối mở:**
  - Mệt: NPC đã thân hỏi han, mở cảnh ngắn tăng tình thân.
  - Kiệt sức: NPC Sức Mạnh hoặc Tiết Độ rủ đi bơi, đi bộ (nhiệm vụ phụ hồi phục).

### Mượn từ game

| #   | Mẫu                               | Game và mức kiểm chứng                                                                                                                                                                       | Mượn gì                          | Tránh gì                                                                                                                                                  |
| --- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9   | Tăng ca là luật người chơi tự bật | Frostpunk: Extended Shift tăng bất mãn và làm sức khoẻ công nhân xấu đi ([Fandom, trích đoạn](<https://frostpunk.fandom.com/wiki/Extended_Shift_(Adaptation_Law)>))                          | OT là lựa chọn có giá thấy trước |                                                                                                                                                           |
| 10  | Bỏ mệt ngẫu nhiên                 | Persona 3 Reload bỏ hệ Tired/Sick vì đánh vào lịch và làm game kém vui; ốm đến ngẫu nhiên ([Siliconera, trang tin](https://www.siliconera.com/persona-3-reload-will-remove-fatigue-system/)) | Không giảm sức khoẻ ngẫu nhiên   | Mệt rơi xuống không báo                                                                                                                                   |
| 11  | Biến bất lợi thành cơ hội         | Persona 3: mệt hay ốm thì ghé phòng y tế được thêm Courage ([samurai-gamers, hướng dẫn](https://samurai-gamers.com/persona-3-reload/p3re-status-conditions-guide/))                          | Mỗi mức có lối mở                |                                                                                                                                                           |
| 12  | Kẹp mức xấu nhất                  | Darkest Dungeon: về thị trấn thì căng thẳng kẹp ở 100 ([wiki.gg, wiki người hâm mộ](<https://darkestdungeon.wiki.gg/wiki/Stress_(Darkest_Dungeon)>))                                         | Cấp mới bắt đầu từ ít nhất 70    | Hồi phục đắt (1.000–2.700 vàng ở Abbey)                                                                                                                   |
| 13  | Tật hai mặt                       | Darkest Dungeon: quirk tốt và xấu hình thành sau chuyến đi ([wiki.gg, wiki người hâm mộ](<https://darkestdungeon.wiki.gg/wiki/Stress_(Darkest_Dungeon)>)); Disco Elysium: Thought Cabinet    | Thói quen nghề 3 ô               | Tật khoá vĩnh viễn                                                                                                                                        |
| 14  | Báo trước bằng mức                | The Sims 4: "Dazed" báo trước burnout ([Sims Community, wiki người hâm mộ](https://simscommunity.info/2023/05/10/sims-4-burnouts/))                                                          | Bốn mức có tên                   | Burnout không tắt được, người chơi xin bỏ ([diễn đàn EA](https://forums.ea.com/discussions/the-sims-4-feedback-en/please-make-burnout-optional/11218467)) |

### Chỗ căng

| Chỗ căng                                   | Bằng chứng                                                                                                                                                                          | Cách xử lý                                                                                                                  |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Sức khoẻ có phải là máu mà D-110 đã bỏ** | Máu là thanh hết thì thua                                                                                                                                                           | Không làm thua, không hạ điểm, không chặn mở cấp; gần năng lượng của Stardew hơn máu. Sửa câu chữ D-110 (khối 7)            |
| **Ít lượt hơn là phạt gián tiếp**          | Ít lượt thì có thể không kịp làm hết                                                                                                                                                | Mục chưa kịp làm không bị trừ (móc 4); đồng hồ chừa 2 lượt dự phòng; mô phỏng: người không cày OT gần như không bao giờ Mệt |
| **Lên lớp về OT**                          | Xem trước công việc giúp chủ yếu nhờ người xem thấy được **sự trung thực**, không phải nhờ hạ kỳ vọng ([Earnest, Allen và Landis 2011, tóm tắt](https://wrap.warwick.ac.uk/57084/)) | Nói OT như một sự thật của nghề, có số; một dòng bằng chứng mỗi nghề; không chấm lựa chọn                                   |
| **Nói quá về hiệu quả**                    | Hiệu ứng của xem trước công việc nhỏ (r khoảng −0,06 tới −0,07 với nghỉ việc, thứ cấp); chưa có nghiên cứu nào về xem trước công việc bằng game                                     | Ghi "dựa trên lý thuyết xem trước công việc", không ghi "đã chứng minh"                                                     |

### Căn cứ

- **Giờ làm dài:**
  - 488 triệu người (8,9% dân số thế giới) làm từ 55 giờ/tuần; 745.194 ca tử vong do bệnh tim thiếu máu và đột quỵ năm 2016 ([Pega và cộng sự 2021, tóm tắt](https://pubmed.ncbi.nlm.nih.gov/34011457/)).
  - Từ 55 giờ/tuần, nguy cơ đột quỵ +35%, bệnh tim +17%; Tây Thái Bình Dương và Đông Nam Á chịu nặng nhất ([WHO, trang chính thức](https://www.who.int/news/item/17-05-2021-long-working-hours-increasing-deaths-from-heart-disease-and-stroke-who-ilo)).
- **Luật Việt Nam** ([Bộ luật Lao động 45/2019/QH14, bản ký, trang chính thức](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf), tr. 37–40):
  - Điều 105: giờ bình thường không quá 8 giờ/ngày, 48 giờ/tuần.
  - Điều 107: làm thêm phải được người lao động đồng ý; không quá 50% giờ bình thường trong ngày, _"không quá 40 giờ trong 01 tháng"_, không quá 200 giờ/năm, 300 giờ/năm ở các ngành ở khoản 3.
  - Điều 98: lương làm thêm ít nhất 150% ngày thường, 200% ngày nghỉ hằng tuần, 300% ngày lễ, Tết.
- **Giờ làm và thu nhập ở Việt Nam:**
  - Khoảng 29% người có việc làm trên 48 giờ/tuần năm 2024 (số của Cục Thống kê qua Vietcetera, thứ cấp).
  - Thu nhập bình quân quý III/2026 là 9,2 triệu đồng, gồm cả tiền làm thêm ([Cục Thống kê, trang chính thức](https://www.nso.gov.vn/wp-content/uploads/2026/10/Thong-cao-bao-chi-ve-tinh-hinh-lao-dong-viec-lam-QIII-nam-2026.pdf)).

### Cần chốt

| #   | Việc                           | Đề xuất                                                            |
| --- | ------------------------------ | ------------------------------------------------------------------ |
| S1  | Sức khoẻ có làm mất lượt không | Có, −1 và −2, kèm đồng hồ dự phòng 2 lượt **(đã chốt 4/11)**       |
| S2  | Lượng OT                       | +2/−12 rồi +1/−18, tối đa 2 lần mỗi màn (4 giờ) **(đã chốt 4/11)** |
| S3  | Hồi                            | +10 mỗi khoảng nghỉ, +8 mỗi suất nghỉ, ít nhất 70 khi vào cấp mới  |
| S4  | Lựa chọn OT có được chấm không | Không **(đã chốt 4/11)**                                           |
| S5  | Dòng bằng chứng WHO/ILO        | Một lần mỗi nghề, chỉ khi nhận OT ba màn liền                      |
| S6  | Thói quen nghề                 | Danh sách thói quen cụ thể viết cùng walkthrough seed              |

---

## Khối 4 · 22 NPC tarot và nhiệm vụ phụ

> **Bản 2 thay:** nhiệm vụ phụ (chiếm một ô, tốn sức khoẻ, cho điểm và tình thân, cảnh thêm), giá danh thiếp và quà theo xu chung, năm năng lực đổi số. Bảng mốc mở NPC đầy đủ ở B2.6, nhiệm vụ phụ ở B2.5.

### Đề xuất

| Phần                                 | Đề xuất                                                                                                                                                                                                    |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mức thân**                         | **Quen biết** (đã xuất hiện trong màn) → **Bạn bè** (mở khoá vĩnh viễn: rủ đi chơi, nhiệm vụ phụ đầu) → **Thân thiết** (nhiệm vụ phụ thứ hai, năng lực 1) → **Tri kỷ** (năng lực 2, cảnh kết của người đó) |
| **Tăng tình thân**                   | Cùng làm trong màn; nhiệm vụ phụ; cà phê, quà đúng gu, quà sinh nhật; lá "Duyên". **Cốt truyện riêng mở theo ngưỡng thân; quà chỉ làm nhanh hơn** (đã chốt)                                                |
| **Bộ bài công ty**                   | Mỗi cấp bốc NPC từ bộ bài gồm các lá đã mở. Mở thêm lá bằng một trong ba đường: **danh thiếp** (xu, chọn lá); **ô người mới** (mỗi cấp bốc một lá chưa mở, miễn phí); **cột mốc** (3 lá)                   |
| **Mở ban đầu**                       | 6 lá mở sẵn; 13 lá mở bằng danh thiếp hoặc ô người mới; 3 lá theo cột mốc                                                                                                                                  |
| **Vai trong màn**                    | Mỗi cấp có 2 vai cố định (để nhiệm vụ phụ nối liền), 1–2 vai random từ bộ bài, 1 ô người mới                                                                                                               |
| **Năng lực**                         | Giảm giá một loại món, thêm lượt dự phòng khi người đó cùng màn, giảm hao tổn OT, bán lá bài, đỡ khi bị ép OT quá trần… Không năng lực nào nâng trần, hạ ngưỡng mở cấp hay đổi chấm                        |
| **Biểu cảm** (thuộc hệ NPC, đã chốt) | Mỗi câu thoại trả về `{speaker_id, text, expression}`, bộ khoảng 8 biểu cảm có asset; biểu cảm theo tính cách và nội dung truyện, không theo đúng sai của rubric                                           |

### Chi tiết: bảng 22 lá (gợi ý vai, để nhóm viết nhân vật duyệt)

NPC là người trong đời người chơi, không gắn một nghề; vai trong màn (sếp, đồng nghiệp, khách) do công ty random gán, nên dùng được cho cả 221 nghề.

| Lá                                   | Vai gợi ý                                              | Mở                                                | Năng lực khi Thân thiết · Tri kỷ                                                      |
| ------------------------------------ | ------------------------------------------------------ | ------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 0 Chàng Khờ                          | Bạn cùng đợt vào nghề, đi theo người chơi qua các nghề | Sẵn                                               | +1 lượt dự phòng khi cùng màn · đi cùng khi nhảy nghề                                 |
| I Nhà Ảo Thuật                       | Đồng nghiệp rành công cụ                               | Danh thiếp, người mới                             | Vật phẩm buff bậc nhẹ −30% · một lần mỗi cấp hỏi nhanh như một gợi ý (luật hint D-86) |
| II Nữ Tư Tế                          | Người kèm việc                                         | Sẵn                                               | Vật phẩm Tư duy, Thích ứng −30% · bậc vừa của hai nhóm này kéo dài thêm 1 màn         |
| III Hoàng Hậu                        | Cô chủ quán cơm gần chỗ làm                            | Sẵn                                               | Đồ ăn −30% · phở hồi thêm +5                                                          |
| IV Hoàng Đế                          | Quản lý trực tiếp                                      | Sẵn                                               | Lời mời OT báo trước sớm hơn · OT lần một chỉ −9                                      |
| V Giáo Hoàng                         | Thầy cũ, người hướng nghiệp                            | Danh thiếp, người mới                             | Xem lộ trình nghề sâu hơn · gợi ý nghề kèm một câu vì sao                             |
| VI Tình Nhân                         | Bạn thân ngoài công việc (không mặc định là người yêu) | Sẵn                                               | Cà phê hồi gấp đôi · cảnh cuối tuần miễn phí mỗi cấp                                  |
| VII Cỗ Xe                            | Bạn tập thể thao                                       | Danh thiếp, người mới                             | Gym −30% · hao tổn nền −1                                                             |
| VIII Sức Mạnh                        | Điều dưỡng, huấn luyện viên                            | Danh thiếp, người mới                             | Khám sức khoẻ −50% · đi bơi hồi phục khi Kiệt sức                                     |
| IX Ẩn Sĩ                             | Người ít nói, giỏi một việc                            | Danh thiếp, người mới                             | Lá "Xem trước" miễn phí mỗi cấp một lần                                               |
| X Bánh Xe Số Phận                    | Người đọc bài ở quán cà phê                            | Cột mốc: phí xem bài đầu 5 u, hoàn lại khi Tri kỷ | **Bán bốn lá** · Vận may −30%                                                         |
| XI Công Lý                           | Người làm công đoàn, luật                              | Danh thiếp, người mới                             | Giải thích quyền khi làm thêm · đỡ sự kiện ép OT quá trần                             |
| XII Người Treo Ngược                 | Người đã đổi nghề                                      | Danh thiếp, người mới                             | Màn giải thích nhảy nghề kể thêm kinh nghiệm của người đó                             |
| XIII Cái Chết (khép lại, sang trang) | Người vừa nghỉ việc                                    | Cột mốc: lần đầu nhảy nghề                        | Cảnh "nhìn lại" khi rời một nghề                                                      |
| XIV Tiết Độ                          | Bạn tập yoga, thiền                                    | Danh thiếp, người mới                             | Massage −30% · nghỉ một buổi hồi +45 thay vì +35                                      |
| XV Ác Quỷ                            | Người rủ "kiếm nhanh"                                  | Danh thiếp, người mới                             | Mời OT trả cao hơn nhưng sức khoẻ trừ nhiều hơn; luôn từ chối được                    |
| XVI Toà Tháp                         | Đồng nghiệp hay gặp sự cố                              | Danh thiếp, người mới                             | Nhiệm vụ phụ "xử lý khủng hoảng"                                                      |
| XVII Ngôi Sao                        | Người truyền cảm hứng trong ngành, mê nhạc             | Danh thiếp, người mới                             | Decor −30% · cảnh concert; cảnh động viên đọc thẻ mục tiêu (D-109)                    |
| XVIII Mặt Trăng                      | Người làm ca đêm                                       | Danh thiếp, người mới                             | Hao tổn ca đêm −2                                                                     |
| XIX Mặt Trời                         | Em trong nhà                                           | Sẵn                                               | Về quê hồi thêm, cảnh báo hiếu                                                        |
| XX Phán Xét                          | Người làm tuyển dụng                                   | Danh thiếp, người mới                             | Thi thử phỏng vấn trước khi vào cấp mới (màn luyện, không tính điểm)                  |
| XXI Thế Giới                         | Người đã đi hết một con đường nghề                     | Cột mốc: xong cấp cuối một nghề                   | Cảnh kết; danh hiệu trang trí                                                         |

### Chi tiết: nhiệm vụ phụ

Nhiệm vụ phụ (D-119) là cảnh ngắn **ngoài công việc chính** với một NPC: đi cà phê, ăn trưa, chạy bộ, xem phim, karaoke, concert, về nhà ăn cơm, đi chơi cuối tuần.

- **Cho gì:** tình thân, hồi sức khoẻ (+6), một cảnh đặc biệt, và một lượng **thưởng cố định** cộng vào điểm, lấy từ quỹ tối đa 10% của cấp (mô phỏng: 2,5% quỹ của một nhóm mỗi nhiệm vụ phụ). Nhiệm vụ phụ **không chấm**: chơi thế nào cũng nhận đủ thưởng khi xong (đã chốt 4/11).
- **Tốn gì:** một suất của khoảng nghỉ, và xu khi ngoài đời cũng tốn (vé, bữa ăn).
- **Dịp trong lịch:** một số nhiệm vụ phụ chỉ có trong khoảng nghỉ đi qua dịp đó, năm sau lặp lại (khối 5).

| Điều kiện mở           | Ví dụ                                                            |
| ---------------------- | ---------------------------------------------------------------- |
| NPC ở mức Bạn bè       | Cà phê với Nữ Tư Tế                                              |
| NPC ở mức Bạn bè thiết | Chuyến đi cuối tuần                                              |
| Có vé                  | Phim suất khuya, karaoke, concert, lớp nấu ăn                    |
| Có cột mốc             | Xe máy cho chuyến phượt 30/4; phòng riêng cho "rủ bạn về ăn lẩu" |
| Trạng thái sức khoẻ    | Kiệt sức thì Sức Mạnh rủ đi bơi                                  |
| Dịp                    | Chợ hoa Tết, sinh nhật NPC                                       |

**Đã rõ (N5):** mọi cảnh đời sống, kể cả nhiệm vụ phụ, đều không chấm. Nhiệm vụ phụ chỉ để mở một cảnh đặc biệt; xong thì mặc định được cộng thưởng của màn nhiệm vụ phụ đó. Như vậy luật "cảnh đời sống không chấm soft skill" và quỹ 10% của D-119 không còn mâu thuẫn: quỹ 10% là trần của tổng thưởng cố định, không phải quỹ để chấm.

**Gợi ý cho walkthrough seed:** mức thưởng cố định có thể chia đều cho số nhiệm vụ phụ của cấp, hoặc ghi sẵn trong seed nhiệm vụ phụ (ví dụ +2,5% quỹ của nhóm mà nhiệm vụ phụ đó gắn với). Mô phỏng dùng cách thứ hai.

### Mượn từ game

| #   | Mẫu                             | Game và mức kiểm chứng                                                                                                                                                                                    | Mượn gì                              | Tránh gì                                          |
| --- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------- |
| 15  | Confidant theo lá tarot         | Persona 5: mỗi confidant một lá Major Arcana, rank lên thì mở năng lực                                                                                                                                    | Bốn mức thân, năng lực theo mức      | Mười rank mỗi người là quá dài với màn 10–15 phút |
| 16  | Tiền mở cửa, thời gian làm thân | Persona 5: Holy Stone mở quan hệ với Chihaya; rank lên bằng thời gian. Hades: tặng Nectar một lần mở keepsake ([wiki người hâm mộ, trích đoạn](https://hades.fandom.com/wiki/Wretched_Broker))            | Danh thiếp mở lá; thân lên bằng chơi |                                                   |
| 17  | Trà, quà, đồ thất lạc           | Fire Emblem: Three Houses: trà tốn một ô thời gian và 500–2.000 vàng, support +1 tới +6 tuỳ cuộc trò chuyện ([samurai-gamers, hướng dẫn](https://samurai-gamers.com/fire-emblem-three-houses/tea-party/)) | Cà phê, quà đúng gu                  |                                                   |

### Chỗ căng

| Chỗ căng                                     | Cách xử lý                                                                                                                           |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **Người lương thấp mở NPC chậm hơn**         | Danh thiếp và quà tính theo u, nên mọi nghề trả cùng số màn; ô người mới miễn phí mỗi cấp; 6 lá mở sẵn                               |
| **Lá Tình Nhân gợi ý tình yêu và giới tính** | Mặc định là bạn thân; mốc người yêu và cưới là cột mốc tuỳ chọn, không giới hạn giới tính (khối 5)                                   |
| **Lá Cái Chết và Ác Quỷ nghe nặng**          | Hiện nghĩa tarot bên cạnh tên; Ác Quỷ là cám dỗ OT, luôn từ chối được                                                                |
| **Ai viết 22 nhân vật**                      | Bảng trên chỉ là gợi ý vai và năng lực để nối với kinh tế; tên, tính cách, giọng, danh sách thích và ghét do nhóm viết nhân vật chốt |

### Cần chốt

| #   | Việc                                                         | Đề xuất                                                                                     |
| --- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| N1  | 6 lá mở sẵn                                                  | Chàng Khờ, Nữ Tư Tế, Hoàng Hậu, Hoàng Đế, Tình Nhân, Mặt Trời **(đã chốt 4/11)**            |
| N2  | Số mức thân                                                  | Bốn mức                                                                                     |
| N3  | Danh thiếp và ô người mới là hai đường mở lá; giá danh thiếp | Hai đường **(đã chốt 4/11)**; giá 1 u, lá hiếm 3 u                                          |
| N4  | Vai cố định mỗi cấp                                          | Hoàng Đế (quản lý) từ cấp hai; Nữ Tư Tế (người kèm) ba cấp đầu; cấp quản lý thêm Giáo Hoàng |
| N5  | Nhiệm vụ phụ có chấm soft skill không                        | Không; chỉ mở cảnh đặc biệt, xong thì cộng thưởng cố định trong quỹ 10% **(đã chốt 4/11)**  |

---

## Khối 5 · Cột mốc, lịch và sự kiện cuộc sống

> **Bản 2 thay:** cột mốc thành thành tựu loại Đời sống (B2.7, `Thành tựu JobQuest.md`); giá đổi sang xu chung (× 100). Luật cột mốc và bảng 17 món giữ nguyên. Lịch trong năm thay bằng lịch dịp của B2.1 (27 dịp từ bản 2.2).

### Đề xuất

**Luật (đã chốt):**

- Mọi mốc là tuỳ chọn.
- Không có điểm "cuộc sống", không % hoàn thành, không dòng thời gian "chậm hơn bạn bè".
- Nhánh thay thế thưởng ngang nhau.
- Mốc nhà giàu không mạnh hơn mốc ai cũng làm được.
- NPC không đối xử khác người cưới và người độc thân.

Mỗi mốc mở một **cảnh độc quyền ngoài công việc** (không chấm) và một **buff vĩnh viễn nhỏ**.

**Đề xuất thêm hai luật:**

- Buff soft skill của cột mốc là **+5% cho đúng một nhóm**; các mốc cùng nhóm không cộng dồn. Cả bảy nhóm đều có một đường rẻ, nên người lương thấp vẫn đủ bảy.
- Giá theo **X** của band lúc mua, **trả một lần**. Không có chi cố định (đã chốt 4/11): không tiền phòng, không trả góp, không tiền nuôi thú hằng kỳ.

### Chi tiết: 17 cột mốc

| Mảng        | Mốc (đã chốt)                                                                   | Điều kiện             | Cảnh                                               | Buff vĩnh viễn                                                    | Giá đề xuất                                                         |
| ----------- | ------------------------------------------------------------------------------- | --------------------- | -------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| Nhà ở       | Thuê phòng riêng                                                                | Từ junior (cấp 2)     | Đêm đầu ở một mình                                 | +5% Tự quản lý                                                    | 3 X                                                                 |
| Nhà ở       | Mua căn hộ, có lựa chọn bố mẹ góp                                               | Phòng riêng, từ cấp 4 | Tân gia, rủ bạn về ăn lẩu                          | +5 sức khoẻ mỗi khoảng nghỉ                                       | 8 X (bố mẹ góp: 4 X)                                                |
| Đi lại      | Xe máy                                                                          |                       | Đêm mưa chở đồng nghiệp                            | Chi tiêu đi lại hằng ngày −20%: đồ ăn, vé nhiệm vụ phụ, gym, khám | 4 X                                                                 |
| Đi lại      | Ô tô                                                                            | Xe máy + bằng lái     | Đi phượt cùng đồng nghiệp                          | +1 suất mỗi khoảng nghỉ (đề xuất giới hạn: chỉ cho chuyến đi xa)  | 20 X, bằng 1,5 X                                                    |
| Gia đình    | Báo hiếu: lần đầu gửi lương về nhà; sau đó gọi video và quà quê là cảnh lặp lại | Từ cấp 2              | Gọi video, quê gửi quà                             | +5% Đạo đức và chuyên nghiệp; không phạt nếu không gửi            | 1 X một lần (bỏ mức hằng tháng vì không còn chi cố định)            |
| Gia đình    | Về quê ăn Tết (mỗi năm; có thể chọn du lịch mùng 1–2 thay thế)                  | Dịp Tết               | Cả họ hỏi lương, người yêu; hài hước, không bẽ mặt | Hồi đầy sức khoẻ đầu năm                                          | Vé 0,3 X                                                            |
| Gia đình    | Đưa bố mẹ đi chơi, sửa nhà cho bố mẹ                                            |                       | Chỉ có cảnh                                        | Không                                                             | 3 X, 8 X                                                            |
| Tình cảm    | Người yêu → cưới (tuỳ chọn, từ khoảng L3, không giới hạn giới tính)             | NPC thân tới dự       | Đám cưới                                           | +5% Trí tuệ cảm xúc                                               | 4 X                                                                 |
| Tình cảm    | Nuôi thú cưng (nhánh thay thế, buff ngang cưới)                                 | Phòng riêng           | Mèo đón cửa                                        | +5% Trí tuệ cảm xúc                                               | 2 X                                                                 |
| Bạn bè      | Họp mặt hội bạn hằng năm                                                        | Bạn bè ≥ 2 NPC        | Lẩu ở nhà                                          | Tình thân tăng nhanh ×1,25                                        | 0,5 X mỗi năm                                                       |
| Cho đi      | Mentor ở trường cũ / chạy bộ gây quỹ                                            | Từ cấp giữa           | Buổi chia sẻ                                       | +5% Lãnh đạo và tư duy kinh doanh                                 | 2 suất, không tốn xu                                                |
| Học thêm    | Chứng chỉ ngoại ngữ                                                             |                       | Ngày nhận kết quả                                  | +5% Giao tiếp và hợp tác                                          | 4 X; **nhánh rẻ:** tham gia CLB trong công ty, 3 suất, không tốn xu |
| Học thêm    | Cao học = khoá tối = tự làm portfolio (ngang nhau)                              |                       | Ngày bảo vệ, ngày ra mắt                           | +5% Tư duy và giải quyết vấn đề                                   | 8 X = 3 X = 3 suất                                                  |
| Trải nghiệm | Chuyến nước ngoài đầu tiên                                                      |                       | Sân bay                                            | +5% Thích ứng và học hỏi                                          | 6 X; **nhánh rẻ:** company trip, 1 X                                |
| Sức khoẻ    | Xong giải 10K đầu tiên                                                          | 3 suất tập            | Vạch đích                                          | Trần sức khoẻ 110                                                 | 0,3 X                                                               |
| Tài chính   | Quỹ dự phòng 6 tháng                                                            |                       | Mở sổ                                              | OT hao sức khoẻ ít hơn 20%                                        | Khoá 6 X (rút ra thì mất buff)                                      |
| Tài chính   | Sổ tiết kiệm đầu tiên                                                           | Quỹ dự phòng          |                                                    | Thu nhập +3%                                                      | Khoá 6 X                                                            |

Hai nhánh rẻ giữ luật "mốc nhà giàu không mạnh hơn": không có chúng, buff Giao tiếp và Thích ứng chỉ có ở mức 4 X và 6 X. Phúc chốt (4/11) dùng hoạt động trong công ty như **CLB của công ty** và **company trip**; không nhất thiết là hai hoạt động này, miễn mỗi nhóm có một đường rẻ hoặc chỉ tốn suất.

**Số liệu nền** (do session walkthrough seed ghi; nguồn là TCTK và VnExpress, link chưa kèm nên coi là thứ cấp):

- Tuổi kết hôn lần đầu 27,3 (năm 2024).
- 89,4% hộ dùng xe máy, 9% dùng ô tô (2024).
- Người mua nhà ở tuổi 25–35 chiếm trên 40%, nhiều người được bố mẹ góp.
- Giá căn hộ Hà Nội tăng 11,7%/năm, trong khi thu nhập tăng 6,4%/năm.

Chưa có nguồn cho tỉ lệ gửi tiền về nhà, tỉ lệ thuê hay mua nhà ở Hà Nội và TP.HCM, tuổi học IELTS hay cao học: các số đó là giả định của nhóm.

### Chi tiết: lịch trong năm (đã chốt)

Lịch đi qua một dịp thì hub hiện lời mời nhiệm vụ phụ độc quyền, chỉ có trong khoảng nghỉ đó, năm sau lặp lại. **Lỡ dịp chỉ là không có cảnh đó, không mất gì.** Thư báo trước mùa cao điểm của nghề lấy từ `peak_season` của dữ liệu môi trường làm việc.

| Dịp                        | Lời mời                                                              |
| -------------------------- | -------------------------------------------------------------------- |
| Tết                        | Về quê, chợ hoa, thưởng Tết                                          |
| 30/4–1/5                   | Phượt (cần xe)                                                       |
| 8/3, 20/10                 | Quà cho đồng nghiệp                                                  |
| Trung thu                  | Đèn lồng (decor)                                                     |
| Mùa cưới cuối năm          | Đám cưới của NPC thân                                                |
| Giáng sinh, tất niên       | Tiệc công ty                                                         |
| Sinh nhật NPC thân         | Quà sinh nhật                                                        |
| Ngày lương, lương tháng 13 | Cửa hàng giảm giá                                                    |
| Mùa cao điểm của nghề      | Thư báo trước: OT nhiều hơn (theo `overtime_level` và `peak_season`) |

### Chỗ căng

| Chỗ căng                                                  | Cách xử lý                                                                                                                                                                                      |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Căn hộ: nghề lương thấp không mua được trong nghề đầu** | Đúng với thực tế giá nhà tăng nhanh hơn thu nhập (số liệu nền ở trên). Có nhánh bố mẹ góp một nửa; xu mang sang nghề sau; căn hộ chỉ cho +5 sức khoẻ mỗi khoảng nghỉ, không cho buff soft skill |
| **Hôn nhân thành món hàng**                               | Cưới là cột mốc tuỳ chọn có cảnh, buff ngang nuôi thú cưng; NPC không đối xử khác; không mốc nào yêu cầu cưới                                                                                   |
| **Tết hỏi lương, người yêu**                              | Hài hước, không bẽ mặt (đã chốt); có lựa chọn du lịch thay thế                                                                                                                                  |

### Cần chốt

| #   | Việc                                | Đề xuất                                            |
| --- | ----------------------------------- | -------------------------------------------------- |
| L1  | Giá cột mốc                         | Bảng trên, trả một lần                             |
| L2  | Nhánh rẻ cho Giao tiếp và Thích ứng | CLB trong công ty, company trip **(đã chốt 4/11)** |
| L3  | Buff soft skill của cột mốc         | +5% một nhóm, không cộng dồn trong cùng nhóm       |

---

## Khối 6 · Cân bằng: mô phỏng qua cả một nghề

> **Bản 2 thay:** toàn bộ số liệu khối này là của mô phỏng bản 1. Kết quả bản 2 và năm mục tiêu cân bằng sửa ở B2.8.

### Cách chạy

`mo_phong_can_bang.py` cho người chơi đi hết một nghề, từ cấp đầu tới cấp cuối, với các mặc định sau:

| Thành phần                      | Mặc định trong mô phỏng                                                                             |
| ------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Số màn mỗi cấp**              | Theo keyword đầu ra (D-119), phần lớn là 4–5                                                        |
| **Quỹ điểm**                    | Theo `point_budgets.json` (D-114), chia đều cho các màn                                             |
| **Mở cấp**                      | Cần ≥ 60% quỹ ở mọi nhóm; không đủ thì chơi lại màn kém nhất, tối đa 8 lần, quá thì tính là **kẹt** |
| **Môi trường công ty**          | Random theo trọng số của `occupation_work_environments.csv`                                         |
| **Chất lượng mỗi nhóm mỗi màn** | Ngẫu nhiên quanh mức của người chơi                                                                 |
| **Số lượt cần**                 | 8 hoạt động × (1 + độ chậm)                                                                         |
| **Mọi luật**                    | Như khối 1–5                                                                                        |

Biến thể chạy, 300 lượt mỗi tổ hợp:

- **4 nghề:** trồng trọt, phục vụ nhà hàng, điều dưỡng, Back-end.
- **3 mức chơi:** yếu (đạt 55%, chậm 35%), trung bình (70%, 20%), giỏi (85%, 5%).
- **4 kiểu người chơi:**
  - **cày OT:** nhận mọi lời mời OT, mua buff mạnh mỗi màn;
  - **cân bằng:** OT khi thiếu lượt và còn khoẻ, buff vừa khi một nhóm dưới 70%, mua cột mốc rẻ trước;
  - **tiết kiệm:** ít buff, ưu tiên nhà, xe, quỹ;
  - **tiêu hết:** buff mạnh mỗi màn, phần dư vào decor, không cột mốc.

Bảng đầy đủ: `ket_qua_mo_phong.md`.

### Kết quả: người chơi trung bình

| Nghề       | Kiểu      | % quỹ | Xu kiếm | Chi buff | Chi sức khoẻ | Chi cột mốc | Buff vĩnh viễn (trên 7) | Phòng riêng | Xe máy | Căn hộ |
| ---------- | --------- | ----- | ------- | -------- | ------------ | ----------- | ----------------------- | ----------- | ------ | ------ |
| Trồng trọt | cày OT    | 77%   | 1.883   | 1.383    | 51           | 0           | 0                       |             |        |        |
| Trồng trọt | cân bằng  | 76%   | 1.883   | 111      | 9            | 1.102       | 7,0                     | cấp 2       | cấp 4  |        |
| Trồng trọt | tiết kiệm | 75%   | 1.883   | 4        | 0            | 1.322       | 2,0                     | cấp 2       | cấp 5  |        |
| Nhà hàng   | cày OT    | 76%   | 2.516   | 1.228    | 674          | 0           | 0                       |             |        |        |
| Nhà hàng   | cân bằng  | 76%   | 2.516   | 125      | 8            | 1.643       | 7,0                     | cấp 2       | cấp 4  |        |
| Nhà hàng   | tiết kiệm | 75%   | 2.516   | 6        | 0            | 1.291       | 2,0                     | cấp 2       | cấp 5  |        |
| Điều dưỡng | cày OT    | 76%   | 3.096   | 1.552    | 730          | 0           | 0                       |             |        |        |
| Điều dưỡng | cân bằng  | 77%   | 3.096   | 152      | 16           | 1.780       | 7,0                     | cấp 2       | cấp 4  |        |
| Điều dưỡng | tiết kiệm | 75%   | 3.096   | 7        | 0            | 2.271       | 3,0                     | cấp 2       | cấp 4  | cấp 7  |
| Back-end   | cày OT    | 77%   | 5.111   | 3.584    | 109          | 0           | 0                       |             |        |        |
| Back-end   | cân bằng  | 77%   | 5.111   | 210      | 37           | 2.567       | 7,0                     | cấp 2       | cấp 3  | cấp 6  |
| Back-end   | tiết kiệm | 76%   | 5.156   | 10       | 0            | 3.141       | 7,0                     | cấp 2       | cấp 1  | cấp 4  |

- **Tiêu hết** giống cày OT về điểm (76–77%) và dồn phần dư vào decor.
- **Xu còn cuối nghề:** khoảng 100–750 ở ba nghề đầu. Back-end chơi cân bằng hoặc tiết kiệm còn khoảng 1.000–1.300 (6–8 màn, tính theo xu trung bình một màn của nghề); người giỏi chơi cân bằng còn khoảng 1.600 (10 màn). Phần này để mua decor hoặc mang sang nghề sau.
- **Căn hộ** trả một lần nên giá phải hạ từ "cọc 7 X + trả góp" xuống **8 X**. Đã thử 10 X và 12 X: Điều dưỡng tiết kiệm gần như không mua được trong nghề đầu (0–7% lượt chơi).

### Kết quả: người chơi yếu và tỉ lệ kẹt

| Kiểu                                    | Trồng trọt | Nhà hàng | Điều dưỡng | Back-end | Màn Mệt (nhà hàng, điều dưỡng) |
| --------------------------------------- | ---------- | -------- | ---------- | -------- | ------------------------------ |
| cày OT                                  | 6%         | 26%      | 33%        | 3%       | 37–39%                         |
| cân bằng                                | 2%         | 1%       | 1%         | 1%       | 0%                             |
| tiết kiệm                               | 10%        | 7%       | 7%         | 8%       | 0%                             |
| tiêu hết                                | 2%         | 1%       | 2%         | 2%       | 0%                             |
| _cân bằng, nếu món tiến độ tính theo X_ | _4%_       | _1%_     | _1%_       | _1%_     |                                |

Người chơi yếu đạt 56–59% quỹ gốc, sát hoặc dưới ngưỡng 60%. Họ cần buff, nhiệm vụ phụ và chơi lại: trung bình 7–14 lần chơi lại cho cả nghề, khoảng 1–2 lần mỗi cấp. Người chơi trung bình và giỏi không kẹt, không phải chơi lại.

So với lượt chạy trước, tỉ lệ kẹt giảm ở mọi kiểu vì nhiệm vụ phụ giờ cho thưởng cố định. Trước đây thưởng nhân theo mức chơi, nên người yếu nhận ít hơn.

### Đọc kết quả

1. **Không kiểu nào áp đảo.** Cùng mức chơi, bốn kiểu chênh nhau không quá 2 điểm % quỹ. Buff và nhiệm vụ phụ thêm khoảng 6 điểm % so với điểm gốc ở mọi mức: yếu 56–59 → 62–63%, trung bình 70 → 75–77%, giỏi 85 → 89–91%.
2. **Cày OT là kiểu tệ nhất.**
   - Ở nghề hao tổn cao (nhà hàng, điều dưỡng), người yếu cày OT bị Mệt ở 37–39% số màn, mất lượt và kẹt ở 26–33% lượt chơi.
   - Người trung bình cày OT không thêm điểm nào so với người cân bằng. Ở nhà hàng và điều dưỡng, họ còn tốn khoảng một phần tư thu nhập (674–730 xu) cho hồi phục.
   - Ở nghề hao tổn thấp (Back-end), cày OT ít hại hơn.

   Đây là bài học trung thực mà không cần lên lớp: OT không lương ở nghề nặng thì lỗ.

3. **Dùng OT vừa phải là tốt nhất cho người chậm.** Người yếu chơi cân bằng nhận trung bình 0,10–0,17 lần OT mỗi màn và có tỉ lệ kẹt thấp nhất (1–2%). Như vậy OT là lựa chọn thật, không phải bẫy.
4. **Tiền không đổi được khả năng qua cấp.**
   - Khi món tiến độ tính theo u, người cân bằng kẹt 1–2% ở cả bốn nghề, dù xu cả nghề chênh 2,7 lần (1.883 so với 5.111).
   - Người tiết kiệm (ít buff) cũng kẹt ngang nhau giữa các nghề (7–10%).
   - Tính theo X thì nghề lương thấp nhất kẹt gấp bốn (4% so với 1%). Khoảng cách này nhỏ hơn lượt trước, nhưng thước u vẫn công bằng hơn.
5. **Lương hiện ở mức sống.**
   - Phòng riêng: người chơi trung bình và giỏi mua ở cấp 2 ở mọi nghề; người yếu ở cấp 3–4, vì tiêu xu vào buff trước.
   - Xe máy: cấp 4–5 ở nghề lương thấp và trung vị, cấp 1–3 ở Back-end.
   - Căn hộ: Back-end mua ở cấp 4–6, Điều dưỡng tiết kiệm ở cấp 7, nghề lương thấp chưa mua được trong nghề đầu.
   - Buff vĩnh viễn: người chơi trung bình chơi cân bằng có đủ 7 trên 7 ở mọi nghề, nhờ các nhánh rẻ (portfolio, mentor, báo hiếu, CLB công ty, company trip). Người yếu tiêu phần lớn xu vào buff một màn nên chỉ có khoảng 3 (Back-end gần 7).
6. **Sức khoẻ chỉ là giá của OT.** Người không cày OT gần như không bao giờ Mệt. Chỉ khi hao tổn nền của nghề nặng (9 mỗi màn) cộng với OT thường xuyên thì mới tụt xuống Mệt.

### Mục tiêu cân bằng là gì (B1)

"Mục tiêu cân bằng" là **bộ tiêu chí dùng để biết một bộ số (giá, mức buff, lượng sức khoẻ) là ổn hay phải chỉnh**. Khi đổi một con số, chạy lại mô phỏng hoặc chơi thử rồi soát từng dòng dưới đây; dòng nào trượt thì chỉnh số. Nói gọn, đây là "đề bài" cho cân bằng, không phải một cơ chế trong game.

| #   | Mục tiêu                              | Vì sao                                        | Cách đo                                                                                                 | Hiện tại                                                                                                                             |
| --- | ------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Không kiểu chơi nào áp đảo            | Mọi lối chơi đều là lựa chọn thật             | Cùng mức chơi, % quỹ giữa bốn kiểu chênh ≤ 3 điểm                                                       | ≤ 2 điểm · đạt                                                                                                                       |
| 2   | Nghề lương thấp không khó qua cấp hơn | D-17: mở cấp theo năng lực, không theo tiền   | Người cân bằng kẹt ≤ 5% ở mọi nghề, chênh giữa nghề ≤ 3 điểm                                            | 1–2% · đạt                                                                                                                           |
| 3   | Cày OT không phải cách tốt nhất       | Không dạy người chơi rằng làm quá sức là đúng | % quỹ của cày OT không cao hơn cân bằng                                                                 | Ngang điểm, tốn hơn · đạt                                                                                                            |
| 4   | Mốc lớn mở ở cấp hợp lý               | Lương thật hiện ở mức sống                    | Phòng riêng cấp 2; xe máy cấp 3–5; căn hộ cấp 4–7 ở nghề lương trung vị trở lên (người chơi trung bình) | Phòng riêng và căn hộ đúng. Xe máy đúng ở ba nghề; Back-end mua sớm hơn (cấp 1–3), đúng tinh thần "lương cao thì mức sống cao" · đạt |
| 5   | Kinh tế căng                          | Xu phải có nơi tiêu, không dồn đống           | Cuối nghề không ai dư quá khoảng 10 màn lương (xu trung bình một màn của nghề đó)                       | Tối đa khoảng 10 màn (Back-end giỏi, cân bằng) · sát ngưỡng, đạt                                                                     |

Phúc đã đồng ý năm dòng này (4/11). Từ nay mọi lần chỉnh số đều soát theo bảng này.

### Giới hạn của mô phỏng

- **Mở cấp:** dùng ngưỡng liên tục 60%, khắt khe hơn D-114 thật (mở theo bậc rời rạc). Vì vậy tỉ lệ kẹt là mức trên.
- **Chưa mô phỏng:** ô tô, cưới, giải 10K, thói quen nghề, lá bài, sự kiện ép quá trần, nghỉ bù (+10), phần hồi +15 của khám sức khoẻ (mô phỏng chỉ gỡ hồi chậm), nghỉ một buổi khi Kiệt sức (+35; mô phỏng không ai tụt tới Kiệt sức).
- **Đơn giản hoá:**
  - Mỗi người chơi có một cung (Song Tử).
  - Quỹ chia đều cho các màn.
  - Thưởng Tết gộp 0,5 u mỗi năm.
  - Nhiệm vụ phụ cho thưởng cố định 2,5% quỹ của nhóm đang nghẽn, không phụ thuộc mức chơi.
  - Báo hiếu, CLB công ty, company trip là mốc mua một lần hoặc tốn suất.
- **Kiểu người chơi:** là luật cố định, không phải người thật. Cần chơi thử để biết người thật chơi thế nào.

### Cần chốt

| #   | Việc              | Đề xuất                                                                       |
| --- | ----------------- | ----------------------------------------------------------------------------- |
| B1  | Mục tiêu cân bằng | Năm dòng ở bảng "Mục tiêu cân bằng là gì" **(đã chốt 4/11)**                  |
| B2  | Chơi thử          | Dựng bảng tính hoặc bản chơi thử 2 nghề × 3 cấp trước khi làm cửa hàng đầy đủ |

---

## Khối 7 · Quyết định cũ đề xuất sửa

> **Bản 2 thêm:** các sửa ở B2.9, nhất là D-17, D-113, D-114 (bỏ trần chung, giá chung) và D-110 (ba mức).

| ID        | Đang ghi                                                                                                  | Đề xuất sửa                                                                                                                                                                                              | Lý do                                                                                      |
| --------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **D-110** | Không danh hiệu, cấp tài khoản, XP, chuỗi ngày, **máu**. Tiền tệ để sau, **nếu làm chỉ mua đồ trang trí** | Giữ: không danh hiệu, cấp tài khoản, XP, chuỗi ngày, **không có thanh làm thua**. Thêm: **sức khoẻ** 0–100 chỉ đổi lượt và lời dẫn. Tiền tệ là **xu** kiếm bằng việc chơi, mua sáu nhóm món của cửa hàng | Phúc đã chốt cửa hàng 6 nhóm; "chỉ trang trí" thì lương không có tác động nào              |
| **D-114** | Điểm chỉ đến từ việc chơi, **ngoại lệ duy nhất là buff chòm sao**                                         | Thêm ngoại lệ: **vật phẩm buff và buff vĩnh viễn của cột mốc**. Một ô mỗi màn; trần chung +50%; không vượt trần màn; ngưỡng mở cấp giữ                                                                   | Buff là chiến lược (Phúc chọn); mô phỏng: buff thêm khoảng 6 điểm %, không kiểu nào áp đảo |
| **D-111** | "Bạn làm tốt" không tính buff chòm sao                                                                    | **Không tính mọi buff**: dùng điểm gốc. ♻️ Thay bằng D-141: dùng sổ có buff (Phúc giữ 21/11)                                                                                                             | Gợi ý nghề là phép đo                                                                      |
| **D-105** | Điểm mạnh và điểm cần luyện suy từ biến động điểm                                                         | Tính trên **điểm gốc**                                                                                                                                                                                   | Như trên                                                                                   |
| **D-113** | Buff chòm sao +12%, nhân sau cùng                                                                         | Chòm sao nằm trong **trần chung +50%** và **không vượt trần màn**; thứ tự: judge chấm → cộng mọi buff → cắt ở trần                                                                                       | Một luật cho mọi buff; người chơi hoàn hảo không vượt quỹ                                  |
| **D-119** | Nhiệm vụ phụ thiết kế sau, quỹ tối đa 10%                                                                 | Nhiệm vụ phụ **mở qua NPC** (Bạn bè trở lên), một số cần vé, cột mốc hay dịp; nhiệm vụ phụ **không chấm**, xong thì cộng thưởng cố định, tổng không quá quỹ 10%; chơi lại màn được 100/50/25% xu         | Nối nhiệm vụ phụ với NPC, cửa hàng, lịch                                                   |
| D-17      | Giữ miễn phí; mở cấp theo năng lực, không theo tiền                                                       | **Giữ**, thêm: không bán xu, không quy đổi xu ra tiền hay quà thật; **món tiến độ tính giá theo xu của nghề đang chơi**                                                                                  | Mô phỏng: tính theo band thì nghề lương cao kẹt ít hơn                                     |
| D-86      | Công cụ khám phá, không phải bài thi                                                                      | **Giữ**; sức khoẻ không hạ điểm, lựa chọn OT không chấm, email "luật hôm nay" không trừ xu                                                                                                               |                                                                                            |
| D-27      | Đánh giá nghề theo lương, áp lực, độ khó, cân bằng, yêu thích                                             | **Giữ**; màn đánh giá nhắc lại lương tham khảo, số giờ OT đã làm và cột mốc đã có ở nghề đó                                                                                                              | Người chơi chấm "lương" và "cân bằng" dựa trên trải nghiệm trong game                      |

---

## Khối 8 · Móc cho seed màn

> **Bản 2 thêm:** móc 14, 15 và sửa móc 2, 3, 11 ở B2.10.

Phần nối với walkthrough thiết kế seed. Tên trường theo kiểu của `occupation-data/scenarios/*/*.json` (`context`, `cast`, `activities`, `random_events`). Đây là gợi ý; walkthrough seed chốt tên cuối.

| #   | Móc                                 | Trường gợi ý                                                                            | Seed cần ghi gì                                                                                                                            | Ai tính                                                   |
| --- | ----------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| 1   | **Hao tổn sức khoẻ của màn**        | `context.health_cost`                                                                   | 2–9, mặc định tính từ `work_environment_id`; seed được ghi đè kèm lý do                                                                    | Code, hiện trước màn                                      |
| 2   | **Đồng hồ có dự phòng**             | `context.clock` = `{turn_budget, buffer_turns: 2, minutes_per_turn, deadline}`          | Số lượt cần để làm hết canon event, cộng 2 lượt dự phòng. Sức khoẻ cộng trừ vào dự phòng                                                   | Seed                                                      |
| 3   | **Điểm mời OT**                     | `ot_offers[]` = `{after_activity, by_npc_role, story_hours, kind: deadline\|company}`   | Lời mời "ở lại làm nốt" khi hết giờ là mặc định; lời mời của công ty đặt ở màn cao điểm; mỗi lần 2 giờ, tối đa 2 lần                       | Seed đặt chỗ; code tính lượt, sức khoẻ, xu                |
| 4   | **Mục chưa kịp làm**                | `activities[].if_unreached`                                                             | Hoạt động không tới được vì hết lượt thì không bị trừ; phần quỹ lấy khi chơi lại. Seed ghi đoạn khép khi màn dừng sớm                      | Seed viết đoạn khép; walkthrough seed chốt cách tính điểm |
| 5   | **Vai NPC**                         | `cast[].slot: fixed\|random\|newcomer`, `cast[].arcana`                                 | 2 vai cố định (lá cụ thể), 1–2 vai random (chỉ ghi vai trong màn), 1 ô người mới. Vai random phải viết được cho bất kỳ lá nào trong bộ bài | Seed ghi vai; code điền lá                                |
| 6   | **Móc nhiệm vụ phụ**                | `sidequest_hooks[]` = `{npc_arcana, min_bond, requires_item, requires_state, occasion}` | Chỗ trong màn nhắc tới nhiệm vụ phụ (_"Tối thứ Sáu đi karaoke không?"_) và điều kiện mở                                                    | Seed                                                      |
| 7   | **Trạng thái cho lời dẫn**          | Đầu vào của AI dẫn truyện: `health_tier`, `active_buff`, `ot_taken`, `habits[]`         | AI đổi giọng theo sức khoẻ và thói quen nghề; **judge không nhận các trường này**                                                          | Code                                                      |
| 8   | **Lương của màn**                   | `context.pay` = `{salary_ref_vnd, source, xu}`                                          | Lấy từ hồ sơ nghề và `luong_quy_xu.csv`; seed không tự viết số                                                                             | Code                                                      |
| 9   | **Luật hôm nay** (đã chốt)          | `context.house_rules[]`                                                                 | 1–2 quy trình riêng của công ty, nói ở slide onboard hoặc lời dặn; email cuối màn chỉ mang thông tin, **không trừ xu**                     | Seed                                                      |
| 10  | **Dữ kiện cho mini note** (đã chốt) | `facts[].id` trong fact sheet                                                           | Dữ kiện mở ra thì tự vào note mục "đã biết / chưa rõ"; chỉ ghi dữ kiện, không ghi suy luận                                                 | Seed ghi mã; code ghi note                                |
| 11  | **Dịp trong lịch**                  | `context.calendar` = `{date, occasion, peak_season}`                                    | Màn rơi vào mùa cao điểm thì tần suất OT tăng; dịp cho lời mời ở khoảng nghỉ sau                                                           | Seed                                                      |
| 12  | **Ép OT quá trần**                  | `random_events[]` có `condition: ot_count >= 2 and company_push`                        | Lời đề nghị lần ba, ba lựa chọn (từ chối hợp pháp · nhận · gọi Công Lý)                                                                    | Seed viết lời; code kiểm                                  |
| 13  | **Tổng kết cuối màn**               | `debrief`                                                                               | Giờ làm, giờ OT và có trả không, sức khoẻ trước và sau, xu; dòng bằng chứng WHO/ILO theo luật ở khối 3                                     | Code                                                      |

**Không seed nào được:**

- đặt sức khoẻ làm điều kiện cho canon event;
- cho judge chấm lựa chọn OT;
- trừ sức khoẻ bằng sự kiện ngẫu nhiên;
- trừ xu vì sai "luật hôm nay";
- viết số lương vào lời dẫn khác với số trong hồ sơ nghề.

---

## Chung

### Những chỗ chưa có bằng chứng

- **Nén lương bằng căn bậc hai** là lựa chọn thiết kế, không có nguồn nào nêu luật nén; chỉ có lời khuyên chung là nén và đặt giá theo số màn ([Cook 2021](https://lostgarden.com/2021/12/12/value-chains/)).
- **Giá, mức buff, lượng sức khoẻ** đã qua mô phỏng nhưng chưa qua người chơi thật.
- **Xem trước công việc bằng game** chưa có nghiên cứu với kết quả nghề nghiệp; chỉ dựa vào lý thuyết xem trước công việc nói chung.
- **Không tìm thấy nghiên cứu Việt Nam** về việc người trẻ đoán sai lương; nghiên cứu ở Cộng hoà Dominica cho thấy thông tin về thu nhập đổi được quyết định đi học ([Jensen 2010 qua J-PAL, tóm tắt](https://www.povertyactionlab.org/fr/node/1727)).

### Thứ tự làm đề xuất

1. **Bản đầu:**
   - Xu theo cấp, lương tham khảo, chơi lại giảm xu.
   - Sức khoẻ bốn mức; OT "ở lại làm nốt" và OT theo công ty; tổng kết cuối màn.
   - Vật phẩm buff 7 × 3 và buff sức khoẻ; hai sổ điểm.
   - Móc 1–4, 7, 8, 13.
2. **Bản hai:**
   - 6 NPC mở sẵn, bốn mức thân, danh thiếp, quà.
   - Vé nhiệm vụ phụ; lịch và dịp; decor.
   - Móc 5, 6, 9–11.
3. **Sau:**
   - 16 NPC còn lại, lá bài.
   - 17 cột mốc, thói quen nghề, sự kiện ép quá trần (móc 12).

### Đã chốt (4/11/2026)

1. **Buff soft skill** (C1, C2, C3): vật phẩm +10 / +20 / +30%, Vận may +50%, cột mốc +5%; trần chung +50%, áp cả chòm sao.
2. **Sức khoẻ làm mất lượt** (S1, S2): −1 và −2 lượt; OT +2/−12 rồi +1/−18.
3. **Cách nén lương** (K2, K6): căn bậc hai, sàn 60, trần 250; hai thước giá u và X.
4. **Lựa chọn OT không chấm** (S4).
5. **Sáu NPC mở sẵn** (N1, N3), thêm danh thiếp và ô người mới.
6. **Sửa quyết định cũ** như khối 7.
7. **Bỏ chi cố định**: mọi cột mốc trả một lần; căn hộ 8 X; báo hiếu là mốc 1 X.
8. **L2**: nhánh rẻ là hoạt động trong công ty (CLB công ty, company trip), không bắt buộc đúng hai hoạt động này.
9. **N5**: nhiệm vụ phụ không chấm, chỉ mở cảnh đặc biệt; xong thì cộng thưởng cố định trong quỹ 10%.
10. **B1**: năm mục tiêu cân bằng ở khối 6.

### Còn mở

- **Bản 2:** bảy việc V1–V7 ở B2.11, và ghi các sửa của B2.9 vào `02-quyet-dinh.md` khi Phúc đồng ý.
- **B2:** có dựng bản chơi thử nhỏ trước khi làm cửa hàng đầy đủ không.
- **Ghi vào `02-quyet-dinh.md`:** các điểm đã chốt ở trên chưa được ghi. Cần Phúc đồng ý trước khi sửa file quyết định.
- **Các mục khác trong bảng "Cần chốt" của từng khối** (K1, K3–K5, C4, C5, S3, S5, S6, N2, N4, L1, L3) vẫn là đề xuất, chưa ai chốt.
