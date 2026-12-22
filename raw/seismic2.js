function main(c)
{
    // Code...
    var s = c.getSubject();
}
/*
 * MAPPET 1.12.2 - "Nükleer Patlama" Scripti (JavaScript / Nashorn ES5)
 * ---------------------------------------------------------------
 * Ne yapıyor:
 *  1) Karakterin tam altında (merkez = karakterin bulunduğu nokta) büyük bir
 *     patlama meydana gelir: yatayda 50 blok çap, dikeyde 30 blok uzunluk
 *     (elips/küre şeklinde bir alan).
 *  2) Patlama anında, alan içindeki tüm canlılar 200 hasar alır ve
 *     merkezden dışa + yukarı doğru fırlatılır.
 *  3) Büyük ve güçlü patlama sesleri çalar (birkaç ses üst üste bindirilir).
 *  4) Bloklar, mantar bulutu hissi vermesi için merkezden dışa doğru
 *     katman katman (aşağı ve yukarı aynı anda) kaldırılır; her katmanda
 *     duman/bulut parçacıkları eşlik eder.
 *  5) Tam 2 dakika (2400 tick) sonra, kaldırılan TÜM bloklar patlamadan
 *     önceki haline otomatik olarak geri döner.
 *
 * Kurulum:
 *  - Bu dosyayı world/mappet/scripts/ klasörüne "nukleer_patlama.js" gibi bir
 *    isimle koyun (ya da oyun içi Mappet dashboard > Scripts panelinden yeni
 *    script oluşturup içine yapıştırın).
 *  - Bir item sağ-tık tetikleyicisine, bir komut bloğuna ya da
 *    "/mp script exec <oyuncu> nukleer_patlama" komutuna bağlayın.
 *
 * ÖNEMLİ - PERFORMANS UYARISI:
 *  Bu ayarlarla (50 çap x 30 yükseklik) yaklaşık 35.000-40.000 blok
 *  kaldırılıp saklanıyor. Bu, zayıf sunucularda kısa süreli bir TPS
 *  düşüşüne sebep olabilir. Sorun yaşarsanız RADIUS_H / RADIUS_V
 *  değerlerini düşürün ya da LAYER_DELAY'i artırarak işlemi daha fazla
 *  tick'e yayın.
 *
 * NOT: Mappet'in scripting API'si sürümden sürüme küçük farklılıklar
 * gösterebilir (özellikle getEntities'in parametre sırası). Bir satır
 * hata verirse oyun içi Mappet dashboard > Scripts > "?" panelinden
 * ilgili fonksiyonun güncel imzasını kontrol edip düzeltin.
 */

// ==================== AYARLAR ====================
var RADIUS_H      = 20;      // yatay yarıçap -> 50 blok çap
var RADIUS_V      = 1;      // dikey yarıçap -> 30 blok toplam yükseklik
var LAYER_DELAY   = 1;       // her dikey katman kaç tick arayla açılır (merkezden dışa)
var RESTORE_DELAY = 2*60*20; // 2 dakika = 2400 tick
var DAMAGE        = 150;     // damage() fonksiyonuna verilen hasar puanı
var LAUNCH_UP     = 1;     // fırlatmadaki dikey güç
var LAUNCH_SIDE   = 5;     // fırlatmadaki yatay (merkezden uzaklaşma) güç

