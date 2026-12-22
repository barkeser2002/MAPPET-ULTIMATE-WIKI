# soldierboy.js — ekranRehber() (satır 1834)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranRehber(S)
{
    S.card(10, 64, 460, 256, TH.yellow);

    var satir = [
        [TH.yellow, "\u2622 RADYASYON DEPOSU", "\u015earj et: g\u00f6\u011fs\u00fcn parlar, Geiger say\u0131c\u0131 h\u0131zlan\u0131r. En az %" + AYAR.minPatlama + " gerekir."],
        [TH.orange, "N\u00dcKLEER SAL\u0130NIM", "Implozyon, beyaz fla\u015f, sok dalgas\u0131, mantar bulutu, radyoaktif serpinti. \u015earj ne kadar doluysa o kadar b\u00fcy\u00fck."],
        [TH.red, "B\u0130NA Y\u0130K\u0130M\u0130", "Dalga bloklar\u0131 silindir \u015feklinde siler, merkezde krater a\u00e7ar. Ayarlardan kapat\u0131labilir."],
        [TH.vial, "B\u0130LE\u015e\u0130K V YOK ETME", "Dalgaya yakalanan S\u00dcPERLER kal\u0131c\u0131 olarak s\u0131radan insana d\u00f6n\u00fc\u015f\u00fcr; di\u011fer g\u00fc\u00e7 scriptleri onlara i\u015flemez."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 32, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 32, TH.dim, 0);
    }

    S.rect(24, 206, 432, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 24, 214, TH.text);
    S.text("sarj \u2192 sa\u011f t\u0131k (\u015farj)     patlama \u2192 sol t\u0131k (patlat)     main \u2192 panel", 24, 228, TH.yellow, 0);
    S.text("sbGiris / sbCikis \u2192 oyuncu tetikleyicileri     sbAcil \u2192 y\u00f6netici", 24, 242, TH.yellow, 0);
    S.text("S\u00fcper tan\u0131ma: yan\u0131ndaki \u201cS\u00fcper\u201d d\u00fc\u011fmesiyle i\u015faretle ya da di\u011fer g\u00fc\u00e7 scriptlerini kullananlar otomatik say\u0131l\u0131r.", 24, 260, TH.faint, 0);
    S.text("G\u00fcc\u00fc yananlar\u0131 geri vermek i\u00e7in S\u00fcperler sekmesinden \u201cGeri\u201d (yetkili).", 24, 274, TH.faint, 0);
}
```
