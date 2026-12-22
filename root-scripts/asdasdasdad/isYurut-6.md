# asdasdasdad.js — isYurut() (satır 316)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](isYurut-5.md) · [sonraki](isYurut-7.md)

```javascript
    else if (t === "ekran_statik") {
        // Statik parazit: rastgele karakterler
        var kar = ["█", "▓", "▒", "░", "◉", "☠", "§k####§r", "§k????§r"];
        if (j.i % 4 === 0) {
            var r1 = kar[Math.floor(Math.random() * kar.length)];
            var r2 = kar[Math.floor(Math.random() * kar.length)];
            baslik(h, "§8" + r1 + " §7" + r2, "§8§o...");
        }
    }

    else if (t === "ekran_303") {
        // Entity 303 ekranı: kırmızı gözler + mesajlar
        if (j.i === 0) {
            baslik(h, "§0§l█ §4§l◉◉ §0§l█", "§4§o303");
            ses(c, h, "entity.wither.spawn", 0.6, 0.7, 0, 0);
        }
        if (j.i === 10) baslik(h, "§4§l◉◉", "§c§oİntikam");
        if (j.i === 20) baslik(h, "§0§l█", "§4§oSeni buldum");
        if (j.i === 30) baslik(h, "§4§l◉◉", "§7§o303");
    }

    // =================================================================
    //  v1.3 — YENİ: ENTITY 303 TAKİBİ (ArmorStand, wither kafalı)
    // =================================================================
    else if (t === "303_takip") {
        if (j.i === 0) {
            var lk3 = bakisOfset(h, -(j.mesafe || 4));
            var yw3 = oyuncuyaBakanYaw(lk3.x, lk3.z);
            karaEntityCikar(c, h, lk3.x, lk3.z, yw3, j.uid);
            j.fx = lk3.x; j.fz = lk3.z;
            try { h.send("§4[303] §cSeni buldum."); } catch (e) {}
            ses(c, h, "entity.wither.spawn", 0.5, 0.6, 0, 0);
        }
        // Her 12 tick'te arkanda yeni konuma ışınlan
        if (j.i % 12 === 0 && j.i > 0) {
            var of3 = bakisOfset(h, -(3 + Math.random() * 3));
```
