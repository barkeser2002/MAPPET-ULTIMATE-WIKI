# spawnpelerin.js — ekranRehber() (satır 1727)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranRehber(S)
{
    S.card(10, 64, 460, 252, TH.red);

    var satir = [
        [TH.steel, "\u221e ZINCIRLER", "Canl\u0131ya vurursa seni ona \u00e7eker ve sarar; y\u00fczeye vurursa kendini ona f\u0131rlat\u0131r."],
        [TH.red, "\u2735 DIKENLER", "Her yana diken patlamas\u0131: yak\u0131ndakilere hasar ve savrulma."],
        [TH.crimson, "\u2766 PELERIN & KANATLAR", "Devasa yarasa kanatlar\u0131. Kanat \u00e7\u0131rp ile havaya f\u0131rlars\u0131n, r\u00fczgar iter."],
        [TH.green, "\u25ce SILAH", "Kol topa d\u00f6n\u00fc\u015f\u00fcr: 3 mermilik seri at\u0131\u015f, yak\u0131n \u00e7evreye de hasar."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 30, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 30, TH.dim, 0);
    }

    S.rect(24, 200, 432, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 24, 208, TH.text);
    S.text("kullan \u2192 sa\u011f t\u0131k     sonrakiForm \u2192 sol t\u0131k     kostum \u2192 \u00e7a\u011f\u0131r/da\u011f\u0131t     main \u2192 panel", 24, 222, TH.red, 0);
    S.text("leGiris / leCikis \u2192 oyuncu tetikleyicileri     leAcil \u2192 y\u00f6netici temizli\u011fi", 24, 236, TH.red, 0);
    S.text("Kost\u00fcm a\u00e7\u0131kken saniyede " + AYAR.kostumBakim + " nekroplazma gider; bitince Leetha ekilir.", 24, 254, TH.faint, 0);
    S.text("\u00d6ld\u00fcr\u00fcc\u00fc hasar kapal\u0131yken hedefler 1 HP'de kal\u0131r (g\u00fcvenli mod).", 24, 268, TH.faint, 0);
}
```
