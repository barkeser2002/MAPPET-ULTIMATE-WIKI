// =====================================================================
//  EZOIC FLY — Süper Kahraman Uçuş Sistemi (Mappet 1.12.2)
// =====================================================================
//  Toggle script: 1. çalıştır → aktif, 2. çalıştır → deaktif
//
//  Durumlar:
//    • Havada süzülme (idle/hover)  → "mp event trigger @s ezoicfly"
//    • Hızlı uçuş                   → "mp event trigger @s ezoicfly2"
//    • Yere iniş (superhero landing) → "mp event trigger @s ezoicfly3"
//      + Partikül patlaması
//      + 3 blok içindeki entity'leri geri pushla
//
//  Sadece "Ezoic" adlı oyuncu kullanabilir.
//  Fly speed: 10
// =====================================================================

var PLAYER_NAME     = "Ezoic";
var HOVER_THRESHOLD = 0.85;   // Bu hızın altı = idle/hover
var FAST_THRESHOLD  = 0.85;   // Bu hızın üstü = hızlı uçuş
var PUSH_RADIUS     = 3.0;    // Superhero iniş push yarıçapı
var PUSH_FORCE      = 1.8;    // Push kuvveti
var LANDING_DAMAGE  = 0;      // İniş hasarı (0 = hasar yok, sadece push)
var CRATER_RADIUS   = 3;      // İniş krater yarıçapı (blok yıkımı)
var RESTORE_TICKS   = 60;     // Bloklar 3 saniye sonra geri gelir
var FB_LIFETIME     = 14;     // Uçan blok ömrü (tick)

// =====================================================================
//  Blok yıkım + geri yükleme yardımcıları
// =====================================================================
function scheduleRestore(ctx, x, y, z, blockState) {
    ctx.scheduleScript(RESTORE_TICKS, function(cc) {
        var w = cc.getWorld();
        if (!w) return;
        try {
            var cur = w.getBlock(x, y, z);
            if (cur && cur.getBlockId() === "minecraft:air") {
                w.setBlock(blockState, x, y, z);
                spawnFx(w, "happyVillager", x + 0.5, y + 0.5, z + 0.5, 4, 0.3, 0.3, 0.3, 0.02);
                w.playSound("minecraft:block.stone.place", x + 0.5, y + 0.5, z + 0.5, 0.3, 1.4);
            }
        } catch (e) {}
    });
}

function spawnSafeFallingBlock(ctx, x, y, z, blockId, meta, vx, vy, vz) {
    var w = ctx.getWorld();
    var fb = null;
    try {
        var nbt = mappet.createCompound(
            '{Block:"' + blockId + '",Data:' + meta +
            ',Time:1,DropItem:0b,HurtEntities:0b,NoGravity:1b}'
        );
        fb = w.spawnEntity("minecraft:falling_block", x, y, z, nbt);
    } catch (e) { return null; }
    if (!fb) return null;
    try { fb.addMotion(vx, vy, vz); } catch (e) {}
    (function(entity) {
        ctx.scheduleScript(FB_LIFETIME, function() {
            try { entity.remove(); } catch (e) {}
        });
    })(fb);
    return fb;
}

function destroyCrater(ctx, cx, cy, cz, radius) {
    var w = ctx.getWorld();
    var airState = mappet.createBlockState("minecraft:air", 0);
    var r2 = radius * radius;
    var scan = Math.ceil(radius);

    for (var bx = -scan; bx <= scan; bx++) {
        for (var by = -scan; by <= scan; by++) {
            for (var bz = -scan; bz <= scan; bz++) {
                var d2 = bx * bx + by * by + bz * bz;
                if (d2 > r2) continue;

                var xi = Math.floor(cx) + bx;
                var yi = Math.floor(cy) + by;
                var zi = Math.floor(cz) + bz;

                try {
                    var bs = w.getBlock(xi, yi, zi);
                    if (!bs) continue;
                    var bid = bs.getBlockId();
                    if (bid === "minecraft:air" || bid === "minecraft:bedrock" || bid === "minecraft:barrier") continue;
                    if (w.getTileEntity(xi, yi, zi) !== null) continue;

                    var meta = bs.getMeta();
                    w.setBlock(airState, xi, yi, zi);

                    // %35 şansla blok uçsun
                    if (Math.random() < 0.35) {
                        var dist = Math.sqrt(d2);
                        if (dist < 0.01) dist = 0.01;
                        var force = 0.5 + Math.random() * 0.4;
                        spawnSafeFallingBlock(ctx,
                            xi + 0.5, yi + 0.5, zi + 0.5,
                            bid, meta,
                            (bx / dist) * force,
                            0.3 + Math.random() * 0.4,
                            (bz / dist) * force
                        );
                    }

                    scheduleRestore(ctx, xi, yi, zi, bs);
                } catch (e) {}
            }
        }
    }
}

