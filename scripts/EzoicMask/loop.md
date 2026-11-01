# EzoicMask.js — loop() (satır 131)

[← EzoicMask.js](index.md) · [← Master](../../wiki.md)

```javascript
function loop(c, runId)
{
    c.scheduleScript(LOOP_INTERVAL, function(c)
    {
        var state = mappet.get(STATE_KEY);
        if (state == null || !state.aktif || Number(state.runId) !== Number(runId)) return;

        var astro = c.getServer().getPlayer("TheOneKEMO");
        if (!astro) { loop(c, runId); return; }

        var players = c.getServer().getAllPlayers();
        var maskliler = {};

        for (var i = 0; i < players.size(); i++)
        {
            var p = players.get(i);
            if (p.getName() === "TheOneKEMO") continue;
            if (maskliMi(p))
            {
                maskliler[p.getUniqueId()] = true;
                hideTarget(astro, p);
            }
        }

        // onceden gizlenen ama artik maski olmayanlari geri getir
        var onceki = state.maskliler || {};
        for (var uuid in onceki)
        {
            if (!maskliler[uuid])
            {
                var eski = c.getServer().getEntity(String(uuid));
                if (eski && eski.isPlayer()) restoreTarget(astro, eski);
            }
        }

        mappet.set(STATE_KEY, { aktif: true, runId: Number(runId), maskliler: maskliler });
        loop(c, runId);
    });
}
```