function main(c)
{
    var subject = c.getSubject();
    var world = c.getWorld();

    if (!subject || !world)
    {
        return;
    }

    var pos = subject.getPosition();
    var cx = Math.floor(pos.x);
    var cy = Math.floor(pos.y);
    var cz = Math.floor(pos.z);

    // ---------- 1) Anında hasar + fırlatma ----------
    var victims = world.getEntities(
        cx - RADIUS_H, cy - RADIUS_V, cz - RADIUS_H,
        cx + RADIUS_H + 1, cy + RADIUS_V + 1, cz + RADIUS_H + 1
    );

    if (victims)
    {
        for (var v = 0; v < victims.length; v++)
        {
            var victim = victims[v];
            if (!victim) continue;

            var vp = victim.getPosition();
            var ex = vp.x - (cx + 0.5);
            var ey = vp.y - (cy + 0.5);
            var ez = vp.z - (cz + 0.5);

            // gerçekten elips/küre alanının içinde mi kontrolü
            var inside = (ex * ex) / (RADIUS_H * RADIUS_H)
                       + (ey * ey) / (RADIUS_V * RADIUS_V)
                       + (ez * ez) / (RADIUS_H * RADIUS_H) <= 1;

            if (!inside) continue;

            var hlen = Math.sqrt(ex * ex + ez * ez);
            if (hlen < 0.001) { ex = 1; ez = 0; hlen = 1; }

            victim.setMotion((ex / hlen) * LAUNCH_SIDE, LAUNCH_UP, (ez / hlen) * LAUNCH_SIDE);
            victim.damage(DAMAGE);
        }
    }

    // ---------- 2) Güçlü patlama sesleri (üst üste bindirilmiş) ----------
    world.playSound(cx + 0.5, cy + 0.5, cz + 0.5, "entity.generic.explode", 6.0, 0.7);
    world.playSound(cx + 0.5, cy + 0.5, cz + 0.5, "entity.wither.death", 4.0, 0.6);

    c.scheduleScript(15, function(ev)
    {
        var w = ev.getWorld();
        if (w) w.playSound(cx + 0.5, cy + 0.5, cz + 0.5, "entity.lightning.thunder", 5.0, 0.5);
    });

    // ---------- 3) İlk parlama / flaş parçacıkları ----------
    var hugeExplosion = mappet.getParticleType("hugeexplosion");
    var largeExplode  = mappet.getParticleType("largeexplode");
    var flame         = mappet.getParticleType("flame");
    var smoke         = mappet.getParticleType("largesmoke");
    var cloud         = mappet.getParticleType("cloud");

    world.spawnParticles(hugeExplosion, true, cx + 0.5, cy + 0.5, cz + 0.5, 6, 2, 2, 2, 0);
    world.spawnParticles(largeExplode, true, cx + 0.5, cy + 1, cz + 0.5, 40, RADIUS_H * 0.5, 2, RADIUS_H * 0.5, 0.02);
    world.spawnParticles(flame, true, cx + 0.5, cy + 1, cz + 0.5, 80, RADIUS_H * 0.4, 1, RADIUS_H * 0.4, 0.05);

    // ---------- 4) Blokları merkezden dışa, katman katman kaldır ----------
    var savedBlocks = [];

    for (var dy = 0; dy <= RADIUS_V; dy++)
    {
        scheduleLayer(c, cx, cy, cz, dy, savedBlocks, smoke, cloud);

        if (dy > 0)
        {
            scheduleLayer(c, cx, cy, cz, -dy, savedBlocks, smoke, cloud);
        }
    }

    // ---------- 5) 2 dakika sonra bölgeyi eski haline getir ----------
    c.scheduleScript(RESTORE_DELAY, function(ev)
    {
        var w = ev.getWorld();
        if (!w) return;

        for (var i = 0; i < savedBlocks.length; i++)
        {
            var b = savedBlocks[i];
            w.setBlock(b.x, b.y, b.z, b.block);
        }

        w.playSound(cx + 0.5, cy + 0.5, cz + 0.5, "block.stone.place", 2.0, 0.8);
    });
}

function scheduleLayer(c, cx, cy, cz, dy, savedBlocks, smoke, cloud)
{
    var delay = Math.abs(dy) * LAYER_DELAY;

    c.scheduleScript(delay, function(ev)
    {
        var w = ev.getWorld();
        if (!w) return;

        var y = cy + dy;

        // bu yükseklikteki elips kesitinin yarıçapının karesi
        var vRatio = dy / RADIUS_V;
        var rSquaredAtY = RADIUS_H * RADIUS_H * (1 - vRatio * vRatio);

        if (rSquaredAtY <= 0) return;

        var r = Math.sqrt(rSquaredAtY);
        var ri = Math.ceil(r);

        for (var x = cx - ri; x <= cx + ri; x++)
        {
            for (var z = cz - ri; z <= cz + ri; z++)
            {
                var ddx = x - cx;
                var ddz = z - cz;

                if (ddx * ddx + ddz * ddz > rSquaredAtY) continue;

                var block = w.getBlock(x, y, z);

                if (block && block.getBlockId() !== "minecraft:air")
                {
                    savedBlocks.push({ x: x, y: y, z: z, block: block });
                    w.setBlock(x, y, z, mappet.createBlockState("minecraft:air", 0));
                }
            }
        }

        // katman parçacıkları (yükselen duman / mantar bulutu hissi)
        w.spawnParticles(smoke, true, cx + 0.5, y + 0.5, cz + 0.5, 10, r * 0.5, 0.5, r * 0.5, 0.01);

        if (dy % 4 === 0)
        {
            w.spawnParticles(cloud, true, cx + 0.5, y + 0.5, cz + 0.5, 6, r * 0.4, 0.3, r * 0.4, 0.01);
        }
    });
}