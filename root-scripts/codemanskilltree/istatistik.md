# codemanskilltree.js — istatistik() (satır 579)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function istatistik(v) {
    var s = { can: 0, kuv: 0, kaz: 0, cev: 0, dir: 0, reg: 0, gece: 0, harcanan: 0 };
    for (var i = 0; i < v.liste.length; i++) {
        var n = BYID[v.liste[i]];
        if (!n) continue;
        s.can += n.can;
        s.cev += n.cev;
        s.harcanan += n.mal;
        if (n.kuv > s.kuv) s.kuv = n.kuv;
        if (n.kaz > s.kaz) s.kaz = n.kaz;
        if (n.dir > s.dir) s.dir = n.dir;
        if (n.reg > s.reg) s.reg = n.reg;
        if (n.gece) s.gece = 1;
    }
    s.hiz = hizSeviye(s.cev);
    return s;
}
```
