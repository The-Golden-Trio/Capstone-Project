# Số liệu §7.1 và §7.2 (đo lại 12/12/2026)

Mọi số trong §7.1 (Frontend) và §7.2 (Backend) của `report.md` lấy từ thư mục này. **Đo cục bộ trên một laptop cá nhân**, không dùng server hay cloud: Apple M4 10 nhân, 24 GB, macOS 26.6.2, Node.js 22.21.1, Google Chrome 158, Lighthouse 13.5.0, k6 v1.5.0. PostgreSQL 16.15 và Redis 7.4.12 chạy trong container (OrbStack) trên cùng máy; API, worker, k6 và Chrome cũng cùng máy, nên tranh nhau 10 nhân và kết nối đi qua loopback. Code là `main` ở commit `06f73b5` cộng cây làm việc hôm đó (có `game-data` sinh lại và `report.md`, không phải code được đo). Bản đo ngày 20/10/2026 (M1 Pro, commit `9effe15`, prototype cũ) đã bị thay thế.

Phần §7.3 (`ai-pilot/` và các file còn lại) không đổi.

| Thư mục | Mục báo cáo | Có gì |
|---|---|---|
| `frontend/` | 7.1 | `run.mjs` (Lighthouse, 9 trang x mobile/desktop x 5 lần), `serve.mjs` (server tĩnh có gzip đóng vai CDN), `summary.json` (trung vị 5 lần cho mỗi trang và profile, kèm audit hỏng) |
| `backend/` | 7.2 | `session.js` (hồ sơ phiên explorer: duyệt + chơi trọn ca), `capacity.js` (mô hình mở), `turns.mjs` (một explorer chơi trọn ca, đo ack và sự kiện `turn.done` trên SSE), `register.mjs`, `sample.sh` (CPU và bộ nhớ mỗi giây), `run-session.sh`, `reset.sh`, `analyse.py`, `analyse_capacity.py`, `results/` |

## Chạy lại

Không dùng database dev hay database chung (`apps/api/.env` trỏ vào Supabase của nhóm). Dùng Postgres và Redis cục bộ rồi tạo database riêng:

```sh
docker compose -f infra/local/dev-stack.yml up -d postgres redis
docker exec jobquest-postgres psql -U jobquest -c 'CREATE DATABASE jobquest_eval'
export DATABASE_URL=postgresql://jobquest:jobquest@localhost:5433/jobquest_eval DIRECT_URL=$DATABASE_URL
pnpm exec prisma migrate deploy --config apps/api/prisma.config.ts
pnpm exec nx run @datn/api:seed-content          # kiểm bảng ContentRelease có 1 dòng
pnpm exec nx run @datn/api:build
```

API và worker (cùng một bản build). `AI_MODE=fake` bị cấm khi `NODE_ENV=production` (D-92) nên chạy với `development`; để trống các key model. Trỏ `REDIS_URL` vào đúng cổng Redis đang chạy (có máy map 6380):

```sh
export NODE_ENV=development AI_MODE=fake PORT=3000 REDIS_URL=redis://localhost:6379 GOOGLE_CLIENT_ID=eval
export JWT_ACCESS_SECRET=... JWT_REFRESH_SECRET=...      # >= 32 ký tự
export QWEN_API_KEY= OPENROUTER_API_KEY= DEEPSEEK_API_KEY=
node apps/api/dist/main.js &  node apps/api/dist/main.js --worker &
```

Phải đúng **một** worker (`run-session.sh` kiểm). Tài khoản thử: `eval000`...`eval999`, mật khẩu `evaluation-pass-1`:

```sh
cd reports/master/evaluation/backend
N=1000 FROM=0 node register.mjs
./reset.sh                       # xoá bảng lượt chơi (cần DOCKER_HOST nếu dùng OrbStack)
caffeinate -ims ./run-session.sh 50 out && ./reset.sh && caffeinate -ims ./run-session.sh 500 out && ./reset.sh && caffeinate -ims ./run-session.sh 1000 out
RATES=100,200,300,400,600,800,1000,1500,2000,3000,4000 k6 run --out csv=out/capacity.csv capacity.js
python3 analyse_capacity.py out/capacity.csv out/cpu_api_capacity.csv > results/capacity.json   # CPU lấy từ sample.sh <pid> out/cpu_api_capacity.csv
node turns.mjs eval900 20
```

