# spawn.js — ekranRehber() (satır 1487)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranRehber(S)
{
    S.card(10, 64, 460, 252, TH.green);

    var satir = [
        [TH.green, "NECROPLASM PATLAMASI", "Ye\u015fil-beyaz enerji k\u00fcresi f\u0131rlat\u0131r; \u00e7arpt\u0131\u011f\u0131 yerde patlar, alana hasar + savrulma + yang\u0131n."],
        [TH.orange, "CEHENNEM ATE\u015e\u0130", "Bakt\u0131\u011f\u0131n noktada hellfire s\u00fctunlar\u0131 f\u0131\u015fk\u0131r\u0131r; i\u00e7indekiler yan\u0131p yava\u015flar, saniyede iki kez hasar al\u0131r."],
        [TH.lime, "\u00d6L\u00dcMC\u00dcL I\u015eIN", "Kanalize necroplasm \u0131\u015f\u0131n\u0131 (1.5-3 sn): yönünü sen belirlersin, yoldaki herkesi deler. Sen yava\u015flars\u0131n."],
        [TH.yellow, "HELLSPAWN AURASI", "Ye\u015fil alevler + parlayan g\u00f6zler; t\u00fcm hasarlar\u0131n %25 artar."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 30, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 30, TH.dim, 0);
    }

    S.rect(24, 200, 432, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 24, 208, TH.text);
    S.text("patlama \u2192 sol t\u0131k    ates \u2192 sa\u011f t\u0131k    isin \u2192 shift + sa\u011f t\u0131k    aura \u2192 a\u00e7/kapat    main \u2192 panel", 24, 222, TH.green, 0);
    S.text("hsGiris / hsCikis \u2192 oyuncu tetikleyicileri     hsAcil \u2192 y\u00f6netici temizli\u011fi", 24, 236, TH.green, 0);
    S.text("Lore modu: Spawn'in necroplasm'i s\u0131n\u0131rl\u0131d\u0131r; rezerv kullan\u0131ld\u0131k\u00e7a azal\u0131r (maliyet x10).", 24, 254, TH.faint, 0);
    S.text("\u00d6ld\u00fcr\u00fcc\u00fc hasar kapal\u0131yken hedefler 1 HP'de kal\u0131r (g\u00fcvenli mod).", 24, 268, TH.faint, 0);
}
```
