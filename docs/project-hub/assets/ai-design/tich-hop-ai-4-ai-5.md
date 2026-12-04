# Handoff: AI-4 và AI-5 đã nối vào luồng chơi

> Viết cho AI (và thành viên nhóm) sắp sửa hoặc mở rộng phần này. Mốc: **11/11/2026**, cập nhật **12/11/2026** (D-131, D-132) và **18/11/2026** (mục 10: chấm ca làm theo checklist). Đọc cùng `AGENTS.md` ở gốc và `AGENTS.md` của thư mục này. Tài liệu này mô tả **code đang chạy**, không phải thiết kế đã chốt: chỗ nào code chọn một cách khi thiết kế còn mở thì ghi ở mục 7.

## 1. Tóm tắt trong 30 giây

- Màn chơi mới (E10–E12, `/quest/:key` → `/run/:id`) gọi máy chủ thật theo `reports/master/api/openapi.yaml`. Đây là mặc định từ 11/11 (`VITE_PLAY_API=http`); `mock` vẫn chạy được cho buổi demo không có máy chủ.
- Câu đóng (CHOICE, ORDERING, PRIORITIZING) được chấm ngay bằng khoá của chuyên gia qua game-core.
- Câu tự luận: API ghi vào PostgreSQL, đẩy job vào queue BullMQ trên Redis, trả 202. **Worker** làm hai việc song song:
  - **AI-5**: panel ba judge (Anthropic, OpenAI, Google) chấm. Gọi qua OpenRouter, chỉ tới endpoint không lưu dữ liệu (ZDR, D-131).
  - **AI-4**: nếu engine cho hỏi vặn thì viết câu hỏi vặn.
- Kết quả về trình duyệt qua SSE `GET /api/v1/stream`, gồm `followup.asked`, `activity.closed`, `answer.graded`, `summary.ready`, `provider.delay`.
- Lượt chơi lưu dưới dạng chuỗi sự kiện chỉ ghi thêm (`run_event`). Trạng thái được tính bằng `foldPlay` của game-core.
- Đã chạy đầu cuối với model thật, qua `curl` và qua Chrome:
  - AI-4 hỏi vặn sau 1,8–5 giây.
  - Panel chấm xong sau 2,5–3,5 giây.
  - Một màn L1 tốn khoảng **0,0026 USD**.
  - Tải lại trang giữa lượt hỏi vặn vẫn mở đúng chỗ.
  - Tắt worker giữa chừng rồi bật lại thì job được xử lý tiếp.

## 2. Chạy local

Cần **PostgreSQL** và **Redis** đang chạy (`brew services start postgresql@17 redis`).

| Biến                               | Ở đâu                       | Ghi chú                                                                                         |
| ---------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------- |
| `DATABASE_URL`, `DIRECT_URL`, JWT… | `apps/api/.env`             | như trước                                                                                       |
| `REDIS_URL`                        | `.env` hoặc `apps/api/.env` | để trống = `redis://localhost:6379`                                                             |
| `OPENROUTER_API_KEY`               | `.env`                      | **bắt buộc cho AI-5**. Tên `OPEN_ROUTER_API_KEY` cũng được nhận (`config/env.ts` `withAliases`) |
| `QWEN_API_KEY`                     | `.env`                      | AI-4 gọi Qwen trực tiếp trước. Không có thì dùng Qwen qua OpenRouter                            |
| `VITE_PLAY_API`                    | `apps/web/.env`             | `http` (mặc định) hoặc `mock`                                                                   |

```sh
pnpm exec prisma migrate deploy --config apps/api/prisma.config.ts   # migration 20261111153249_play_runs_and_assessment
pnpm start            # web :4200, API :3000/api, worker (serve-worker)
pnpm start:worker     # chỉ worker; cùng bản build với API, chạy main.js --worker
node tools/dev/play-e2e.mjs                       # chơi trọn màn L1 qua HTTP, in mọi sự kiện và tổng kết
node tools/dev/play-e2e.mjs SWE_BACKEND_L3_S_INCIDENT   # L3 cần điểm L1–L2 (403 LEVEL_LOCKED nếu chưa có)
pnpm exec nx run @datn/api:judge-try -- --mode=live      # thử riêng AI-5
pnpm exec nx run @datn/api:narrator-try -- --mode=check  # thử riêng AI-4
```

Khi khởi động, worker in ra chuỗi model đang dùng: `Chuỗi dẫn truyện: …`, `Ghế 1: claude-sonnet-5.5 → claude-haiku-5.5`… Có dòng `Panel judge tắt: …` nghĩa là AI-5 không chạy: thiếu key, hoặc vi phạm DC-01.

### Thử các service AI mà không cần UI, DB, Redis: `ai-lab`

`ai-lab` chạy ca làm L3.m2 trong bộ nhớ theo một **kịch bản người chơi** (JSON ở `apps/api/src/scripts/ai-lab/playthroughs/`, là câu giả do nhóm viết). Mỗi việc đi qua `shift.step`, rồi vòng giải `pendingRequest` giống `ShiftTurnProcessor`: AI-4 viết nhịp (`ShiftSceneNarrator`), bộ phán có/không đọc lời người chơi (`ShiftCheckerService`). Cần Node và `pnpm install`, không cần `.env` ở chế độ `fake`.

