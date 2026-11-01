# npc.js — removeGuards() (satır 199)

[← npc.js](index.md) · [← Master](../../wiki.md)

```javascript
function removeGuards(c)
{
    var guards = c.getServer().getEntities("@e[type=minecraft:armor_stand,name=" + GUARD_NAME + "]");
    var n = 0;

    for (var i = 0; i < guards.size(); i++)
    {
        var g = guards.get(i);
        if (g) { g.remove(); n++; } // remove() Invulnerable olsa bile siler
    }

    return n;
}
```
