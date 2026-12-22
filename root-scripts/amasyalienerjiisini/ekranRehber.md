# amasyalienerjiisini.js — ekranRehber() (satır 1416)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranRehber(S, st)
{
    S.card(12, 64, 436, 244, TH.cyan);

    var satirlar = [
        [TH.cyan, "\u26a1 ENERJ\u0130 I\u015eINI", "Bakt\u0131\u011f\u0131n noktalar\u0131 i\u015faretle (en fazla " + AYAR.maxIsaret + "), sonra ate\u015f et."],
        [TH.text, "", "Her hedefe etraf\u0131ndaki k\u00fcrelerden s\u0131rayla lazer yaylar; de\u011fdi\u011fi yerde patlama + hasar."],
        [TH.text, "", "\u0130\u015faretlemeden H\u0131zl\u0131 I\u015f\u0131n ile bakt\u0131\u011f\u0131n yere tek \u0131\u015f\u0131n da atabilirsin."],
        [TH.cyan, "\u25c6 ENERJ\u0130 KALKANI", "Etraf\u0131nda enerji k\u00fcresi kurar: mermiler yok olur, yakla\u015fanlar itilir,"],
        [TH.text, "", "vuru\u015flar hasar vermez. Dayan\u0131m biterse kalkan K\u0130R\u0130L\u0131r ve " + AYAR.kalkanBeklemeSn + " sn bekler."],
        [TH.cyan, "\u2726 ENERJ\u0130", "Her \u0131\u015f\u0131n " + AYAR.isinMaliyet + ", kalkan a\u00e7mak " + AYAR.kalkanMaliyet + " enerji; kalkan a\u00e7\u0131kken saniyede " + AYAR.kalkanBakim + " gider."],
        [TH.text, "", "Kalkan kapal\u0131yken enerji saniyede " + AYAR.yenilenmeSn + " dolar."]
    ];

    var y = 76;

    for (var i = 0; i < satirlar.length; i++)
    {
        var s = satirlar[i];

        if (s[1] !== "") { S.text(SS + "l" + s[1], 26, y, s[0], 0); y += 12; }

        S.text(s[2], 26, y, TH.dim, 0);
        y += 14;
    }

    S.rect(26, y + 4, 408, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 26, y + 12, TH.text);
    S.text("isaretle \u2192 sa\u011f t\u0131k    ates \u2192 sol t\u0131k    kalkanToggle \u2192 shift + sa\u011f t\u0131k    main \u2192 GUI", 26, y + 26, TH.cyan, 0);
}
```
