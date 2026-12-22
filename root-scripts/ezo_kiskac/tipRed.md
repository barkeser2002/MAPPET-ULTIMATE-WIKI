# ezo_kiskac.js — tipRed() (satır 94)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function tipRed() {
    if (!T_RED) { try { T_RED = mappet.getParticleType("reddust"); } catch (e) {} }
    return T_RED;
}
```
