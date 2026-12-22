# ezo9.js — tipRed() (satır 115)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function tipRed() {
    if (!T_RED) {
        try { T_RED = mappet.getParticleType("reddust"); } catch (e) {}
    }
    return T_RED;
}
```
