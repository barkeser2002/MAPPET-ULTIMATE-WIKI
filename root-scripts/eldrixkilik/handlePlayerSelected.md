# eldrixkilik.js — handlePlayerSelected() (satır 164)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function handlePlayerSelected(c, uiContext, chosenName) {
    setSelectedName(c, chosenName);

    var lbl = uiContext.get("lblSelected");
    if (lbl !== null && lbl !== undefined) {
        lbl.label(formatSelectedText(chosenName));
    }

    var caption = uiContext.get("lblPreviewCaption");
    if (caption !== null && caption !== undefined) {
        caption.label(formatPreviewCaption(chosenName));
    }

    var previewInfo = resolvePreviewMorph(c, chosenName);
    var morphWidget = uiContext.get("morphPreview");

    if (morphWidget !== null && morphWidget !== undefined) {
        try {
            morphWidget.morph(previewInfo.morph);
        } catch (morphSetEx) {
        }
    }

    var previewStatus = uiContext.get("lblPreviewStatus");
    if (previewStatus !== null && previewStatus !== undefined) {
        previewStatus.label(previewInfo.found ? "" : "§c✗ Morph bulunamadı.");
    }

    clearStatus(uiContext);
}
```
