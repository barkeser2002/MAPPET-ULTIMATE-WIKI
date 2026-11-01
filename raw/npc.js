// =====================================================================
//  HECTOR BODYGUARD SYSTEM  (npc.js)
//  "HectorBodyGuard" armor-stand muhafızlarını spawn eder ve
//  hedef oyuncuyu (Hector_Tudors) takip ettirir.
//
//  Armor stand'lerin AI'si yoktur (path bulamazlar), bu yüzden
//  takip senin örneğindeki gibi addMotion ile itilerek yapılır.
//
//  Bu script bir CHAT trigger'ına bağlanır. Komutlar:
//    Asker!   -> 1 muhafız çağır (takip otomatik açılır)
//    Ordu!    -> ORDU_SAYISI kadar muhafız çağır
//    Takip!   -> takip sistemini AÇ
//    Dur!     -> takip sistemini KAPAT
//    Dağıl!   -> tüm muhafızları sil
//    Yardım!  -> komutları listele
// =====================================================================

var TARGET_NAME  = "Hector_Tudors";   // muhafızların takip edeceği oyuncu
var GUARD_NAME   = "HectorBodyGuard";  // armor stand CustomName
var FOLLOW_SPEED = 0.18;   // itme hızı (örnekteki ile aynı)
var STOP_DIST    = 2.0;    // hedefe bu kadar yakınsa itme (jitter önler)
var LOOP_TICKS   = 5;      // takip döngüsü periyodu (tick)
var ORDU_SAYISI  = 5;      // "Ordu!" komutunda çağrılacak muhafız sayısı
var SPAWN_SPREAD = 2.0;    // spawn dağılım yarıçapı (blok)
var ATTACK_RANGE   = 2.5;  // saldırıda bu mesafede hasar verir
var ATTACK_DMG     = 1.0;  // her muhafızın vuruş başına hasarı (yarım kalp)
var WANDER_SPEED   = 0.12; // dolaşma yürüme hızı
var WANDER_RADIUS  = 6;    // dolaşma alanı yarıçapı (hedef oyuncu etrafında)
var EXPLODE_RADIUS = 3;    // patlama yarıçapı (blok)
var COUNTDOWN_TICKS = 100; // patlama geri sayımı (100 = 5sn)
var RESTORE_TICKS  = 600;  // bloklar kaç tick sonra geri gelsin (600 = 30sn)
var DIALOGUE_ID    = "Hector_Tudors"; // hasar alınca açılacak Mappet diyaloğu
var DIALOGUE_CD_MS = 3000; // diyaloğun yeniden açılması için bekleme (ms)

