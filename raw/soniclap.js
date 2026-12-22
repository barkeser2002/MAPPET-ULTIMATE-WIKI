/**
 * SONIC CLAP - Superman / Omni-Man tarzı şok dalgası
 * Mappet (Nashorn / JavaScript) - Minecraft 1.12.2
 *
 * ZAMAN ÇİZELGESİ (scripti çalıştırdığın andan itibaren):
 *   t = 0.0 sn  -> Script tetiklenir, 2 saniyelik "güç toplama" efekti başlar
 *   t = 2.0 sn  -> Şok dalgası patlar:
 *                   - önündeki bloklar küçük, rastgele patlamalarla kırılır
 *                   - sadece önündeki moblar 120 hasar alır ve geriye itilir
 *                   - önünde dev bir parçacık/duman dalgası zinciri oluşur
 *                   - altındaki/ayağının bastığı bloklara dokunulmaz
 *   t = 10.0 sn -> Kırılan bloklar olduğu gibi (orijinal blok+meta) geri gelir
 *
 * Nasıl çalışır:
 *   - c.scheduleScript(tick, function(c){...}) ile Mappet'in kendi
 *     zamanlayıcısı kullanılır (20 tick = 1 saniye).
 *   - Kırılan her blok, konumu ve ORİJİNAL blok durumuyla (IScriptBlockState)
 *     birlikte bir diziye kaydedilir, 10. saniyede aynı state world.setBlock()
 *     ile geri basılır -> kayıpsız, %100 orijinaline sadık geri gelme.
 *   - Yön hesaplaması oyuncunun o anki yaw'ına göre YENİDEN hesaplanır (hem
 *     2sn hem 10sn sonra), yani oyuncu çağırdığı anda değil, patlama anında
 *     baktığı yöne göre dalga fırlar -> daha gerçekçi.
 *
 * Nereye koyulur / nasıl tetiklenir:
 *   Bu dosyayı Mappet'in "scripts" klasörüne at (örn. sonic_clap.js).
 *   Varsayılan giriş fonksiyonu main(c)'dir. İstediğin tetikleyiciye bağla:
 *   örn. scriptlenmiş bir eşyanın "Player: on right click" tetikleyicisi,
 *   bir komut bloğu ("/mp script run sonic_clap main") ya da bir NPC
 *   etkileşimi. Tetikleyicinin SUBJECT ya da OBJECT'i oyuncu olmalı ki
 *   c.getPlayer() dolu gelsin.
 */

function main(c)
{
    var player = c.getPlayer();

    if (!player)
    {
        return;
    }

    // ---------------- Ayarlanabilir değerler ----------------
    var CLAP_DELAY       = 40;    // 2 saniye = 40 tick (20 tick = 1 sn)
    var RESTORE_AT_TOTAL = 100;   // bloklar scripti çalıştırdıktan TAM 10 sn sonra gelsin
    var RANGE            = 70;    // önündeki blok/mob menzili (blok)
    var DAMAGE           = 150.0; // canlılara verilecek hasar
    var KNOCK_BASE       = 21.4;   // geri itme temel gücü
    var KNOCK_UP         = 0.55;  // geri itmedeki yukarı kaldırma payı

    // ---------------- 2 saniyelik "güç toplama" efekti ----------------
    // Sadece görsel/işitsel - ellerde enerji biriken hissi verir.
    chargeUpPulse(c, player, 0);
    chargeUpPulse(c, player, 12);
    chargeUpPulse(c, player, 24);
    chargeUpPulse(c, player, 34);

    // ---------------- Asıl patlama: tam 2 saniye (40 tick) sonra ----------------
    c.scheduleScript(CLAP_DELAY, function (c2)
    {
        unleashSonicClap(c2, player, RANGE, DAMAGE, KNOCK_BASE, KNOCK_UP, RESTORE_AT_TOTAL - CLAP_DELAY);
    });
}

/**
 * Güç toplama parçacığı - oyuncunun baktığı yönde, ellerinin önünde
 * küçük bir enerji girdabı oluşturur.
 */
function chargeUpPulse(c, player, delay)
{
    c.scheduleScript(delay, function (c2)
    {
        if (!player)
        {
            return;
        }

        var world = player.getWorld();
        var pos = player.getPosition();
        var yawRad = player.getYaw() * Math.PI / 180;
        var dirX = -Math.sin(yawRad);
        var dirZ = Math.cos(yawRad);

        var handX = pos.x + dirX * 1.0;
        var handY = pos.y + player.getEyeHeight() - 0.3;
        var handZ = pos.z + dirZ * 1.0;

        var crit = mappet.getParticleType("crit");
        var portal = mappet.getParticleType("portal");

        world.spawnParticles(crit, false, handX, handY, handZ, 6, 0.25, 0.25, 0.25, 0.02);
        world.spawnParticles(portal, false, handX, handY, handZ, 10, 0.3, 0.3, 0.3, 0.05);
        world.playSound("minecraft:block.portal.ambient", pos.x, pos.y, pos.z, 0.6, 1.4);
    });
}

