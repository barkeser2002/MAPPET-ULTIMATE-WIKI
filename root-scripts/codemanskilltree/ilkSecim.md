# codemanskilltree.js — ilkSecim() (satır 799)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function ilkSecim(sekme, v) {
    var aday = [];
    if (DALLAR[sekme]) for (var t = 1; t <= 9; t++) aday.push(sekme + t);
    else if (sekme === "kadim") aday = ["u1", "u2", "u3", "u5", "u4", "zirve"];
    else return v.sec || "kok";
    for (var i = 0; i < aday.length; i++) if (!v.acik[aday[i]]) return aday[i];
    return aday[aday.length - 1];
}
```
