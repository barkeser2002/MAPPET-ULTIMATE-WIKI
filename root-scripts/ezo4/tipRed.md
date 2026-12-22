# ezo4.js — tipRed() (satır 49)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

```javascript
function tipRed() {
    if (!T_RED) { try { T_RED = mappet.getParticleType("reddust"); } catch (e) {} }
    return T_RED;
}
```
