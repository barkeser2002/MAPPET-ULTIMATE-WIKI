/*
 * ============================================================
 *  ÇEKİM KUYUSU  -  Mappet 1.12.2 (JavaScript / ES5)
 * ============================================================
 *
 *  "Baktığın noktada karadelik açar; 20 blok yakınındaki
 *   herkesi (sen hariç) içine çeker."
 *
 *  - Sağ tık: baktığın yere çekim kuyusu açar.
 *  - Tekrar sağ tık: kuyuyu kapatır.
 *  - Açıkken 20 blok yarıçaptaki tüm varlıkları merkeze çeker.
 *  - Mesaj YALNIZCA kuyuya çekilecek oyunculara ve kullanan kişiye gider.
 *  - Otomatik kapanma süresi vardır.
 *  - Merkeze yakın varlıklar ezilir (hasar alır).
 *
 *  KURULUM:
 *  1) Mappet panosunda "cekim_kuyusu" adıyla script oluştur.
 *  2) Özel eşyanın "Right-click air / block / entity" tetikleyicilerine
 *     cekim_kuyusu / main fonksiyonunu bağla.
 *
 *  Not: Mappet 1.12.2 Nashorn kullanır; let/const/arrow function yok.
 * ============================================================
 */

/* ======================= AYARLAR ======================= */

var DURATION_SECONDS = 20;        // Otomatik kapanma süresi
var COOLDOWN_SECONDS = 15;        // Kapandıktan sonraki bekleme süresi
var RADIUS = 20.0;                // Çekim yarıçapı (blok)
var PULL_INTERVAL = 4;            // Kaç tick'te bir çekim (4 = 0.2 sn)
var PULL_SPEED = 0.35;            // Çekim hızı (blok/tick)
var CRUSH_RADIUS = 1.6;           // Bu mesafeden yakın olanlar ezilir
var CRUSH_DAMAGE = 1.0;           // Her çekim tick'inde verilen ezilme hasarı
var MAX_TARGET_DISTANCE = 32.0;   // Bakılan nokta maks. mesafe
var SHOW_ACTIONBAR = true;        // Action bar'da geri sayım gösterilsin mi?

/* ==================== SABİT DEĞERLER ==================== */

var STATE_ACTIVE = "cekim_kuyusu.active";
var STATE_ACTIVE_UNTIL = "cekim_kuyusu.active_until";
var STATE_COOLDOWN_UNTIL = "cekim_kuyusu.cooldown_until";
var STATE_X = "cekim_kuyusu.x";
var STATE_Y = "cekim_kuyusu.y";
var STATE_Z = "cekim_kuyusu.z";
var STATE_LAST_SOUND = "cekim_kuyusu.last_sound";

/* ======================= YARDIMCILAR ==================== */

function nowMs()
{
    return Date.now();
}

/*
 * Mappet'in particle isimleri sürüme göre büyük/küçük harf
 * farkı gösterebiliyor; üç varyasyonu da dener.
 */
function getParticle(name)
{
    var type = mappet.getParticleType(name);

    if (!type)
    {
        type = mappet.getParticleType(name.toUpperCase());
    }

    if (!type)
    {
        type = mappet.getParticleType(name.toLowerCase());
    }

    return type;
}

function spawnParticle(world, name, x, y, z, count, dx, dy, dz, speed)
{
    var type = getParticle(name);

    if (type)
    {
        world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    }
}

function secondsLeft(until)
{
    var ms = until - nowMs();

    return ms > 0 ? Math.ceil(ms / 1000) : 0;
}

function sendToEntity(entity, text)
{
    try
    {
        if (typeof entity.send === "function")
        {
            entity.send(text);
        }
    }
    catch (e) {}
}

function sendActionBar(player, text)
{
    try
    {
        if (typeof player.sendActionBar === "function")
        {
            player.sendActionBar(text);
        }
    }
    catch (e) {}
}

/*
 * Mesajı YALNIZCA kuyuya çekilecek OYUNCULARA ve kullanan kişiye gönderir.
 * Diğer oyunculara/izleyicilere chat üzerinden mesaj gitmez.
 */
function sendToAffected(world, cx, cy, cz, caster, victimText, casterText)
{
    if (!world)
    {
        return;
    }

    var entities = world.getEntities(cx, cy, cz, RADIUS);
    var i;
    var entity;

    for (i = 0; i < entities.size(); i++)
    {
        entity = entities.get(i);

        if (!entity)
        {
            continue;
        }

        try
        {
            if (!entity.isPlayer())
            {
                continue;
            }

            if (entity.isSame(caster))
            {
                continue;
            }
        }
        catch (e)
        {
            continue;
        }

        sendToEntity(entity, victimText);
    }

    if (caster)
    {
        sendToEntity(caster, casterText);
    }
}

