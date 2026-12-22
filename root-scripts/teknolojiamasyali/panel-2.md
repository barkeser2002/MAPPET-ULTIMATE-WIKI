# teknolojiamasyali.js — panel() (satır 1659)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](panel.md) · [sonraki](panel-3.md)

```javascript
        if (st.selNode >= 0) msg = "Seçildi: " + st.nodes[st.selNode].name;
    }
    else if (id === "rlist")
    {
        st.selRobot = st.rlabels.indexOf(String(data.getString("rlist")));

        if (st.selRobot >= 0) msg = "Seçildi: " + st.robots[st.selRobot].name + " #" + st.robots[st.selRobot].n;
    }
    else if (id === "tlist")
    {
        var idx = st.tlabels.indexOf(String(data.getString("tlist")));

        if (idx >= 0 && st.targets[idx])
        {
            var tg = st.targets[idx];

            st.sel = { name: tg.name, player: tg.player, e: tg.e };
            setLabel(ctx, "seltxt", "Seçili: " + tg.name);
            msg = "Hedef seçildi: " + tg.name;
        }
    }
    else if (id === "n_toggle") { msg = doToggle(c, s, st); rebuild = true; }
    else if (id === "n_pulse") { msg = doPulse(c, s, st); rebuild = true; }
    else if (id === "n_overload") { msg = doOverload(c, s, st); rebuild = true; }
    else if (id === "n_remove") { msg = doRemoveNode(c, s, st); rebuild = true; }
    else if (id === "n_look") msg = doHackLook(c, s, st);
    else if (id === "tg_all") { st.allBots = !!data.getBoolean("tg_all"); msg = st.allBots ? "Emirler tüm ağa uygulanacak." : "Emirler seçili robota uygulanacak."; }
    else if (id === "b_follow") { msg = setRobotMode(c, s, st, "follow", "Takip emri"); rebuild = true; }
    else if (id === "b_attack") { msg = setRobotMode(c, s, st, "attack", "Saldırı emri"); rebuild = true; }
    else if (id === "b_hold") { msg = setRobotMode(c, s, st, "hold", "Pozisyon emri"); rebuild = true; }
    else if (id === "b_off") { msg = setRobotMode(c, s, st, "off", "Robotlar kapatıldı"); rebuild = true; }
```
