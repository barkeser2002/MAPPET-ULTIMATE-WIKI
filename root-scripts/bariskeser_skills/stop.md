# bariskeser_skills.js — stop() (satır 2247)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(c) {
    var p = (c.getPlayer && c.getPlayer()) || (c.getSubject && c.getSubject());
    if (!p || !p.isPlayer()) return;
    var st = p.getStates();
    st.setNumber("bk_gen", st.getNumber("bk_gen") + 1);   // tüm gen-kontrollü döngüler çıkar
    st.setNumber("bk_inf", 0);
    var togs = ["g_inf", "g_invis", "g_glory"];
    for (var i = 0; i < togs.length; i++) {
        st.setNumber("bk_" + togs[i] + "_on", 0);
        st.setNumber("bk_" + togs[i] + "_id", st.getNumber("bk_" + togs[i] + "_id") + 1);
    }
    try { p.executeCommand("effect @s clear"); } catch (e) {}
    try { clearAtmosphere(c, p, 80); } catch (e2) {}
    p.sendTitleDurations(1, 16, 6); p.sendTitle("§7§lYETENEKLER"); p.sendSubtitle("§c§lDURDURULDU");
}
```
