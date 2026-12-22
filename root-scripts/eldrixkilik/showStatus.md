# eldrixkilik.js — showStatus() (satır 486)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function showStatus(uiContext, message) {
    var lbl = uiContext.get("lblStatus");
    if (lbl !== null && lbl !== undefined) {
        lbl.label(message);
    }
}
```
