# sonsuzlukeldiveni.js — flas() (satır 764)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function flas(ps, owner, k)
{
    if (owner === null) return;

    var w = owner.getWorld();
    var pos = owner.getPosition();
    var r = 2 + k * 14;

    for (var i = 0; i < 40; i++)
    {
        var a = i * Math.PI / 20;

        toz(w, pos.x + Math.cos(a) * r, pos.y + 1.0, pos.z + Math.sin(a) * r, [1, 1, 1]);
    }
}
```
