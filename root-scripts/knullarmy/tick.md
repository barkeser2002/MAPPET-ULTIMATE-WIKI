# knullarmy.js — tick() (satır 782)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------------------------
function tick(c)
{
    gt++;

    var owners = Object.keys(armies);
    var active = false;

    // oyuncu haritası
    var ents = {};
    var list = players(c);

    for (var i = 0; i < list.length; i++) ents[list[i].getName()] = list[i];

    for (var k = 0; k < owners.length; k++)
    {
        var owner = owners[k];
        var a = armies[owner];
        var me = ents[owner];

        if (a.cdDark > 0) a.cdDark -= TICK;

        if (a.size > 0 || a.ritual || a.dragon) active = true;
        else continue;

        if (me === undefined) continue;   // komutan çevrimdışı: ordu bekler

        if (a.ritual) ritualStep(c, owner, a, me);

        if (a.dragon && !dragonStep(c, owner, a.dragon, me)) a.dragon = null;

        if (gt % 3 === 0)
        {
            var soldiers = soldiersOf(c, owner);

            a.size = soldiers.length;

            think(owner, a, ents, soldiers);
        }
    }

    if (active) c.scheduleScript("tick", TICK);
    else looping = false;
}
```
