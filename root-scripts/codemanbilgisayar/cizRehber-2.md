# codemanbilgisayar.js — cizRehber() (satır 2262)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizRehber.md)

```javascript
        bx -= bw; A.btn(bx, yy + R((S - 15) / 2), bw, 15, "rehber_engel:" + o.l, "", t, { ikon: o.engel ? "locked" : "unlocked", tip: "hayalet", fg: o.engel ? t.kotu : t.soluk });
        bx -= bw + 2; A.btn(bx, yy + R((S - 15) / 2), bw, 15, "rehber_fav:" + o.l, "", t, { ikon: "favorite", tip: "hayalet", fg: o.fav ? t.uyari : t.soluk });
        var yazW = w > 300 ? 46 : 20;
        bx -= yazW + 2; A.btn(bx, yy + R((S - 15) / 2), yazW, 15, "rehber_yaz:" + o.ad, w > 300 ? "Yaz" : "", t, { ikon: "edit", tip: "ana", kapali: o.engel });
        var tx = x + S + 2;
        A.tk(o.ad + (o.l === lk(pName(p)) ? " (sen)" : ""), tx, yy + R((S - 20) / 2) + 1, bx - tx - 4, o.engel ? t.soluk : t.yazi, 0);
        A.tk(o.engel ? "Engellendi" : (o.cevrim ? "Cevrimici" : "Son gorulme: " + sureStr(nowMs() - o.son)), tx, yy + R((S - 20) / 2) + 11, bx - tx - 4,
            o.engel ? t.kotu : (o.cevrim ? t.iyi : t.soluk), 0);
    }
    var fy = y + h - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1) + "  (" + out.length + " oyuncu)", x + 6, fy + 4, t.soluk, 0);
    A.btn(x + w - 38, fy, 16, 14, "rehber_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(x + w - 20, fy, 16, 14, "rehber_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
}
```
