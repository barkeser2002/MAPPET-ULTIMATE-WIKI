# KlonlanmaLal.js — copyFlags() (satır 445)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function copyFlags(owner, clone) {
    try {
        var om = getMcEntity(owner);
        var cm = getMcEntity(clone);
        cm.setSneaking(om.isSneaking());
        cm.setSprinting(om.isSprinting());
        cm.onGround = true;
        cm.fallDistance = 0;
        cm.hurtResistantTime = 20;
    } catch (e) {}
}
```
