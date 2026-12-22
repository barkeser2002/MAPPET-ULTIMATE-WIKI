# eldrixkilik.js — openMorphMenu() (satır 30)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](openMorphMenu-2.md)

```javascript
    if (shown === 0) {
        var emptyRow = list.button("§7Sunucuda başka oyuncu yok.");
        emptyRow.wh(CFG.LIST_W - 20, CFG.ROW_H);
        emptyRow.enabled(false);
    }

    var btnMorph = ui.button("§6Morph Değiştir");
    btnMorph.id("btnChangeMorph");
    btnMorph.rx(CFG.RIGHT_X, -113).ry(0.93).wh(112, 22);

    var btnRefresh = ui.button("§bOyuncuları Yenile");
    btnRefresh.id("btnRefresh");
    btnRefresh.rx(CFG.RIGHT_X, 1).ry(0.93).wh(112, 22);

    var btnClose = ui.button("§cKapat");
    btnClose.id("btnClose");
    btnClose.rx(CFG.RIGHT_X, 0).ry(0.985).wh(CFG.LIST_W, 20).anchor(0.5);

    p.openUI(ui);
    startRotationLoop(c);
}
```
