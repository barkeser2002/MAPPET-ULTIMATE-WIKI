function main(c)
{
    // Code...
    var s = c.getSubject();
}
/*
 * MAPPET 1.12.2 - "Yarık Açma" Scripti (JavaScript / Nashorn ES5)
 * ------------------------------------------------------------
 * Ne yapıyor:
 *  1) Oyuncunun baktığı yöne doğru, en fazla 20 blok ileri giden bir yarık açılır.
 *  2) Yarık 6 blok derinliğindedir.
 *  3) Yarık blok blok (sütun sütun), yavaşça açılır; her sütun açılırken
 *     patlama parçacığı + patlama sesi oynatılır.
 *  4) Açılan sütunun üstünde duran herhangi bir canlı (mob/oyuncu), yarıktan
 *     uzağa ve yukarı doğru fırlatılır ve DAMAGE kadar hasar alır.
 *  5) Her sütun, açılışından 15 saniye sonra patlamadan önceki bloklarıyla
 *     otomatik olarak eski haline getirilir.
 *
 * Kurulum:
 *  - Bu dosyayı world/mappet/scripts/ klasörüne "yarik.js" gibi bir isimle koyun
 *    (ya da direkt oyun içi Mappet dashboard > Scripts panelinden yeni script
 *    oluşturup içine yapıştırın).
 *  - Bir item sağ-tık tetikleyicisine, bir NPC diyalog aksiyonuna ya da
 *    "/mp script exec <oyuncu> yarik" komutuna bağlayın.
 *  - Betik tetiklendiğinde c.getSubject()'ın bir oyuncu/canlı olması gerekir.
 *
 * NOT: Mappet'in scripting API'si sürümden sürüme küçük farklılıklar
 * gösterebilir (özellikle getEntities ve playSound'un parametre sırası).
 * Eğer bir satır hata verirse, oyun içi Mappet dashboard > Scripts >
 * "?" (dökümantasyon) panelinden ilgili fonksiyonun güncel imzasını
 * kontrol edip o satırı ona göre düzeltin.
 */

// ==================== AYARLAR ====================
var MAX_LENGTH    = 120;    // yarığın gidebileceği en fazla blok sayısı
var DEPTH         = 62;     // yarığın derinliği (blok)
var STEP_DELAY    = 2;     // yeni sütun her STEP_DELAY tick'te bir açılır (20 tick = 1 sn)
var RESTORE_DELAY = 15*20; // sütun, açıldıktan kaç tick sonra eski haline döner (15 sn)
var LAUNCH_SIDE   = 8;   // fırlatmadaki yatay (yarıktan uzaklaşma) güç
var LAUNCH_UP     = 4;   // fırlatmadaki dikey (yukarı) güç
var DAMAGE        = 150;    // damage() fonksiyonuna verilen hasar puanı
                            // NOT: Minecraft'ta 1 kalp = 2 hasar puanıdır.
                            // Tam "30 kalp" (60 hasar puanı) istiyorsanız 60 yapın.

function main(c)
{
    var subject = c.getSubject();
    var world = c.getWorld();

    if (!subject || !world)
    {
        return;
    }

    var pos = subject.getPosition();
    var look = subject.getLook();

    // Bakılan yönü yatay düzlemde normalize edip en yakın 8 yöne yuvarla
    // (böylece yarık düzgün, tek bir hat üzerinde ilerler)
    var len = Math.sqrt(look.x * look.x + look.z * look.z);
    var dx = len < 0.0001 ? 0 : look.x / len;
    var dz = len < 0.0001 ? 1 : look.z / len;

    var stepX = dx > 0.35 ? 1 : (dx < -0.35 ? -1 : 0);
    var stepZ = dz > 0.35 ? 1 : (dz < -0.35 ? -1 : 0);

    if (stepX === 0 && stepZ === 0)
    {
        stepZ = 1;
    }

    var startX = Math.floor(pos.x);
    var startY = Math.floor(pos.y) - 1; // oyuncunun bastığı blok
    var startZ = Math.floor(pos.z);

    for (var i = 1; i <= MAX_LENGTH; i++)
    {
        scheduleColumn(c, startX + stepX * i, startY, startZ + stepZ * i, stepX, stepZ, i);
    }
}

function scheduleColumn(c, x, groundY, z, dirX, dirZ, stepIndex)
{
    var openDelay = stepIndex * STEP_DELAY;

    c.scheduleScript(openDelay, function(ev)
    {
        var w = ev.getWorld();
        if (!w) return;

        // --- üstte duran canlıları bul, fırlat ve hasar ver ---
        var victims = w.getEntities(x - 0.5, groundY, z - 0.5, x + 1.5, groundY + 3, z + 1.5);

        if (victims)
        {
            for (var v = 0; v < victims.length; v++)
            {
                var victim = victims[v];
                if (!victim) continue;

                var vPos = victim.getPosition();
                var fx = vPos.x - (x + 0.5);
                var fz = vPos.z - (z + 0.5);
                var flen = Math.sqrt(fx * fx + fz * fz);

                if (flen < 0.001)
                {
                    // tam ortadaysa, yarığın gidiş yönüne dik uzağa fırlat
                    fx = -dirZ;
                    fz = dirX;
                    flen = 1;
                }

                victim.setMotion((fx / flen) * LAUNCH_SIDE, LAUNCH_UP, (fz / flen) * LAUNCH_SIDE);
                victim.damage(DAMAGE);
            }
        }

        // --- patlama efekti (görsel + ses) ---
        var explodeParticle = mappet.getParticleType("explode");
        w.spawnParticles(explodeParticle, true, x + 0.5, groundY + 0.5, z + 0.5, 20, 0.3, 0.4, 0.3, 0.02);
        w.playSound(x + 0.5, groundY + 0.5, z + 0.5, "entity.generic.explode", 1.0, 1.0);

        // --- sütunu aç: eski blokları kaydet, sonra hava yap ---
        var savedBlocks = [];

        for (var d = 0; d < DEPTH; d++)
        {
            var by = groundY - d;
            var oldBlock = w.getBlock(x, by, z);

            savedBlocks.push({ y: by, block: oldBlock });
            w.setBlock(x, by, z, mappet.createBlockState("minecraft:air", 0));
        }

        // --- 15 saniye sonra bu sütunu eski haline getir ---
        ev.scheduleScript(RESTORE_DELAY, function(ev2)
        {
            var w2 = ev2.getWorld();
            if (!w2) return;

            for (var s = 0; s < savedBlocks.length; s++)
            {
                w2.setBlock(x, savedBlocks[s].y, z, savedBlocks[s].block);
            }
        });
    });
}