// Senin /summon armor_stand NBT'in birebir (Blockbuster kafa morph'u dahil).
var GUARD_NBT = '{CustomName:"HectorBodyGuard",CustomNameVisible:1b,PersistenceRequired:1b,ShowArms:1b,NoBasePlate:1b,Invulnerable:1b,ArmorItems:[{id:"diamond_boots",Count:1b},{id:"diamond_leggings",Count:1b},{id:"diamond_chestplate",Count:1b},{id:"mappet:custom_item",Count:1b,Damage:0s,tag:{display:{Lore:[]},ScriptedItem:{OnUseTick:{Blocks:[]},CustomType:"armor",Pickup:{Blocks:[]},InteractWithEntity:{Blocks:[]},AttackEntity:{Blocks:[]},OnHolderTick:{Blocks:[]},StoppedHolding:{Blocks:[]},BreakBlock:{Blocks:[]},UseStart:{Blocks:[]},UseStop:{Blocks:[]},HitBlock:{Blocks:[]},PickedUp:0b,StartedHolding:{Blocks:[]},DisplayMorph:{Skin:"blockbuster:textures/blocks/red.png",BodyParts:[{S:[0.8f,0.8f,0.8f],T:[0.0f,-0.375f,-0.37505f],Limb:"head",Morph:{Lighting:0b,Texture:"https://share.bariskeser.com/bariskafa.png",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b}},{S:[0.75f,0.75f,0.75f],Limb:"head",Morph:{Meta:0b,Block:"minecraft:tnt",Name:"block",ForcedSettings:0b},Items:[{},{},{},{},{},{id:"mappet:custom_item",Count:1b,tag:{display:{Lore:[]},ScriptedItem:{OnUseTick:{Blocks:[]},CustomType:"armor",Pickup:{Blocks:[]},InteractWithEntity:{Blocks:[]},AttackEntity:{Blocks:[]},OnHolderTick:{Blocks:[]},StoppedHolding:{Blocks:[]},BreakBlock:{Blocks:[]},UseStart:{Blocks:[]},UseStop:{Blocks:[]},HitBlock:{Blocks:[]},PickedUp:0b,StartedHolding:{Blocks:[]},DisplayMorph:{Lighting:0b,Texture:"https://share.bariskeser.com/bariskafa.png",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b},InteractWithAir:{Blocks:[]},ItemTransform:{P:[0.0f,0.21875f,0.28125f],S:[0.75f,0.75f,0.75f]},FinishedUsing:{Blocks:[]},ArmorSlot:"head",InteractWithBlock:{Blocks:[]},FirstPickup:{Blocks:[]},Toss:{Blocks:[]},PlaceBlock:{Blocks:[]}}},Damage:0s}]}],Name:"blockbuster.empty",ForcedSettings:0b},InteractWithAir:{Blocks:[]},ItemTransform:{S:[0.75f,0.75f,0.75f]},FinishedUsing:{Blocks:[]},ArmorSlot:"head",InteractWithBlock:{Blocks:[]},FirstPickup:{Blocks:[]},Toss:{Blocks:[]},PlaceBlock:{Blocks:[]}}}}],HandItems:[{id:"iron_sword",Count:1b},{id:"shield",Count:1b}]}';

// ---------------- CHAT ENTRY ----------------
function main(c)
{
    var player = c.getSubject();
    if (!player) return;

    // Mappet Chat trigger mesajı extra value olarak gelir ("getMessage" YOK).
    var msg = c.getValue("message");
    if (!msg) return;

    msg = String(msg).trim();

    if (msg === "Asker!")
    {
        c.cancel();
        var n = spawnGuards(c, 1);
        mappet.set("hector_mode", "follow");
        mappet.set("hector_follow_active", true);
        startLoop(c);
        player.send(n + " muhafız çağrıldı. Takip AKTİF.");
        return;
    }

    if (msg === "Ordu!")
    {
        c.cancel();
        var n = spawnGuards(c, ORDU_SAYISI);
        mappet.set("hector_mode", "follow");
        mappet.set("hector_follow_active", true);
        startLoop(c);
        player.send(n + " muhafızlık ORDU çağrıldı. Takip AKTİF.");
        return;
    }

    if (msg === "Takip!")
    {
        c.cancel();
        mappet.set("hector_mode", "follow");
        mappet.set("hector_attack_target", null);
        mappet.set("hector_follow_active", true);
        player.send("Takip sistemi AKTİF.");
        startLoop(c);
        return;
    }

    if (msg === "Dur!")
    {
        c.cancel();
        mappet.set("hector_follow_active", false);
        player.send("Takip sistemi DURDURULDU.");
        return;
    }

    // Dağıl! -> muhafızlar serbestçe gezinir (silmez)
    if (msg === "Dağıl!" || msg === "Dolaş!")
    {
        c.cancel();
        mappet.set("hector_mode", "wander");
        mappet.set("hector_follow_active", true);
        startLoop(c);
        player.send("Muhafızlar dağılıp serbestçe geziniyor.");
        return;
    }

    // Sil! -> tüm muhafızları kaldır
    if (msg === "Sil!")
    {
        c.cancel();
        mappet.set("hector_follow_active", false);
        var removed = removeGuards(c);
        player.send(removed + " muhafız silindi.");
        return;
    }

    // saldır !oyuncuadi  (Türkçe karakterli isim desteklenir)
    if (startsWith(msg, "saldır") || startsWith(msg, "Saldır"))
    {
        c.cancel();
        var name = msg.substring(6).trim();              // "saldır" sonrası
        if (name.charAt(0) === "!") name = name.substring(1).trim();

        if (!name)
        {
            player.send("Kullanım: saldır !oyuncuadi");
            return;
        }

        mappet.set("hector_attack_target", name);
        mappet.set("hector_mode", "attack");
        mappet.set("hector_follow_active", true);
        startLoop(c);
        player.send(name + " hedef alındı! Muhafızlar saldırıyor.");
        return;
    }

    if (msg === "Patla!")
    {
        c.cancel();

        if (mappet.get("hector_exploding"))
        {
            player.send("Geri sayım zaten başladı!");
            return;
        }

        var count = startExplodeCountdown(c);

        if (count > 0)
        {
            mappet.set("hector_exploding", true);
            player.send(count + " muhafız 5 saniye içinde patlayacak!");
        }
        else
        {
            player.send("Patlatılacak muhafız yok.");
        }

        return;
    }

    if (msg === "Yardım!")
    {
        c.cancel();
        player.send("Komutlar: Asker! | Ordu! | Takip! | Dur! | Dağıl!(gez) | Patla! | Sil! | saldır !oyuncuadi");
        return;
    }
}

