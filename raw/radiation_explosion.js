// ============================================================================
//  RADYASYON PATLAMASI  (Mappet 1.12.2)
// ----------------------------------------------------------------------------
//  - Merkezden dalga dalga (fill DEĞİL, efektli) bloklar patlayarak yok olur
//  - 50 bloklu yeşil radyasyon küresi her tarafı sarar
//  - Küre içindeki tüm canlılar 500 hasar alır
//  - 1.5 dakika (1800 tick) sonra yok olan bloklar geri gelir
//
//  Kullanım: bu script'i bir tetikleyiciye (chat / item / npc) bağla.
//  Merkez = tetikleyen oyuncunun ayağının konumu.
// ============================================================================

// -------------------------- AYARLAR ----------------------------------------
var BLAST_RADIUS      = 30;    // blokların yok olduğu yarıçap (küre)
var RADIATION_RADIUS  = 50;    // radyasyon küresi + hasar yarıçapı
var RESTORE_DELAY     = 1800;  // blokların geri gelmesi (tick) 1800 = 90sn = 1.5dk
var DAMAGE_CASTER     = false; // patlamayı başlatan oyuncu da hasar alsın mı? (false = sen ölmezsin)

// Kademeli radyasyon hasarı
var RAD_PULSES        = 5;     // kaç kez küçük hasar (her seferinde yeşil particle)
var RAD_PULSE_DAMAGE  = 1;     // her pulsta verilen hasar (1x)
var RAD_PULSE_INTERVAL= 10;    // pulslar arası tick (10 = yarım saniye)
var FINAL_DAMAGE      = 500;   // en sonda bir anda vurulan hasar

var Y_MIN = 0, Y_MAX = 255;    // dünya yükseklik sınırı
var DEBRIS_CHANCE = 0.02;      // yukarı fırlayan enkaz (falling block) oranı

// Yeşil radyasyon parçacığı (1.12.2 isimleri)
var PT_RAD    = mappet.getParticleType("happyVillager"); // yeşil pırıltı
var PT_BLAST  = mappet.getParticleType("largeexplode");  // patlama
var PT_HUGE   = mappet.getParticleType("hugeexplosion"); // dev patlama
var PT_SMOKE  = mappet.getParticleType("largesmoke");    // duman
var PT_SPELL  = mappet.getParticleType("mobSpell");      // renkli bulut (radyasyon sisi)

var AIR = mappet.createBlockState("minecraft:air", 0);

// ---------------------------------------------------------------------------
function main(c)
{
    var world = c.getWorld();
    var s     = c.getSubject();
    var pos   = s.getPosition();

    var cx = Math.floor(pos.x);
    var cy = Math.floor(pos.y);
    var cz = Math.floor(pos.z);

    // --- 1) İlk patlama sesi + merkez efekti ---
    world.playSound("minecraft:entity.generic.explode", cx, cy, cz, 6.0, 0.5);
    world.playSound("minecraft:entity.lightning.thunder", cx, cy, cz, 5.0, 0.6);
    world.spawnParticles(PT_HUGE, true, cx + 0.5, cy + 1, cz + 0.5, 1, 0, 0, 0, 0);

    // --- 2) Kademeli radyasyon hasarı: 5x 1 hasar (+yeşil particle), sonra 500 ---
    //        's' (patlatan) her zaman muaf; sana hasar gelmez.
    radiationDamage(c, world, s, cx, cy, cz, RADIATION_RADIUS, 0);

    // --- 3) Blokları kabuk kabuk (shell) yok olacak şekilde hazırla ---
    // Tüm blast küpünü bir kez tara, blokları merkeze uzaklığa göre kovala.
    // shells[r] = o yarıçaptaki blok koordinatları listesi.
    var shells = [];
    for (var r = 0; r <= BLAST_RADIUS; r++) shells[r] = [];

    var R2 = BLAST_RADIUS * BLAST_RADIUS;
    for (var dx = -BLAST_RADIUS; dx <= BLAST_RADIUS; dx++)
    {
        for (var dy = -BLAST_RADIUS; dy <= BLAST_RADIUS; dy++)
        {
            var yy = cy + dy;
            if (yy < Y_MIN || yy > Y_MAX) continue;

            for (var dz = -BLAST_RADIUS; dz <= BLAST_RADIUS; dz++)
            {
                var d2 = dx * dx + dy * dy + dz * dz;
                if (d2 > R2) continue; // küre dışı

                var shell = Math.round(Math.sqrt(d2));
                if (shell > BLAST_RADIUS) shell = BLAST_RADIUS;
                shells[shell].push([cx + dx, yy, cz + dz]);
            }
        }
    }

    // Yok edilen blokların yedeği (geri getirmek için) — kabuk kabuk saklanır
    var saved = [];
    for (var r2 = 0; r2 <= BLAST_RADIUS; r2++) saved[r2] = [];

    // --- 4) Yıkım dalgasını başlat (her tick bir kabuk) ---
    destroyShell(c, world, shells, saved, cx, cy, cz, 0);

    // --- 5) Radyasyon küresi görselini başlat (genişleyen yeşil dalga) ---
    radiationWave(c, world, cx, cy, cz, 1);

    // --- 6) 1.5 dakika sonra blokları geri getir ---
    c.scheduleScript(RESTORE_DELAY, function (ctx) {
        restoreShell(ctx, ctx.getWorld(), saved, BLAST_RADIUS);
    });
}

