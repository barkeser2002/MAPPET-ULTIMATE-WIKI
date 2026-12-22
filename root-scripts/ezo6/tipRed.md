# ezo6.js — tipRed() (satır 81)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
function tipRed() {
    if (!T_RED) {
        try { T_RED = mappet.getParticleType("reddust"); } catch (e) {}
    }
    return T_RED;
}
```
