# eldrixkilik.js — handleClose() (satır 250)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleClose(c, uiContext) {
    var p = c.getSubject();
    stopRotationLoop(p !== null && p !== undefined ? p.getName() : null);

    if (p !== null && p !== undefined) {
        p.closeUI();
    }
}
```
