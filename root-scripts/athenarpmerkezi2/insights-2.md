# athenarpmerkezi2.js — insights() (satır 947)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](insights.md) · [sonraki](insights-3.md)

```javascript
        if (!t.f.kanit) out.push({ k: "info", x: "Kan\u0131t eklenmemi\u015f. 'Kan\u0131t iste' \u015fablonunu kullanabilirsin." });
    }
    else if (t.ty === "item")
    {
        if (t.f.kat === "\u00d6zel (\u00fccretli)") out.push({ k: "warn", x: "\u00d6zel (\u00fccretli) efsane: sahiplik ve \u00f6deme do\u011frulamas\u0131n\u0131 yap." });
        if (!t.f.ref) out.push({ k: "info", x: "Referans verilmemi\u015f. G\u00f6rsel/a\u00e7\u0131klama isteyebilirsin." });
        if (t.f.ozellik && t.f.ozellik.length < 50) out.push({ k: "info", x: "\u00d6zellik a\u00e7\u0131klamas\u0131 k\u0131sa. G\u00fc\u00e7 dengesi i\u00e7in ayr\u0131nt\u0131 iste." });
    }
    else if (t.ty === "build")
    {
        if (t.f.boyut === "Devasa") out.push({ k: "warn", x: "Devasa yap\u0131: s\u00fcre ve ekip plan\u0131 yap." });
        if (!t.f.ref) out.push({ k: "info", x: "Referans verilmemi\u015f. G\u00f6rsel/a\u00e7\u0131klama isteyebilirsin." });
        if (t.f.konum) out.push({ k: "ok", x: "Konum: " + t.f.konum + " (Konuma git d\u00fc\u011fmesiyle \u0131\u015f\u0131nlanabilirsin)." });
    }
    else if (t.ty === "support")
    {
        if (t.f.konu === "Ceza itiraz\u0131") out.push({ k: "warn", x: "Ceza itiraz\u0131: ilgili ceza kayd\u0131n\u0131 ve kan\u0131t\u0131 incele." });
        if (t.f.konu === "\u00d6deme / sat\u0131n alma") out.push({ k: "warn", x: "\u00d6deme konusu: oyuncu ad\u0131 ve \u00f6deme kan\u0131t\u0131n\u0131 do\u011frula." });
    }

    open = 0;

    for (i = 0; i < all.length; i++)
    {
        if (all[i].id !== t.id && isCreator(t.by, all[i]) && activeSt(all[i].st)) open++;
    }
```
