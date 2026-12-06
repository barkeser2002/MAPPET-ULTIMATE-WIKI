# codemanskilltree.js — donguPlanla() (satır 686)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function donguPlanla(c, id) {
    c.scheduleScript(CFG.bakimAraligi, function (c2) { donguAdim(c2, id); });
}
```
