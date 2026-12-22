# zamantasi.js — panel() (satır 1869)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](panel-3.md)

```javascript
    else if (id === "tg_record") { st.opts.record = !!data.getBoolean("tg_record"); msg = "Geçmiş kaydı: " + onoff(st.opts.record); }
    else if (id === "power") { st.opts.power = clamp(data.getInt("power"), 1, 3); msg = "Güç seviyesi: " + st.opts.power + "/3 (yarıçap " + radiusCap(st) + ", süre " + durCap(st) + ", sarma " + rewindCap(st) + " sn)"; }
    else if (id === "ally")
    {
        msg = doAlly(c, s, st, data.getString("allyname"));

        var names = Object.keys(st.allies);

        setLabel(ctx, "allies", names.length > 0 ? "Dostlar: " + names.join(", ") : "Dostlar: yok");
    }
    else if (id === "panic") msg = doPanic(c, s, st);
    else if (id === "blocks") msg = doRestoreBlocks(c, s, st);

    if (msg !== "") setLabel(ctx, "status", msg);

    liveUpdate(s, st, s.getName(), ctx);
}
```
