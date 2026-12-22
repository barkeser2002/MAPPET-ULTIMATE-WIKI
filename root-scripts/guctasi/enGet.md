# guctasi.js — enGet() (satır 191)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- enerji
function enGet(st, cf, uid)
{
    var o = jget(st, NS + "en." + uid, null);
    var now = nowMs();

    if (!o) o = {e: cf.maxEn, t: now};

    return {e: Math.min(cf.maxEn, o.e + (now - o.t) / 1000 * cf.regen), t: now};
}
```