// msg, p ile başlıyor mu? (Türkçe locale toLowerCase tuzaklarından kaçınmak için)
function startsWith(s, p)
{
    return s.lastIndexOf(p, 0) === 0;
}

// ---------------- SPAWN ----------------
// Muhafızları hedefin (yoksa komutu yazanın) etrafına spawn eder.
function spawnGuards(c, count)
{
    var base = c.getServer().getPlayer(TARGET_NAME);
    if (!base) base = c.getSubject();
    if (!base) return 0;

    var p = base.getPosition();

    for (var i = 0; i < count; i++)
    {
        var ox = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;
        var oz = (Math.random() - 0.5) * 2 * SPAWN_SPREAD;

        var x = (p.x + ox).toFixed(2);
        var y = p.y.toFixed(2);
        var z = (p.z + oz).toFixed(2);

        // executeCommand /summon -> senin NBT'in (morph dahil) birebir korunur
        c.executeCommand("/summon armor_stand " + x + " " + y + " " + z + " " + GUARD_NBT);
    }

    return count;
}

// ---------------- REMOVE ----------------
function removeGuards(c)
{
    var guards = c.getServer().getEntities("@e[type=minecraft:armor_stand,name=" + GUARD_NAME + "]");
    var n = 0;

    for (var i = 0; i < guards.size(); i++)
    {
        var g = guards.get(i);
        if (g) { g.remove(); n++; } // remove() Invulnerable olsa bile siler
    }

    return n;
}

// ---------------- PATLAMA GERİ SAYIMI (5 sn, efektli) ----------------
function startExplodeCountdown(c)
{
    var guards = c.getServer().getEntities("@e[type=minecraft:armor_stand,name=" + GUARD_NAME + "]");
    if (guards.size() === 0) return 0;

    var count = guards.size();

    // fitil ateşleme sesi
    var w0 = c.getWorld();
    for (var i = 0; i < guards.size(); i++)
    {
        var g0 = guards.get(i);
        if (!g0) continue;
        var p0 = g0.getPosition();
        w0.playSound("minecraft:entity.tnt.primed", p0.x, p0.y + 1, p0.z, 1.5, 1.0);
    }

    var flame = mappet.getParticleType("flame");
    var smoke = mappet.getParticleType("largesmoke");

    function tick(ctx, left)
    {
        var w = ctx.getWorld();
        var gs = ctx.getServer().getEntities("@e[type=minecraft:armor_stand,name=" + GUARD_NAME + "]");

        // muhafız kalmadıysa geri sayımı iptal et
        if (gs.size() === 0)
        {
            mappet.set("hector_exploding", false);
            return;
        }

        // fitil efekti (patlamaya yaklaştıkça yoğunlaşır)
        var n = 4 + Math.floor((COUNTDOWN_TICKS - left) / 8);

        for (var i = 0; i < gs.size(); i++)
        {
            var g = gs.get(i);
            if (!g) continue;
            var p = g.getPosition();
            var hy = p.y + g.getHeight();

            w.spawnParticles(flame, true, p.x, hy, p.z, n, 0.25, 0.25, 0.25, 0.02);
            w.spawnParticles(smoke, true, p.x, hy + 0.3, p.z, 2, 0.1, 0.1, 0.1, 0.01);
        }

        // her saniye geri sayım sesi (perde yükselir)
        if (left % 20 === 0)
        {
            var sec = left / 20;
            var pitch = 0.5 + (5 - sec) * 0.2;

            for (var j = 0; j < gs.size(); j++)
            {
                var g2 = gs.get(j);
                if (!g2) continue;
                var p2 = g2.getPosition();
                w.playSound("minecraft:block.note.pling", p2.x, p2.y + 1, p2.z, 1.0, pitch);
            }
        }

        if (left <= 0)
        {
            explodeGuards(ctx);   // gerçek patlama + blok/tile kaydet+geri getir
            return;
        }

        ctx.scheduleScript(1, function (cc) { tick(cc, left - 1); });
    }

    c.scheduleScript(1, function (cc) { tick(cc, COUNTDOWN_TICKS); });

    return count;
}

