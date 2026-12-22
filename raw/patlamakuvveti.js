/*
 * SONIC CLAP SCRIPTI - Mappet (Minecraft 1.12.2, Nashorn JS)
 * =============================================================
 *
 * Nasil calisir:
 *   - Script çalıştığı anda (main) tetikleyen entity'nin konumu kaydedilir.
 *   - 2 saniye (40 tick) sonra o konumda "sonic clap" patlar:
 *       * Yarıçap içindeki tüm canlılara 120 hasar verilir + merkezden
 *         dışa doğru itme (knockback) uygulanır.
 *       * Yarıçap içindeki bloklar (id + meta olarak) hafızaya kaydedilip
 *         dünyadan kaldırılır (air yapılır).
 *   - Script BAŞLADIKTAN tam 20 saniye (400 tick) sonra -> yani patlamadan
 *     400 - 40 = 360 tick sonra -> kaldırılan bloklar oldukları gibi geri
 *     konur.
 *
 * Nereye koyulur / nasıl tetiklenir:
 *   - Bu dosyayı dünyanızın "mappet/scripts/" klasörüne koyun (dosya adı
 *     scriptin ID'si olur, örn. sonic_clap.js -> ID: sonic_clap).
 *   - İstediğiniz tetikleyiciye bağlayın: NPC etkileşimi, scripted item
 *     (sağ tık), bölge (region) tetikleyicisi, komut bloğu vs.
 *   - Elle denemek için: /mp script run sonic_clap
 *   - Giriş fonksiyonu "main" olmalı (Mappet varsayılanı budur).
 *
 * Not: 1 saniye = 20 tick (Minecraft sabiti).
 */

// ============== AYARLANABİLİR DEĞERLER ==============
var RADIUS         = 10;    // Patlamanın / kırılan blokların yarıçapı (blok)
var DAMAGE         = 5;  // Canlılara verilecek hasar (can puanı, 1 kalp = 2 HP)
var CLAP_DELAY     = 40;   // 2 saniye = 40 tick (script başından itibaren)
var RESTORE_DELAY  = 100;  // 20 saniye = 400 tick (script başından itibaren)
var KNOCKBACK      = 115;  // Merkezden dışa itme kuvveti
var AFFECT_CASTER  = false; // true yaparsan patlamayı başlatan entity de hasar/itme alır
// ======================================================

function main(c)
{
    var subject = c.getSubject();

    if (!subject)
    {
        c.send("§cSonic clap: scripti bir entity/oyuncu tetiklemeli (c.getSubject() boş).");
        return;
    }

    var pos = subject.getPosition();

    // Patlama noktasını (tetikleyenin o anki konumu) context'e kaydediyoruz,
    // çünkü 2 saniye içinde oyuncu hareket edebilir ve biz "cast" anındaki
    // konumu kullanmak istiyoruz.
    c.setValue("clapX", pos.x);
    c.setValue("clapY", pos.y);
    c.setValue("clapZ", pos.z);

    c.send("§7*gerilim* ... 2 saniye sonra sonic clap patlayacak!");

    // 2 saniye (40 tick) sonra patlamayı çalıştır
    c.scheduleScript(CLAP_DELAY, function (ctx)
    {
        doSonicClap(ctx);
    });
}

function doSonicClap(c)
{
    var world   = c.getWorld();
    var subject = c.getSubject();

    var x = c.getValue("clapX");
    var y = c.getValue("clapY");
    var z = c.getValue("clapZ");

    var cx = Math.floor(x);
    var cy = Math.floor(y);
    var cz = Math.floor(z);

    // ---- 1) Ses + particle efekti (sonic boom hissi) ----
    world.playSound("minecraft:entity.generic.explode", x, y, z, 2.0, 0.6);
    world.playSound("minecraft:entity.lightning.thunder", x, y, z, 1.0, 1.6);

    var burst = mappet.getParticleType("explode");
    world.spawnParticles(burst, true, x, y, z, 1, 0, 0, 0, 0);

    var ring = mappet.getParticleType("cloud");
    world.spawnParticles(ring, true, x, y, z, 60, RADIUS * 0.6, 0.5, RADIUS * 0.6, 0.35);

    // ---- 2) Yarıçap içindeki tüm canlılara 120 hasar + itme ----
    var entities = world.getEntities(x, y, z, RADIUS);

    for (var i = 0; i < entities.size(); i++)
    {
        var entity = entities.get(i);

        if (!AFFECT_CASTER && subject && entity.isSame(subject))
        {
            continue;
        }

        entity.damage(DAMAGE);

        var epos = entity.getPosition();
        var dx = epos.x - x;
        var dy = epos.y - y;
        var dz = epos.z - z;
        var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 0.1)
        {
            dist = 0.1;
        }

        entity.addMotion((dx / dist) * KNOCKBACK, 0.4, (dz / dist) * KNOCKBACK);
    }

    // ---- 3) Yarıçap içindeki (küre şeklinde) blokları kaydet ve kaldır ----
    var savedBlocks = [];

    for (var bx = -RADIUS; bx <= RADIUS; bx++)
    {
        for (var by = -RADIUS; by <= RADIUS; by++)
        {
            for (var bz = -RADIUS; bz <= RADIUS; bz++)
            {
                if (bx * bx + by * by + bz * bz > RADIUS * RADIUS)
                {
                    continue; // küre dışında kalan köşeleri atla
                }

                var wx = cx + bx;
                var wy = cy + by;
                var wz = cz + bz;

                var block = world.getBlock(wx, wy, wz);

                if (block === null || block.isAir())
                {
                    continue;
                }

                savedBlocks.push({
                    x: wx,
                    y: wy,
                    z: wz,
                    id: block.getBlockId(),
                    meta: block.getMeta()
                });

                world.removeBlock(wx, wy, wz);
            }
        }
    }

    // Kaydedilen blok listesini aynı context üzerinden ileriye taşıyoruz
    c.setValue("clapBlocks", savedBlocks);

    c.send("§cSonic clap patladı! §7(" + savedBlocks.length + " blok, 20 saniye sonra geri gelecek)");

    // ---- 4) Script başlangıcından itibaren TAM 20 saniyede blokları geri getir ----
    // Şu an script başlangıcından CLAP_DELAY kadar zaman geçmiş durumda,
    // o yüzden kalan süreyi (RESTORE_DELAY - CLAP_DELAY) bekliyoruz.
    c.scheduleScript(RESTORE_DELAY - CLAP_DELAY, function (ctx)
    {
        restoreBlocks(ctx);
    });
}

function restoreBlocks(c)
{
    var world = c.getWorld();
    var savedBlocks = c.getValue("clapBlocks");

    if (!savedBlocks)
    {
        return;
    }

    for (var i = 0; i < savedBlocks.length; i++)
    {
        var b = savedBlocks[i];
        var state = mappet.createBlockState(b.id, b.meta);

        world.setBlock(state, b.x, b.y, b.z);
    }

    c.send("§aBloklar eski haline döndü.");
}