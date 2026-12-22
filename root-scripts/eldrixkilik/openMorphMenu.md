# eldrixkilik.js — openMorphMenu() (satır 30)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](openMorphMenu-2.md)

```javascript
function openMorphMenu(c) {
    var p = c.getSubject();

    if (p === null || p === undefined) {
        return;
    }

    var ui = mappet.createUI(c, "handleMenuEvent").background();

    ui.label("§d§lEldrix Tarafından Yapıldı").rxy(0.5, 0.01).wh(300, 16).anchor(0.5).labelAnchor(0.5);
    ui.label("§8§l▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬").rxy(0.5, 0.03).wh(260, 16).anchor(0.5).labelAnchor(0.5);
    ui.label("§6§l⚙ MORPH KUMANDA MERKEZİ ⚙").rxy(0.5, 0.075).wh(300, 20).anchor(0.5).labelAnchor(0.5);
    ui.label("§8§l▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬").rxy(0.5, 0.12).wh(260, 16).anchor(0.5).labelAnchor(0.5);

    var previewTitle = ui.label("§6§l✦ CANLI ÖNİZLEME ✦");
    previewTitle.rx(CFG.LEFT_X, 0).ry(0.18).wh(CFG.PREVIEW_W, 16).anchor(0.5).labelAnchor(0.5);

    var previewBg = ui.label("");
    previewBg.rx(CFG.LEFT_X, 0).ry(0.53).wh(CFG.PREVIEW_W, CFG.PREVIEW_H).anchor(0.5);
    previewBg.background(0x99101014);

    var selectedName = getSelectedName(c);
    var previewInfo = resolvePreviewMorph(c, selectedName);

    var morphWidget = ui.morph(previewInfo.morph);
    morphWidget.id("morphPreview");
    morphWidget.rx(CFG.LEFT_X, 0).ry(0.53).wh(CFG.PREVIEW_W - 20, CFG.PREVIEW_H - 30).anchor(0.5);
    morphWidget.position(0, 1, 0).rotation(CFG.ROTATE_PITCH, 0).distance(3.2).fov(45);
    morphWidget.enabled(false);

    var previewStatus = ui.label(previewInfo.found ? "" : "§c✗ Morph bulunamadı.");
    previewStatus.id("lblPreviewStatus");
    previewStatus.rx(CFG.LEFT_X, 0).ry(0.53 + 0.30).wh(CFG.PREVIEW_W, 14).anchor(0.5).labelAnchor(0.5);
    previewStatus.color(CFG.COLOR_ERROR);
```