function getLook(player)
{
    try
    {
        var look = player.getLook();

        if (look && typeof look.x === "number")
        {
            return look;
        }
    }
    catch (e) {}

    return { x: 0, y: 0, z: 0 };
}

/*
 * Bakılan noktayı bulur: rayTraceBlock ile gerçek blok/doku.
 * Blok yoksa oyuncunun önünde maks. mesafe kadar açar.
 */
function getTarget(world, player)
{
    try
    {
        var ray = player.rayTraceBlock(MAX_TARGET_DISTANCE);

        if (ray && ray.isBlock())
        {
            var hit = ray.getHitPosition();

            if (hit)
            {
                return { x: hit.x, y: hit.y, z: hit.z };
            }
        }
    }
    catch (e) {}

    var look = getLook(player);
    var pos = player.getPosition();

    return {
        x: pos.x + look.x * MAX_TARGET_DISTANCE,
        y: pos.y + 1.62 + look.y * MAX_TARGET_DISTANCE,
        z: pos.z + look.z * MAX_TARGET_DISTANCE
    };
}

function pullEntity(entity, cx, cy, cz)
{
    var pos = entity.getPosition();

    var dx = cx - pos.x;
    var dy = cy - pos.y;
    var dz = cz - pos.z;

    var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist < 0.0001)
    {
        return 0;
    }

    var factor = PULL_SPEED / dist;

    try
    {
        entity.setMotion(dx * factor, dy * factor, dz * factor);
    }
    catch (e)
    {
        try
        {
            var step = Math.min(PULL_SPEED, dist);
            var ratio = step / dist;

            entity.setPosition(pos.x + dx * ratio, pos.y + dy * ratio, pos.z + dz * ratio);
        }
        catch (e2) {}
    }

    return dist;
}

function damage(entity, amount)
{
    try
    {
        var hp = entity.getHp();
        entity.setHp(hp - amount);
    }
    catch (e) {}
}

/* Karadelik görseli: karanlık çekirdek + girdap diski */
function blackHoleEffect(world, cx, cy, cz)
{
    spawnParticle(world, "SMOKE_NORMAL", cx, cy, cz, 25, 0.8, 0.8, 0.8, 0.01);
    spawnParticle(world, "SPELL_WITCH", cx, cy, cz, 10, 0.5, 0.5, 0.5, 0.01);
    spawnParticle(world, "ENCHANTMENT_TABLE", cx, cy, cz, 8, 1.2, 0.8, 1.2, 0.02);

    var disk = getParticle("PORTAL");
    var core = getParticle("END_ROD");

    var i;
    var angle;
    var radius;
    var x;
    var y;
    var z;

    if (disk)
    {
        for (i = 0; i < 40; i++)
        {
            angle = (Math.PI * 2 / 40) * i;
            radius = 2.2 + Math.random() * 1.8;

            x = cx + Math.cos(angle) * radius;
            z = cz + Math.sin(angle) * radius;
            y = cy + (Math.random() - 0.5) * 0.8;

            world.spawnParticles(disk, true, x, y, z, 1, 0, 0.02, 0, 0);
        }
    }

    if (core)
    {
        for (i = 0; i < 20; i++)
        {
            angle = (Math.PI * 2 / 20) * i;
            radius = 1.2 + Math.random() * 0.8;

            x = cx + Math.cos(angle) * radius;
            z = cz + Math.sin(angle) * radius;
            y = cy + (Math.random() - 0.5) * 2.2;

            world.spawnParticles(core, true, x, y, z, 1, 0, 0.02, 0, 0);
        }
    }
}

/* ======================= ANA GÜÇ ======================= */

function activate(c, player, states)
{
    var world = player.getWorld();
    var target = getTarget(world, player);
    var now = nowMs();

    states.setNumber(STATE_ACTIVE, 1);
    states.setNumber(STATE_ACTIVE_UNTIL, now + DURATION_SECONDS * 1000);
    states.setNumber(STATE_X, target.x);
    states.setNumber(STATE_Y, target.y);
    states.setNumber(STATE_Z, target.z);
    states.setNumber(STATE_LAST_SOUND, 0);

    if (world)
    {
        sendToAffected(world, target.x, target.y, target.z, player,
            "\u00a74\u00a7lÇEKİM KUYUSU \u00a78| \u00a7fBir karadelik seni çekiyor!",
            "\u00a74\u00a7lÇEKİM KUYUSU \u00a78| \u00a7fKaradelik açıldı.");
    }
    else
    {
        sendToEntity(player, "\u00a74\u00a7lÇEKİM KUYUSU \u00a78| \u00a7fKaradelik açıldı.");
    }

    sendActionBar(player, "\u00a74Çekim Kuyusu \u00a78| \u00a7fAçık");

    if (world)
    {
        try { world.playSound("minecraft:block.portal.trigger", target.x, target.y, target.z, 1.0, 0.7); } catch (e) {}
        try { world.playSound("minecraft:entity.enderman.teleport", target.x, target.y, target.z, 0.8, 0.5); } catch (e) {}

        blackHoleEffect(world, target.x, target.y, target.z);
    }

    c.scheduleScript(PULL_INTERVAL, function (ctx)
    {
        tick(ctx);
    });
}

