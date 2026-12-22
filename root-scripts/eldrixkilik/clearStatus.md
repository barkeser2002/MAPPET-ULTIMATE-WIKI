# eldrixkilik.js — clearStatus() (satır 493)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearStatus(uiContext) {
    var lbl = uiContext.get("lblStatus");
    if (lbl !== null && lbl !== undefined) {
        lbl.label("");
    }
}
```
