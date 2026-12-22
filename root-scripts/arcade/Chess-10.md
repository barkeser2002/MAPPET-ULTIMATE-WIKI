# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 10/31 · [önceki](Chess-9.md) · [sonraki](Chess-11.md)

```javascript
                    if (o === m) continue;
                    if (((o >> 6) & 63) !== to || Math.abs(b[o & 63]) !== pc) continue;

                    amb = true;

                    if (((o & 63) & 7) === (from & 7)) sameFile = true;
                    if (((o & 63) >> 3) === (from >> 3)) sameRank = true;
                }

                if (amb)
                {
                    if (!sameFile) res += FILES.charAt(from & 7);
                    else if (!sameRank) res += String(8 - (from >> 3));
                    else res += sqName(from);
                }

                if (cap) res += "x";

                res += sqName(to);
            }
        }

        if (inCheck(np)) res += (legal(np).length === 0 ? "#" : "+");

        return res;
    }

    // ---------------------------------------------------------------- degerlendirme / arama
    function evaluate(pos)
    {
        var b = pos.b, score = 0, nonPawn = 0, bw = 0, bb = 0, i, v, a;

        for (i = 0; i < 64; i++)
        {
            v = b[i];

            if (v === 0) continue;

            a = v < 0 ? -v : v;

            if (a > 1 && a < 6) nonPawn += VAL[a];
        }

        var eg = nonPawn < 2600;

        for (i = 0; i < 64; i++)
        {
            v = b[i];

            if (v === 0) continue;

            a = v < 0 ? -v : v;

            var white = v > 0;
            var idx = white ? i : (i ^ 56);
            var tbl = a === 6 ? (eg ? KEG : KMG) : PST[a];
            var val = VAL[a] + tbl[idx];

            score += white ? val : -val;

            if (a === 3) { if (white) bw++; else bb++; }
        }

        if (bw >= 2) score += 30;
        if (bb >= 2) score -= 30;
```
