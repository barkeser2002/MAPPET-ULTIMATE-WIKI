# teknolojiamasyali.js — liveUpdate() (satır 1773)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function liveUpdate(s, st, ctxIn)
{
    var ctx = ctxIn ? ctxIn : s.getUIContext();

    if (!ctx) { st.uiOpen = false; return; }

    try
    {
        var w = Math.max(1, Math.round(106 * st.energy / MAX_ENERGY));

        ctx.get("efill").w(w);
        ctx.get("efill").background(st.energy < 25 ? argb(255, 255, 60, 90) : argb(255, 40, 220, 255));
        ctx.get("etxt").label(st.opts.energy ? "SİSTEM GÜCÜ " + Math.floor(st.energy) + "%" : "GÜÇ SINIRSIZ");
        ctx.get("flags").label(flagText(st));
        ctx.get("work").label(st.hack ? "HACK %" + Math.round(st.hack.t / st.hack.dur * 100) : "");

        // ağ trafiği
        for (var i = 0; i < 4; i++) ctx.get("nb" + i).w(6 + Math.floor(Math.random() * (st.hack ? 70 : 34)));

        if (st.page === "tara")
        {
            ctx.get("hfill").w(hackWidth(st));
            ctx.get("htxt").label(hackText(st));
        }

        if (!ctxIn) ctx.sendToPlayer();
    }
    catch (err) { }
}
```
