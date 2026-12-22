# YeniTanriGazabi.js — yansit() (satır 157)

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Her vurus aninda vurana geri gider.
// instant_damage: 6 * 2^seviye can (seviye 0 = 6, 1 = 12, 2 = 24 ...)
function yansit(p, hasar, x, y, z)
{
    var seviye = Math.round(Math.log(hasar / 6) / Math.LN2);

    if (seviye < 0) { seviye = 0; }
    if (seviye > 4) { seviye = 4; }

    komut(p, "effect " + vuran() + " minecraft:instant_damage 1 " + seviye + " true");
    sokDalgasi(p, x, y, z);
}
```
