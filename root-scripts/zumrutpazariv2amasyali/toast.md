# zumrutpazariv2amasyali.js — toast() (satır 77)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// islem sonucunu GUI bildirim cubuguna, sese ve (basariliysa) sohbete yansitir
function toast(v, p, r)
{
    v.msg = r.text;
    v.mok = r.ok ? 1 : 0;

    if (r.ok)
    {
        say(p, "green", r.text);
        sound(p, "minecraft:entity.player.levelup", 1.2);
    }
    else
    {
        sound(p, "minecraft:entity.villager.no", 1.0);
    }
}
```
