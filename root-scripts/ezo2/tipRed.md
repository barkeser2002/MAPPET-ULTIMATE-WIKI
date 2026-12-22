# ezo2.js — tipRed() (satır 39)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
function tipRed() {
    if (!T_RED) { try { T_RED = mappet.getParticleType("reddust"); } catch (e) {} }
    return T_RED;
}
```
