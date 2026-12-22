# NPCPolat.js — getBots() (satır 476)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yaşayan botları döndürür, ölmüş olanları listeden temizler
function getBots(c)
{
    var player = c.getSubject();
    var server = c.getServer();
    var states = player.getStates();
    var raw = String(states.getString(KEY_BOTS));
    var bots = [];
    var alive = [];

    if (raw.length > 0)
    {
        var parts = raw.split(";");

        for (var i = 0; i < parts.length; i++)
        {
            var uuid = String(parts[i]);

            if (uuid.length > 0 && server.entityExists(uuid))
            {
                var e = server.getEntity(uuid);

                if (e !== null && e !== undefined)
                {
                    bots.push(e);
                    alive.push(uuid);
                }
            }
        }
    }

    states.setString(KEY_BOTS, alive.join(";"));

    return bots;
}
```
