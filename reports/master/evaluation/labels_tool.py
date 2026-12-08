#!/usr/bin/env python3
"""Chuẩn bị, rà và đối chiếu nhãn của chuyên gia (DE) cho bộ dữ liệu đánh giá AI-5.

    python3 labels_tool.py template  data/2026-12-04_l3m2            # tạo labels/labels.template.jsonl
    python3 labels_tool.py sheet     data/2026-12-04_l3m2            # tạo labels/sheet-<ca>.md để DE đọc và điền
    python3 labels_tool.py check     data/2026-12-04_l3m2 labels/de.jsonl   # kiểm file nhãn đã điền

Chỉ dùng thư viện chuẩn. Nhãn là file jsonl, mỗi dòng một cặp (mục con, đoạn):
  {"caseId","sub","segment","level": 0|1|2|null, "rater","note"}   `null` = không xét.
Đo lại: analyze.py --pred <runs/…/predictions.jsonl> --calls <…/calls.jsonl> --labels <file nhãn>.
"""
import glob
import json
import os
import sys
from collections import OrderedDict


def read_jsonl(p):
    return [json.loads(l) for l in open(p, encoding="utf-8") if l.strip()]


def snapshots(data):
    out = {}
    for f in sorted(glob.glob(os.path.join(data, "snapshots", "*.snapshot.json"))):
        d = json.load(open(f, encoding="utf-8"))
        out[d["caseId"]] = d
    return out


def pairs(data):
    """Mọi cặp (ca, mục con, đoạn) cần nhãn, theo thứ tự đoạn; lấy từ lần chạy đủ nhất (r2-high, lần lặp đầu)."""
    rows = read_jsonl(os.path.join(data, "runs", "r2-high", "predictions.jsonl"))
    seen = OrderedDict()
    for r in rows:
        if r.get("status") == "graded" and r["repeat"] == 1 or (r.get("status") == "graded" and (r["caseId"], r["sub"], r["segment"]) not in seen):
            seen.setdefault((r["caseId"], r["sub"], r["segment"]), r)
    return seen


def template(data):
    snaps = snapshots(data)
    seg_order = {c: [s["id"] for s in d["input"]["segments"]] for c, d in snaps.items()}
    rows = []
    for (case, sub, seg), r in sorted(pairs(data).items(), key=lambda kv: (kv[0][0], seg_order[kv[0][0]].index(kv[0][2]), kv[0][1])):
        rows.append({"caseId": case, "seedId": r.get("seedId"), "sub": sub, "segment": seg,
                     "fixed": r.get("fixed"), "level": None, "rater": "", "note": ""})
    out = os.path.join(data, "labels", "labels.template.jsonl")
    open(out, "w", encoding="utf-8").write("\n".join(json.dumps(r, ensure_ascii=False) for r in rows) + "\n")
    print(f"{out}: {len(rows)} cặp ({sum(1 for r in rows if r['fixed'])} cặp hết giờ do engine quyết, không cần nhãn)")


def sheet(data):
    snaps = snapshots(data)
    want = {}
    for (case, sub, seg) in pairs(data):
        want.setdefault((case, seg), []).append(sub)
    for case, d in snaps.items():
        inp = d["input"]
        lines = [f"# Phiếu gán nhãn: {case}", "",
                 f"Seed `{d.get('seedId')}`. Ghi mức 0 / 1 / 2 (hoặc `null` nếu mục con không có dịp thể hiện) cho từng cặp ở cuối mỗi đoạn,",
                 "vào file `labels.template.jsonl` (trường `level`). Cách chấm: `reports/master/evaluation/label-guide.md`; câu hỏi A/B/C của từng mục con:",
                 "`occupation-data/specs/spec-checklist-softskill.md`. Chấm theo lời và hành động của người chơi, không theo lời NPC.", ""]
        lines.append("## Mục con được chấm trong ca này")
        for o in inp["observes"]:
            sg = o.get("signs") or {}
            lines.append(f"- **{o['sub']}**" + (f" · A thường trông như: {sg['A']}" if sg.get("A") else ""))
        lines.append("")
        for seg in inp["segments"]:
            lines += [f"## Đoạn `{seg['id']}` · {seg['label']}", ""]
            if seg.get("brief"):
                lines += [f"> {seg['brief']}", ""]
            for e in seg["entries"]:
                if e["role"] == "player":
                    t = e["turn"]
                    txt = t["text"] if not t.get("parts") else " | ".join(f"[{p['label']}] {p['text']}" for p in t["parts"])
                    lines.append(f"- **NGƯỜI CHƠI** `{t['code']}` ({t['time']}, {t['kind']}): {txt}")
                else:
                    lines.append(f"- {e['speaker']} ({e['time']}): {e['text']}")
            subs = want.get((case, seg["id"]), [])
            lines += ["", "**Cần nhãn cho:** " + (", ".join(f"`{s}`" for s in subs) or "(không có cặp nào)"), ""]
        out = os.path.join(data, "labels", f"sheet-{case}.md")
        open(out, "w", encoding="utf-8").write("\n".join(lines) + "\n")
        print(out)


def check(data, path):
    need = pairs(data)
    got = read_jsonl(path)
    errs = []
    seen = set()
    for r in got:
        k = (r["caseId"], r["sub"], r["segment"])
        if k in seen:
            errs.append(f"trùng cặp {k}")
        seen.add(k)
        if k not in need:
            errs.append(f"cặp không có trong bộ dữ liệu: {k}")
        if r.get("level") not in (0, 1, 2, None):
            errs.append(f"mức không hợp lệ {r.get('level')!r} ở {k}")
        if not r.get("rater"):
            errs.append(f"thiếu rater ở {k}")
    missing = [k for k, v in need.items() if k not in seen and not v.get("fixed")]
    if missing:
        errs.append(f"thiếu nhãn {len(missing)} cặp, ví dụ {missing[0]}")
    done = sum(1 for r in got if r.get("level") is not None)
    print(f"{len(got)} dòng, {done} có mức, {sum(1 for r in got if r.get('level') is None)} để trống/không xét")
    for e in errs:
        print("✖", e)
    return 1 if errs else 0


if __name__ == "__main__":
    cmd, data = sys.argv[1], sys.argv[2]
    if cmd == "template":
        template(data)
    elif cmd == "sheet":
        sheet(data)
    elif cmd == "check":
        sys.exit(check(data, sys.argv[3]))
    else:
        sys.exit(__doc__)
