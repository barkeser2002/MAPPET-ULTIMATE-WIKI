# codemanskilltree.js — yedekYaz() (satır 405)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function yedekYaz(c, p, v) {
    var ss = sunucuStates(c), u = uuidAl(p);
    if (!ss || !u) return;
    try {
        ss.setString(SS_YEDEK + u, JSON.stringify({ p: v.puan, a: v.liste, e: sNum(ss, SS_EPOCH, 0), n: adAl(p) }));
    } catch (e) {}
}
```
