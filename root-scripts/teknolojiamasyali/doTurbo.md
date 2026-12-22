# teknolojiamasyali.js — doTurbo() (satır 796)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doTurbo(c, s, st)
{
    var list = robotTargets(st);

    if (list.length === 0) return "Robot ağı boş.";
    if (!spend(st, 5)) return noEnergy(5, st);

    var on = !list[0].turbo;

    for (var i = 0; i < list.length; i++) list[i].turbo = on;

    return "Hızlandırma " + (on ? "açık" : "kapalı") + " (" + list.length + " robot).";
}
```
