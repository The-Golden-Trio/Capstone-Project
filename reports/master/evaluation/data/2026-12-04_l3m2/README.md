# Dữ liệu đánh giá AI-5 và AI-4, seed `SWE_BACKEND.L3.m2` (3–4/12/2026)

Toàn bộ dữ liệu thô của lần đánh giá thử (pilot) ở report §7.3.4, đủ để **tính lại mọi con số** và để **đo lại khi có đáp án của DE** mà không phải gọi lại model. Giải thích kết quả: [`../../p0-smoke/README.md`](../../p0-smoke/README.md), [`../../ket-qua-eval.html`](../../ket-qua-eval.html).

> Đây là pilot: **một seed**, **ba ván chơi do nhóm viết**, lời NPC do narrator giả theo kịch bản sinh, **chưa có nhãn độc lập**. Không dùng làm bằng chứng cho RP-2 (xem [`../../PROTOCOL.md`](../../PROTOCOL.md)).

## Có gì

| Thư mục                                | Nội dung                                                                                                                                                                                                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `snapshots/`                           | 3 bản **đóng băng** của ván chơi (đoạn bằng chứng đã khử định danh + `observes` của seed). Đây là đầu vào duy nhất của mọi lần chấm; có `inputSha256`, `rubricSha256`                                                                                                                                              |
| `runs/r2-small`, `r2-mid`, `r2-high`   | **Lần chạy chính**: ba bậc, mỗi bậc 3 ván × 3 lần lặp, cùng giới hạn `--max-tokens=8000 --timeout-ms=90000`, kèm đầu ra nguyên văn của model (`--raw`)                                                                                                                                                             |
| `runs/pilot1-*`                        | Lần chạy đầu, giới hạn sản phẩm (4 000 token, 30 s). `pilot1-mid` còn Gemini 3.8 Flash, `pilot1-mid-1run` là một lần chạy mid, không có đầu ra nguyên văn. Chỉ để đối chiếu với report                                                                                                                             |
| `runs/r3-mid`, `r3-high`, `retier.ts`  | Đổi chỗ ghế Google (mid = Gemini 4 Neon, high = Gemini 4 Carbon): **số liệu report §7.3.4 lấy từ `r2-small`, `r3-mid`, `r3-high`**. Sinh lại từ đầu ra `r2-*` bằng `retier.ts` (không gọi model, lệnh chạy ở đầu file); `r2-*` giữ nguyên như đã chạy. `mix-results.json` trong thư mục này cũng theo cách xếp mới |
| `narrator/`                            | Nhật ký AI-4 thật: mỗi lượt dẫn truyện một file (request, câu trả lời nguyên văn, kết quả R1–R4 từng lần thử, độ trễ, tiền) và `*-checker.json`                                                                                                                                                                    |
| `labels/`                              | Mẫu và phiếu gán nhãn cho DE (xem dưới)                                                                                                                                                                                                                                                                            |
| `pilot1-results-small-vs-mid1run.json` | Đầu ra `analyze.py` của lần chạy đầu (dùng cho p0-smoke)                                                                                                                                                                                                                                                           |

Mỗi thư mục `runs/*` có `predictions.jsonl` (mỗi dòng một cặp mục con × đoạn × lần lặp, kèm mức từng ghế, model, câu trích đã kiểm), `calls.jsonl` (mỗi dòng một lượt gọi model: độ trễ, tiền, kết quả, loại lỗi) và `manifest*.json` (hash snapshot, số lần lặp, giới hạn, chi phí).

**`r2-high` là bản gộp:** 5 lần chấm đầu (`manifest-first-5-runs.json`) rồi tài khoản OpenRouter hết credit; 4 lần còn lại chạy bù sau khi nạp (`manifest-fill-lam-tot.json`: `lam-tot` × 3; `manifest-fill-lac-de.json`: `lac-de-tan-cong` × 1, vốn đánh số lặp 1 và đã đổi thành 3 khi gộp). Các lượt gọi của 4 lần chấm hỏng vì hết credit đã bị bỏ khỏi `predictions.jsonl` và `calls.jsonl` gộp.

## Nguồn của dữ liệu (để dựng lại)

|                    |                                                                                                                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Seed               | `occupation-data/seeds/SWE_BACKEND/L3.m2.json` sha256 `38bca5e1…8181e`; gói cấp `L3.pack.json` sha256 `7fd05543…dd3ff`                                                                                                   |
| Ván chơi           | `apps/api/src/scripts/ai-lab/playthroughs/{lam-tot,lam-nhanh-quen-hen,lac-de-tan-cong}.json` (sha256 `f94e7338…`, `beaefcc4…`, `6c96ce8a…`); lời người chơi do nhóm viết                                                 |
| Cách dựng snapshot | `ai-lab --mode=fake --play=ai5-eval --fixture=<tên>` (narrator giả), commit `e13f420`                                                                                                                                    |
| Cách chấm          | `ai-lab --mode=live --play=eval-batch --cases=<snapshots> --repeat=3 --tier=<small\|mid\|high> --max-tokens=8000 --timeout-ms=90000 --raw=true`; prompt judge `judge-v2`                                                 |
| Model từng bậc     | small: claude-haiku-5.5 · gpt-6-luna · gemini-3.5-flash-lite. mid: claude-sonnet-5.5 · gpt-6.2-sol · gemini-4-carbon. high: claude-opus-5.5 · gpt-6.2-astra · gemini-4-neon (qua OpenRouter, endpoint không lưu dữ liệu) |
| Chi phí            | r2-small 0,089 USD · r2-mid 1,052 · r2-high 2,449 (cả hai đợt) · pilot1-small 0,092 · pilot1-mid 0,76                                                                                                                    |

