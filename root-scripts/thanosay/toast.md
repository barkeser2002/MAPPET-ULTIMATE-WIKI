# thanosay.js — toast() (satır 1002)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function toast(X, r)
{
    X.v.msg = r.text;
    X.v.mok = r.ok ? 1 : 0;

    try
    {
        var pos = X.p.getPosition();

        X.p.playSound(r.ok ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", pos.x, pos.y, pos.z, 1.0, r.ok ? 1.3 : 1.0);
    }
    catch (e) {}
}
```
