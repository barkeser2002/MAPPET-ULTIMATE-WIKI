# athenaarena.js — page_chal() (satır 1594)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_chal.md)

```javascript
        entry(col, {
            t1: o.f.cn + (o.f.cn !== o.n ? "  (" + o.n + ")" : ""), c1: 0xffffff,
            t2: o.f.lg + "  \u2022  Sv." + o.f.lv + "  \u2022  HP " + o.f.mhp + "  \u2022  G\u00fc\u00e7 " + o.f.atk,
            r1: o.s.r, r2: o.busy ? "me\u015fgul" : (o.war ? "SAVA\u015eTA" : ""), rc: 0xffc857, rc2: o.busy ? 0x90a4ae : 0xff5252, rw: 54,
            btn: [
                ["Dostluk", "ch.send." + o.uid + ".fr", BTN.ok, 52, o.busy],
                ["Dereceli", "ch.send." + o.uid + ".rk", BTN.gold, 58, o.busy],
                ["Sava\u015f", "ch.send." + o.uid + ".war", BTN.bad, 44, o.busy || !o.war]
            ]
        });
    }

    pager(col, "chal", rg);
    line(col, "Sava\u015f ma\u00e7\u0131 i\u00e7in iki oyuncunun birlikleri sava\u015fta olmal\u0131.", 0x607d8b, 11);
}
```
