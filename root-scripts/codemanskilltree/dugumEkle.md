# codemanskilltree.js — dugumEkle() (satır 202)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugumEkle(n) {
    SKILLS.push(n);
    BYID[n.id] = n;
    for (var i = 0; i < n.ata.length; i++) EDGES.push({ a: n.ata[i], b: n.id });
}
```
