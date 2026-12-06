# codemanskilltree.js — hizSeviye() (satır 573)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function hizSeviye(cev) {
    var lv = 0;
    for (var i = 0; i < CFG.hizEsik.length; i++) if (cev >= CFG.hizEsik[i]) lv = i + 1;
    return lv;
}
```
