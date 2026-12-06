# codemanskilltree.js — sonrakiler() (satır 1043)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu dugum acilinca yolu acilan dugumler
function sonrakiler(n) {
    var o = [];
    for (var e = 0; e < EDGES.length; e++) if (EDGES[e].a === n.id && BYID[EDGES[e].b]) o.push(BYID[EDGES[e].b]);
    return o;
}
```
