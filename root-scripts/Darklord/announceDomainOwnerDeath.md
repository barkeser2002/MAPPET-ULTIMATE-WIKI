# Darklord.js — announceDomainOwnerDeath() (satır 2356)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function announceDomainOwnerDeath(c, domain)
{
    var who = domain.ownerRp || domain.owner || "";
    var msg = TAG + "\u00a74" + who + " \u00a78oldu. Alan cokuyor.";
    var participants = domain.participants || {};
    var players = allPlayers(c);

    for (var i = 0; i < listSize(players); i++)
    {
        var pl = listGet(players, i);
        if (!pl || !pl.getName) continue;
        if (participants[lower(pl.getName())] === true)
        {
            try { pl.send(msg); } catch (e1) {}
        }
    }
}
```
