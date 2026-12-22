function main(c) {
    try {
        var player = c.getPlayer();
        if (!player) return true;

        var myName = player.getName();

        // ==========================================
        // DASH
        // ==========================================

        var yaw = player.getYaw();
        var pitch = player.getPitch();

        var radYaw = yaw * (Math.PI / 180);
        var radPitch = pitch * (Math.PI / 180);

        var speed = 4.2;

        var mx = -Math.sin(radYaw) * Math.cos(radPitch) * speed;
        var my = -Math.sin(radPitch) * (speed * 0.2) + 0.2;
        var mz = Math.cos(radYaw) * Math.cos(radPitch) * speed;

        player.setMotion(mx, my, mz);

        // ==========================================
        // 3 BLOK İÇİNDEKİ DİĞER OYUNCULAR
        // ==========================================

        var players = c.getServer().getAllPlayers();
        var pos = player.getPosition();

        for (var i = 0; i < players.size(); i++) {
            var target = players.get(i);
            if (!target) continue;

            if (String(target.getName()).toLowerCase() === "oyuncuadi")
                continue;

            var t = target.getPosition();

            var dx = pos.x - t.x;
            var dy = pos.y - t.y;
            var dz = pos.z - t.z;

            if (dx * dx + dy * dy + dz * dz <= 9) {
                target.damage(1000);
            }
        }

        // ==========================================
        // 30 BLOK İÇİNDE DUYURU
        // ==========================================

        player.executeCommand(
            "execute " + myName +
            " ~ ~ ~ tellraw @a[r=30] {\"text\":\"§4§l[DEHŞET] §cA-Train §7hızıyla birini ezdi!\",\"bold\":true}"
        );

        // ==========================================
        // A-TRAIN MESAJI
        // ==========================================

        player.executeCommand(
            "tellraw " + myName +
            " {\"text\":\"§b§lA-TRAIN DASH: §e§lSPEED!\"}"
        );

        player.executeCommand(
            "title " + myName +
            " actionbar {\"text\":\"§b§lA-TRAIN DASH: §e§lSPEED!\"}"
        );

    } catch (err) {
        print("A-Train Script Hatasi: " + err);
    }

    return true;
}