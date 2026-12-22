# mask.js — toast() (satır 700)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function toast(X, r)
{
    X.v.msg = r.text;
    X.v.mok = r.ok ? 1 : 0;

    if (r.ok) sfx(X.p, "minecraft:entity.player.levelup", 1.0);
    else sfx(X.p, "minecraft:entity.villager.no", 1.0);
}
```
