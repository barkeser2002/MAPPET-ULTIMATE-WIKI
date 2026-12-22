# sdaw.js — clearStatus() (satır 496)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearStatus(uiContext) {
    var lbl = uiContext.get("lblStatus");
    if (lbl !== null && lbl !== undefined) {
        lbl.label("");
    }
}
```
