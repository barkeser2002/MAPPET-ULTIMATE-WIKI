var RANGE = 36;
var DURATION = 200;
var INTERVAL = 5;
var KNOWLEDGE_KEY = "rey_knowledge_v2";
var OLD_KNOWLEDGE_KEY = "rey_knowledge_v1";
var STATE_KEY = "rey_cha_state";

function requirePlayer(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return null;
    }

    return player;
}

function getTarget(c, player)
{
    var object = c.getObject();

    if (object != null && object.isLivingBase() && !object.isSame(player))
    {
        return object;
    }

    var result = player.rayTrace(RANGE);

    if (result != null && result.isEntity())
    {
        var entity = result.getEntity();

        if (entity != null && entity.isLivingBase() && !entity.isSame(player))
        {
            return entity;
        }
    }

    return null;
}

function getKnowledge(uuid)
{
    var db = mappet.get(KNOWLEDGE_KEY);

    if (db == null || db.people == null)
    {
        db = mappet.get(OLD_KNOWLEDGE_KEY);
    }

    if (db == null || db.people == null)
    {
        return null;
    }

    return db.people[String(uuid)];
}

function listSize(list)
{
    if (list == null) return 0;
    if (typeof list.length === "number") return list.length;

    try { return list.size(); } catch (e) {}

    return 0;
}

function listGet(list, index)
{
    if (typeof list.length === "number") return list[index];

    return list.get(index);
}

function hasTag(profile, tag)
{
    if (profile == null || profile.tags == null)
    {
        return false;
    }

    var size = listSize(profile.tags);

    for (var i = 0; i < size; i++)
    {
        if (String(listGet(profile.tags, i)) === tag)
        {
            return true;
        }
    }

    return false;
}

function applyPotion(entity, ids, duration, amplifier)
{
    if (entity == null || !entity.isLivingBase())
    {
        return;
    }

    for (var i = 0; i < ids.length; i++)
    {
        var potion = mappet.getPotion(ids[i]);

        if (potion != null)
        {
            entity.applyPotion(potion, duration, amplifier, false);
            return;
        }
    }
}

function distanceSq(a, b)
{
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz;
}

function getMotionSpeed(entity)
{
    var motion = entity.getMotion();

    return Math.sqrt(motion.x * motion.x + motion.z * motion.z);
}

function getGameMode(entity)
{
    if (!entity.isPlayer())
    {
        return -1;
    }

    try { return Number(entity.getGameMode()); } catch (e) {}

    return -1;
}

function isFlying(entity)
{
    if (!entity.isPlayer())
    {
        return false;
    }

    try { return entity.isFlying(); } catch (e) {}

    return false;
}

function getDirectionName(entity)
{
    var yaw = Number(entity.getYaw());
    yaw = ((yaw % 360) + 360) % 360;

    if (yaw >= 315 || yaw < 45) return "guney";
    if (yaw >= 45 && yaw < 135) return "bati";
    if (yaw >= 135 && yaw < 225) return "kuzey";

    return "dogu";
}

