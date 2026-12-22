# sdaw.js — refreshManaLabel() (satır 311)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function refreshManaLabel(c, uiContext) {
    var lbl = uiContext.get("lblMana");
    if (lbl !== null && lbl !== undefined) {
        lbl.label(formatManaText(c));
    }
}
```