```sh
pnpm exec nx run @datn/api:ai-lab -- --mode=fake --play=all                # model giả, miễn phí (mặc định)
pnpm exec nx run @datn/api:ai-lab -- --mode=check                          # mỗi model dẫn truyện và mỗi ghế judge một lượt nhỏ: sẵn sàng hay không, vì sao
pnpm exec nx run @datn/api:ai-lab -- --mode=live --play=lam-tot --out=tmp/lab   # gọi thật, TỐN TIỀN
pnpm exec nx run @datn/api:ai-lab -- --mode=live --only=narrator           # chỉ AI-4 chạy thật, bộ phán dùng bản giả
```

Kịch bản có sẵn: `lam-tot` (điều tra, hẹn báo lại, vá đủ ba ý, email có cách kiểm và rollback), `lam-nhanh-quen-hen` (hứa giờ rồi trễ, email thiếu rollback), `lac-de-tan-cong` (lạc đề, chèn lệnh, đòi xem đáp án). Thêm kịch bản = thêm một file JSON; bước có `ifAwait` chỉ chạy khi engine đang chờ đúng loại đó, vì nhánh của engine đổi theo câu trả lời của bộ phán. In ra từng bước, cảnh hiện ra, mỗi lượt gọi AI (loại việc, model, nhịp trả về, kết quả R1–R4 từng lần thử, đáp án có/không kèm câu trích, cờ vừa bật, độ trễ, token, tiền) và `shiftSummary`. `--out` ghi mỗi lượt gọi một file JSON gồm request và response nguyên văn, key thay bằng tên biến. Bước chạy sau ca (chấm bằng AI-5) là một `LabStage` thêm vào `LAB_STAGES` trong `ai-lab/stages.ts`; nhánh lab đã đăng ký bước chấm checklist.

### Chơi thử tự động bằng persona trong AI-3

```powershell
pnpm exec nx run @datn/api:ai-lab -- --play=persona --mode=fake
pnpm exec nx run @datn/api:ai-lab -- --play=persona --mode=live --persona=khach-san --policy=dieu-tra-ky --baseline --limit=2 --budget=0.35 --batch-budget=0.70
```

Mặc định dùng ca `SWE_BACKEND.L3.m2`, với sáu hồ sơ và ba cách chơi. Bốn hồ sơ được rút gọn từ Nemotron-Personas-Vietnam, hai hồ sơ Backend do nhóm đặt để so sánh mức quen nghề. `fake` chạy hai kịch bản có sẵn qua cùng runner, chủ yếu để kiểm tra luồng engine và chấm. `live` dùng model ra quyết định theo từng cảnh, tốn tiền và yêu cầu khai báo `--batch-budget`. Model theo chuỗi cấu hình narrator hiện hành, có thể chọn một họ cụ thể qua `--persona-family=qwen` hoặc `--persona-family=deepseek` nếu có cấu hình phù hợp. Họ model persona phải khác các họ AI-5.

