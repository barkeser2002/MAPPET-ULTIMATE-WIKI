# gojo_skills.js — toggle_infinity() (satır 1083)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](toggle_infinity-2.md)

```javascript
function toggle_infinity(c) {
    var p = c.getPlayer();
    if (!p) return;
    if (onCooldown(p, "infinity")) return;
    setCooldown(p, "infinity");

    var st = p.getStates();
    var on = st.getNumber("gojo_infinity") > 0;

    if (on) {
        st.setNumber("gojo_infinity", 0);
        st.setNumber("gojo_infinity_id", st.getNumber("gojo_infinity_id") + 1); // mevcut döngüyü ip iptal et
        p.executeCommand("effect @s resistance 0");
        p.sendTitleDurations(1, 18, 6);
        p.sendTitle("§7§lINFINITY");
        p.sendSubtitle("§c§lOFF");
        c.getWorld().playSound("minecraft:block.beacon.deactivate",
            p.getPosition().x, p.getPosition().y, p.getPosition().z, 1.2, 1.0);
        return;
    }

    // Aç
    var newId = st.getNumber("gojo_infinity_id") + 1;
    st.setNumber("gojo_infinity",    1);
    st.setNumber("gojo_infinity_id", newId);

    p.sendTitleDurations(1, 22, 8);
    p.sendTitle("§b§lINFINITY");
    p.sendSubtitle("§a§lON");

    var w = c.getWorld();
    var pp = p.getPosition();
    w.playSound("minecraft:block.beacon.activate", pp.x, pp.y, pp.z, 1.5, 1.3);
    w.playSound("minecraft:entity.elder_guardian.curse", pp.x, pp.y, pp.z, 0.6, 1.8);
    spawnFx(w, "endRod", pp.x, pp.y + 1, pp.z, 80, 0.6, 1.0, 0.6, 0.2);

    // Sürekli yenilenen döngü — her saniye resistance + parçacık
    var infId = newId;
    function infLoop(ctx) {
        var pl = ctx.getPlayer();
        if (!pl) return;
        var s = pl.getStates();
        if (s.getNumber("gojo_infinity") <= 0)          return;
        if (s.getNumber("gojo_infinity_id") !== infId)  return; // yeni döngü başlatıldı
```
