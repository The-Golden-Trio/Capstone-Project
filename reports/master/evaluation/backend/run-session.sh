#!/bin/sh
# Usage: run-session.sh <vus> <out dir>   (API and worker already running; accounts eval000..eval<vus-1> exist)
set -e
VUS=$1; OUT=$2; mkdir -p "$OUT"
[ "$(pgrep -f 'apps/api/dist/main.js --worker' | wc -l)" -eq 1 ] || { echo 'need exactly one worker'; exit 1; }
API=$(pgrep -f 'apps/api/dist/main.js$' | head -1); WRK=$(pgrep -f 'apps/api/dist/main.js --worker' | head -1)
./sample.sh "$API" "$OUT/cpu_api_$VUS.csv" & S1=$!
./sample.sh "$WRK" "$OUT/cpu_worker_$VUS.csv" & S2=$!
k6 run --quiet -e VUS="$VUS" -e HOLD="${HOLD:-5m}" --out csv="$OUT/session_$VUS.csv" session.js > "$OUT/session_$VUS.k6.txt" 2>&1 || true
kill $S1 $S2 2>/dev/null || true; pkill -f "top -pid" || true
python3 analyse.py "$OUT/session_$VUS.csv" api="$OUT/cpu_api_$VUS.csv" worker="$OUT/cpu_worker_$VUS.csv" > "results/session_$VUS.json"
