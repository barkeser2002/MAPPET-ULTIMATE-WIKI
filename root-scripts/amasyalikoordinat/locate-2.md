# amasyalikoordinat.js — locate() (satır 424)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](locate.md)

```javascript
    // Sadece scripti kullanana gider (IScriptPlayer.send)
    p.send("§8§m                                        ");
    p.send("§c§l[EXPOSING] §f" + name);
    p.send(" §7Konum: §bX §f" + x + " §bY §f" + y + " §bZ §f" + z);
    p.send(" §7Boyut: §d" + dimText + " §8| §7Mesafe: " + distText);
    p.send("§8§m                                        ");

    setResult(st, "§bX §f" + x + " §bY §f" + y + " §bZ §f" + z, "§d" + dimText + " §8| " + distText);
    st.setNumber(K_CD, now + CFG.COOLDOWN_MS);

    if (CFG.SOUND) {
        try {
            p.playSound("minecraft:entity.experience_orb.pickup", mp.x, mp.y, mp.z, 1.0, 1.2);
        } catch (ex) {
        }
    }

    try {
        p.sendActionBar("§c» §f" + name + " §7konumu sohbete yazıldı");
    } catch (ex2) {
    }

    if (CFG.NOTIFY_TARGET) {
        try {
            t.send("§8[§c!§8] §7Biri konumunu öğrendi.");
        } catch (ex3) {
        }
    }

    log(p.getName() + " -> " + name + " (" + x + ", " + y + ", " + z + ", " + dimText + ")");
}
```
