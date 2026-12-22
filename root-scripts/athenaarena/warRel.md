# athenaarena.js — warRel() (satır 441)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function warRel(st, fa, fb)
{
    if (!fa || !fb || fa === fb) return false;

    var r = jget(st, ATH + "d." + Math.min(fa, fb) + "." + Math.max(fa, fb), null);

    return !!(r && r.s === "war");
}
```
