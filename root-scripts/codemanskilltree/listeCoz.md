# codemanskilltree.js — listeCoz() (satır 361)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function listeCoz(raw) {
    var arr = null;
    try { arr = JSON.parse(raw); } catch (e) { arr = null; }
    var out = ["kok"], gor = { kok: true };
    if (arr && typeof arr.length === "number") {
        for (var i = 0; i < arr.length; i++) {
            var id = arr[i];
            if (typeof id === "string" && BYID[id] && !gor[id]) { gor[id] = true; out.push(id); }
        }
    }
    return out;
}
```
