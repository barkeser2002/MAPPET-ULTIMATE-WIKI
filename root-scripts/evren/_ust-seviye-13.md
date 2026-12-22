# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 13/17 · [önceki](_ust-seviye-12.md) · [sonraki](_ust-seviye-14.md)

```javascript
    {
        var b = wars[start + i], y = CY + 16 + i * 42;
        var fa = facGet(c, b.af), fd = facGet(c, b.df);
        var T = MD().tiles[b.to], pend = b.st === "bekliyor";
        var mine = f && (f.id === b.af || f.id === b.df);
        S.card(LX, y, 500, 38, pend ? TH.red : (b.win === "a" ? TH.orange : TH.green));
        S.text("#" + b.id, LX + 10, y + 5, TH.faint);
        S.text((fa ? fa.em + " " + fa.n : "?") + SS + "7  \u2192  " + (fd ? fd.em + " " + fd.n : "?"), LX + 38, y + 5, fa ? fa.col : TH.text);
        S.text(T.n + "  \u2022  " + b.tr + " asker  \u2022  " + ago(b.ts), LX + 38, y + 17, TH.dim);
        if (pend)
        {
            S.pill(LX + 500 - 8, y + 4, windowLeftMin(b) > 0 ? "RP: " + windowLeftMin(b) + " dk" : "OTOMAT\u0130K A\u00c7IK", windowLeftMin(b) > 0 ? TH.orange : TH.green, 1);
            var canAuto = admin || (mine && f && isLeader(f, name) && windowLeftMin(b) === 0);
            S.button(canAuto ? "wr:auto:" + b.id : "", "H\u0131zl\u0131 \u00c7\u00f6z", LX + 500 - 238, y + 20, 70, 16, "secondary", windowLeftMin(b) > 0 && !admin ? "RP s\u00fcresi dolunca" : "Zar + kuvvet ile otomatik sonu\u00e7", !canAuto);
            if (admin)
            {
                S.button("wr:a:" + b.id, "Sald\u0131ran Kazand\u0131", LX + 500 - 164, y + 20, 84, 16, "danger", "RP sonucu: sald\u0131ran kazand\u0131");
                S.button("wr:d:" + b.id, "Savunan Kazand\u0131", LX + 500 - 76, y + 20, 74, 16, "success", "RP sonucu: savunan kazand\u0131");
            }
        }
        else
        {
            S.text(trunc(b.res, 70), LX + 38, y + 27, b.win === "a" ? TH.orange : TH.green);
        }
    }
    S.pager(nav.page, pages, LX, CY + 16 + per * 42 + 2, 500);
};
```
