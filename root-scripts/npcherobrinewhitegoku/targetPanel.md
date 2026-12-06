# npcherobrinewhitegoku.js — targetPanel() (satır 800)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](targetPanel-2.md)

```javascript
function targetPanel(c, p, requested, selected) {
    var at = position(p);
    var world = p.getWorld();
    var list = world.getEntities(at.x - 50, at.y - 50, at.z - 50,
        at.x + 50, at.y + 50, at.z + 50, true);
    var rows = [];
    for (var i = 0; i < list.size(); i++) {
        var target = list.get(i);
        if (eligible(p, target)) rows.push({
            id: String(target.getUniqueId()), name: String(target.getName()),
            distance: Math.sqrt(gap(at, position(target)))
        });
    }
    rows.sort(function (a, b) { return a.distance - b.distance; });
    var pages = Math.max(1, Math.ceil(rows.length / 5));
    var page = Math.max(0, Math.min(requested, pages - 1));
    var chosen = rows.filter(function (row) { return row.id === selected; })[0];
    var visibleRows = rows.slice(page * 5, page * 5 + 5);
    var ui = mappet.createUI(c, "targetHandler").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff1f4166 | 0, 0xff0a1427 | 0);
    g.rect(0, 0, 392, 2, 0xff5dcaff | 0);
    g.text("BİRLİK / HEDEF SEÇİMİ", 16, 15, 0xffeef8ff | 0);
    g.text("50 blok   /   " + rows.length + " oyuncu", 16, 35, 0xffa1bad8 | 0);
    g.rect(227, 55, 150, 132, 0xff162d49 | 0);
    g.text("SEÇİLEN OYUNCU", 235, 67, 0xff85ccff | 0);
    g.text(chosen ? chosen.name : "Oyuncu seç", 235, 91, 0xffffffff | 0);
    g.text(chosen ? Math.round(chosen.distance) + " blok" : "—", 235, 109, 0xffb4cbe5 | 0);
    if (!visibleRows.length) g.text("Menzilde oyuncu yok.", 16, 75, 0xffa1bad8 | 0);
    for (var j = 0; j < visibleRows.length; j++) {
        var row = visibleRows[j];
        textButton(ui, "pick_" + j, row.name + "   " + Math.round(row.distance) + " b.",
```