function predictMove(caster, target, profile)
{
    var hpRatio = target.getMaxHp() <= 0 ? 1 : target.getHp() / target.getMaxHp();
    var speed = getMotionSpeed(target);
    var distance = Math.sqrt(distanceSq(caster.getPosition(), target.getPosition()));
    var direction = getDirectionName(target);

    if (getGameMode(target) === 3 || hasTag(profile, "gm3"))
    {
        return {
            next: "gm3/yok olma penceresi acacak",
            answer: "cikis noktasini degil, geri donecegi aciyi tut",
            certainty: 100
        };
    }

    if (hasTag(profile, "spine"))
    {
        return {
            next: "spine gun ile baglama deneyecek",
            answer: "yan aciya kir, atis hattini bos bir hedefe yedir",
            certainty: 100
        };
    }

    if (hasTag(profile, "circle") || hasTag(profile, "red_circle"))
    {
        return {
            next: "daire kurup cikisi kapatacak",
            answer: "merkezden kay, patlama zamanini say",
            certainty: 100
        };
    }

    if (hasTag(profile, "dimension") || hasTag(profile, "black_dimension") || hasTag(profile, "lifeless_dimension"))
    {
        return {
            next: "boyut/evren kapisi acacak",
            answer: "kapinin eksenini boz, temas olmadan mesafeyi koru",
            certainty: 100
        };
    }

    if (hasTag(profile, "digital"))
    {
        return {
            next: "data/glitch uzerinden sistemi bozacak",
            answer: "playerdata temelli hamleyi bekle, item temasini azalt",
            certainty: 100
        };
    }

    if (hasTag(profile, "mind"))
    {
        return {
            next: "zihin/irade baskisi kuracak",
            answer: "isteklerini sakla, bakis ve diyalog penceresini kes",
            certainty: 100
        };
    }

    if (hasTag(profile, "telekinesis"))
    {
        return {
            next: "telekineziyle havaya alacak",
            answer: "yatay hareketle kilit merkezini boz",
            certainty: 100
        };
    }

    if (hasTag(profile, "inventory_access"))
    {
        return {
            next: "envanter veya item penceresine bakacak",
            answer: "ozel/kilitli item kuralini kullan, bos elde kal",
            certainty: 100
        };
    }

    if (hpRatio < 0.35)
    {
        return {
            next: "geri cekilip ikinci aciya donecek",
            answer: "geri cekildigi " + direction + " hattini tut",
            certainty: 100
        };
    }

    if (target.isSprinting() || speed > 0.18)
    {
        return {
            next: distance <= 6 ? "ani yakin hamle yapacak" : "mesafeyi kapatacak",
            answer: "ilk temasi bos gecir, ardindan mat alanina cek",
            certainty: 100
        };
    }

    if (isFlying(target))
    {
        return {
            next: "dikey aciyla avantaj arayacak",
            answer: "hava savasi kuralini ve inis noktasini hesapla",
            certainty: 100
        };
    }

    return {
        next: "ilk hamleni bekleyip " + direction + " yonune kirilacak",
        answer: "sahte acik ver, ikinci hamleyi kilitle",
        certainty: 100
    };
}

function saveState(caster, target, runId, ticks)
{
    mappet.set(STATE_KEY, {
        caster: String(caster.getUniqueId()),
        target: String(target.getUniqueId()),
        runId: Number(runId),
        ticks: Number(ticks)
    });
}

function loop(c, runId)
{
    var state = mappet.get(STATE_KEY);

    if (state == null || Number(state.runId) !== Number(runId))
    {
        return;
    }

    var caster = c.getServer().getEntity(String(state.caster));
    var target = c.getServer().getEntity(String(state.target));

    if (caster == null || !caster.isPlayer() || target == null || !target.isLivingBase())
    {
        mappet.set(STATE_KEY, null);
        return;
    }

    var profile = getKnowledge(target.getUniqueId());
    var prediction = predictMove(caster, target, profile);
    var ticks = Number(state.ticks || 0) + INTERVAL;
    var secondsLeft = Math.max(0, Math.ceil((DURATION - ticks) / 20));

    applyPotion(caster, ["speed"], 12, 1);
    applyPotion(caster, ["resistance"], 12, 0);
    applyPotion(caster, ["night_vision"], 80, 0);
    applyPotion(target, ["glowing"], 12, 0);

    caster.sendActionBar("Cha.: " + target.getName() + " -> " + prediction.next + " | " + prediction.certainty + "% | " + secondsLeft + "s");

    if (ticks % 40 === 0)
    {
        caster.send("Cha. okuma: " + prediction.next + " / Cevap: " + prediction.answer);
    }

    if (ticks >= DURATION)
    {
        caster.send("Cha. bitti: mat okumasi kapandi.");
        mappet.set(STATE_KEY, null);
        return;
    }

    saveState(caster, target, runId, ticks);
    c.scheduleScript(INTERVAL, function (context)
    {
        loop(context, runId);
    });
}

function main(c)
{
    var player = requirePlayer(c);

    if (player == null)
    {
        return;
    }

    var target = getTarget(c, player);

    if (target == null)
    {
        player.send("Cha.: mat icin bir hedefe bak.");
        return;
    }

    var profile = getKnowledge(target.getUniqueId());

    if (profile == null || Number(profile.knowledge || 0) < 45)
    {
        player.send("Cha.: " + target.getName() + " hakkinda yeterli bilgi yok. Once Ladron de Informacion kullan.");
        return;
    }

    var runId = new Date().getTime();

    saveState(player, target, runId, 0);
    player.send("Cha.: " + target.getName() + " mat durumuna alindi. 10 saniye boyunca hamleleri %100 okunacak.");
    loop(c, runId);
}

function stop(c)
{
    var player = requirePlayer(c);

    mappet.set(STATE_KEY, null);

    if (player != null)
    {
        player.send("Cha. durduruldu.");
    }
}