function deactivate(c, player)
{
    var states = player.getStates();
    var world = player.getWorld();
    var now = nowMs();

    if (states)
    {
        var cx = states.getNumber(STATE_X);
        var cy = states.getNumber(STATE_Y);
        var cz = states.getNumber(STATE_Z);

        states.setNumber(STATE_ACTIVE, 0);
        states.setNumber(STATE_ACTIVE_UNTIL, 0);
        states.setNumber(STATE_COOLDOWN_UNTIL, now + COOLDOWN_SECONDS * 1000);

        if (world)
        {
            try { world.playSound("minecraft:block.portal.travel", cx, cy, cz, 0.8, 0.5); } catch (e) {}
            spawnParticle(world, "SMOKE_NORMAL", cx, cy, cz, 30, 1.2, 1.2, 1.2, 0.02);

            sendToAffected(world, cx, cy, cz, player,
                "\u00a78Çekim Kuyusu kapandı.",
                "\u00a78Çekim Kuyusu kapandı.");
        }
    }

    sendActionBar(player, "\u00a78Çekim Kuyusu \u00a77| \u00a7fKapalı");
}

function tick(c)
{
    var player = c.getSubject();

    if (!player || !player.isPlayer())
    {
        return;
    }

    var states = player.getStates();

    if (!states)
    {
        return;
    }

    if (states.getNumber(STATE_ACTIVE) <= 0)
    {
        return;
    }

    var until = states.getNumber(STATE_ACTIVE_UNTIL);

    if (until <= nowMs())
    {
        deactivate(c, player);
        return;
    }

    var world = player.getWorld();

    if (!world)
    {
        return;
    }

    var cx = states.getNumber(STATE_X);
    var cy = states.getNumber(STATE_Y);
    var cz = states.getNumber(STATE_Z);

    var entities = world.getEntities(cx, cy, cz, RADIUS);

    var i;
    var entity;
    var dist;

    for (i = 0; i < entities.size(); i++)
    {
        entity = entities.get(i);

        if (!entity)
        {
            continue;
        }

        try
        {
            if (entity.isSame(player))
            {
                continue;
            }
        }
        catch (e)
        {
            continue;
        }

        dist = pullEntity(entity, cx, cy, cz);

        if (dist < CRUSH_RADIUS)
        {
            damage(entity, CRUSH_DAMAGE);
            spawnParticle(world, "SMOKE_NORMAL", cx, cy, cz, 3, 0.4, 0.4, 0.4, 0.01);
        }
    }

    blackHoleEffect(world, cx, cy, cz);

    if (SHOW_ACTIONBAR)
    {
        sendActionBar(player, "\u00a74Çekim Kuyusu \u00a78| \u00a7f" + secondsLeft(until) + "s");
    }

    var lastSound = states.getNumber(STATE_LAST_SOUND);

    if (nowMs() - lastSound > 1000)
    {
        states.setNumber(STATE_LAST_SOUND, nowMs());
        try { world.playSound("minecraft:block.portal.ambient", cx, cy, cz, 0.5, 0.6); } catch (e) {}
    }

    c.scheduleScript(PULL_INTERVAL, function (ctx)
    {
        tick(ctx);
    });
}

/* Eşyaya sağ tıklanınca çalışır */
function main(c)
{
    var player = c.getSubject();

    if (!player || !player.isPlayer())
    {
        return;
    }

    var states = player.getStates();

    if (!states)
    {
        return;
    }

    var now = nowMs();

    /* Açıksa kapat */
    if (states.getNumber(STATE_ACTIVE_UNTIL) > now)
    {
        deactivate(c, player);
        return;
    }

    /* Bekleme süresindeyse uyar */
    var cooldownUntil = states.getNumber(STATE_COOLDOWN_UNTIL);

    if (cooldownUntil > now)
    {
        sendActionBar(player, "\u00a7cÇekim Kuyusu \u00a78| \u00a7f" + secondsLeft(cooldownUntil) + "s bekleme");
        return;
    }

    activate(c, player, states);
}