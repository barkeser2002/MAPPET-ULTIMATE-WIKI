# yedekenvanterwhitegoku.js — openBag() (satır 87)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function openBag(c, player, view) {
    try {
        var inv = player.getInventory();
        var bag = readBag(player);
        var ui = mappet.createUI(c, "bagHandler").background();
        var g = ui.graphics();
        g.rxy(0.5, 0.5).wh(BAG.width, BAG.height).anchor(0.5, 0.5);
        g.gradient(0, 0, BAG.width, BAG.height, 0xff34212f | 0, 0xff17141d | 0);
        g.rect(0, 0, BAG.width, 2, 0xffec758b | 0);
        g.text("CODEMAN / YEDEK ÇANTA", 17, 12, 0xffffecf0 | 0);
        g.text("ÇANTA   " + Object.keys(bag.slots).length + "/" + BAG.slots,
            17, 32, 0xffec9bab | 0);
        g.text("OYUNCU ENVANTERİ", 17, 121, 0xffec9bab | 0);
        g.text(view.message, 17, 239, 0xffedc9d4 | 0);

        for (var i = 0; i < BAG.slots; i++) {
            drawBagSlot(ui, g, inv, bag, view, {area: "bag", index: i});
        }
        for (var j = 0; j < 36; j++) {
            drawBagSlot(ui, g, inv, bag, view, {area: "inv", index: j});
        }

        var click = ui.click();
        click.id("bag_grid");
        click.rxy(0.5, 0.5).wh(BAG.width, 215).anchor(0.5, 0);
        click.ry(0.5, -BAG.height / 2);
        bagButton(ui, "bag_all", "Yığın", 17, 216, 48, view.amount === "all");
        bagButton(ui, "bag_half", "Yarım", 69, 216, 48, view.amount === "half");
        bagButton(ui, "bag_one", "1 Adet", 121, 216, 50, view.amount === "one");
        bagButton(ui, "bag_clear", "Seçimi Kaldır", 177, 216, 76, false);
        bagButton(ui, "bag_close", "Kapat", 259, 216, 46, false);

        player.openUI(ui);
        mappet.set(viewKey(player), JSON.stringify(view));
    } catch (error) {
        player.send("§cÇanta açılamadı. " + error);
    }
}
```
