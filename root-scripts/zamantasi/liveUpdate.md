# zamantasi.js — liveUpdate() (satır 1967)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function liveUpdate(s, st, owner, ctxIn)
{
    var ctx = ctxIn ? ctxIn : s.getUIContext();

    if (!ctx) { st.uiOpen = false; return; }

    try
    {
        var w = Math.max(1, Math.round(106 * st.energy / MAX_ENERGY));

        ctx.get("efill").w(w);
        ctx.get("efill").background(st.energy < 25 ? argb(255, 255, 80, 60) : argb(255, 60, 230, 110));
        ctx.get("etxt").label(st.opts.energy ? "ENERJİ " + Math.floor(st.energy) + "%" : "ENERJİ SINIRSIZ");
        ctx.get("flags").label(flagText(st));
        ctx.get("work").label(workText(owner));

        if (st.page === "akis") ctx.get("jobs").label(jobsText(owner));
        if (st.page === "geri") ctx.get("rinfo").label("Kayıt: " + recordCount() + " varlık" + (st.opts.record ? "" : " (kayıt kapalı)"));

        if (!ctxIn) ctx.sendToPlayer();
    }
    catch (err) { }
}
```