/**
 * Asıl sonic clap: blokları zincirleme kırar, moblara hasar/geri tepme
 * uygular, dev bir parçacık dalgası oluşturur ve 10. saniyede blokların
 * geri gelmesini zamanlar.
 */
function unleashSonicClap(c, player, range, damage, knockBase, knockUp, restoreDelay)
{
    if (!player)
    {
        return;
    }

    var world = player.getWorld();
    var pos = player.getPosition();           // AYAK seviyesi, bu satırda "o anki" (2sn sonraki) konum
    var yawRad = player.getYaw() * Math.PI / 180;

    var dirX = -Math.sin(yawRad);              // ileri yön (yatay)
    var dirZ = Math.cos(yawRad);
    var perpX = -dirZ;                         // ileri yöne dik vektör
    var perpZ = dirX;

    var originX = pos.x + dirX * 1.2;
    var originY = pos.y + player.getEyeHeight() - 0.2;
    var originZ = pos.z + dirZ * 1.2;

    // ---- 1) ÇARPMA ANI: ses + merkezdeki büyük patlama + halka dalgası ----
    world.playSound("minecraft:entity.generic.explode", originX, originY, originZ, 2.0, 0.6);
    world.playSound("minecraft:entity.lightning.thunder", originX, originY, originZ, 1.5, 1.1);

    var explodeType = mappet.getParticleType("explode");
    var hugeExplode = mappet.getParticleType("hugeexplosion");
    var sweep       = mappet.getParticleType("sweepAttack");
    var cloudType   = mappet.getParticleType("cloud");
    var smokeType   = mappet.getParticleType("largesmoke");

    world.spawnParticles(hugeExplode, true, originX, originY, originZ, 1, 0, 0, 0, 0);
    world.spawnParticles(explodeType, true, originX, originY, originZ, 25, 0.6, 0.6, 0.6, 0.15);

    for (var ring = 0; ring < 16; ring++)
    {
        var angle = (ring / 16) * Math.PI * 2;
        var rx = originX + Math.cos(angle) * 1.4;
        var rz = originZ + Math.sin(angle) * 1.4;
        world.spawnParticles(sweep, true, rx, originY, rz, 1, 0, 0, 0, 0);
    }

    // ---- 2) ÖNÜMÜZDEKİ 20 BLOKLUK ZİNCİR - KÜÇÜK RASTGELE PATLAMALAR ----
    var destroyedBlocks = []; // {x,y,z,state} -> 10. saniyede geri basılacak

    var blockBlacklist = [
        "minecraft:air", "minecraft:bedrock", "minecraft:barrier",
        "minecraft:water", "minecraft:flowing_water",
        "minecraft:lava", "minecraft:flowing_lava",
        "minecraft:portal", "minecraft:end_portal", "minecraft:end_portal_frame",
        "minecraft:command_block", "minecraft:chain_command_block",
        "minecraft:repeating_command_block", "minecraft:mob_spawner"
    ];

    for (var d = 1; d <= range; d++)
    {
        var centerX = pos.x + dirX * d;
        var centerZ = pos.z + dirZ * d;

        // Mesafe arttıkça hafifçe genişleyen, rastgele dağılan patlama noktaları
        var maxPerp = 0.6 + d * 0.09;
        var candidateCount = Math.floor(mappet.random(2, 5)); // 2-4 aday nokta

        for (var i = 0; i < candidateCount; i++)
        {
            // %78 kırılsın, geri kalanı boş kalsın -> dağınık/organik görünüm
            if (mappet.random(0, 1) > 0.78)
            {
                continue;
            }

            var perpOffset = mappet.random(-maxPerp, maxPerp);
            var levelRoll = mappet.random(0, 1);
            // ayak seviyesi / baş seviyesi / nadiren biraz üstü - ASLA ayağın ALTI değil
            var yOffset = levelRoll < 0.45 ? 0 : (levelRoll < 0.9 ? 1 : 2);

            var bx = Math.floor(centerX + perpX * perpOffset + 0.5);
            var by = Math.floor(pos.y) + yOffset;
            var bz = Math.floor(centerZ + perpZ * perpOffset + 0.5);

            var state = world.getBlock(bx, by, bz);

            if (!state)
            {
                continue; // chunk yüklü değil
            }

            var blockId = state.getBlockId();

            if (blockBlacklist.indexOf(blockId) !== -1)
            {
                continue; // kırılmaz/özel blok
            }

            if (world.hasTileEntity(bx, by, bz))
            {
                continue; // sandık, fırın vb. tile entity'li bloklara dokunma
            }

            // Orijinal durumu sakla (10sn sonra birebir geri basılacak)
            destroyedBlocks.push({ x: bx, y: by, z: bz, state: state });

            world.removeBlock(bx, by, bz);

            world.spawnParticles(explodeType, false, bx + 0.5, by + 0.5, bz + 0.5, 3, 0.35, 0.35, 0.35, 0.05);
            world.spawnParticles(cloudType, false, bx + 0.5, by + 0.5, bz + 0.5, 4, 0.4, 0.3, 0.4, 0.03);

            if (mappet.random(0, 1) > 0.75) // sesi her blokta değil, aralıklarla çal
            {
                world.playSound("minecraft:entity.generic.explode", bx + 0.5, by + 0.5, bz + 0.5, 0.5, 1.3);
            }
        }

        // Merkez hat boyunca sürekli duman/dalga izi - "dev sonic dalgası" hissi
        world.spawnParticles(smokeType, true, centerX, pos.y + 1, centerZ, 2, 0.5, 0.6, 0.5, 0.02);
        world.spawnParticles(sweep, true, centerX, pos.y + 0.6, centerZ, 1, 0.3, 0.1, 0.3, 0);
    }

    // ---- 3) ÖNÜMÜZDEKİ MOBLARA HASAR + GERİ TEPME (sadece moblar, sadece önde) ----
    var nearby = world.getEntities(pos.x, pos.y + 1, pos.z, range + 2);

    for (var e = 0; e < nearby.length; e++)
    {
        var entity = nearby[e];

        if (entity.isSame(player) || entity.isPlayer() || !entity.isLivingBase())
        {
            continue; // oyuncuları ve oyuncunun kendisini hariç tut, sadece moblar
        }

        var ePos = entity.getPosition();
        var toEntX = ePos.x - pos.x;
        var toEntZ = ePos.z - pos.z;

        var forwardDist = toEntX * dirX + toEntZ * dirZ;    // ileri eksendeki mesafe
        var sideDist     = toEntX * perpX + toEntZ * perpZ; // koninin dışına taşma
        var heightDiff   = ePos.y - pos.y;

        if (forwardDist < 0.2 || forwardDist > range)
        {
            continue; // önümüzde değil ya da menzil dışı
        }

        var coneHalfWidth = 1.2 + forwardDist * 0.2; // mesafeyle birlikte genişleyen koni

        if (Math.abs(sideDist) > coneHalfWidth)
        {
            continue; // koninin dışında
        }

        if (heightDiff < -2.5 || heightDiff > 4)
        {
            continue; // çok aşağıda/yukarıda
        }

        entity.damageAs(player, damage); // oyuncu kaynaklı hasar (gerçekçi öldürme/loot ataması)

        var falloff = 1.0 - (forwardDist / range) * 0.6; // yakındaki moblar daha güçlü itilir
        var knock = knockBase * falloff;

        entity.addMotion(dirX * knock, knockUp * falloff, dirZ * knock);

        var critType = mappet.getParticleType("crit");
        world.spawnParticles(critType, false, ePos.x, ePos.y + entity.getHeight() * 0.5, ePos.z, 8, 0.2, 0.3, 0.2, 0.08);
        world.playSound("minecraft:entity.player.attack.knockback", ePos.x, ePos.y, ePos.z, 1.0, 0.9);
    }

    // ---- 4) BLOKLARI TAM 10. SANİYEDE GERİ GETİR ----
    c.scheduleScript(restoreDelay, function (c3)
    {
        var w = player.getWorld();

        for (var k = 0; k < destroyedBlocks.length; k++)
        {
            var b = destroyedBlocks[k];

            w.setBlock(b.state, b.x, b.y, b.z); // orijinal block+meta birebir geri basılır
            w.spawnParticles(mappet.getParticleType("cloud"), false, b.x + 0.5, b.y + 0.5, b.z + 0.5, 3, 0.3, 0.3, 0.3, 0.02);
        }

        if (destroyedBlocks.length > 0)
        {
            w.playSound("minecraft:block.stone.place", pos.x, pos.y, pos.z, 1.0, 0.8);
        }
    });
}