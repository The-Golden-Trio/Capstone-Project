#!/usr/bin/env python3
"""Tính các thước đo của report §7.3.2 từ file do `ai-lab --play=eval-batch` ghi.

    python3 analyze.py --pred run/predictions.jsonl --calls run/calls.jsonl --labels labels.jsonl
    python3 analyze.py --self-test

Chỉ dùng thư viện chuẩn: không thêm phụ thuộc cho vài công thức. Ngưỡng ở THRESHOLDS
được chốt trước khi chạy (xem PROTOCOL.md), không sửa sau khi thấy kết quả.
`--labels` nhận file jsonl có caseId, sub, segment, level (nhãn của rater, hoặc
predictions.jsonl của một lần chạy khác như bậc mid); lấy repeat đầu tiên mỗi khoá.
"""
import argparse
import itertools
import json
import math
import random
import sys
from collections import defaultdict

THRESHOLDS = {"qwk": 0.70, "alpha": 0.80, "quotes": 0.99, "p95_panel_ms": 7600, "smd": 0.15}
LEVELS = (0, 1, 2)


def read_jsonl(path):
    with open(path, encoding="utf-8") as f:
        return [json.loads(line) for line in f if line.strip()]


def qwk(a, b, levels=LEVELS):
    """Quadratic weighted kappa giữa hai danh sách mức; None nếu mẫu suy biến."""
    k = len(levels)
    idx = {v: i for i, v in enumerate(levels)}
    n = len(a)
    if n == 0:
        return None
    obs = [[0.0] * k for _ in range(k)]
    for x, y in zip(a, b):
        obs[idx[x]][idx[y]] += 1
    ra = [sum(r) for r in obs]
    rb = [sum(obs[i][j] for i in range(k)) for j in range(k)]
    num = den = 0.0
    for i in range(k):
        for j in range(k):
            w = (i - j) ** 2 / (k - 1) ** 2
            num += w * obs[i][j]
            den += w * ra[i] * rb[j] / n
    return None if den == 0 else 1 - num / den


def alpha_ordinal(units, levels=LEVELS):
    """Krippendorff's alpha, thang thứ bậc. `units`: danh sách các list mức của từng đơn vị."""
    idx = {v: i for i, v in enumerate(levels)}
    k = len(levels)
    o = [[0.0] * k for _ in range(k)]
    for vals in units:
        m = len(vals)
        if m < 2:
            continue
        for i in range(m):
            for j in range(m):
                if i != j:
                    o[idx[vals[i]]][idx[vals[j]]] += 1 / (m - 1)
    nc = [sum(r) for r in o]
    n = sum(nc)
    if n <= 1:
        return None

    def d2(c, kk):
        lo, hi = min(c, kk), max(c, kk)
        return (sum(nc[lo : hi + 1]) - (nc[c] + nc[kk]) / 2) ** 2

    do = sum(o[c][kk] * d2(c, kk) for c in range(k) for kk in range(k)) / n
    de = sum(nc[c] * nc[kk] * d2(c, kk) for c in range(k) for kk in range(k)) / (n * (n - 1))
    return None if de == 0 else 1 - do / de


def smd(pred, lab):
    n = len(pred)
    if n < 2:
        return None
    mp, ml = sum(pred) / n, sum(lab) / n
    vp = sum((x - mp) ** 2 for x in pred) / (n - 1)
    vl = sum((x - ml) ** 2 for x in lab) / (n - 1)
    sd = math.sqrt((vp + vl) / 2)
    return None if sd == 0 else (mp - ml) / sd


