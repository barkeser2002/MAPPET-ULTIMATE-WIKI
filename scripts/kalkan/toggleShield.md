# kalkan.js — toggleShield() (satır 26)

[← kalkan.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](toggleShield-2.md)

```javascript
function toggleShield(c) {
    var p = c.getPlayer();
    if (!p) return;

    var st = p.getStates();

    // KAPAT
    if (st.getNumber("ezo_shield_toggle") === 1) {
        st.setNumber("ezo_shield_toggle", 0);
        st.setNumber("ezo_shield", 0);

        var pos = p.getPosition();
        var w = c.getWorld();

        w.playSound("minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 2.0, 1.0);

        p.sendTitleDurations(0, 20, 5);
        p.sendTitle("§c§lKALKAN KAPANDI");

        return;
    }

    // AÇ
    st.setNumber("ezo_shield_toggle", 1);
    st.setNumber("ezo_shield", 1);

    var w = c.getWorld();
    var pos = p.getPosition();

    w.playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 3.0, 1.4);
    w.playSound("minecraft:item.shield.block", pos.x, pos.y, pos.z, 3.0, 0.6);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 2.0, 1.0);

    p.sendTitleDurations(0, 40, 10);
    p.sendTitle("§a§l⛨ KALKAN AKTİF ⛨");

    var t = 0;

    function shieldLoop(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;

        var s2 = pp.getStates();

        if (s2.getNumber("ezo_shield_toggle") !== 1) {
            s2.setNumber("ezo_shield", 0);
            return;
        }

        var ww = ctx.getWorld();
        var ppos = pp.getPosition();

        var cx = ppos.x;
        var cy = ppos.y + 1;
        var cz = ppos.z;

        var ents = ww.getEntities(cx, cy, cz, 4.0);

        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);

            if (e.isSame(pp) || isExcluded(e)) continue;

            var epos = e.getPosition();
```
