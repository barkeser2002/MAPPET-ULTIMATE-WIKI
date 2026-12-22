# Örnek: İki kişilik XOX

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](iki-kisilik-xox.md) · [sonraki](iki-kisilik-xox-3.md)

## Kod (devam)

```javascript
/* ---- Rakip seçme ve davet ---- */

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var liste = c.getServer().getAllPlayers(), adlar = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var ad = String(liste.get(i).getName());

        if (ad !== String(p.getName())) adlar.push(ad);
    }

    if (adlar.length === 0) { p.send("§eOynayacak başka oyuncu yok."); return; }

    var ui = mappet.createUI(c, "davetIsle").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(180, 160).anchor(0.5);
    kutu.label("§lKiminle oynayacaksın?").h(14);
    kutu.stringList(adlar.sort()).id("oyuncu").h(94);
    kutu.button("Davet et").id("davet").h(20).background(0x2f6fde);
    p.openUI(ui);
}
```