`snapshots/*.snapshot.json` chứa lời người chơi do nhóm viết và lời NPC do bản giả sinh, không có dữ liệu cá nhân thật; không có khoá API nào trong thư mục này (nhật ký chỉ ghi tên biến).

## Ai soạn phần nào (để trình bày đúng nguồn gốc)

| Phần                                                                         | Nguồn                                                                                                                                                      |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seed `L3.m2`, gói cấp `L3.pack`, 3 kịch bản ván chơi                         | Đã có sẵn trong repo từ trước (commit của thành viên nhóm); seed còn cờ `_draft` chờ DE duyệt (BR-05). Cần hỏi người commit để biết ai viết lời người chơi |
| `observes` (5 mục con) và `signs`                                            | Có sẵn trong seed, `_draft_observes` chờ DE duyệt                                                                                                          |
| `label-guide.md`, `labels_tool.py`, `analyze.py`, phiếu gán nhãn             | Soạn với hỗ trợ AI (Claude); chưa nhóm hay DE rà                                                                                                           |
| Khung 15 kịch bản seed (`docs/plans/2026-12-04_de-xuat-seed-danh-gia-ai.md`) | Soạn với hỗ trợ AI; chưa nhóm hay DE rà                                                                                                                    |
| **Nhãn chuẩn**                                                               | **Chưa có.** Mốc tạm là AI bậc mạnh; nhãn của DE hoặc thành viên chấm mù do con người làm sau                                                              |

## Khi có đáp án của DE: đo lại, không cần gọi model

DE chỉ cần gán mức cho **39 cặp** (mục con × đoạn) của 3 ván. Các bước:

```sh
cd reports/master/evaluation
D=data/2026-12-04_l3m2

# 1. DE đọc phiếu (lời người chơi, đoạn, mục con cần chấm) và điền `level` vào bản sao của mẫu
#    labels/sheet-<ca>.md   +   labels/labels.template.jsonl  ->  labels/de.jsonl
#    `level`: 0, 1, 2, hoặc null nếu mục con không có dịp thể hiện; ghi `rater` (tên hoặc mã DE)

# 2. Rà file nhãn: đủ cặp, mức hợp lệ, có rater
python3 labels_tool.py check $D $D/labels/de.jsonl

# 3. Đo từng bậc với nhãn DE (đúng các thước đo của §7.3.2: QWK, SMD, alpha, trích dẫn, độ trễ, chi phí)
for t in r2-small r2-mid r2-high; do
  python3 analyze.py --pred $D/runs/$t/predictions.jsonl --calls $D/runs/$t/calls.jsonl \
                     --labels $D/labels/de.jsonl --out $D/labels/ket-qua-$t.json
done
```

Thử trên máy này bằng nhãn giả lập (lấy từ chính bậc high) cho thấy đường chạy từ file trong repo đến bảng thước đo chạy được; không dùng nhãn giả lập làm kết quả.

**Việc DE cần biết:**

- Chấm theo [`label-guide.md`](../../label-guide.md) và câu hỏi A/B/C của từng mục con ở `occupation-data/specs/spec-checklist-softskill.md`; chỉ chấm lời và hành động của người chơi.
- Lời NPC trong phiếu do **bản giả** sinh (cố định theo kịch bản), không phải AI-4 thật; ý nghĩa tình huống vẫn đủ để chấm lời người chơi, nhưng đây là điểm khác với ván chơi thật.
- `seed` L3.m2 vẫn là bản nháp chờ DE duyệt (BR-05); DE nên duyệt `observes` trước hoặc cùng lúc.
- Cờ phản tác dụng (C1–C13) **chưa** nằm trong nhãn lẫn trong thước đo này; thêm cột riêng nếu cần đo precision/recall của cờ.
- 39 cặp chỉ đủ cho một so sánh sơ bộ. Muốn khoảng tin cậy theo seed cần nhiều seed (14 seed còn lại đang ở mức khung: `docs/plans/2026-12-04_de-xuat-seed-danh-gia-ai.md`).

## Phần chưa lưu và vì sao

- **Lượt gọi hỏng vì hết credit** của lần chạy high đầu (4 lần chấm) và các lần thăm dò nhỏ (`check-*`, `r2-probe`, `one`, `raw`): không dùng cho số nào trong report.
- **Nhãn:** chưa có file nhãn thật. `labels/labels.template.jsonl` chỉ là mẫu (`level` để trống).
