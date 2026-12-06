# codemanskilltree.js — onbellekOku() (satır 619)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sunucu hafizasinda (mappet.get/set) oyuncu basina kucuk onbellek
function onbellekOku(p) {
    var o = null;
    try { o = JSON.parse(String(mappet.get("ka_c_" + uuidAl(p)))); } catch (e) { o = null; }
    return (o && typeof o === "object") ? o : {};
}
```
