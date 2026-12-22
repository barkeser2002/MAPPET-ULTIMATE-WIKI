# mask.js — cfgGet() (satır 130)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ayarlar (calisma zamani)
function cfgGet(st)
{
    var o = jget(st, NS + "cfg", {});
    var c = {
        gms: o.gms || CFG.grandMasters, hideMode: o.hideMode || CFG.hideMode, range: o.range || CFG.range,
        cone: o.cone || CFG.cone, stun: o.stun || CFG.stunSeconds, cd: o.cd || CFG.cooldownSeconds,
        level: o.level || CFG.stunLevel
    };

    return c;
}
```
