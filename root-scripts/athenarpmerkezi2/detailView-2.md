# athenarpmerkezi2.js — detailView() (satır 1474)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](detailView.md) · [sonraki](detailView-3.md)

```javascript
    // Athena Asistan (yalnizca isleyiciler)
    if (handler)
    {
        var ins = insights(all, t);

        if (ins.length > 0)
        {
            col.label("Athena Asistan  (kural tabanl\u0131 \u00f6neriler)").h(12).color(TH.teal);

            for (i = 0; i < ins.length; i++)
            {
                var ic = ins[i].k === "warn" ? TH.warn : (ins[i].k === "ok" ? TH.ok : TH.mute);

                col.text("\u2022 " + safe(ins[i].x)).h(textHeight(ins[i].x, 320)).color(ic, false);
            }
        }
    }

    // konusma
    col.label("Konu\u015fma").h(12).color(TH.gold);

    var shown = 0;

    for (i = 0; i < t.m.length; i++)
    {
        var m = t.m[i];

        if (m.k === "int" && !handler) continue;

        var mc = m.k === "sys" ? TH.dim : (m.k === "int" ? TH.violet : (m.r === "Oyuncu" ? TH.text : TH.gold));
        var who = m.k === "sys" ? "Sistem" : (m.k === "int" ? "Dahili not  \u2022  " + safe(m.a) : safe(m.a) + (m.r ? "  \u2022  " + m.r : ""));

        col.label(who + "   " + ago(m.t)).h(10).color(mc);
        col.text(safe(m.x)).h(textHeight(m.x, 330)).color(m.k === "sys" ? TH.dim : TH.text, false);
        shown++;
    }

    if (shown === 0) emptyNote(col, "Hen\u00fcz mesaj yok.");

    // yanit kutusu
    var canWrite = !closed || (creator && (t.st === "done" || t.st === "rej"));

    if (canWrite)
    {
        col.label(closed ? "Yeniden a\u00e7ma sebebi" : "Yan\u0131t\u0131n").h(10).color(TH.mute);
        col.textarea(v.rep).id("rep").h(44);
    }
```
