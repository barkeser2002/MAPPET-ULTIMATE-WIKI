# amasyalihile.js — clearGlow() (satır 245)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearGlow(p)
{
    var pot = mappet.getPotion("glowing");
    var pos = p.getPosition();
    var list = p.getWorld().getEntities(pos.x, pos.y, pos.z, 50);

    for (var i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (e.isLivingBase()) e.removePotion(pot);
    }
}
```
