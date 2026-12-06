# codemanskilltree.js — acNabizAyarla() (satır 1442)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function acNabizAyarla(lb, v) {
    if (!lb) return;
    var et = acNabizDurum(v);
    lb.label(et || "");
    lb.visible(!!et);
}
```
