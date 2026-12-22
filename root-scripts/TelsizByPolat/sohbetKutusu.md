# TelsizByPolat.js — sohbetKutusu() (satır 301)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kaydırma çubuklu sohbet kutusu: arkada yarı saydam zemin, üstünde
// kaydırılabilir bir sütun (fare tekerleği + sağ kenarda çubuk)
function sohbetKutusu(ui, metin)
{
    var arka = ui.graphics();

    arka.rx(0.5, -150).ry(0.5, -90).wh(300, 170);
    arka.rect(0, 0, 300, 170, 0x88000000);

    var kutu = ui.column(2, 4);

    kutu.getCurrent().scroll().rx(0.5, -150).ry(0.5, -90).wh(300, 170);
    kutu.text(metin).id("mesajlar");
}
```
