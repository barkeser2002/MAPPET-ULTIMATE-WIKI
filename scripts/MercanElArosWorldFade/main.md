# MercanElArosWorldFade.js — main() (satır 495)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var previous = mappet.get(STATE_KEY);

    if (previous != null && previous.enabled)
    {
        stop(c);
    }

    var runId = new Date().getTime();

    mappet.set(STATE_KEY, {
        enabled: true,
        center: player.getUniqueId(),
        runId: runId,
        affected: {},
        hiddenPairs: {}
    });

    try
    {
        if (getFogChannel() == null)
        {
            player.send("Grey zone uyari: skychanger_net kanali yok. Gri fog yerine blindness fallback calisacak.");
        }

        updateZone(c);
        scheduleLoop(c, runId);
        player.send("Grey zone aktif: 100 blok cap, merkezden 50 blok yaricap.");
    }
    catch (e)
    {
        mappet.set(STATE_KEY, null);
        player.send("Grey zone hata: " + e);
    }
}
```
