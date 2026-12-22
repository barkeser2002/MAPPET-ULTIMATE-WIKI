# itaatamasyali.js — ekranRehber() (satır 1134)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranRehber(S)
{
    S.card(10, 64, 460, 256, TH.gold);

    var satir = [
        [TH.gold, "KULLANIM", "Bir oyuncuya bak ve scripti \u00e7al\u0131\u015ft\u0131r: kafas\u0131 e\u011filir, g\u00f6vde pozu uygulan\u0131r."],
        [TH.gold, "KALDIRMA", "Ayn\u0131 oyuncuya bak\u0131p tekrar \u00e7al\u0131\u015ft\u0131r: kafa kalkar, g\u00f6vde eski haline d\u00f6ner."],
        [TH.violet, "PANEL", "SHIFT basarak \u00e7al\u0131\u015ft\u0131r (ya da \u201cpanel\u201d): e\u011fik oyuncular, s\u00fcreler, tek t\u0131kla kald\u0131rma."],
        [TH.green, "G\u00dcVENL\u0130K", "Oyuncu \u00e7\u0131k\u0131p girse bile e\u011fik kalmaz (itaatGiris). Acil durumda itaatAcil herkesi kald\u0131r\u0131r."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 32, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 32, TH.dim, 0);
    }

    S.rect(24, 206, 432, 1, TH.border);
    S.text(SS + "lBa\u011flant\u0131lar", 24, 214, TH.text);
    S.text("main \u2192 e\u015fya sa\u011f t\u0131k (SHIFT = panel)     panel \u2192 sadece panel", 24, 228, TH.gold, 0);
    S.text("itaatGiris \u2192 oyuncu giri\u015fi tetikleyicisi     itaatAcil \u2192 y\u00f6netici", 24, 242, TH.gold, 0);
    S.text("Bu script sadece \u201cOyuncuAdi\u201d ad\u0131ndaki oyuncu taraf\u0131ndan kullan\u0131labilir.", 24, 262, TH.faint, 0);
    S.text("Poz ad\u0131 modelinde farkl\u0131ysa Ayarlar'dan se\u00e7 ya da POZLAR listesine ekle.", 24, 276, TH.faint, 0);
}
```
