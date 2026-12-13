"""Per-rate summary of the open-model capacity run.
Usage: python3 analyse_capacity.py <k6 csv> <api cpu csv> > results/capacity.json
The api cpu csv is made by sample.sh; each step's CPU is read over its own seconds (first two left out)."""
import csv, collections, json, sys

def pct(xs, p):
    xs = sorted(xs); k = (len(xs) - 1) * p / 100; f = int(k); c = min(f + 1, len(xs) - 1)
    return xs[f] + (xs[c] - xs[f]) * (k - f)

rows, ts = collections.defaultdict(list), collections.defaultdict(list)
err, drop = collections.Counter(), collections.Counter()
for r in csv.DictReader(open(sys.argv[1])):
    sc = r.get("scenario", "")
    if r["metric_name"] == "http_req_duration" and r["name"] != "setup":
        rows[sc].append(float(r["metric_value"])); ts[sc].append(int(r["timestamp"]))
        if not r["status"].startswith("2"): err[sc] += 1
    if r["metric_name"] == "dropped_iterations": drop[sc] += float(r["metric_value"])
cpu = [(int(a), float(b)) for a, b, _ in (l.split(",") for l in open(sys.argv[2]))]
out = {}
for sc in sorted(rows):
    v = rows[sc]; a, b = min(ts[sc]), max(ts[sc]); cc = [c for t, c in cpu if a + 2 <= t <= b]
    out[sc] = dict(offered=int(sc[1:]), requests=len(v), served=round(len(v) / 45, 1), p50=round(pct(v, 50), 1),
                   p95=round(pct(v, 95), 1), p99=round(pct(v, 99), 1), max=round(max(v), 1),
                   dropped=int(drop[sc]), errors=err[sc], cpu_mean=round(sum(cc) / len(cc)), cpu_max=round(max(cc)))
print(json.dumps(out, indent=1))
