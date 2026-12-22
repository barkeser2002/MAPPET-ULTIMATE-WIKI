# Titanpoweramasyali.js — toast() (satır 548)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function toast(X, r)
{
    X.v.msg = r.text;
    X.v.mok = r.ok ? 1 : 0;

    sfx(X.p, r.ok ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", 1.0, r.ok ? 1.3 : 1.0);
}
```
