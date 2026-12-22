# teknolojiamasyali.js — panel() (satır 1659)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](panel-2.md)

```javascript
    else if (id === "b_restart") { msg = doRestart(c, s, st); rebuild = true; }
    else if (id === "b_turbo") { msg = doTurbo(c, s, st); rebuild = true; }
    else if (id === "b_release") { msg = doReleaseRobots(c, s, st); rebuild = true; }
    else if (id === "emr") { st.emr = clamp(data.getInt("emr"), 3, 14); msg = "EMP yarıçapı: " + st.emr; }
    else if (id === "emd") { st.emd = clamp(data.getInt("emd"), 3, 15); msg = "Süre: " + st.emd + " sn"; }
    else if (id === "s_glitch") msg = doGlitch(c, s, st);
    else if (id === "s_alarm") msg = doAlarm(c, s, st);
    else if (id === "s_emp") msg = doEmp(c, s, st);
    else if (id === "tg_players") { st.opts.players = !!data.getBoolean("tg_players"); msg = "Oyuncuları etkileme: " + onoff(st.opts.players); }
    else if (id === "tg_mobs") { st.opts.mobs = !!data.getBoolean("tg_mobs"); msg = "Mobları etkileme: " + onoff(st.opts.mobs); }
    else if (id === "tg_energy") { st.opts.energy = !!data.getBoolean("tg_energy"); msg = "Sistem gücü: " + onoff(st.opts.energy); }
    else if (id === "skill") { st.opts.skill = clamp(data.getInt("skill"), 1, 3); msg = "Hack gücü: " + st.opts.skill + "/3"; }
    else if (id === "ally")
    {
        msg = doAlly(c, s, st, data.getString("allyname"));

        var names = Object.keys(st.allies);

        setLabel(ctx, "allies", names.length > 0 ? "Dostlar: " + names.join(", ") : "Dostlar: yok");
    }
    else if (id === "panic") { msg = doPanic(c, s, st); rebuild = true; }

    if (rebuild)
    {
        st.note = msg;
        openPage(c, s, st);
        return;
    }

    if (msg !== "") setLabel(ctx, "status", msg);

    liveUpdate(s, st, ctx);
}
```
