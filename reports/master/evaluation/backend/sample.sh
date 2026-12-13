#!/bin/sh
# Usage: sample.sh <pid> <out.csv>   one line per second: epoch,cpu_percent_of_one_core,rss_kb
# `top` reports CPU over the last interval; its first sample is since process start, so it is dropped.
top -pid "$1" -l 0 -s 1 -stats pid,cpu,mem | python3 -u -c '
import sys, time
pid, n = sys.argv[1], 0
for line in sys.stdin:
    f = line.split()
    if len(f) == 3 and f[0] == pid:
        n += 1
        if n > 1:
            m = f[2].rstrip("+-"); u = m[-1]
            kb = float(m[:-1]) * {"K": 1, "M": 1024, "G": 1048576}.get(u, 1)
            print(f"{int(time.time())},{f[1]},{int(kb)}", flush=True)
' "$1" > "$2"
