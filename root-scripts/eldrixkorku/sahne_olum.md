# eldrixkorku.js — sahne_olum() (satır 2203)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Ölüm ekranı: hedef öldüğünü sanır
function sahne_olum(ui, i, n, tohum, metin)
{
    tamGrafik(ui).gradient(argb(0xB4, 0x600000), argb(0xE6, 0x140000));

    ortaEtiket(ui, S + "4" + S + "l" + T("Öldün!", "You died!"), -54, 0xFFFFFF, 300);
    ortaEtiket(ui, S + "7" + (kirp(metin) !== "" ? uiMetin(kirp(metin)) : T("Puan: ", "Score: ") + S + "e0"), -38, 0xFFFFFF, 300);

    var b1 = ui.button(T("Yeniden Doğ", "Respawn")).id("tamam");

    b1.rx(0.5).ry(0.5, -8).wh(200, 20).anchor(0.5, 0.5);

    var b2 = ui.button(T("Başlık Ekranına Dön", "Title Screen")).id("tamam2");

    b2.rx(0.5).ry(0.5, 18).wh(200, 20).anchor(0.5, 0.5);
}
```
