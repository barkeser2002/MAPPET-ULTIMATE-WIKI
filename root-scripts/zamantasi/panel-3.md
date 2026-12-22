# zamantasi.js — panel() (satır 1869)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](panel-2.md) · [sonraki](panel-4.md)

```javascript
    else if (id === "scope")
    {
        var v = String(data.getString("scope"));
        var si = SCOPES.indexOf(v);

        if (si >= 0) { st.scope = si; msg = "Kapsam: " + SCOPES[si]; }
    }
    else if (id === "tlist")
    {
        var tv = String(data.getString("tlist"));
        var idx = st.tlabels ? st.tlabels.indexOf(tv) : -1;

        if (idx >= 0 && st.targets[idx])
        {
            var tg = st.targets[idx];

            st.sel = { name: tg.name, player: tg.player, e: tg.e };
            setLabel(ctx, "seltxt", "Seçili: " + tg.name);
            msg = "Hedef seçildi: " + tg.name;
        }
    }
    else if (id === "r_anchor") msg = doAnchorSet(c, s, st);
    else if (id === "r_return") msg = doAnchorReturn(c, s, st);
    else if (id === "r_snap") msg = doSnapshot(c, s, st);
    else if (id === "r_repair") msg = doRepair(c, s, st);
    else if (id === "d_loop") msg = doLoop(c, s, st);
    else if (id === "d_end") msg = doLoopEnd(c, s, st);
    else if (id === "d_age") msg = doAge(c, s, st, 1);
    else if (id === "d_young") msg = doAge(c, s, st, -1);
    else if (id === "tg_perm") { st.perm = !!data.getBoolean("tg_perm"); msg = st.perm ? "Yaşlandırma KALICI olacak." : "Yaşlandırma geçici (süre sonunda geri döner)."; }
    else if (id === "tg_players") { st.opts.players = !!data.getBoolean("tg_players"); msg = "Oyuncuları etkileme: " + onoff(st.opts.players); }
    else if (id === "tg_mobs") { st.opts.mobs = !!data.getBoolean("tg_mobs"); msg = "Mobları etkileme: " + onoff(st.opts.mobs); }
    else if (id === "tg_energy") { st.opts.energy = !!data.getBoolean("tg_energy"); msg = "Enerji sistemi: " + onoff(st.opts.energy); }
```
