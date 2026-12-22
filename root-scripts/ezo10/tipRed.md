# ezo10.js — tipRed() (satır 58)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
function tipRed() {
    if (!T_RED) {
        try { T_RED = mappet.getParticleType("reddust"); } catch (e) {}
    }
    return T_RED;
}
```
