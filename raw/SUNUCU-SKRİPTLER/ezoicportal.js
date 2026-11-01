function main(c) {
    var subject = c.getSubject();
    if (!subject) {
        c.getServer().sendTitleToAll("", "Subject bulunamadi!", 10, 40, 10);
        return;
    }

    var hitX, hitY, hitZ;
    var rayTrace = subject.rayTrace(32);
    
    // Eğer oyuncu havaya bakıyorsa veya raytrace bir yere çarpmadıysa
    // portalı oyuncunun 4 blok önüne koy.
    if (!rayTrace || rayTrace.isMissed()) {
        var pos = subject.getPosition();
        var look = subject.getLook();
        hitX = pos.x + look.x * 4;
        hitY = pos.y + look.y * 4;
        hitZ = pos.z + look.z * 4;
    } else {
        var hitPos = rayTrace.getHitPosition();
        hitX = hitPos.x;
        hitY = hitPos.y;
        hitZ = hitPos.z;
    }

    var yaw = subject.getYaw();
    var yawRad = yaw * Math.PI / 180;
    
    var radiusX = 0.65; // Oyuncu genişliğine uygun (toplam 0.9 genişlik)
    var radiusY = 1.1;  // Oyuncu boyuna uygun (toplam 1.8 yükseklik)
    var maxTicks = 600; // 30 saniye = 30 * 20 = 600 tick
    
    // Değişkenleri obje içerisine alıyoruz ki closure ile güncellenmesi garanti olsun
    var data = {
        tick: 0,
        state: "opening" // opening, open, closing
    };
    
    // Açılış sesi
    c.getWorld().playSound("entity.enderman.teleport", hitX, hitY, hitZ, 1.0, 1.0);
    
    var particleType = mappet.getParticleType("happyVillager");
    if (!particleType) {
        // Eğer happyVillager bulunamazsa portal partikülünü yedek olarak kullansın
        particleType = mappet.getParticleType("portal");
    }

    function loop(context) {
        // 30 saniye dolduysa ve portal hala açıksa, kapatmaya başla
        if (data.tick > maxTicks && data.state === "open") {
            data.state = "closing";
            data.tick = 0;
            context.getWorld().playSound("block.fire.extinguish", hitX, hitY, hitZ, 1.0, 1.0);
        }

        var currentRx = radiusX;
        var currentRy = radiusY;

        if (data.state === "opening") {
            var progress = data.tick / 15.0; // 15 tickte açılsın
            if (progress >= 1.0) {
                data.state = "open";
                progress = 1.0;
                data.tick = 0;
            }
            currentRx = radiusX * progress;
            currentRy = radiusY * progress;
        } else if (data.state === "closing") {
            var progress = 1.0 - (data.tick / 15.0); // 15 tickte kapansın
            if (progress <= 0) {
                return; // Animasyon bitti, loop'u bitir
            }
            currentRx = radiusX * progress;
            currentRy = radiusY * progress;
        } else if (data.state === "open") {
            // Ezoic'in konumunu kontrol et
            var target = context.getServer().getPlayer("Ezoic");
            if (target != null) {
                var targetPos = target.getPosition();
                var dx = targetPos.x - hitX;
                var dy = targetPos.y - hitY;
                var dz = targetPos.z - hitZ;
                
                // Portal merkezine yakınlık (yükseklik farkını tolare etmek için Y eksenini ayarladık)
                var distSq = dx * dx + (dy - 0.9) * (dy - 0.9) + dz * dz;
                if (distSq < 1.0) { // Oyuncu boyutuyla uyumlu mesafe
                    context.getWorld().playSound("block.portal.travel", hitX, hitY, hitZ, 1.0, 1.5);
                    data.state = "closing";
                    data.tick = 0;
                }
            }
        }

        drawPortal(context, hitX, hitY + radiusY, hitZ, yawRad, currentRx, currentRy, particleType);

        data.tick++;
        context.scheduleScript(1, loop);
    }

    c.scheduleScript(1, loop);
}

function drawPortal(context, cx, cy, cz, yawRad, rx, ry, particleType) {
    var points = 35; // Detay seviyesi
    var world = context.getWorld();
    for (var i = 0; i < points; i++) {
        var angle = (i / points) * Math.PI * 2;
        var lx = Math.cos(angle) * rx;
        var ly = Math.sin(angle) * ry;
        
        var worldX = cx + lx * Math.cos(yawRad);
        var worldY = cy + ly;
        var worldZ = cz + lx * Math.sin(yawRad);

        // longDistance = true (ikinci parametre), böylece uzaktan da görünebilir
        world.spawnParticles(particleType, true, worldX, worldY, worldZ, 1, 0, 0, 0, 0);
    }
}