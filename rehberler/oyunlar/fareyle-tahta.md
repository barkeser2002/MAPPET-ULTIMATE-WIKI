# Rehber: Fareyle tahta oyunu: seç ve oyna

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](fareyle-tahta-2.md)

Fareyle oynanan tahta oyunlarında tahtanın üstüne tek bir tıklama alanı konur. Tıklama, alanın içindeki konumla birlikte gelir; hücre, konumu hücre boyutuna bölerek bulunur.

```javascript
var CS = 24;      // hücre boyutu

// kurulumda
ui.click().id("board").rx(0.5, BX - PW / 2).ry(0.5, BY - PH / 2).wh(CS * 8, CS * 8);

// işleyicide
if (String(ctx.getLast()) === "board")
{
    var x = 0, y = 0, dugme = 0;

    try
    {
        var liste = ctx.getData().getList("board");

        x = liste.getFloat(0);
        y = liste.getFloat(1);
        dugme = Math.floor(liste.getFloat(4));
    }
    catch (err) { return; }

    var sutun = Math.floor(x / CS), satir = Math.floor(y / CS);

    if (sutun < 0 || sutun > 7 || satir < 0 || satir > 7) return;

    tiklandi(p, s, satir * 8 + sutun, dugme);
}
```

Tıklama verisinin içeriği [tıklama alanı](../grafik/tiklama-alani.md) sayfasında.

İki adımlı seçim: ilk tık bir taşı seçer, ikinci tık hedefi belirler. Seçim durum nesnesinde tutulur.

```javascript
function tiklandi(p, s, hucre, dugme)
{
    if (s.sec < 0)                                   // 1. adım: taş seç
    {
        if (!benimTasim(s, hucre)) return;

        s.sec = hucre;
        s.hedefler = gecerliHamleler(s, hucre);
        return;
    }

    if (hucre === s.sec) { s.sec = -1; s.hedefler = []; return; }       // aynı taşa tık: bırak

    if (benimTasim(s, hucre))                         // başka taşıma tık: seçimi değiştir
    {
        s.sec = hucre;
        s.hedefler = gecerliHamleler(s, hucre);
        return;
    }

    if (s.hedefler.indexOf(hucre) < 0) return;       // geçersiz hedef: yok say

    hamleYap(s, s.sec, hucre);
    s.sec = -1;
    s.hedefler = [];
}
```
