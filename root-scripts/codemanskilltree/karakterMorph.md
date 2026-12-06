# codemanskilltree.js — karakterMorph() (satır 1468)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function karakterMorph(p) {
    var m = null;
    try { m = p.getMorph(); } catch (e) {}
    if (!m) { try { m = mappet.createMorph(CFG.karakterYedek); } catch (e1) {} }
    return m;
}
```
