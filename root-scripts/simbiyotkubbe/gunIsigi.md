# simbiyotkubbe.js — gunIsigi() (satır 793)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// kapan\u0131\u015f: g\u00fcne\u015f \u0131\u015f\u0131klar\u0131
function gunIsigi(p, k)
{
    var pos = p.getPosition();
    var n = Math.round(6 + 14 * k);

    par(p, "endRod", pos.x, pos.y + 6, pos.z, n, 6, 4, 6, 0.04);

    if (Math.random() < 0.3) par(p, "firework", pos.x, pos.y + 12, pos.z, 4, 5, 2, 5, 0.02);
}
```
