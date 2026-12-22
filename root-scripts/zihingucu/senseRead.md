# zihingucu.js — senseRead() (satır 522)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// kalkan olmasa da guclu zihin okumayi hissedebilir
function senseRead(reader, target)
{
    if (pcfg(target, "alerts") <= 0) return;

    var tp = powerOf(target), rp = powerOf(reader);

    if (tp > rp || (tp === rp && Math.random() < 0.5))
    {
        target.sendActionBar("\u00a78Zihninde bir yabanc\u0131 varl\u0131k hissettin...");
    }
}
```
