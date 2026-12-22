# sdaw.js — handleClose() (satır 239)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleClose(c, uiContext) {
    var p = c.getSubject();
    stopManaRegenLoop(p !== null && p !== undefined ? p.getName() : null);

    if (p !== null && p !== undefined) {
        p.closeUI();
    }
}
```
