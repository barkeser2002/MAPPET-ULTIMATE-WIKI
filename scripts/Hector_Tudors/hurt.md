# Hector_Tudors.js — hurt() (satır 477)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

```javascript
function hurt(e, amount, caster) {
    try { if (typeof e.damageAs === "function") { e.damageAs(caster, amount); return; } } catch (err) {}
    try { e.damage(amount); } catch (err) {}
}
```