// ---------------------------------------------------------------------------
// Kademeli radyasyon hasarı.
//   n < RAD_PULSES : her pulsta canlılara 1 hasar + üstlerinden yeşil particle
//   n == RAD_PULSES: bir anda 500 hasar (öldürücü darbe)
// Patlatan (caster) her zaman muaftır.
function radiationDamage(c, world, caster, cx, cy, cz, radius, n)
{
    var entities = world.getEntities(cx + 0.5, cy + 0.5, cz + 0.5, radius);

    if (n < RAD_PULSES)
    {
        for (var i = 0; i < entities.size(); i++)
        {
            var e = entities.get(i);
            if (!e.isLivingBase()) continue;
            if (caster !== null && !DAMAGE_CASTER && e.isSame(caster)) continue;

            e.damage(RAD_PULSE_DAMAGE);   // 1x hasar
            greenBurst(world, e);         // üstünden yeşil radyasyon çıksın
        }

        world.playSound("minecraft:block.note.snare", cx, cy, cz, 1.0, 0.5);

        c.scheduleScript(RAD_PULSE_INTERVAL, function (ctx) {
            radiationDamage(ctx, ctx.getWorld(), caster, cx, cy, cz, radius, n + 1);
        });
        return;
    }

    // Son darbe — bir anda 500 hasar
    for (var j = 0; j < entities.size(); j++)
    {
        var t = entities.get(j);
        if (!t.isLivingBase()) continue;
        if (caster !== null && !DAMAGE_CASTER && t.isSame(caster)) continue;

        greenBurst(world, t);
        greenBurst(world, t);
        t.damage(FINAL_DAMAGE);
    }
    world.playSound("minecraft:entity.generic.explode", cx, cy, cz, 3.0, 0.4);
}

// ---------------------------------------------------------------------------
// Bir canlının gövdesinden yukarı doğru yeşil radyasyon parçacığı fışkırt
function greenBurst(world, e)
{
    var p = e.getPosition();
    var h = e.getHeight();
    var midY = p.y + h * 0.5;

    world.spawnParticles(PT_RAD,   true, p.x, midY, p.z, 18, 0.3, h * 0.5, 0.3, 0.08);
    world.spawnParticles(PT_SPELL, true, p.x, midY, p.z, 10, 0.3, h * 0.5, 0.3, 0.02);
}

// ---------------------------------------------------------------------------
// Bir kabuğu (shell) yok et, sonra bir sonraki kabuğu bir tick sonra çağır.
function destroyShell(c, world, shells, saved, cx, cy, cz, r)
{
    if (r > BLAST_RADIUS) return;

    var cells = shells[r];
    for (var i = 0; i < cells.length; i++)
    {
        var x = cells[i][0], y = cells[i][1], z = cells[i][2];

        var block = world.getBlock(x, y, z);
        if (block === null) continue;      // chunk yüklü değil
        if (block.isAir()) continue;       // zaten hava

        // Yedekle (geri getirmek için)
        var rec = { x: x, y: y, z: z, id: block.getBlockId(), meta: block.getMeta(), tile: null };
        if (world.hasTileEntity(x, y, z))
        {
            var te = world.getTileEntity(x, y, z);
            if (te !== null) rec.tile = te.getData().stringify();
        }
        saved[r].push(rec);

        // Efektli yok et: az sayıda blok enkaz olarak yukarı fırlasın
        if (Math.random() < DEBRIS_CHANCE)
        {
            var fb = world.summonFallingBlock(x + 0.5, y + 0.5, z + 0.5, rec.id, rec.meta);
            if (fb !== null)
            {
                fb.addMotion((Math.random() - 0.5) * 0.6, 0.4 + Math.random() * 0.5, (Math.random() - 0.5) * 0.6);
            }
        }

        world.removeBlock(x, y, z);
    }

    // Bu kabuğun yüzeyinde patlama + yeşil parçacık (sadece dış yüzeyde, performans için)
    ringParticles(world, cx, cy, cz, r);

    if (r % 4 === 0)
        world.playSound("minecraft:entity.generic.explode", cx, cy, cz, 4.0, 0.6 + r * 0.02);

    // Bir sonraki kabuğu bir tick sonra
    c.scheduleScript(1, function (ctx) {
        destroyShell(ctx, ctx.getWorld(), shells, saved, cx, cy, cz, r + 1);
    });
}

