# codemanskilltree.js — bildirimTemizle() (satır 291)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Suresi dolan bildirimi kaldir (dongu ve isleyici cagirir). gonder: hemen yolla
function bildirimTemizle(p, gonder) {
    var ck = onbellekOku(p);
    if (!ck.bz || simdi() < ck.bz) return false;
    ck.bz = 0;
    onbellekYaz(p, ck);
    var uc = acikArayuz(p);
    if (!uc) return false;
    uc.get("bildirim").removeAll();
    if (gonder) { try { uc.sendToPlayer(); } catch (e) {} }
    return true;
}
```
