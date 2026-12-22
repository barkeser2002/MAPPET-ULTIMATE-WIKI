# kaosparcalama.js — ekranRehber() (satır 1597)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranRehber(S)
{
    S.card(10, 64, 460, 252, TH.red);

    var satir = [
        [TH.red, "1  KAVRAMA", "Hedef havaya kalkar, k\u0131z\u0131l ip\u00e7ikler elinden bedenine dola\u015f\u0131r."],
        [TH.pink, "2  KOPMA", "Ba\u015f, g\u00f6vde, kollar ve bacaklar YAVA\u015e YAVA\u015e ayr\u0131l\u0131r; z\u0131rh par\u00e7alar\u0131 teker teker k\u0131r\u0131l\u0131r."],
        [TH.red, "3  \u00c7ARPMA", "Par\u00e7alar yere f\u0131rlat\u0131l\u0131r, hedef yere yap\u0131\u015f\u0131r, k\u0131z\u0131l \u015fok dalgas\u0131 yay\u0131l\u0131r."],
        [TH.pink, "4  YERDE", "Hedef PAR\u00c7ALI halde yerde yap\u0131\u015f\u0131k kal\u0131r; hareket edemez."],
        [TH.green, "5  TOPARLANMA", "B\u0131rakt\u0131\u011f\u0131nda par\u00e7alar geri u\u00e7ar, birle\u015fir, hedef serbest kal\u0131r."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 28, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 28, TH.dim, 0);
    }

    S.rect(24, 218, 432, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 24, 226, TH.text);
    S.text("kullan \u2192 sa\u011f t\u0131k (ba\u015flat / h\u0131zland\u0131r)     birak \u2192 shift + sa\u011f t\u0131k     main \u2192 panel", 24, 240, TH.red, 0);
    S.text("T\u00fcm g\u00f6rseller par\u00e7ac\u0131kt\u0131r; hedefin ger\u00e7ek v\u00fccuduna kal\u0131c\u0131 zarar verilmez.", 24, 256, TH.faint, 0);
    S.text("Z\u0131rh modu \u201cK\u0131r\u201d e\u015fyay\u0131 KAL\u0130CI yok eder; g\u00fcvenli mod \u201cD\u00fc\u015f\u00fcr\u201ddir.", 24, 270, TH.faint, 0);
}
```
