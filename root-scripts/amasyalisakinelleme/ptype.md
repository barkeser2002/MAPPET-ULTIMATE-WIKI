# amasyalisakinelleme.js — ptype() (satır 1128)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function ptype(name) {
    if (PT_CACHE[name] === undefined) {
        PT_CACHE[name] = mappet.getParticleType(name);
    }
    return PT_CACHE[name];
}
```