def bootstrap_ci(pairs, clusters, fn, reps=1000, seed=1):
    """CI 95% lấy mẫu lại theo cụm (seed tình huống), không theo từng mục: các mục cùng cụm không độc lập."""
    by = defaultdict(list)
    for p, c in zip(pairs, clusters):
        by[c].append(p)
    keys = list(by)
    if len(keys) < 2:  # một cụm thì lấy mẫu lại vô nghĩa
        return None
    rng = random.Random(seed)
    stats = []
    for _ in range(reps):
        sample = [p for c in (rng.choice(keys) for _ in keys) for p in by[c]]
        v = fn([p[0] for p in sample], [p[1] for p in sample])
        if v is not None:
            stats.append(v)
    if len(stats) < reps // 2:
        return None
    stats.sort()
    return stats[int(0.025 * len(stats))], stats[int(0.975 * len(stats)) - 1]


def p95(values):
    v = sorted(x for x in values if x is not None)
    return v[min(len(v) - 1, math.ceil(0.95 * len(v)) - 1)] if v else None


def graded(rows):
    """Bỏ lần chấm không xong, mục hết giờ (luật engine, D-86) và mục 'không xét'."""
    return [r for r in rows if r.get("status") == "graded" and r.get("level") is not None and not r.get("fixed")]


def labelled(rows):
    """Nhãn của người hoặc rater: chỉ cần `level` (0/1/2). `null` là "không xét"; mục hết giờ (luật engine) loại."""
    return [r for r in rows if r.get("level") is not None and not r.get("fixed")]


def key(r):
    return (r["caseId"], r["sub"], r["segment"])


def analyze(pred, calls, labels):
    out = {}
    rows = pred
    total = len(rows)
    ok = graded(rows)
    out["coverage"] = {"rows": total, "graded": len(ok)}

    if labels is not None:
        lab = {}
        for r in labelled(labels):
            lab.setdefault(key(r), r["level"])
        first = {}
        for r in ok:
            if r["repeat"] == min(x["repeat"] for x in ok):
                first[key(r)] = r
        common = [k for k in first if k in lab]
        p = [first[k]["level"] for k in common]
        l = [lab[k] for k in common]
        cl = [first[k].get("seedId") or k[0] for k in common]
        conf = [[0] * 3 for _ in LEVELS]
        for x, y in zip(l, p):
            conf[x][y] += 1
        out["agreement"] = {
            "n": len(common),
            "qwk": qwk(p, l),
            "qwk_ci95": bootstrap_ci(list(zip(p, l)), cl, qwk) if common else None,
            "exact": sum(x == y for x, y in zip(p, l)) / len(common) if common else None,
            "adjacent": sum(abs(x - y) <= 1 for x, y in zip(p, l)) / len(common) if common else None,
            "smd": smd(p, l),
            "confusion_label_rows_pred_cols": conf,
        }
        seats = defaultdict(lambda: ([], []))
        for k in common:
            for s in first[k].get("seats", []):
                if s.get("level") is not None:
                    seats[s["family"]][0].append(s["level"])
                    seats[s["family"]][1].append(lab[k])
        out["per_seat_qwk"] = {f: qwk(a, b) for f, (a, b) in seats.items()}

    by_unit = defaultdict(dict)
    for r in ok:
        by_unit[key(r)][r["repeat"]] = r["level"]
    runs = {rep for u in by_unit.values() for rep in u}
    units = [list(u.values()) for u in by_unit.values() if len(u) == len(runs) and len(u) > 1]
    out["consistency"] = {
        "repeats": len(runs),
        "units": len(units),
        "alpha": alpha_ordinal(units) if units else None,
        "identical_share": sum(len(set(u)) == 1 for u in units) / len(units) if units else None,
    }

    per_run = {}
    for r in ok:
        per_run[(r["caseId"], r["repeat"])] = r.get("quoteChecks", [])
    yes = sum(q["yes"] for qs in per_run.values() for q in qs)
    bad = sum(q["rejected"] for qs in per_run.values() for q in qs)
    out["quotes"] = {"yes": yes, "real_share": None if yes == 0 else 1 - bad / yes}

    if calls:
        out["latency_ms"] = {"calls": len(calls), "p95_per_call": p95([c["latencyMs"] for c in calls])}
        cost = defaultdict(float)
        for c in calls:
            cost[(c["caseId"], c["repeat"])] += c.get("costUsd") or 0
        out["cost_usd_per_case_run"] = {"mean": sum(cost.values()) / len(cost), "runs": len(cost)}
        first_try = [c for c in calls if c["attempt"] == 1]
        groups = defaultdict(list)
        for c in calls:
            groups[(c["caseId"], c["repeat"], c["slot"])].append(c["outcome"])
        out["schema"] = {
            "valid_first_try": sum(c["outcome"] == "accepted" for c in first_try) / len(first_try) if first_try else None,
            "valid_after_retry": sum("accepted" in o for o in groups.values()) / len(groups) if groups else None,
        }
    return out


