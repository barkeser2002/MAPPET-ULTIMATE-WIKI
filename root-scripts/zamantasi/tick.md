# zamantasi.js — tick() (satır 1994)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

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

        if (st.haste || st.aura || st.uiOpen || st.opts.record) active = true;

        if (me === undefined) continue;

        if (st.uiOpen && gt % 5 === 0) liveUpdate(me, st, owner, null);

        if (st.haste)
        {
            hasteStep(me, st);

            if (st.opts.energy)
            {
                st.energy = Math.max(0, st.energy - HASTE_DRAIN);

                if (st.energy <= 0) { st.haste = false; bar(me, "Enerji bitti: hızlanma kapandı."); }
            }
        }

        if (st.aura)
        {
            auraStep(me, st);

            if (st.opts.energy) st.energy = Math.max(0, st.energy - AURA_DRAIN);
        }
    }

    recordStep(c);

    if (freezes.length > 0) { freezeStep(c); active = true; }
    if (domes.length > 0) { domeStep(c); active = true; }
    if (rewinds.length > 0) { rewindStep(c); active = true; }
    if (loops.length > 0) { loopStep(c); active = true; }

    if (applyB.length > 0 || revertB.length > 0)
    {
        blockOps();
        active = true;
    }

    if (active) c.scheduleScript("tick", TICK);
    else looping = false;
}
```