// ---------------- EXPLODE ----------------
// Her muhafızın etrafında görsel patlama yapar, bloklara "kırılmış" gibi havaya
// çevirir (drop olmaz) ve RESTORE_TICKS sonra blokları birebir geri getirir.
function explodeGuards(c)
{
    var world = c.getWorld();
    var guards = c.getServer().getEntities("@e[type=minecraft:armor_stand,name=" + GUARD_NAME + "]");
    if (guards.size() === 0) return 0;

    mappet.set("hector_exploding", false); // geri sayım bitti, patlama başlıyor

    var R = EXPLODE_RADIUS;
    var air = mappet.createBlockState("minecraft:air");
    var saved = {};   // "x,y,z" -> {x,y,z,id,meta,nbt}
    var booms = 0;

    for (var i = 0; i < guards.size(); i++)
    {
        var g = guards.get(i);
        if (!g) continue;

        var pos = g.getPosition();
        var cx = Math.floor(pos.x), cy = Math.floor(pos.y), cz = Math.floor(pos.z);

        // görsel patlama (blok kırmadan): destroyTerrain=false -> drop/dupe yok
        world.explode(pos.x, pos.y + 1, pos.z, R, false, false);
        booms++;

        // küre içindeki blokları kaydet + havaya çevir
        for (var dx = -R; dx <= R; dx++)
        for (var dy = -R; dy <= R; dy++)
        for (var dz = -R; dz <= R; dz++)
        {
            if (dx * dx + dy * dy + dz * dz > R * R) continue;

            var bx = cx + dx, by = cy + dy, bz = cz + dz;
            var key = bx + "," + by + "," + bz;
            if (saved[key]) continue;

            var bs = world.getBlock(bx, by, bz);
            if (!bs) continue;

            var id = bs.getBlockId();
            if (id === "minecraft:air" || id === "minecraft:bedrock") continue;

            // sandık/fırın gibi tile-entity'lerin içeriğini de sakla
            var nbt = null;
            if (world.hasTileEntity(bx, by, bz))
            {
                var te = world.getTileEntity(bx, by, bz);
                if (te) nbt = te.getData().stringify();
            }

            saved[key] = { x: bx, y: by, z: bz, id: id, meta: bs.getMeta(), nbt: nbt };
            world.setBlock(air, bx, by, bz);
        }

        g.remove(); // patlayan koruma yok olur
    }

    // RESTORE_TICKS (30 sn) sonra blokları geri getir
    c.scheduleScript(RESTORE_TICKS, function (ctx)
    {
        var w = ctx.getWorld();
        for (var key in saved)
        {
            var b = saved[key];
            var bstate = mappet.createBlockState(b.id, b.meta);

            if (b.nbt)
            {
                // tile-entity'yi NBT'siyle (içeriğiyle) geri koy
                w.setTileEntity(b.x, b.y, b.z, bstate, mappet.createCompound(b.nbt));
            }
            else
            {
                w.setBlock(bstate, b.x, b.y, b.z);
            }
        }
    });

    return booms;
}