// ---------------------------------------------------------------------------
// Kabuğun yüzeyine patlama/parçacık serp (küre kabuğunu örnekleyerek)
function ringParticles(world, cx, cy, cz, r)
{
    if (r < 1) return;
    var points = Math.min(80, 8 + r * 3);
    for (var i = 0; i < points; i++)
    {
        var u = Math.random() * 2 - 1;                 // -1..1
        var theta = Math.random() * Math.PI * 2;
        var sr = Math.sqrt(1 - u * u);
        var px = cx + 0.5 + r * sr * Math.cos(theta);
        var py = cy + 0.5 + r * u;
        var pz = cz + 0.5 + r * sr * Math.sin(theta);

        world.spawnParticles(PT_BLAST, true, px, py, pz, 1, 0, 0, 0, 0);
        world.spawnParticles(PT_SMOKE, true, px, py, pz, 2, 0.2, 0.2, 0.2, 0.01);
    }
}

// ---------------------------------------------------------------------------
// Genişleyen yeşil radyasyon küresi dalgası (görsel).
// r = 1..RADIATION_RADIUS boyunca büyür, sonra tam küreyi birkaç kez pulslar.
function radiationWave(c, world, cx, cy, cz, r)
{
    if (r <= RADIATION_RADIUS)
    {
        drawSphere(world, cx, cy, cz, r, r);   // ilerledikçe daha yoğun kabuk
        if (r % 6 === 0)
            world.playSound("minecraft:block.note.pling", cx, cy, cz, 1.5, 0.4);

        c.scheduleScript(1, function (ctx) {
            radiationWave(ctx, ctx.getWorld(), cx, cy, cz, r + 1);
        });
        return;
    }

    // Genişleme bitti — tam radyasyon küresini birkaç kez pulsla (kalıcı his)
    pulseSphere(c, world, cx, cy, cz, 0);
}

// ---------------------------------------------------------------------------
// Verilen yarıçapta yeşil parçacıklardan bir küre kabuğu çiz
function drawSphere(world, cx, cy, cz, radius, density)
{
    var samples = Math.floor(40 + radius * radius * 0.8);
    if (samples > 500) samples = 500;

    for (var i = 0; i < samples; i++)
    {
        var u = Math.random() * 2 - 1;
        var theta = Math.random() * Math.PI * 2;
        var sr = Math.sqrt(1 - u * u);
        var px = cx + 0.5 + radius * sr * Math.cos(theta);
        var py = cy + 0.5 + radius * u;
        var pz = cz + 0.5 + radius * sr * Math.sin(theta);

        world.spawnParticles(PT_RAD, true, px, py, pz, 1, 0, 0, 0, 0);
        if (i % 3 === 0)
            world.spawnParticles(PT_SPELL, true, px, py, pz, 1, 0, 0, 0, 0);
    }
}

// ---------------------------------------------------------------------------
// Tam radyasyon küresini birkaç kez pulsla + içeri girenlere hasar ver
var PULSE_COUNT = 6;         // kaç puls (her puls ~20 tick arayla)
var PULSE_INTERVAL = 20;     // tick
function pulseSphere(c, world, cx, cy, cz, n)
{
    if (n >= PULSE_COUNT) return;

    drawSphere(world, cx, cy, cz, RADIATION_RADIUS, RADIATION_RADIUS);
    // Sadece görsel — hasar radiationDamage() tarafından veriliyor (patlatan muaf)
    world.playSound("minecraft:entity.generic.explode", cx, cy, cz, 2.0, 0.3);

    c.scheduleScript(PULSE_INTERVAL, function (ctx) {
        pulseSphere(ctx, ctx.getWorld(), cx, cy, cz, n + 1);
    });
}

// ---------------------------------------------------------------------------
// Yok edilen blokları kabuk kabuk geri getir (dıştan içe, her tick bir kabuk)
function restoreShell(c, world, saved, r)
{
    if (r < 0) return;

    var recs = saved[r];
    for (var i = 0; i < recs.length; i++)
    {
        var rec = recs[i];
        if (rec.tile !== null)
        {
            world.setTileEntity(rec.x, rec.y, rec.z,
                mappet.createBlockState(rec.id, rec.meta),
                mappet.createCompound(rec.tile));
        }
        else
        {
            world.setBlock(mappet.createBlockState(rec.id, rec.meta), rec.x, rec.y, rec.z);
        }
    }

    // hafif geri-gelme efekti
    if (recs.length > 0)
        world.spawnParticles(PT_RAD, true, recs[0].x + 0.5, recs[0].y + 0.5, recs[0].z + 0.5, 3, 0.5, 0.5, 0.5, 0.05);

    c.scheduleScript(1, function (ctx) {
        restoreShell(ctx, ctx.getWorld(), saved, r - 1);
    });
}
