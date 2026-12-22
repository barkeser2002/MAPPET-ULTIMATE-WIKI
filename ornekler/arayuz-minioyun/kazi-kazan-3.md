# Örnek: Kazı kazan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](kazi-kazan-2.md) · [sonraki](kazi-kazan-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var s = oku(p);

    if (!s || s.bitti)                       // yarım kalan kart bedelsiz sürer
    {
        if (!biletAl(p)) { p.sendActionBar("§cKazı kazan bileti gerekir"); return; }

        s = yeniKart();
        yaz(p, s);
    }

    var ui = mappet.createUI(c, "handler").background(), boy = KARE * 3 + 20;

    ui.graphics().rxy(0.5, 0.5).wh(boy, boy + 40).anchor(0.5).rect(0, 0, boy, boy + 40, 0xf0171b24);
    ui.label("§lKAZI KAZAN").rx(0.5, -boy / 2).ry(0.5, -boy / 2 - 12).wh(boy, 12).labelAnchor(0.5, 0.5);

    for (var i = 0; i < 9; i++)
    {
        var b = ui.button("").id("k_" + i).wh(KARE - 2, KARE - 2);

        b.rx(0.5, -boy / 2 + 11 + (i % 3) * KARE).ry(0.5, -boy / 2 + 8 + Math.floor(i / 3) * KARE);
        kutu(b, s, i);
    }

    ui.label("Kutulara tıkla").id("durum").rx(0.5, -boy / 2).ry(0.5, boy / 2 - 6).wh(boy, 16).labelAnchor(0.5, 0.5);
    p.openUI(ui);
}
```
