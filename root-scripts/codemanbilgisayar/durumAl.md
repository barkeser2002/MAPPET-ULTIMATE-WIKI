# codemanbilgisayar.js — durumAl() (satır 4059)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumAl(p) {
    var st = hafizaAl("pcui_" + lk(pName(p)), null);
    var d = yeniDurum();
    if (!st || typeof st !== "object") return d;
    for (var k in d) if (d.hasOwnProperty(k) && st[k] === undefined) st[k] = d[k];
    if (!uygulama(st.app) && st.app !== "masaustu") st.app = "masaustu";
    if (!st.tbYaz) st.tbYaz = {};
    return st;
}
```