def narrator_report(directory):
    """Luật R1–R4 của AI-4 từ nhật ký `ai-lab --out` (file `*-narrator.json` mỗi lượt dẫn truyện)."""
    import glob
    import os

    turns = []
    for f in sorted(glob.glob(os.path.join(directory, "*", "*-narrator.json"))):
        d = json.load(open(f, encoding="utf-8"))
        turns.append((os.path.basename(os.path.dirname(f)), d))
    by_rule = defaultdict(int)
    for _, d in turns:
        for a in d["narratorAttempts"]:
            for v in a.get("violations") or []:
                by_rule[v["rule"]] += 1
    first = [d["narratorAttempts"][0]["outcome"] == "accepted" for _, d in turns if d["narratorAttempts"]]
    done = [d for _, d in turns if d["status"] == "ok"]
    lat = [d["elapsedMs"] for d in done]
    attempts = [a for _, d in turns for a in d["narratorAttempts"]]
    return {
        "turns": len(turns),
        "unavailable": sum(d["status"] != "ok" for _, d in turns),
        "first_pass_rate": sum(first) / len(first) if first else None,
        "attempts": len(attempts),
        "violations_by_rule": dict(by_rule),
        "p95_turn_ms": p95(lat),
        "cost_usd_total": sum(d["provenance"]["costUsd"] for d in done if d.get("provenance")) or None,
    }


def modal(levels):
    """Mức xuất hiện nhiều nhất qua các lần lặp; hoà thì lấy mức thấp hơn (thận trọng)."""
    c = defaultdict(int)
    for v in levels:
        c[v] += 1
    best = max(c.values())
    return min(v for v, n in c.items() if n == best)


