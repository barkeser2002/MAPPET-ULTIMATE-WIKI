# ezoic_fly.js — main() (satır 115)

[← ezoic_fly.js](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](main-2.md)

```javascript
function main(c) {
    var p = c.getPlayer();
    if (!p) return;

    // Sadece Ezoic kullanabilir
    if (p.getName() !== PLAYER_NAME) {
        p.send("§c§lBu yeteneği sadece §e" + PLAYER_NAME + " §c§lkullanabilir!");
        return;
    }

    var st = p.getStates();

    // === DEAKTIF ET ===
    if (st.getNumber("ezoic_fly_active") === 1) {
        st.setNumber("ezoic_fly_active", 0);
        st.setNumber("ezoic_fly_state", 0);
        st.setNumber("ezoic_fly_was_flying", 0);
        st.setNumber("ezoic_fly_is_falling", 0);

        var pos = p.getPosition();
        var w = c.getWorld();

        w.playSound("minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 2.0, 1.0);

        p.sendTitleDurations(0, 25, 8);
        p.sendTitle("§c§l✦ UÇUŞ KAPANDI ✦");

        spawnFx(w, "largesmoke", pos.x, pos.y + 1, pos.z, 40, 1.5, 1.5, 1.5, 0.05);
        spawnFx(w, "reddust",    pos.x, pos.y + 1, pos.z, 30, 1.0, 1.0, 1.0, 0);

        return;
    }

    // === AKTİF ET ===
    st.setNumber("ezoic_fly_active", 1);
    // Önceki uçuş durumunu sıfırla
    st.setNumber("ezoic_fly_state", 0);      // 0=yerde, 1=hover, 2=fast
    st.setNumber("ezoic_fly_was_flying", 0);
    st.setNumber("ezoic_fly_is_falling", 0);

    var w = c.getWorld();
    var pos = p.getPosition();

    // Uçuşu etkinleştir (fly speed oyuncu tarafından zaten ayarlı)
    try {
        p.setFlyingEnabled(true);
    } catch (e) {}

    w.playSound("minecraft:block.beacon.activate",      pos.x, pos.y, pos.z, 3.0, 1.4);
    w.playSound("minecraft:entity.wither.spawn",        pos.x, pos.y, pos.z, 0.5, 1.8);
```