Frontend:

```sh
cd apps/web && VITE_API_MODE=demo pnpm exec vite build --outDir /đường/dẫn/web-demo
mkdir lh && cd lh && npm i lighthouse@13.5.0 chrome-launcher puppeteer-core && cp .../frontend/{run,serve}.mjs .
node serve.mjs /đường/dẫn/web-demo 4300 &     # đường dẫn tuyệt đối
node run.mjs out 5
```

Bản `demo` (mọi service trả lời trong trình duyệt, tài khoản `demo@jobquest.local`) được dùng vì bản mặc định (`hybrid`) chỉ có auth và feedback gọi API thật, tài khoản mới sẽ thấy màn trống. Phiên và ca đang chơi được ghi một lần qua giao diện rồi nạp vào localStorage của Chrome mới ở mỗi lần đo.

## Lưu ý khi đọc số

- Máy đo vừa chạy API, worker, Postgres, Redis, k6 vừa chạy Chrome. Một nhân M4 nhanh hơn một vCPU cloud, nên trần thông lượng chỉ là cận trên cho giả định "khoảng 300 request nhẹ mỗi giây trên một replica" của §5.3.
- Model là giả (`AI_MODE=fake`): số đo là của hệ thống quanh model (request, transaction, queue, worker, log, SSE), không phải độ trễ hay chi phí model.
- k6 không có client SSE, nên sau mỗi 202 người dùng ảo hỏi lại scene mỗi 0,1 giây (đường dự phòng của §5.3.7). Các request này được ghi riêng (`GET /shift-runs/:id/scene (poll)`); tốc độ request trong báo cáo có số kèm và không kèm chúng.
- Chấm đoạn bằng judge giả báo `unavailable:budget` và bị thử lại: worker ghi 9.831 lần thất bại. Chi phí chấm vì vậy chưa đo, và các lần thử lại nằm trong tải của worker.
- Trang Lighthouse dùng `demo`: không có thời gian gọi API thật, có độ trễ cố ý 0,1 đến 0,9 giây của dữ liệu mẫu. Nút đăng nhập Google không có trong bản này.
- Vài trang desktop (Island, Shift in play) dao động 64 đến 97 giữa 5 lần chạy; trung vị của chúng không ổn định.

## Lần đo hỏng hoặc bỏ (đã chạy lại)

- **Mức 500 và 1.000 đầu tiên:** quên xoá bảng lượt chơi giữa các mức nên người dùng ảo mở lại ca đang dở của mức trước và phát lại từ đầu (hàng trăm lỗi 422). Thêm `reset.sh`.
- **Worker thứ hai còn sót** (mở từ lần khởi động đầu, trỏ nhầm Redis): bộ lấy mẫu CPU lấy nhầm tiến trình này nên CPU worker bằng 0. `run-session.sh` giờ dừng nếu không có đúng một worker; ba mức được đo lại sau khi khởi động lại với Redis database riêng.
- **Mức 500 lần ba:** máy ngủ giữa chừng (cửa sổ đo 1.118 giây thay vì 360, 8.042 lỗi). Chạy lại với `caffeinate`. Mức 1.000 đã chạy hai lần: p95 363 ms rồi 485 ms.
- Giả thuyết "Node đóng kết nối keep-alive sau 5 giây" cho 3 lỗi reset ở mức 500 đã thử bằng 973 request cách nhau 5,0 giây và không tái hiện được; nguyên nhân chưa xác định.
- Lighthouse: bản thử đầu không tìm thấy nút bắt đầu ca (tài khoản demo đã chơi xong nên nút là "Chơi lại"); đã sửa trong `run.mjs`.
