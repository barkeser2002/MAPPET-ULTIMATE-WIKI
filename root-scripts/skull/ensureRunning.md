# skull.js — ensureRunning() (satır 928)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- giris noktalari
function ensureRunning(c, p)
{
    if (!isOn(p)) return;

    var L = jget("sk.loop." + nm(p));

    if (!L || !L.run) startLoop(c, p, false);
}
```
