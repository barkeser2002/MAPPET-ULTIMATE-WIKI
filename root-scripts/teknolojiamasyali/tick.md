# teknolojiamasyali.js — tick() (satır 1806)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------------------------
function tick(c)
{
    gt++;
    refreshPlayers(c);

    var active = false;

    for (var owner in S)
    {
        var st = S[owner];
        var me = PL[owner];

        st.owner = owner;

        if (st.opts.energy && st.energy < MAX_ENERGY)
        {
            st.energy = Math.min(MAX_ENERGY, st.energy + REGEN);
            active = true;
        }

        if (st.uiOpen || st.hack || st.robots.length > 0) active = true;

        for (var i = 0; i < st.nodes.length; i++) if (st.nodes[i].task || st.nodes[i].state) active = true;

        if (me === undefined) continue;

        if (st.uiOpen && gt % 4 === 0) liveUpdate(me, st, null);

        if (st.hack) hackStep(c, owner, st, me);

        nodeStep(me, st);

        if (gt % 6 === 0) robotStep(c, owner, st, me);
    }

    if (glitches.length > 0 || empLocks.length > 0) { glitchStep(c); active = true; }

    if (active) c.scheduleScript("tick", TICK);
    else looping = false;
}
```
