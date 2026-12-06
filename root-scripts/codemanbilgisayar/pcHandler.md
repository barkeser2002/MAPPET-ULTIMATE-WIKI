# codemanbilgisayar.js — pcHandler() (satır 4418)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  UI HANDLER
// =====================================================================
function pcHandler(c) {
    try { pcHandlerIc(c); }
    catch (e) {
        try { c.getSubject().send("§c[AthenaOS] " + e); } catch (e2) {}
        try { mappet.getLogger().error("[AthenaOS] " + e); } catch (e3) {}
    }
}
```
