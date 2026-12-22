# amasyalienerjiisini.js — hasarVer() (satır 849)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function hasarVer(p, e, miktar)
{
    try { e.damageAs(p, miktar); return true; } catch (err) { }

    try { e.damage(miktar); return true; } catch (e2) { }

    return false;
}
```
