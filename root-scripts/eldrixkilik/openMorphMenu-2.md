# eldrixkilik.js — openMorphMenu() (satır 30)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](openMorphMenu.md) · [sonraki](openMorphMenu-3.md)

```javascript
    var previewCaption = ui.label(formatPreviewCaption(selectedName));
    previewCaption.id("lblPreviewCaption");
    previewCaption.rx(CFG.LEFT_X, 0).ry(0.87).wh(CFG.PREVIEW_W, 14).anchor(0.5).labelAnchor(0.5);
    previewCaption.color(CFG.COLOR_SUBTITLE);

    var subtitle = ui.label("Aşağıdan bir oyuncu seç:");
    subtitle.rx(CFG.RIGHT_X, 0).ry(0.17).wh(CFG.LIST_W, 14).anchor(0.5).labelAnchor(0.5);
    subtitle.color(CFG.COLOR_SUBTITLE);

    var selectedLabel = ui.label(formatSelectedText(selectedName));
    selectedLabel.id("lblSelected");
    selectedLabel.rx(CFG.RIGHT_X, 0).ry(0.215).wh(CFG.LIST_W, 16).anchor(0.5).labelAnchor(0.5);
    selectedLabel.color(CFG.COLOR_SELECTED);

    var status = ui.label("");
    status.id("lblStatus");
    status.rx(CFG.RIGHT_X, 0).ry(0.25).wh(CFG.LIST_W, 14).anchor(0.5).labelAnchor(0.5);
    status.color(CFG.COLOR_ERROR);

    var list = ui.column(4, 6);
    list.getCurrent().scroll().rx(CFG.RIGHT_X, 0).ry(0.58).wh(CFG.LIST_W, CFG.LIST_H).anchor(0.5);

    var players = getOnlinePlayers(c);
    var shown = 0;

    for (var i = 0; i < players.length; i++) {
        var target = players[i];
        var name = target.getName();

        if (name === p.getName()) {
            continue;
        }

        var isSelected = (name === selectedName);
        var label = isSelected ? ("§a▶ §f" + name + " §a◀") : ("§6● §f" + name);

        var row = list.button(label);
        row.id("player_" + name);
        row.wh(CFG.LIST_W - 20, CFG.ROW_H);

        shown++;
    }
```