def compare_tiers(runs):
    """Bảng họ × bậc. `runs`: {bậc: (predictions, calls)}.

    Mốc so của họ F là mức (mode qua các lần lặp) của hai họ còn lại ở bậc mạnh nhất (high, không có thì mid),
    chỉ lấy cặp hai họ ấy cùng mức: bỏ chính F khỏi mốc để không tự so với mình.
    shortcut: mốc vẫn là model cùng prompt `judge-v2`, không độc lập; thay bằng nhãn rater/DE khi có.
    """
    seat = {}  # (bậc, họ) -> {(ca, mục, đoạn): [mức qua các lần lặp]}
    panel = {}
    quotes = defaultdict(lambda: [0, 0])
    for tier, (pred, _) in runs.items():
        seen = set()
        for r in graded(pred):
            panel.setdefault(tier, defaultdict(list))[key(r)].append(r["level"])
            for s_ in r.get("seats", []):
                if s_.get("level") is not None:
                    seat.setdefault((tier, s_["family"]), defaultdict(list))[key(r)].append(s_["level"])
            run = (r["caseId"], r["repeat"])
            if run in seen:
                continue
            seen.add(run)
            for q, s_ in zip(r.get("quoteChecks", []), r.get("seats", [])):
                quotes[(tier, s_["family"])][0] += q["yes"]
                quotes[(tier, s_["family"])][1] += q["rejected"]
    ref_tier = next((t for t in ("high", "mid") if t in runs), next(iter(runs)))
    families = sorted({f for (_, f) in seat})
    ref_modal = {f: {k: modal(v) for k, v in seat.get((ref_tier, f), {}).items()} for f in families}
    rows = []
    for tier, (pred, calls) in runs.items():
        # Chỉ tính lượt gọi của các lần chấm xong; lần hỏng (ví dụ hết credit) không phải số đo của model.
        done = {(r["caseId"], r["repeat"]) for r in pred if r.get("status") == "graded"}
        calls = [c for c in calls if (c["caseId"], c["repeat"]) in done]
        runs_n = len(done) or 1
        for f in families:
            others = [ref_modal[o] for o in families if o != f]
            ref = {k: others[0][k] for k in others[0] if all(k in o and o[k] == others[0][k] for o in others[1:])}
            mine = seat.get((tier, f), {})
            common = [k for k in mine if k in ref]
            p = [modal(mine[k]) for k in common]
            l = [ref[k] for k in common]
            lat = [c["latencyMs"] for c in calls if c["family"] == f]
            cost = sum(c.get("costUsd") or 0 for c in calls if c["family"] == f)
            y, b = quotes[(tier, f)]
            model = next((c["modelKey"] for c in calls if c["family"] == f), None)
            rows.append({
                "tier": tier, "family": f, "model": model, "n": len(common),
                "qwk_vs_other_two": qwk(p, l),
                "exact_vs_other_two": sum(x == z for x, z in zip(p, l)) / len(common) if common else None,
                "alpha_repeats": alpha_ordinal([v for v in mine.values() if len(v) > 1]),
                "quotes_real": None if y == 0 else 1 - b / y,
                "latency_median_ms": sorted(lat)[len(lat) // 2] if lat else None,
                "latency_p95_ms": p95(lat),
                "cost_usd_per_playthrough": cost / runs_n,
            })
        pm = panel.get(tier, {})
        rows.append({
            "tier": tier, "family": "panel (median)", "model": None,
            "n": len(pm),
            "alpha_repeats": alpha_ordinal([v for v in pm.values() if len(v) > 1]),
            "cost_usd_per_playthrough": sum(c.get("costUsd") or 0 for c in calls) / runs_n,
            "latency_p95_ms": p95([c["latencyMs"] for c in calls]),
        })
    # Panel mỗi bậc thấp hơn so với panel bậc mạnh nhất (mode qua các lần lặp).
    for lo in [t for t in runs if t != ref_tier]:
        a, b = panel.get(lo, {}), panel.get(ref_tier, {})
        common = [k for k in a if k in b]
        rows.append({"tier": f"{lo} vs {ref_tier}", "family": "panel (median)", "n": len(common),
                     "qwk_vs_other_two": qwk([modal(a[k]) for k in common], [modal(b[k]) for k in common])})
    return rows


def simulate_mixed(runs, small="small", mid="mid", ref="high"):
    """Hậu kiểm không gọi model: ghép ghế bậc rẻ với bậc vừa từ các lần chạy đã lưu (report §7.3.4).

    Cấu hình: rẻ thuần, vừa thuần, ghép ghế (k ghế rẻ + 3-k ghế vừa, trung vị ba ghế), và cascade
    (panel rẻ chấm trước, chuyển panel vừa khi ba ghế rẻ không đồng mức hoặc cờ `highDisagreement`).
    Mốc và cách tính như `compare_tiers`: mốc = mode của panel bậc mạnh qua các lần lặp.
    shortcut: một lượt gọi thật chấm cả ván, nên chi phí cascade ở đây giả định giá tỉ lệ với số mục;
    mục `forcedZero` lấy theo hàng của panel vừa; làm cascade thật khi nhóm chọn thiết kế này.
    """
    rows = {t: {(*key(r), r["repeat"]): r for r in graded(runs[t][0])} for t in (small, mid, ref)}
    runs_done = {t: {(r["caseId"], r["repeat"]) for r in runs[t][0] if r.get("status") == "graded"} for t in (small, mid)}
    cost = defaultdict(float)  # (bậc, họ) -> USD cho mỗi ván
    for t in (small, mid):
        for c in runs[t][1]:
            if (c["caseId"], c["repeat"]) in runs_done[t]:
                cost[(t, c["family"])] += (c.get("costUsd") or 0) / len(runs_done[t])
    fams = sorted({f for (_, f) in cost})
    full = [k for k in rows[small] if k in rows[mid] and k in rows[ref]]
    units = sorted({k[:3] for k in full})
    ref_level = {u: modal([rows[ref][k]["level"] for k in full if k[:3] == u]) for u in units}

    def seat_levels(t, k):
        s = {x["family"]: x["level"] for x in rows[t][k]["seats"]}
        return s if all(s.get(f) is not None for f in fams) else None

    usable = [k for k in full if seat_levels(small, k) and seat_levels(mid, k)]
    units = sorted({k[:3] for k in usable})
    out = []

    def add(name, level_of, price, escalated=None):
        per = defaultdict(list)
        for k in usable:
            per[k[:3]].append(level_of(k))
        pred = [modal(per[u]) for u in units]
        lab = [ref_level[u] for u in units]
        out.append({"config": name, "n": len(units), "qwk_vs_high": qwk(pred, lab),
                    "exact": sum(a == b for a, b in zip(pred, lab)) / len(units),
                    "alpha_repeats": alpha_ordinal([v for v in per.values() if len(v) > 1]),
                    "escalated_share": escalated, "cost_usd_per_playthrough": price})

    add("small panel", lambda k: rows[small][k]["level"], sum(cost[(small, f)] for f in fams))
    add("mid panel", lambda k: rows[mid][k]["level"], sum(cost[(mid, f)] for f in fams))
    for n_small in (1, 2):
        for cheap in itertools.combinations(fams, n_small):
            def level(k, cheap=cheap):
                if rows[mid][k]["forcedZero"]:
                    return 0
                s, m = seat_levels(small, k), seat_levels(mid, k)
                return sorted((s if f in cheap else m)[f] for f in fams)[1]
            add("small %s + mid %s" % ("+".join(cheap), "+".join(f for f in fams if f not in cheap)), level,
                sum(cost[(small if f in cheap else mid, f)] for f in fams))
    for name, trigger in (("cascade: any small seat differs", lambda k: len(set(seat_levels(small, k).values())) > 1),
                          ("cascade: highDisagreement flag", lambda k: rows[small][k]["highDisagreement"])):
        esc = {k: trigger(k) for k in usable}
        share = sum(esc.values()) / len(esc)
        add(name, lambda k, esc=esc: rows[mid if esc[k] else small][k]["level"],
            sum(cost[(small, f)] for f in fams) + share * sum(cost[(mid, f)] for f in fams), share)
    return out


def verdict(out):
    t = THRESHOLDS
    rows = []

    def add(name, value, thr, ge=True, fmt="{:.3f}"):
        ok = None if value is None else (value >= thr if ge else value <= thr)
        rows.append((name, "n/a" if value is None else fmt.format(value), ("≥ " if ge else "≤ ") + str(thr), {True: "ĐẠT", False: "KHÔNG ĐẠT", None: "chưa đo"}[ok]))

    a = out.get("agreement")
    add("QWK panel vs nhãn", a and a["qwk"], t["qwk"])
    add("|SMD| panel vs nhãn", a and a["smd"] is not None and abs(a["smd"]) or None, t["smd"], ge=False)
    add("Krippendorff alpha (lặp)", out["consistency"]["alpha"], t["alpha"])
    add("Trích dẫn có thật", out["quotes"]["real_share"], t["quotes"])
    lat = out.get("latency_ms")
    add("p95 độ trễ mỗi lượt gọi (ms)", lat and lat["p95_per_call"], t["p95_panel_ms"], ge=False, fmt="{:.0f}")
    return rows


def self_test():
    # QWK tái hiện pilot keyword (reports/master/evaluation/ai-pilot/results.json): 0,297.
    here = __file__.rsplit("/", 1)[0]
    res = json.load(open(here + "/ai-pilot/results.json", encoding="utf-8"))
    m = {"-1": 0, "0": 1, "+2": 2}
    q = qwk([m[r["keyword"]] for r in res["rows"]], [m[r["designed"]] for r in res["rows"]])
    assert abs(q - res["qwk"]) < 1e-9, (q, res["qwk"])
    assert qwk([0, 1, 2, 2], [0, 1, 2, 2]) == 1
    # alpha: đồng thuận hoàn toàn = 1; hai rater đảo ngược hoàn toàn trên mẫu nhị phân = -0,75 (tính tay).
    assert alpha_ordinal([[0, 0], [1, 1], [2, 2], [0, 0]]) == 1
    a = alpha_ordinal([[0, 1], [0, 1], [1, 0], [1, 0]], levels=(0, 1))
    assert abs(a + 0.75) < 1e-9, a
    assert p95(list(range(1, 101))) == 95
    assert modal([2, 1, 2]) == 2 and modal([0, 2]) == 0
    # simulate_mixed: nếu bậc rẻ và bậc vừa là cùng một dữ liệu thì mọi cấu hình cho cùng mức, cascade không chuyển.
    seats = [{"family": f, "level": lv} for f, lv in zip("abc", (0, 1, 1))]
    pr = [{"caseId": "c", "sub": "s", "segment": "g", "repeat": i, "status": "graded", "level": 1, "fixed": None,
           "forcedZero": False, "highDisagreement": False, "seats": seats} for i in (1, 2)]
    cl = [{"caseId": "c", "repeat": i, "family": f, "costUsd": 1.0} for i in (1, 2) for f in "abc"]
    sim = simulate_mixed({t: (pr, cl) for t in ("small", "mid", "high")})
    assert len({r["config"] for r in sim}) == len(sim) == 10 and all(r["exact"] == 1 for r in sim)
    assert sim[-1]["escalated_share"] == 0 and abs(sim[0]["cost_usd_per_playthrough"] - 3) < 1e-9
    print("self-test OK (QWK pilot %.4f)" % q)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pred")
    ap.add_argument("--calls")
    ap.add_argument("--labels")
    ap.add_argument("--out")
    ap.add_argument("--compare", nargs="+", metavar="BẬC=THƯ_MỤC",
                    help="bảng họ × bậc, ví dụ small=run/small mid=run/mid (mỗi thư mục có predictions.jsonl, calls.jsonl)")
    ap.add_argument("--mix", action="store_true",
                    help="với --compare small= mid= high=: mô phỏng ghép ghế rẻ + vừa và cascade (không gọi model)")
    ap.add_argument("--narrator-dir", help="thư mục --out của ai-lab: in tỉ lệ vi phạm R1–R4 của AI-4")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if a.compare:
        runs = {}
        for item in a.compare:
            tier, d = item.split("=", 1)
            runs[tier] = (read_jsonl(d + "/predictions.jsonl"), read_jsonl(d + "/calls.jsonl"))
        rows = simulate_mixed(runs) if a.mix else compare_tiers(runs)
        print(json.dumps(rows, ensure_ascii=False, indent=2))
        if a.out:
            json.dump(rows, open(a.out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        return
    if a.narrator_dir:
        print(json.dumps(narrator_report(a.narrator_dir), ensure_ascii=False, indent=2))
        if not a.pred:
            return
    if not a.pred:
        ap.error("cần --pred, --narrator-dir hoặc --self-test")
    out = analyze(read_jsonl(a.pred), read_jsonl(a.calls) if a.calls else None, read_jsonl(a.labels) if a.labels else None)
    print(json.dumps(out, ensure_ascii=False, indent=2))
    print()
    for r in verdict(out):
        print("%-34s %10s  ngưỡng %-8s %s" % r)
    if a.out:
        json.dump(out, open(a.out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)


if __name__ == "__main__":
    sys.exit(main())
