function main(c) {
    try {
        var player = c.getPlayer();
        if (!player) return false;

        var states = player.getStates();
        var now = Date.now();
        
        // Cooldown Kontrolü
        var lastDash = 0;
        if (states.has("a_train_dash_cooldown")) {
            lastDash = states.getNumber("a_train_dash_cooldown");
        }
        
        var cooldownTime = 3000; // 3 Saniye Cooldown

        if (now - lastDash < cooldownTime) {
            var remaining = Math.ceil((cooldownTime - (now - lastDash)) / 1000);
            player.executeCommand("/tellraw @s {\"text\":\"§c[A-Train] Şarj oluyorsun! Kalan: §e" + remaining + "s\"}");
            return true;
        }

        states.setNumber("a_train_dash_cooldown", now);

        // 1. DASH MEKANİĞİ
        var yaw = player.getYaw();
        var pitch = player.getPitch();

        var radYaw = yaw * (Math.PI / 180);
        var radPitch = pitch * (Math.PI / 180);

        var dashSpeed = 4.2;
        var motionX = -Math.sin(radYaw) * Math.cos(radPitch) * dashSpeed;
        var motionY = -Math.sin(radPitch) * (dashSpeed * 0.2) + 0.2;
        var motionZ = Math.cos(radYaw) * Math.cos(radPitch) * dashSpeed;

        player.setMotion(motionX, motionY, motionZ);

        // 2. ÇARPIŞMA MEKANİĞİ (Yakındaki Varlıkları Fırlat)
        var world = c.getWorld();
        var entities = world.getEntities("minecraft:target", player.getPosition(), 4.0);

        for (var i = 0; i < entities.length; i++) {
            var target = entities[i];
            if (target && target.getUUID() !== player.getUUID()) {
                target.setMotion(motionX * 0.8, 0.8, motionZ * 0.8);
            }
        }

        // 3. KESİN ÇIKAN SOHBET VE EKRAN YAZISI (oyuncuadi)
        player.executeCommand("/tellraw @s {\"text\":\"§b§lA-TRAIN DASH: §e§lOYUNCU SPEED!\"}");
        player.executeCommand("/title @s actionbar {\"text\":\"§b§lA-TRAIN DASH: §e§lOYUNCU SPEED!\"}");

    } catch (err) {
        print("A-Train Script Hatasi: " + err);
    }

    return true;
}