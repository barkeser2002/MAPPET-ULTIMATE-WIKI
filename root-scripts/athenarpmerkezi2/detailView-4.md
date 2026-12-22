# athenarpmerkezi2.js — detailView() (satır 1474)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](detailView-3.md)

```javascript
        if (t.ty === "build" && t.f.konum) col.button("Konuma Git  (" + safe(t.f.konum) + ")").id("t.tp").h(18).background(0x0f766e);
    }

    // oyuncu eylemleri
    if (creator && !closed) col.button("Talebi \u0130ptal Et").id("t.cancel").h(18).background(0x8a3a2a);

    if (creator && (t.st === "done" || t.st === "rej"))
    {
        var left = CFG.reopenHours * HOUR - (nowMs() - t.dn);

        if (left > 0 && t.ro < CFG.maxReopen) col.button("Yeniden A\u00e7  (sebebi yukar\u0131 yaz)").id("t.reopen").h(18).background(0x1d4ed8);
    }

    if (creator && t.st === "done")
    {
        if (t.rate)
        {
            col.label("Memnuniyet puan\u0131n: " + t.rate + " / 5").h(12).color(TH.gold);
        }
        else
        {
            col.label("Memnuniyet puan\u0131 ver").h(10).color(TH.mute);

            var rt = col.row(3);

            rt.getCurrent().h(18);

            for (i = 1; i <= 5; i++) rt.button(String(i)).id("t.rate." + i).h(18).background(0x1a2447);
        }
    }
}
```
