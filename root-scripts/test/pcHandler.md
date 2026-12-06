# test.js — pcHandler() (satır 4169)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  UI HANDLER
// =====================================================================
function pcHandler(c) {
    try {
        pcHandlerIc(c);
    } catch (e) {
        try { c.getSubject().send("§c[EzoicOS] " + e); } catch (e2) {}
    }
}
```
