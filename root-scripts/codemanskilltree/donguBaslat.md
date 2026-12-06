# codemanskilltree.js — donguBaslat() (satır 674)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function donguBaslat(c) {
    var t = 0, sv = "";
    try { t = Number(mappet.get("ka_dongu_t")) || 0; } catch (e) {}
    try { sv = String(mappet.get("ka_dongu_v")); } catch (e1) {}
    if (sv === DONGU_SURUM && simdi() - t < CFG.bakimAraligi * 50 * 3 + 1000) return;
    mappet.set("ka_dongu_v", DONGU_SURUM);
    var id = simdi() + "_" + Math.floor(Math.random() * 1000000);
    mappet.set("ka_dongu_id", id);
    mappet.set("ka_dongu_t", simdi());
    donguPlanla(c, id);
}
```