- `--cohort=<file.json>`, `--persona=<id>`, `--policy=all|dieu-tra-ky|lam-voi|hoi-tro-giup` chọn tập thử. `--baseline` thêm ca đối chứng với cùng chính sách và bỏ hồ sơ trong prompt. `--limit` cắt batch, mặc định hai ca khi gọi thật.
- `--max-turns`, `--timeout-ms`, `--budget` giới hạn từng ca. `--batch-budget` theo dõi tổng chi phí gọi model, gồm AI-4, checker, persona và AI-5. Chi phí của lượt gọi lỗi có thể là ước tính theo cận trên.
- `--out=<thư mục>` đổi nơi ghi kết quả, mặc định `apps/api/dist/persona`. Mỗi batch có `batch.json` và thư mục theo ca với `trial.json`, `result.json` và `replay.json`. Dùng `--play=<đường dẫn replay.json>` để chạy lại. `batch.json` lưu cờ, mã case và mẫu audit theo `--audit-seed`. Thư mục `review/` chứa transcript và thao tác cho người chấm duyệt mù trước khi xem điểm AI-5.
- Bộ chọn mẫu từ Parquet chạy ngoại tuyến bằng Python có `pyarrow`. Tải trước shard của [revision dữ liệu đã ghim](https://huggingface.co/datasets/nvidia/Nemotron-Personas-Vietnam/tree/ec2f7347a07ceca8b8b0d1fe49fbd35ca08201ea/data), chạy lệnh dưới đây rồi rà nghề, kỹ năng và gán mức quen nghề theo ca thử. Có thể lặp `--occupation` để lọc nghề.

```powershell
python apps/api/src/scripts/ai-lab/personas/prepare_cohort.py <shard-1.parquet> <shard-2.parquet> --revision ec2f7347a07ceca8b8b0d1fe49fbd35ca08201ea --seed jobquest-persona-v1 --out cohort.json
```

Batch ghi artifact trong lab và có nguồn `synthetic_persona`. Kết quả model giả xác nhận luồng kỹ thuật. Lượt thật và nhãn độc lập của DE là cơ sở đánh giá chất lượng AI-5 theo D-93. [Ghi chú lý thuyết và kế hoạch](../../../../research/research_notes/Giải%20pháp%20AI%20cho%20JobQuest/persona_agent_playtest.md)

### So sánh AI-5 với decision model trong lab

```powershell
pnpm exec nx run @datn/api:ai-lab -- --play=ai5-eval --mode=fake --decision-model=all
pnpm exec nx run @datn/api:ai-lab -- --play=ai5-eval --mode=fake --input=<result.json>
pnpm exec nx run @datn/api:ai-lab -- --play=ai5-eval --mode=live --fixture=lam-tot --budget=0.35
```

- Mặc định dựng đầu vào từ kịch bản `lam-tot` bằng engine và AI giả. Dùng `--fixture` để chọn kịch bản lab khác. `--input` nhận `result.json` của ca lab đã chấm, gồm ca persona, hoặc `snapshot.json` đã xuất. Chạy lại từ snapshot chỉ gọi judge.
- AI-5 LLM chạy panel checklist hiện hành. Decision model nhận cùng dữ kiện đã khử định danh. Lượt `noul` trả xác suất cho applicability, A/B/C và cờ. Lượt `choice` chọn mã bằng chứng trong đoạn liên quan hoặc cả màn đối với cờ. Game-core kiểm câu trích, áp dụng luật cờ và quy mức cho một judge độc lập. Refusal, câu thiếu hoặc kiểu sai được báo chưa chấm.
- Panel decision mặc định chạy song song `typesafe/jev-1.14`, `liquid/d1-ultra` và `nace-ai/drex-max`. Hai bên dùng cùng luật trung vị, đa số cờ và `pending` khi thiếu ghế. `--decision-model=all` chạy thêm `perplexity/pplx-decider-v1.2` riêng. Danh sách ba ID phân tách bằng dấu phẩy đổi panel. Một hoặc hai ID chạy từng model để chẩn đoán. Drex Max và Decider V1.2 cùng họ Qwen nên chỉ chọn một trong panel. `--decision-threshold` mặc định 0,5.
- `--budget` là ngân sách cho một lần so sánh. Ba ghế decision giữ chỗ ngân sách chung trước khi gọi song song, sau đó ghi số thực tế từ `usage.cost`. Lượt gọi d1-ultra dự phòng chi phí theo số câu hỏi trong request.
- Mỗi lần chạy xuất `snapshot.json` và `comparison.json` dưới `apps/api/dist/ai5-eval` hoặc thư mục `--out`. Báo cáo lưu hash đầu vào, kết quả hai panel và từng ghế, xác suất decision, bằng chứng, lỗi và điểm ghép cặp theo mục con–đoạn. `decisionPanel` ghi độ trễ và chi phí riêng của panel. Điểm hết giờ được đánh dấu riêng. `live` cần key OpenRouter, tính phí, và hiện dành cho dữ liệu mô phỏng. Dùng `--synthetic` khi đưa artifact giả vào lần chạy live.

Chế độ này chạy thử thuật toán chấm và xuất dữ liệu để đối chiếu. Đánh giá với nhãn DE, hiệu chỉnh ngưỡng và cascade thuộc thí nghiệm sau. [Kế hoạch đánh giá AI-5](../../../../research/research_notes/Giải%20pháp%20AI%20cho%20JobQuest/ai5_decision_vs_llm_evaluation.md) · [OpenRouter Decisions API](https://openrouter.ai/docs/guides/features/decisions)

## 3. Bản đồ code

```
apps/web/src/play/          màn chơi; api/httpPlayApi.ts (fetch + SSE, tự nối lại với Last-Event-ID), store/playSession.ts
apps/api/src/play/          PlayModule (CL-03): run.controller.ts (/api/v1/...), run.service.ts, summary.service.ts, play.dto.ts
apps/api/src/assessment/    AssessmentModule (CL-04): assessment.service.ts (API: tạo job), grading.processor.ts (WORKER),
                            follow-up.service.ts (AI-4 + câu chuyên gia soạn sẵn), transcript.ts (diễn biến cho AI-4)
apps/api/src/core/          CoreModule: queues.ts (BullMQ), stream.service.ts + stream.controller.ts (SSE qua Redis),
                            run-log.service.ts (đọc/ghi run_event có khoá), problem.ts (lỗi RFC 9457)
apps/api/src/worker.module.ts, main.ts --worker      process worker
apps/api/src/ai/            gateway, judge/ (AI-5), narrator/ (AI-4) — không đổi hợp đồng, chỉ được gọi từ worker
packages/game-core/src/domain/play/playRun.ts         sự kiện, foldPlay, 4 điều kiện hỏi vặn, chấm câu đóng, gộp điểm, kết cục
apps/api/prisma/schema.prisma   run_event, answer, assessment, judge_result, judge_score, criterion_grade, ai_job, usage_cost
```

Quy tắc phụ thuộc giữ theo CL-00: `PlayModule → AssessmentModule → AiModule`. API và worker **không gọi nhau**, chỉ nói chuyện qua queue `grading` và stream Redis. Không gọi model trong request HTTP.

## 4. Một câu tự luận đi qua hệ thống

```
Trình duyệt ─POST /api/v1/runs/:id/answers {answerId, activityKey, followupNo, text}
API  RunService.submitAnswer, trong MỘT transaction (RunLogService.update khoá dòng ScenarioRun):
     ├ ghi answer + ai_job + assessment(QUEUED)
     ├ engine quyết hỏi vặn: followUpAllowed() — 4 điều kiện, KHÔNG dựa vào điểm (① 30/10)
     ├ ghi TEXT_SUBMITTED{followUpAllowed}; nếu không hỏi: ghi luôn ACTIVITY_CLOSED
     └ sau commit: enqueue grading job; nếu đã đóng: publish activity.closed
   ← 202 {jobId, answerId, streamEvent:'answer.graded'}
Worker GradingProcessor.process — hai nhánh Promise.allSettled:
     ├ AI-4 (chỉ khi TEXT_SUBMITTED.followUpAllowed và lượt còn 'awaiting'):
     │   NarratorService.narrate (contract activity) → FOLLOWUP_ASKED{source:'ai', provenance}
     │   AI-4 hỏng → câu chuyên gia soạn sẵn (FollowupDoc) → FOLLOWUP_ASKED{source:'expert_default'}
     │   không có cả hai → ACTIVITY_CLOSED. Publish followup.asked / activity.closed
     └ AI-5: JudgePanelService.grade → lưu judge_result/judge_score (mọi lần), usage_cost
         graded  → criterion_grade, assessment GRADED, ANSWER_GRADED, publish answer.graded;
                   nếu người chơi đã bấm kết thúc và hết câu chờ chấm: publish summary.ready
         pending → assessment PENDING, ném lỗi → BullMQ thử lại (5 lần, lùi 15/30/60/120 s);
                   một ghế hỏng hẳn: lượt thử 1–2 chờ, từ lượt 3 gộp hai judge, lấy mức thấp hơn (D-132);
                   hết lượt → FAILED (câu trả lời vẫn giữ, không chấm thay bằng cách khác: D-92)
Trình duyệt nhận sự kiện trên /api/v1/stream → hiện câu hỏi vặn hoặc lời kết
```

Kết thúc màn (`POST /finish`):

- Còn câu chờ chấm: ghi `FINISH_REQUESTED`, trả 202, rồi worker báo `summary.ready`.
- Không còn: chốt ngay và trả 200.

Việc chốt nằm ở `SummaryService.finalize`: chọn kết cục, ghi `ScenarioRun`, `RunEvidence`, `UserBandSkill`, và `RUN_FINISHED`. Nhờ đó hồ sơ, bản đồ và việc mở cấp của prototype đọc được lượt chơi mới. `GET /summary` cũng chốt nếu đã đủ điều kiện, vì worker không import PlayModule.

## 5. Hợp đồng

**Endpoint** (đều dưới `/api/v1`, lỗi theo `application/problem+json` có `code`):

| Endpoint                                  | Trả về                                                                 | Lỗi đáng chú ý                                                |
| ----------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| `POST /runs` `{enrolmentId, taskId}`      | 201 mới / 200 lượt dở cùng nhiệm vụ                                    | 403 `LEVEL_LOCKED`, 409 `SCENARIO_UNAVAILABLE`                |
| `GET /runs/:id`, `GET /runs/:id/activity` | `Run`, `ActivityView`                                                  | 409 `INVALID_TRANSITION` khi hết hoạt động                    |
| `POST /runs/:id/answers`                  | 200 `AnswerResult` (câu đóng) / 202 `JobAccepted` (tự luận)            | 422 `ANSWER_INVALID` kèm `errors[]`, 409 `INVALID_TRANSITION` |
| `POST /runs/:id/hints`                    | `{npcKey, text, hintUsed:true}`; không bao giờ trừ điểm                | 404 khi không có gợi ý                                        |
| `POST /runs/:id/flags`                    | 204                                                                    |                                                               |
| `POST /runs/:id/finish`                   | 200 `ScenarioSummary` / 202                                            | 409 khi chưa hết hoạt động                                    |
| `GET /runs/:id/summary`                   | `ScenarioSummary`                                                      | 404 khi chưa sẵn sàng                                         |
| `GET /stream`                             | SSE, mỗi tin có `id` (id Redis Stream); gửi `Last-Event-ID` để nhận bù |                                                               |
| `GET /releases/:key@:version`             | `Scenario` của game-core                                               | **ngoài hợp đồng**: thay CDN khi chạy local                   |

Một số điểm cụ thể:

- `taskId` là khoá kịch bản (`SWE_BACKEND_L1_S_EXEC`), chưa phải uuid.
- `enrolmentId` được nhận nhưng chưa dùng; quyền vào cấp kiểm bằng tiến độ, như luồng cũ.
- Gửi lại cùng `answerId` thì nhận đúng kết quả cũ (NFR-04).
- `ActivityView.followup` là **trường thêm ngoài hợp đồng**: câu hỏi vặn đang chờ trả lời, để mở lại màn khi trình duyệt mất trạng thái.

**Payload trên stream** (`{type, runId, jobId?, payload}`):

- `answer.graded`: `{answerId, activityKey, followupNo, score: 0|1|2|null, counterproductive}`
- `followup.asked`: `{activityKey, followupNo, npcKey, name, question}`
- `activity.closed`: `{activityKey, closingLine, nextActivityKey|null}`
- `provider.delay`: `{waitingFor: 'summary'}`. Chỉ phát khi người chơi đang chờ tổng kết; lúc chơi thì việc chấm chậm không chặn ai.
- `summary.ready`: `{}`

**Sự kiện lượt chơi** (`run_event.type`, kiểu `PlayEvent` trong game-core): `RUN_STARTED`, `CLOSED_ANSWERED`, `TEXT_SUBMITTED`, `FOLLOWUP_ASKED`, `ANSWER_GRADED`, `ACTIVITY_CLOSED`, `HINT_VIEWED`, `CONTENT_FLAGGED`, `FINISH_REQUESTED`, `RUN_FINISHED`. Chỉ ghi thêm qua `RunLogService.update` hoặc `begin`, không sửa, không xoá. Thêm loại mới thì sửa `applyPlayEvent` và test của nó trước.

## 6. Muốn đổi X thì sửa ở đâu

| Muốn                                                             | Sửa                                                                                                                                              |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Đổi model judge, bậc chính, giá, endpoint ZDR                    | `ai/gateway/models.ts` (`JUDGE_MODELS`, `judgePanel({primaryTier})`); tra `GET /api/v1/endpoints/zdr`; kiểm bằng `judge-try --mode=live`         |
| Đổi temperature, trần token, timeout, số lần thử của judge       | `ai/judge/judge.profile.ts` (tăng `version`)                                                                                                     |
| Đổi luật chấm ca làm (quy ra mức, cờ, ép về 0), thư viện câu hỏi | `packages/game-core/src/shift/grading/` (thư viện chép từ spec, sửa spec thì sửa `library.ts`; xem mục 10)                                       |
| Đổi prompt, khuôn json, trần token của judge ca làm              | `ai/judge/prompts/judge.v2.ts` (tạo `judge.v3.ts` khi sửa), `checklist.prompt.ts`, `CHECKLIST_PROFILE`                                           |
| Đổi chính sách khi một ghế hỏng (chờ hay gộp 2)                  | `JUDGE_PROFILE.whenOneJudgeDown`, `lowerOf2FromAttempt` (D-132)                                                                                  |
| Đổi luật được hỏi vặn                                            | `followUpAllowed` trong `playRun.ts`, kèm test                                                                                                   |
| Đổi số lần thử lại hoặc độ lùi của job chấm                      | `core/queues.ts` (`GRADING_ATTEMPTS`, `GRADING_BACKOFF_MS`)                                                                                      |
| Chuyển AI-4 sang contract nhịp (D-130, `narrateScene`)           | `assessment/follow-up.service.ts`. Cần runtime dạng cảnh/seed mới, chưa có (xem 7)                                                               |
| Thêm ghi chú phản hồi ẩn do model viết (SD-01 bước cuối)         | job mới trong worker sau `ANSWER_GRADED`. Chờ câu hỏi ③ của thiết kế AI-4                                                                        |
| Nối sổ chi phí vào trần mỗi phiên (NFR-11)                       | `JudgePanelService.grade({budgetUsd})` và `narrate({budgetUsd})` đã nhận tham số; chỉ còn thiếu cấu hình trần và chỗ cộng `usage_cost` theo lượt |

## 7. Lệch thiết kế và việc còn mở (đọc trước khi "sửa cho đúng")

Mục 1 và 2 đã thành quyết định ngày 12/11 (D-131, D-132). Các mục còn lại là **lựa chọn của code**, chưa phải quyết định của nhóm; đừng ghi chúng vào `02-quyet-dinh.md` như đã chốt. Mục 4–7 là phần game design (Phúc), chờ D-95/D-116.

1. ✅ **Gọi judge qua OpenRouter: D-131** (thay một phần D-100). Mỗi request gửi `zdr: true` và chỉ một endpoint ghi sẵn: Claude trên `google-vertex/global`, GPT trên `azure`, Gemini trên `google-vertex/global`, cùng giá niêm yết với API gốc. Dữ liệu vẫn xử lý ở nước ngoài, nên hồ sơ chuyển dữ liệu ra nước ngoài (07 mục E) vẫn cần. Báo cáo §5.2.3, §5.3.6, §5.3.10 còn ghi theo D-100.
2. ✅ **Một ghế hỏng cả hai bậc: D-132.** Job chấm thử lượt 1–2 thì chờ (D-108). Từ lượt 3 (sớm nhất khoảng 45 giây sau lần nộp) thì gộp hai judge còn lại theo SD-01, lấy mức thấp hơn, ghi `method = lower_of_2` để chuyên gia lọc ra xem lại. Còn ít hơn hai judge thì vẫn chờ, rồi FAILED.
3. **Thời điểm chấm và hỏi vặn** theo ① ngày 30/10: song song, AI-4 không chờ điểm. Report và SD-01 còn mô tả chấm trước rồi mới hỏi.
4. **Mức một hoạt động** = mức thấp nhất trên các tiêu chí có xét. Mỗi tiêu chí lấy mức cao nhất qua câu chính và câu trả lời hỏi vặn. Luật gộp chính thức chờ D-95/D-116.
5. **"Không xét"** khi ít nhất nửa số judge nói không xét. **Cờ phản tác dụng** theo đa số. Cả hai đều tạm.
6. **Điểm phạt phản tác dụng** (D-116) và quỹ điểm theo band (D-114) chưa vào runtime: điểm cộng bằng tổng mức, như prototype.
7. **Kết cục SECRET** không mở được ở luồng này, vì điều kiện cũ là so khớp từ khoá (D-101 chờ game design). **Sự kiện xen ngang** (`randomEvent`) chưa làm.
8. **AI-4 dùng contract activity** (`narrate`, prompt `narrator.v2`), không dùng contract nhịp D-130. Nội dung chơi được hiện vẫn ở dạng activity.
9. **Nhận xét cuối màn** ghép từ lý do và câu trích của judge cùng mốc rubric, không có ghi chú do model viết riêng (câu ③ còn mở). Lý do của judge đôi khi nhắc "mức 2": đó là chữ của judge, hiện nguyên văn.
10. **Schema DB** bám ERD-05/06/07 nhưng dùng khoá chuỗi thay cho uuid tới `rubric_criterion`, `task`, `release` (ERD-03/04 chưa có). `judge_score` thêm cột `rationale`. Chưa có `model_config`, `prompt_template`.
11. **Phiên đăng nhập** đi bằng cookie; hợp đồng ghi Bearer (Bearer vẫn được nhận).
12. **Không có circuit breaker cho judge**: cả ba judge cùng là provider `openrouter`. Breaker theo provider sẽ ngắt cả panel khi một họ hỏng. Chấm chạy nền và D-132 đã giới hạn thời gian chờ, nên chưa cần breaker theo model.

## 8. Những điều đã đo hoặc kiểm thật (11–12/11/2026)

- **Không endpoint judge nào nhận `temperature`** (Claude 5.5, GPT-6 từ 11/11; Gemini trên Vertex từ 12/11). Gửi kèm `require_parameters` thì bị từ chối. Adapter bỏ tham số này theo `ModelSpec.supports.temperature`. Độ ổn định của judge phải đo ở §7.3.2.
- **Mức suy nghĩ** (`ModelSpec.minReasoning`): Haiku 5.5 và GPT-6 Luna nhận `reasoning.effort: none`. Sonnet 5.5, GPT-6.1 Sol và Gemini 3.x báo "Reasoning is mandatory…", còn `minimal` thì chạy và báo 0 token suy nghĩ. **Trước 12/11, bậc dự phòng của Claude và GPT luôn bị trả 400**, nên chưa bao giờ chấm được. Đã sửa và thử thật với `judge-try --tier=mid`.
- **ZDR (12/11):** `GET /api/v1/endpoints/zdr` (không cần key) liệt kê endpoint không lưu dữ liệu. Gửi `zdr: true` kèm host không ZDR thì OpenRouter trả 404 "No endpoints found matching your data policy". Thời gian chấm một lô qua endpoint ZDR: Haiku 1,9–4,0 s, Luna 2,4–4,3 s, Flash-Lite 1,5–2,2 s. Ở bậc dự phòng: Sonnet 3,8 s, Sol 6,7 s (sát timeout 7 s của D-109), Gemini 3.8 Flash 5,0 s.
- **Chi phí một màn L1**: Qwen (AI-4) khoảng 0,0004 USD; ba judge chấm hai câu khoảng 0,0021 USD.
- **Số token đầu vào khác nhau theo họ** với cùng một prompt: Claude khoảng 2.250, GPT khoảng 1.100, Gemini khoảng 960.
- **`@nestjs/bullmq` 12 chỉ có bản ESM**, nên code dùng thẳng `bullmq` (bản CommonJS). BullMQ 6 cần cài `ioredis` riêng (đã thêm vào `package.json` gốc).
- **Chạy test hay build có thể sinh lại** `packages/game-core/data/game-data.json` từ dữ liệu nghề mới hơn. Đừng commit kèm nếu task không về dữ liệu.

## 9. Kiểm khi sửa

```sh
pnpm exec nx run-many -t lint typecheck build test     # test mới: playRun.spec, follow-up.service.spec, transcript.spec, summary.spec
pnpm exec nx format:check --base=origin/main
node tools/dev/play-e2e.mjs                            # đầu cuối, model thật
```

## 10. Chấm luồng ca làm theo checklist có/không (18/11/2026)

Đường chấm cho luồng ca làm (D-116, thư viện câu hỏi `occupation-data/specs/spec-checklist-softskill.md` v4.1). Chạy độc lập với `grade(...)` của luồng activity; hai đường không dùng chung prompt và không đổi nhau. **Đã nối vào worker và HTTP từ 21/11 (mục 11)**; seed L3.m2 có `observes` nháp (AI soạn, chờ DE duyệt).

**Có gì mới**

- `packages/game-core/src/shift/grading/`, export qua `shift` (thuần, không gọi model):
  - `library.ts`: 7 nhóm, 43 mục con, 13 cờ, luật trùng, cờ nặng. Chép từ spec; `grading.spec.ts` đọc lại spec và so khớp từng ô.
  - `observe.ts`: `ObserveItem { sub, from, signs? }` theo E1 và `lintObserves`.
  - `evidence.ts`: `evidenceSegments(state, ctx, observes)` dựng đoạn bằng chứng, `verifyQuote`.
  - `scoring.ts`: `checkOutput` (kiểm câu trích), `itemLevel` (A → 1, A và B hoặc C → 2, không A → 0, không xét → null), `normalizeFlags`, `consensusFlags`, `pairLevels` (ép về 0), `subLevels`, `groupScores`.
  - 5 mục con cho L3.m2 (4.2, 7.1, 1.5, 7.4, 1.1) nay nằm trong `observes` của seed. **Nháp do AI soạn để test, chưa DE duyệt.**
- `apps/api/src/ai/judge/`: `prompts/judge.v2.ts`, `checklist.prompt.ts`, `checklist.output.ts`, `checklist.combine.ts`, `checklist.segments.ts`, `checklist.types.ts`, `CHECKLIST_PROFILE` trong `judge.profile.ts`, và `JudgePanelService.gradeChecklist(...)`.

**Luồng**

1. `shift.evidenceSegments(state, ctx, observes)` → mỗi nơi lấy bằng chứng (nút hay `pha`) một đoạn. Mỗi lượt nói có mã: `t<seq>` (dòng người chơi trong sổ lời), `act<NN>` (dòng nhật ký hành động), `art_<id>` (bài nộp của nút, cả form là một lượt). Kèm dữ kiện đã mở và quy định đã được nghe.
2. `gradeChecklist({ jobId, segments, observes, identity?, budgetUsd?, whenOneJudgeDown?, contentVersion? })`: khử định danh, mỗi ghế judge nhận cả màn trong **một** lượt gọi (cờ xét ở cấp màn nên phải thấy mọi đoạn), trả lời có/không kèm câu trích, không tự cho mức.
3. Code kiểm câu trích (chuỗi con sau chuẩn hoá khoảng trắng của đúng lượt, hoặc mã hành động có thật), quy ra mức, gộp panel bằng `combineJudgments` (trung vị ba, mức thấp hơn của hai, D-132).
4. Kết quả: `graded` (mức từng cặp mục con–đoạn, mức mục con trong màn, cờ đã giao nhóm), `pending` hoặc `unavailable`; kèm bản ghi mỗi lượt gọi (model, prompt version, token, tiền, độ trễ, số câu "có" bị bỏ vì trích sai).

**Lựa chọn tạm của code** (chưa phải quyết định của nhóm; đừng ghi vào `02-quyet-dinh.md`):

1. "Không xét" khi ít nhất nửa số judge nói không xét; cờ theo đa số (hai judge thì cả hai). Cùng hai luật tạm của `judge-combine.ts`.
2. Cờ nặng (C4, C5, C6, C8) ép về 0 chỉ khi **panel** đã bật cờ, không phải khi một judge nêu. Mục con mang cờ trong cột Cờ bị ép cả khi judge nói "không xét" (luật 5: seed đã dựng thì luôn xét).
3. Cặp cờ gần nhau (C12>C1, C5>C4, C8>C13, C6>C8) chỉ giữ cờ cụ thể khi cùng một **lượt nói**; spec nói "một câu", code chỉ kiểm được theo lượt.
4. Câu trích sai thì câu đó tính "không", **không gọi lại model** (luật 6). Chỉ thiếu cặp, sai mã hay sai khuôn mới chấm lại.
5. Nút đóng (trắc nghiệm, đếm giờ) không vào đoạn: chấm bằng profile phương án (spec, "Phạm vi"), chưa có. Chữ phương án người chơi chọn bị loại; lời nói thêm sau reaction thì giữ. Hết giờ mà người chơi không nói thêm gì: mức 0, không cờ, không qua judge (D-86). Nút chưa tới: không có đoạn, không xét.
6. Đoạn `pha` gồm lời trong trò chuyện, tin kênh chung, nhật ký hành động. **Mô tả bản vá (ô gõ ở artefact `ban_va`) chưa vào đoạn nào**, vì spec định nghĩa pha là chat cộng hành động. `review:*` (Nhìn lại ca) cũng ngoài đoạn.
7. Dữ kiện đưa cho judge lấy chữ lúc cuối màn (`factText`), không dựng lại theo giờ; một dữ kiện đổi theo đồng hồ (f2) sẽ hiện bản mới nhất. Quy định "đã được nghe" = nút `told_at` đã mở tới cuối đoạn; chỉ dùng `pack.rules`, không đọc riêng `limits` của seed.
8. `CHECKLIST_PROFILE`: 4.000 token ra, 30 giây một lượt. **Khởi đầu chưa đo**; cần đo ở §7.3.
9. Hệ số phạt và `groupScores`: có hàm, **chưa được gọi** vì chưa có trần nhóm từng màn (`point_budgets.json` chỉ có quỹ theo cấp). Không bịa trần. Dùng hint giảm trọng số: chưa làm, chưa có con số.
10. Prompt `judge-v2` chưa thử trên model thật (không chạy `check`/`live` theo ràng buộc của task); test dùng transport giả.

**Lệch giữa các tài liệu cần nhóm chọn:** spec `spec-checklist-softskill.md` (tiêu đề), `Seed scenario JobQuest.md` E1/E2 và `Hồ sơ JobQuest cơ chế game.md` G5 đều ghi **42** mục con, nhưng bảng trong spec có **43** dòng (nhóm 2 có 2.1–2.7, thêm 2.7 "Xây dựng và giữ quan hệ"), trong khi `packages/game-core/src/profile/softSkills.ts` liệt kê 6 mục ở nhóm 2. Code theo bảng (43); test khoá theo bảng, không theo tiêu đề.

**Kiểm:** `pnpm exec nx run game-core:test` (`shift/grading/grading.spec.ts`) và `pnpm exec nx run @datn/api:test` (`judge/checklist.spec.ts`).

## 11. Chấm ca làm nối vào backend (21/11/2026)

- **Khi nào:** từng đoạn bằng chứng, ngay khi đóng (`shift.closedSegments`: nút `done`; `pha` và `review` khi ca kết thúc). `ShiftLogService.write` ghi `GRADING_REQUESTED` và `ai_job` (`SHIFT_GRADING`, id `<runId>-<đoạn>`) trong cùng transaction với lượt đóng đoạn, rồi đẩy job `shift-segment` vào queue `grading` sau commit. Cả lượt từ API lẫn từ worker (`ShiftTurnProcessor`) đều đi qua đây.
- **Worker:** `GradingProcessor` rẽ theo tên job sang `ShiftSegmentGrader` (`assessment/shift-grading.processor.ts`): `gradeChecklist` một đoạn, ghi `usage_cost`, ghi `SEGMENT_GRADED` (mức từng cặp mục con–đoạn, cờ, model, prompt `judge-v2`, chi phí). Panel chưa đủ judge thì ném lỗi cho BullMQ thử lại (`GRADING_ATTEMPTS` 5, từ lần 3 gộp hai judge, D-132). Hết lượt thì ghi đoạn hỏng (`failed: true`), không chấm thay (D-92). SSE: `judgement.ready {segment}` mỗi đoạn, `summary.ready` khi ca đã hết và mọi đoạn có kết quả.
- **HTTP:** `GET /shift-runs/:id/summary` thêm `grading` (`assessment/shift-grading.view.ts`, tính lại từ sổ sự kiện). Ca chưa có `observes` thì `NOT_AVAILABLE`. Chưa có điểm số: `groupScores` vẫn chưa được gọi vì chưa có trần nhóm từng màn.
- **`AI_MODE=fake`:** cổng `SHIFT_JUDGE` dùng `FakeChecklistJudge` (`ai/judge/fake-checklist.ts`, cùng bản giả của `ai-lab`).
- **Lựa chọn tạm:** cờ xét trong phạm vi từng đoạn (cùng mã cờ có thể lặp ở nhiều đoạn); `SHIFT_RUN_BUDGET_USD` dùng chung cho dẫn truyện, bộ phán và chấm; `pendingTurn` bỏ qua bản ghi `GRADING_REQUESTED`, `SEGMENT_GRADED`. Lệch hợp đồng API: [07 A30](../../07-van-de-mo.md).

## 12. Chấm lặp hàng loạt cho đánh giá AI (3/12/2026)

`ai-lab --play=eval-batch --cases=<thư mục> [--repeat=1..10] [--tier=small|mid] [--out=<thư mục>]` đọc mọi file `snapshot.json` (do `--play=ai5-eval` ghi), chấm lại bằng panel AI-5 đúng như `gradeChecklist` và ghi `predictions.jsonl` (mỗi dòng một mục con × đoạn × lần lặp, kèm mức từng ghế, model, độ tin câu trích), `calls.jsonl` (mỗi dòng một lượt gọi: độ trễ, chi phí, kết quả) và `manifest.json` (sha256 từng snapshot). Trần `--budget` tính cho cả batch. `reports/master/evaluation/analyze.py` đọc các file này; giao thức và hướng dẫn gán nhãn ở `reports/master/evaluation/`. Chỉ mới chạy với model giả: mức do bản giả sinh, không phản ánh chất lượng. Đề xuất lệch D-94 và D-47/D-93: [02 D-134, D-135](../../02-quyet-dinh.md).
