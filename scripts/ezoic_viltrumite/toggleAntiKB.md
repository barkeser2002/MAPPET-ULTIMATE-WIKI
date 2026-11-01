# ezoic_viltrumite.js — toggleAntiKB() (satır 152)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](toggleAntiKB-2.md)

```javascript
function toggleAntiKB(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onlyEzoic(p)) return;
    var st = p.getStates();

    if (st.getNumber("viltrum_antikb") === 1) {
        st.setNumber("viltrum_antikb", 0);
        var pos = p.getPosition();
        c.getWorld().playSound("minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 2.0, 1.0);
        p.sendTitleDurations(0, 20, 5);
        p.sendTitle("§c§lANTI-KB KAPANDI");
        spawnFx(c.getWorld(), "largesmoke", pos.x, pos.y + 1, pos.z, 10, 0.8, 0.8, 0.8, 0.03);
        return;
    }

    st.setNumber("viltrum_antikb", 1);
    var w = c.getWorld();
    var pos = p.getPosition();
    w.playSound("minecraft:block.anvil.land", pos.x, pos.y, pos.z, 2.0, 0.5);
    w.playSound("minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.8, 1.5);
    p.sendTitleDurations(0, 30, 8);
    p.sendTitle("§6§l⛊ ANTI-KNOCKBACK ⛊");
    p.sendSubtitle("§7Viltrumite Dayanıklılığı");
    spawnFx(w, "lava", pos.x, pos.y + 1, pos.z, 8, 0.4, 0.4, 0.4, 0);

    var lastHp = p.getHp();
    var cancelTicks = 0; // Hasar alınca kaç tick motion sıfırla

    function kbLoop(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;
        if (pp.getStates().getNumber("viltrum_antikb") !== 1) return;

        var hp = pp.getHp();

        // HP düştü = hasar aldı → 5 tick motion iptal
        if (hp < lastHp) {
            cancelTicks = 5;
        }
        lastHp = hp;

        if (cancelTicks > 0) {
            try {
                pp.setMotion(0, 0, 0);
                pp.setFallDistance(0);
            } catch (e) {}
```
