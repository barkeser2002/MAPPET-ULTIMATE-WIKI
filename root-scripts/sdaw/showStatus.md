# sdaw.js — showStatus() (satır 489)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function showStatus(uiContext, message) {
    var lbl = uiContext.get("lblStatus");
    if (lbl !== null && lbl !== undefined) {
        lbl.label(message);
    }
}
```
