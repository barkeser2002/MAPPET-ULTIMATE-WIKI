# Örnek: Banka ve günlük faiz

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](banka-2.md) · [sonraki](banka-4.md)

## Kod (devam)

```javascript
function menuAc(c, p, not)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rx(0.5, -110).ry(0.5, -80).wh(220, 160).rect(0, 0, 220, 160, 0xdd10202c);
    ui.label("§b§lBANKA").rx(0.5, -100).ry(0.5, -72).wh(200, 14);
    ui.label(ozet(p)).id("ozet").rx(0.5, -100).ry(0.5, -54).wh(200, 14);
    ui.trackpad(100).id("tutar").limit(1, 100000000, true).rx(0.5, -100).ry(0.5, -32).wh(200, 20);
    ui.button("Yatır").id("yatir").rx(0.5, -100).ry(0.5, -6).wh(96, 20);
    ui.button("Çek").id("cek").rx(0.5, 4).ry(0.5, -6).wh(96, 20);
    ui.button("Hepsini yatır").id("hepsi").rx(0.5, -100).ry(0.5, 20).wh(200, 20);
    ui.label(not).id("not").rx(0.5, -100).ry(0.5, 50).wh(200, 14);

    p.openUI(ui, true);
}

function ozet(p)
{
    return "§7Cüzdan: §f" + oku(p, PARA) + " TL   §7Banka: §f" + oku(p, BANKA) + " TL";
}
```
