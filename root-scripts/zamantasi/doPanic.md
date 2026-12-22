# zamantasi.js — doPanic() (satır 1407)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// kayıtlı durum kaybolsa bile herkesin kilidini açar
function doPanic(c, s, st)
{
    var n = 0;
    var players = toArr(c.getServer().getEntities("@a"));

    for (var i = 0; i < players.length; i++)
    {
        players[i].unlockPosition();
        players[i].unlockRotation();
        n++;
    }

    var p = s.getPosition();
    var near = toArr(c.getServer().getEntities("@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z) + ",r=64]"));

    for (var k = 0; k < near.length; k++)
    {
        var e = near[k];

        if (e.isPlayer() || e.getMaxHp() <= 0) continue;

        if (!e.isAIEnabled()) { e.setAIEnabled(true); n++; }
        if (e.isPositionLocked()) { e.unlockPosition(); n++; }
    }

    freezes = [];
    domes = [];
    rewinds = [];

    return "Acil çözme tamamlandı (" + n + " varlık serbest).";
}
```