// ---------------- LOOP (takip / saldırı / dolaşma) ----------------
function startLoop(c)
{
    // Zaten çalışan bir döngü varsa yenisini başlatma (hız stacklenmesini önler).
    if (mappet.get("hector_loop_running")) return;
    mappet.set("hector_loop_running", true);

    var wander = {};   // uuid -> {x,z} dolaşma hedefi (closure'da kalıcı)

    function loop(ctx)
    {
        // Sistem kapatıldıysa döngüyü temiz şekilde bitir.
        if (!mappet.get("hector_follow_active"))
        {
            mappet.set("hector_loop_running", false);
            return;
        }

        var mode = mappet.get("hector_mode");
        if (!mode) mode = "follow";

        var guards = ctx.getServer().getEntities("@e[type=minecraft:armor_stand,name=" + GUARD_NAME + "]");

        // --- SERBEST DOLAŞMA (hedef seç -> oraya yürü -> yeni hedef) ---
        if (mode === "wander")
        {
            var anchor = ctx.getServer().getPlayer(TARGET_NAME);

            for (var w = 0; w < guards.size(); w++)
            {
                var gw = guards.get(w);
                if (!gw) continue;

                var id = gw.getUniqueId();
                var p = gw.getPosition();
                var st = wander[id];

                // hedef yoksa ya da hedefe vardıysa yeni rasgele hedef seç
                if (!st || (Math.abs(p.x - st.x) < 1.5 && Math.abs(p.z - st.z) < 1.5))
                {
                    var ax = anchor ? anchor.getPosition().x : p.x;
                    var az = anchor ? anchor.getPosition().z : p.z;

                    st = {
                        x: ax + (Math.random() - 0.5) * 2 * WANDER_RADIUS,
                        z: az + (Math.random() - 0.5) * 2 * WANDER_RADIUS
                    };
                    wander[id] = st;
                }

                var wdx = st.x - p.x;
                var wdz = st.z - p.z;
                var wd = Math.sqrt(wdx * wdx + wdz * wdz);

                if (wd > 0.1)
                {
                    gw.addMotion((wdx / wd) * WANDER_SPEED, 0, (wdz / wd) * WANDER_SPEED);
                    gw.setRotations(0, Math.atan2(-wdx, wdz) * 180 / Math.PI, Math.atan2(-wdx, wdz) * 180 / Math.PI);
                }
            }

            ctx.scheduleScript(LOOP_TICKS, loop);
            return;
        }

        // --- TAKİP / SALDIRI: hedef oyuncuyu belirle ---
        var destName = (mode === "attack") ? mappet.get("hector_attack_target") : TARGET_NAME;
        var target = destName ? ctx.getServer().getPlayer(destName) : null;

        // Hedef offline -> bekle, tekrar dene (sistem hâlâ açık).
        if (!target)
        {
            ctx.scheduleScript(LOOP_TICKS, loop);
            return;
        }

        var tpos = target.getPosition();

        for (var i = 0; i < guards.size(); i++)
        {
            var e = guards.get(i);
            if (!e) continue;

            var pos = e.getPosition();
            var dx = tpos.x - pos.x;
            var dz = tpos.z - pos.z;
            var dist = Math.sqrt(dx * dx + dz * dz);
            var yaw = Math.atan2(-dx, dz) * 180 / Math.PI;

            // SALDIRI: menzile girince hasar ver
            if (mode === "attack" && dist < ATTACK_RANGE)
            {
                target.damage(ATTACK_DMG);
                e.swingArm();
                e.setRotations(0, yaw, yaw);

                // hasar anında, hasar alan oyuncunun yanında diyalog aç (cooldown'lı)
                var now = Date.now();
                if (now > (mappet.get("hector_dialogue_cd") || 0))
                {
                    target.executeCommand("/mp dialogue open @p[r=5] " + DIALOGUE_ID);
                    mappet.set("hector_dialogue_cd", now + DIALOGUE_CD_MS);
                }

                continue;
            }

            if (dist < STOP_DIST) continue;

            // hedefe doğru it + yüzünü çevir
            e.addMotion((dx / dist) * FOLLOW_SPEED, 0, (dz / dist) * FOLLOW_SPEED);
            e.setRotations(0, yaw, yaw);
        }

        ctx.scheduleScript(LOOP_TICKS, loop);
    }

    c.scheduleScript(LOOP_TICKS, loop);
}
