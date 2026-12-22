# sdaw.js — openSkillMenu() (satır 92)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openSkillMenu.md)

```javascript
    var detailName = ui.label(getSkillDetailName(selectedId));
    detailName.id("lblDetailName");
    detailName.rx(CFG.DETAIL_X, 0).ry(0.27).wh(CFG.DETAIL_W, 14).anchor(0.5).labelAnchor(0.5);

    var detailDesc = ui.label(getSkillDetailDesc(selectedId));
    detailDesc.id("lblDetailDesc");
    detailDesc.rx(CFG.DETAIL_X, 0).ry(0.45).wh(CFG.DETAIL_W, 100).anchor(0.5).labelAnchor(0.5);
    detailDesc.color(CFG.COLOR_TEXT);

    var status = ui.label("");
    status.id("lblStatus");
    status.rx(CFG.DETAIL_X, 0).ry(0.66).wh(CFG.DETAIL_W, 14).anchor(0.5).labelAnchor(0.5);
    status.color(CFG.COLOR_ERROR);

    var btnUse = ui.button("§6Yeteneği Kullan");
    btnUse.id("btnUse");
    btnUse.rx(CFG.DETAIL_X, 0).ry(0.78).wh(CFG.DETAIL_W, 22).anchor(0.5);

    var btnClose = ui.button("§cKapat");
    btnClose.id("btnClose");
    btnClose.rxy(0.5, 0.94).wh(200, 20).anchor(0.5);

    p.openUI(ui);
    startManaRegenLoop(c);
}
```