// =====================================================================
//  ENTRY — Toggle aç/kapat
// =====================================================================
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
    w.playSound("minecraft:entity.enderdragon.flap",    pos.x, pos.y, pos.z, 2.0, 1.2);

    p.sendTitleDurations(0, 40, 10);
    p.sendTitle("§b§l✦ UÇUŞ AKTİF ✦");
    p.sendSubtitle("§7Süper Kahraman Modu");

    // Açılış partikül patlaması
    for (var i = 0; i < 40; i++) {
        var angle = Math.random() * Math.PI * 2;
        var r = Math.random() * 2.5;
        var h = Math.random() * 3.0;
        spawnFx(w, "endRod",    pos.x + Math.cos(angle)*r, pos.y + h, pos.z + Math.sin(angle)*r, 1, 0, 0, 0, 0);
        spawnFx(w, "fireworksSpark", pos.x + Math.cos(angle)*r, pos.y + h, pos.z + Math.sin(angle)*r, 1, 0, 0, 0, 0.05);
    }

    // Ana izleme döngüsünü başlat
    var t = 0;
    var lastState = 0;       // 0 = yerde, 1 = hover, 2 = fast fly
    var hoverCmdSent = false;
    var fastCmdSent  = false;
    var prevX = pos.x, prevY = pos.y, prevZ = pos.z; // Pozisyon takibi

    function flyLoop(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;

        var s2 = pp.getStates();

        // Script kapatıldıysa dur
        if (s2.getNumber("ezoic_fly_active") !== 1) {
            return;
        }

        var ww = ctx.getWorld();
        var ppos = pp.getPosition();
        var flying = pp.isFlying();
        var onGround = pp.isOnGround();

        var cx = ppos.x;
        var cy = ppos.y;
        var cz = ppos.z;

        // Hız hesaplama — pozisyon farkı ile (getMotion creative uçuşta güvenilmez)
        var dx = cx - prevX;
        var dy = cy - prevY;
        var dz = cz - prevZ;
        var totalSpeed = Math.sqrt(dx * dx + dy * dy + dz * dz);
        prevX = cx; prevY = cy; prevZ = cz;

        var wasFlying = s2.getNumber("ezoic_fly_was_flying");
        var isFalling = s2.getNumber("ezoic_fly_is_falling");

        // ============================================================
        //  DURUM TESPİTİ
        // ============================================================

        if (flying) {
            s2.setNumber("ezoic_fly_was_flying", 1);
            s2.setNumber("ezoic_fly_is_falling", 0);

            if (totalSpeed < HOVER_THRESHOLD) {
                // --- HOVER / İDLE ---
                if (lastState !== 1) {
                    // Yeni hover durumuna geçtik
                    pp.executeCommand("mp event trigger @s ezoicfly");
                    lastState = 1;
                    fastCmdSent = false;

                    ww.playSound("minecraft:entity.enderdragon.flap", cx, cy, cz, 1.0, 1.5);
                }

                // Hover partikül efektleri — gövde etrafı aura
                if (t % 2 === 0) {
                    var hoverAngle = t * 0.15;
                    for (var h = 0; h < 2; h++) {
                        var ha = hoverAngle + h * Math.PI;
                        var hx = cx + Math.cos(ha) * 0.8;
                        var hz = cz + Math.sin(ha) * 0.8;
                        spawnFx(ww, "endRod", hx, cy + 0.8, hz, 1, 0, 0, 0, 0);
                    }
                    spawnFx(ww, "cloud", cx, cy + 0.5, cz, 2, 0.3, 0.1, 0.3, 0);
                }

                // Hafif hover sesi
                if (t % 20 === 0) {
                    ww.playSound("minecraft:block.beacon.ambient", cx, cy, cz, 0.4, 2.0);
                }

            } else {
                // --- HIZLI UÇUŞ ---
                if (lastState !== 2) {
                    // Yeni hızlı uçuş durumuna geçtik
                    pp.executeCommand("mp event trigger @s ezoicfly2");
                    lastState = 2;
                    hoverCmdSent = false;

                    ww.playSound("minecraft:entity.firework.launch", cx, cy, cz, 2.0, 1.2);
                    ww.playSound("minecraft:entity.enderdragon.flap", cx, cy, cz, 1.5, 0.8);
                }

                // Hızlı uçuş partikül izi — sonik boom efekti
                var look = pp.getLook();

                // Arkada kalan iz
                for (var trail = 0; trail < 3; trail++) {
                    var tOff = trail * 0.3;
                    var tx = cx - look.x * tOff;
                    var ty = cy + 1 - look.y * tOff;
                    var tz = cz - look.z * tOff;
                    spawnFx(ww, "fireworksSpark", tx, ty, tz, 3, 0.15, 0.15, 0.15, 0.02);
                    spawnFx(ww, "cloud",          tx, ty, tz, 2, 0.2, 0.2, 0.2, 0);
                }

                // Ana gövde etrafında dönen parçacıklar
                if (t % 2 === 0) {
                    var sAngle = t * 0.4;
                    for (var s = 0; s < 3; s++) {
                        var sOff = s * (Math.PI * 2 / 3);
                        var sr = 0.6;
                        var sx = cx + Math.cos(sAngle + sOff) * sr;
                        var sz = cz + Math.sin(sAngle + sOff) * sr;
                        spawnFx(ww, "endRod", sx, cy + 0.5, sz, 1, 0, 0, 0, 0);
                    }
                }

                // Sonic boom sesi (arada bir)
                if (t % 8 === 0) {
                    ww.playSound("minecraft:entity.blaze.shoot", cx, cy, cz, 0.5, 2.0);
                }
            }

        } else if (wasFlying === 1 && onGround) {
            // ============================================================
            //  SUPERHERO LANDING — Yere iniş
            // ============================================================
            s2.setNumber("ezoic_fly_was_flying", 0);
            s2.setNumber("ezoic_fly_is_falling", 0);
            lastState = 0;
            hoverCmdSent = false;
            fastCmdSent = false;

            if (isFalling === 1) {
                // İniş komutu
                pp.executeCommand("mp event trigger @s ezoicfly3");

                // === SUPERHERO LANDING (optimize — partikül ticklere yayıldı) ===

                // Tick 0: Patlama sesi + merkez efekt (hafif)
            ww.playSound("minecraft:entity.generic.explode",     cx, cy, cz, 3.0, 0.6);
            ww.playSound("minecraft:entity.lightning.thunder",   cx, cy, cz, 2.0, 0.8);
            ww.playSound("minecraft:entity.wither.break_block",  cx, cy, cz, 2.0, 0.7);

            spawnFx(ww, "hugeexplosion",  cx, cy, cz, 1, 0, 0, 0, 0);
            spawnFx(ww, "largeexplode",   cx, cy + 0.5, cz, 3, 1.0, 0.3, 1.0, 0);
            spawnFx(ww, "largesmoke",     cx, cy, cz, 15, 1.5, 0.5, 1.5, 0.05);
            spawnFx(ww, "cloud",          cx, cy + 0.3, cz, 12, 2.0, 0.3, 2.0, 0.08);

            // === 3 BLOK İÇİNDEKİ ENTITY'LERİ GERİ PUSHLA ===
            var ents = ww.getEntities(cx, cy + 1, cz, PUSH_RADIUS);
            for (var ei = 0; ei < ents.size(); ei++) {
                var e = ents.get(ei);
                if (e.isSame(pp)) continue;
                if (!e.isLivingBase()) continue;

                var epos = e.getPosition();
                var dx = epos.x - cx;
                var dz = epos.z - cz;
                var dist = Math.sqrt(dx * dx + dz * dz);

                if (dist < 0.1) {
                    dx = Math.random() - 0.5;
                    dz = Math.random() - 0.5;
                    dist = Math.sqrt(dx * dx + dz * dz);
                }

                if (dist > 0.01) {
                    var force = PUSH_FORCE * (1 - dist / PUSH_RADIUS);
                    e.addMotion(
                        (dx / dist) * force,
                        0.5 + (force * 0.3),
                        (dz / dist) * force
                    );
                    e.setFallDistance(0);
                    spawnFx(ww, "cloud", epos.x, epos.y + 0.5, epos.z, 3, 0.2, 0.2, 0.2, 0.05);

                    if (LANDING_DAMAGE > 0) {
                        e.damage(LANDING_DAMAGE);
                    }
                }
            }

            // === BLOK YIKIMI — krater oluştur, 3 sn sonra geri gelir ===
            destroyCrater(ctx, cx, cy, cz, CRATER_RADIUS);

            // Tick 2: Toz halkası (küçük)
            ctx.scheduleScript(2, function(c2) {
                var w2 = c2.getWorld();
                for (var ri = 0; ri < 10; ri++) {
                    var ra = (ri / 10) * Math.PI * 2;
                    var rx = cx + Math.cos(ra) * 1.5;
                    var rz = cz + Math.sin(ra) * 1.5;
                    spawnFx(w2, "cloud",          rx, cy + 0.15, rz, 2, 0.05, 0.02, 0.05, 0.02);
                    spawnFx(w2, "fireworksSpark",  rx, cy + 0.1,  rz, 1, 0, 0, 0, 0.03);
                }
                w2.playSound("minecraft:entity.blaze.shoot", cx, cy, cz, 0.6, 1.7);
            });

            // Tick 4: Orta halka + enerji sütunu
            ctx.scheduleScript(4, function(c2) {
                var w2 = c2.getWorld();
                for (var ri = 0; ri < 12; ri++) {
                    var ra = (ri / 12) * Math.PI * 2;
                    var rx = cx + Math.cos(ra) * 2.5;
                    var rz = cz + Math.sin(ra) * 2.5;
                    spawnFx(w2, "cloud",          rx, cy + 0.15, rz, 2, 0.05, 0.02, 0.05, 0.01);
                    spawnFx(w2, "fireworksSpark",  rx, cy + 0.1,  rz, 1, 0, 0, 0, 0.02);
                }
                // Dikey enerji sütunu
                for (var beam = 0; beam < 5; beam++) {
                    spawnFx(w2, "endRod", cx, cy + beam * 0.6, cz, 3, 0.2, 0.05, 0.2, 0.02);
                }
                w2.playSound("minecraft:entity.blaze.shoot", cx, cy, cz, 0.5, 1.5);
            });

            // Tick 6: Dış halka + alev
            ctx.scheduleScript(6, function(c2) {
                var w2 = c2.getWorld();
                for (var ri = 0; ri < 14; ri++) {
                    var ra = (ri / 14) * Math.PI * 2;
                    var rx = cx + Math.cos(ra) * 3.5;
                    var rz = cz + Math.sin(ra) * 3.5;
                    spawnFx(w2, "cloud",     rx, cy + 0.1, rz, 1, 0.05, 0.02, 0.05, 0.01);
                    spawnFx(w2, "flame",     rx, cy + 0.1, rz, 1, 0, 0, 0, 0.01);
                }
                spawnFx(w2, "lava",       cx, cy, cz, 8, 1.0, 0.1, 1.0, 0);
                spawnFx(w2, "witchMagic", cx, cy + 0.3, cz, 10, 1.5, 0.3, 1.5, 0.02);
            });

            // Tick 8: Son dağılma
            ctx.scheduleScript(8, function(c2) {
                var w2 = c2.getWorld();
                spawnFx(w2, "largesmoke", cx, cy, cz, 10, 2.0, 0.5, 2.0, 0.03);
                spawnFx(w2, "endRod",     cx, cy + 0.5, cz, 5, 1.0, 0.3, 1.0, 0.01);
                w2.playSound("minecraft:entity.enderdragon.growl", cx, cy, cz, 0.6, 1.5);
            });
            }

        } else if (!flying && onGround) {
            // Yerde — önceki durumu sıfırla
            if (lastState !== 0) {
                lastState = 0;
                hoverCmdSent = false;
                fastCmdSent = false;
            }
            s2.setNumber("ezoic_fly_was_flying", 0);
            s2.setNumber("ezoic_fly_is_falling", 0);

            // Yerde iken minimal partikül (hazır bekliyor efekti)
            if (t % 10 === 0) {
                spawnFx(ww, "endRod", cx, cy + 0.1, cz, 1, 0.2, 0, 0.2, 0);
            }

        } else if (!flying && !onGround && wasFlying === 1) {
            // Havada ama uçuş kapalı — düşüyor (henüz yere değmedi)
            s2.setNumber("ezoic_fly_is_falling", 1);
            // Düşerken partikül izi
            spawnFx(ww, "cloud",     cx, cy + 1, cz, 3, 0.2, 0.2, 0.2, 0);
            spawnFx(ww, "largesmoke", cx, cy + 1, cz, 2, 0.15, 0.15, 0.15, 0.02);
        }

        t++;
        ctx.scheduleScript(1, flyLoop);
    }

    c.scheduleScript(1, flyLoop);
}

// =====================================================================
//  Yardımcı: Partikül spawn
// =====================================================================
function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed) {
    try {
        var t = mappet.getParticleType(name);
        if (t) world.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
    } catch (e) {}
}
