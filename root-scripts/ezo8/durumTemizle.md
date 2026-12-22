# ezo8.js — durumTemizle() (satır 1231)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumTemizle(sahip, hedef, d) {
    try {
        if (sahip) {
            var ps = sahip.getStates();

            ps.setString(ST_AKTIF, "0");
            ps.setString(ST_HEDEF, "");
            ps.setString(ST_TOKEN, "");
            ps.setString(ST_BASE, "");
        }
    } catch (e) {}

    try {
        if (hedef) {
            var ts = hedef.getStates();

            ts.setString(ST_AKTIF, "0");
            ts.setString(ST_SAHIP, "");
            ts.setString(ST_TOKEN, "");
            ts.setString(ST_BASE, "");
            ts.setString(ST_RELEASE, "0");
        }
    } catch (e2) {}

    if (d && d.sahip) {
        delete AKTIF_KISILER[d.sahip];
    }
}
```
