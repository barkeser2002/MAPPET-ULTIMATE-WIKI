var RANGE = 44;
var DURATION = 80;
var INTERVAL = 5;
var STATE_KEY = "rey_perspectiva_probabilidad_state";
var LAST_KEY_PREFIX = "rey_perspectiva_probabilidad_last_";

var ARCHETYPES = [
    {
        id: "divior_harkos",
        aliases: ["divior", "harkos", "elharkos", "el harkos"],
        label: "Divior/Harkos sinifi",
        tags: ["tft_staff", "teleport", "spine", "golden_gauntlet", "caliburn", "resetting", "abyss", "shapeshift", "hologram", "flight", "grave"],
        action: "TFT asa, spine gun veya kirmizi asa ile baglama/yanina cekme",
        counter: "hologram mi diye dogrula, spine hattini boz, abyss kapisini hesapla"
    },
    {
        id: "miskel",
        aliases: ["miskel"],
        label: "Miskel manipulasyon sinifi",
        tags: ["mind_read", "illusion", "black_dimension", "portal", "inventory_access", "flight", "shapeshift", "immortal_zone"],
        action: "akil okuyup siyah/manipulasyon boyutuna cekme",
        counter: "isteklerini sakla, portal acisini kes, inventory erisimini bekle"
    },
    {
        id: "bhiro",
        aliases: ["bhiro", "bhior", "b hiro"],
        label: "BHiro halka/beam sinifi",
        tags: ["red_circle", "beam", "aoe_beams", "white_staff", "spine", "golden_fist", "rubber_bind", "caliburn", "resetting", "hologram", "flight", "disappear"],
        action: "kirmizi daire, beam veya spine gun ile hareketi kapatma",
        counter: "dairenin merkezini terk etmeden once kilit boz, spine atisini baitle"
    },
    {
        id: "kernel_damien",
        aliases: ["kernelgrave", "kernel", "damien", "d_4", "grave"],
        label: "Kernel/Damien data sinifi",
        tags: ["data_break", "digital_prison", "memory_break", "knockout", "glitch", "item_corrupt", "will_break", "tier9", "flight", "disappear"],
        action: "data bozma, bilincli bayiltma veya digital hapis",
        counter: "playerdata temelli hamleyi onceden oku, item temasindan kacin"
    },
    {
        id: "vexher",
        aliases: ["vexher", "v_3"],
        label: "Vexher telekinezi sinifi",
        tags: ["telekinesis", "obedience", "life_drain", "gravity", "knockout", "data_blast", "system_hack"],
        action: "telekineziyle havaya kaldirma ve itaat baglama",
        counter: "yukari cekis baslamadan yatay aciyi degistir"
    },
    {
        id: "zodiac",
        aliases: ["zodiac", "z0ta", "z-0d", "z0d"],
        label: "Z0tA virus sinifi",
        tags: ["virus", "dust", "parasite", "hologram", "clone", "soul_control", "gm3"],
        action: "virus/parazit veya ruhsal kontrol ile pasiflestirme",
        counter: "klon-hologram ayrimini yap, virus temasini kes"
    },
    {
        id: "ashfall",
        aliases: ["ashfall", "ashf4ll"],
        label: "Ashfall ates sinifi",
        tags: ["fire", "meteor", "dismember", "crash", "burn_items", "disappear", "dimension_travel"],
        action: "meteor/ates patlamasi ile parcalama",
        counter: "ates hattindan cik, item temasindan kacin"
    },
    {
        id: "exe_mire",
        aliases: ["exe", "exe.m", "exemire", "m1r3"],
        label: ".exe sistem sinifi",
        tags: ["crash", "block_actions", "restore", "untouchable", "reveal_hitbox", "teleport", "disappear"],
        action: "oyun/eylem bloklama veya evren degistirme",
        counter: "komut dosyasi acilimini hesapla, hitbox geri getirme penceresine dikkat et"
    },
    {
        id: "voidmelch",
        aliases: ["voidmelch", "vo1d"],
        label: "Vo1dMelch korku sinifi",
        tags: ["fear", "decay", "shapeshift", "gm3", "knockout_resist", "control_resist"],
        action: "korku baskisi, yalniz yakalama ve gm3 yok olma",
        counter: "yalniz kalma olasiligini dusur, gm3 cikisini onceden hesapla"
    },
    {
        id: "maskcode",
        aliases: ["maskcode", "m4sk", "mask"],
        label: "MaskCode taklit sinifi",
        tags: ["shapeshift", "mask_obedience", "clone", "paralysis", "knockout", "teleport", "disappear"],
        action: "kiliga girme, maske ve paraliz",
        counter: "isim/renk uyumsuzlugunu tara, klon swap bekle"
    },
    {
        id: "ellaglar",
        aliases: ["ellaglar", "el!laglar", "laglar", "lagxe"],
        label: "El!laglar lag sinifi",
        tags: ["lag_domain", "corrupted_save", "red_static", "item_power_disable", "abyss", "clone", "gm3"],
        action: "zaman yavaslatma, item gucu silme veya abyss portali",
        counter: "25 blok capi disina hesapli cik, abyss acilisini izle"
    },
    {
        id: "elsinojos",
        aliases: ["elsinojos", "el!sinojos", "sin ojos"],
        label: "El!sinOjos goz/fear sinifi",
        tags: ["blindness", "fear", "barrier", "virus", "abyss", "fantasma_dimension", "ghost_respawn"],
        action: "korluk, korku paralizi veya goz boyutuna cekme",
        counter: "bakis temasini kes, bariyer temas noktasini hesapla"
    },
    {
        id: "elaros",
        aliases: ["elaros", "el!aros", "aros"],
        label: "El!aros reality sinifi",
        tags: ["reality_replace", "world_fade", "assimilation", "abyss", "static", "memory_loss"],
        action: "gerceklik degisimi ve soldurma",
        counter: "hareketsiz kalma, reality boyutu penceresini boz"
    },
    {
        id: "great_master",
        aliases: ["great master", "yuce usta", "herobrine"],
        label: "Great Master otorite sinifi",
        tags: ["absolute_will", "inventory_access", "mask", "lightning", "hologram", "cannot_carry", "locked_items"],
        action: "maske, envanter erisimi veya yildirimla saydam/hitbox hedefe bile vurma",
        counter: "goz temasini kes, maske ve siyah oda penceresini hesapla"
    },
    {
        id: "entity303",
        aliases: ["entity303", "303"],
        label: "Entity303 glitch otorite sinifi",
        tags: ["absolute_will", "stare_damage", "npc_hack", "stone_clone", "cannot_carry", "locked_items"],
        action: "bakis hasari, NPC hack veya klon tuzagi",
        counter: "bakis hattini kir, tasima yerine bilinc kapatma penceresi ara"
    },
    {
        id: "entity404",
        aliases: ["entity404", "404"],
        label: "Entity404 kontrol sinifi",
        tags: ["absolute_will", "enslave", "strong_knockout", "head_prison", "regeneration"],
        action: "kolelestirme, kuvvetli bayiltma veya kafa ici hapis",
        counter: "kisa sure isleyen pencereleri say, uzun kontrol bekleme"
    },
    {
        id: "entity909",
        aliases: ["entity909", "909"],
        label: "Entity909 yok edici sinif",
        tags: ["absolute_will", "berserk", "unstoppable", "locked_items"],
        action: "direkt saldiri ve dokunulmazlik baskisi",
        counter: "Voidlar eldiveni daire veya Master/303 kisa penceresi disinda uzak dur"
    },
    {
        id: "codeman",
        aliases: ["code-man", "codeman", "code man"],
        label: "Code-Man server otorite sinifi",
        tags: ["creative", "command_power", "ban_open", "world_owner", "server_destroy", "gm1"],
        action: "komut/gm1 veya evren sahipligiyle kurali tersine cevirme",
        counter: "gm1 surelerini ve soy agaci bagini hesapla"
    },
    {
        id: "player3914785",
        aliases: ["player3914785", "player 3914785", "eyeless player"],
        label: "Player3914785 reality sinifi",
        tags: ["absolute_will", "white_area", "reality", "time_self_reset", "giant_alex_access", "explosion_immune"],
        action: "beyaz alan, gerceklik disi inandirma veya kendi zamanini geri alma",
        counter: "bilinc kapanma kosulunu ara, beyaz alana girmeden cikis hesapla"
    },
    {
        id: "shadow_ancient",
        aliases: ["shadow ancient", "shadowancient"],
        label: "Shadow Ancient virus sinifi",
        tags: ["virus", "capsule", "high_regen", "shadow_box", "madness", "ban_open_item"],
        action: "virus/kapsul ile esya ve bilgi baskisi",
        counter: "virus temasini kes, golge kutu konumunu hesapla"
    },
    {
        id: "rapporteur",
        aliases: ["rapporteur", "r.t.f", "rtf", "pds"],
        label: "R.T.F cansiz evren sinifi",
        tags: ["lifeless_dimension", "item_ban", "reality_outside", "glitch", "bind", "prison"],
        action: "cansiz evrene cekme veya item yasagi",
        counter: "resetting sword ve gerceklik disi cikis penceresini hesapla"
    },
    {
        id: "josei",
        aliases: ["josei", "silentum"],
        label: "Josei Silentum sinifi",
        tags: ["silentum", "item_theft", "copy", "mind_room", "love_bullet", "gm3", "flight", "teleport"],
        action: "Silentum, item yasagi/calma veya zihin odasi",
        counter: "olmeden once Silentum kosulunu boz, item penceresini kapat"
    },
    {
        id: "lang",
        aliases: ["lang", "dragon emperor", "night mark"],
        label: "Lang shadow-hancer sinifi",
        tags: ["absolute_will", "no_playerdata", "shadow_army", "night_mark", "telekinesis", "speed", "frost", "supernova"],
        action: "golge askeri, night mark veya isik hizinda yakinlasma",
        counter: "golge altinda 5 saniye kalma, isik hizli pencereyi say"
    }
];

function requirePlayer(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return null;
    }

    return player;
}

function lower(value)
{
    return String(value == null ? "" : value).toLowerCase();
}

function hasAny(text, words)
{
    for (var i = 0; i < words.length; i++)
    {
        if (text.indexOf(words[i]) >= 0)
        {
            return true;
        }
    }

    return false;
}

function pushUnique(list, value)
{
    for (var i = 0; i < list.length; i++)
    {
        if (list[i] === value)
        {
            return;
        }
    }

    list.push(value);
}

function distanceSq(a, b)
{
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz;
}

function clamp(value, min, max)
{
    return Math.max(min, Math.min(max, value));
}

function applyPotion(entity, id, duration, amplifier)
{
    if (entity == null || !entity.isLivingBase())
    {
        return;
    }

    var potion = mappet.getPotion(id);

    if (potion != null)
    {
        entity.applyPotion(potion, duration, amplifier, false);
    }
}

function listSize(list)
{
    if (list == null)
    {
        return 0;
    }

    if (typeof list.length === "number")
    {
        return list.length;
    }

    try
    {
        return list.size();
    }
    catch (e)
    {}

    return 0;
}

function listGet(list, index)
{
    if (typeof list.length === "number")
    {
        return list[index];
    }

    return list.get(index);
}

function stackText(stack)
{
    if (stack == null || stack.isEmpty())
    {
        return "";
    }

    var parts = [];

    try
    {
        parts.push(stack.getItem().getId());
    }
    catch (e)
    {}

    try
    {
        parts.push(stack.getDisplayName());
    }
    catch (e2)
    {}

    try
    {
        var lore = stack.getLoreList();
        var size = listSize(lore);

        for (var i = 0; i < size; i++)
        {
            parts.push(String(listGet(lore, i)));
        }
    }
    catch (e3)
    {}

    return lower(parts.join(" "));
}

function entityText(entity)
{
    var parts = [entity.getName(), entity.getEntityId()];

    try { parts.push(stackText(entity.getMainItem())); } catch (e) {}
    try { parts.push(stackText(entity.getOffItem())); } catch (e2) {}
    try { parts.push(stackText(entity.getHelmet())); } catch (e3) {}
    try { parts.push(stackText(entity.getChestplate())); } catch (e4) {}
    try { parts.push(stackText(entity.getLeggings())); } catch (e5) {}
    try { parts.push(stackText(entity.getBoots())); } catch (e6) {}

    if (entity.isPlayer())
    {
        try
        {
            var factions = entity.getFactions();
            var iterator = factions.iterator();

            while (iterator.hasNext())
            {
                parts.push(String(iterator.next()));
            }
        }
        catch (e7)
        {}
    }

    return lower(parts.join(" "));
}

function getGameMode(entity)
{
    if (!entity.isPlayer())
    {
        return -1;
    }

    try
    {
        return Number(entity.getGameMode());
    }
    catch (e)
    {}

    return -1;
}

function isFlying(entity)
{
    if (!entity.isPlayer())
    {
        return false;
    }

    try
    {
        return entity.isFlying();
    }
    catch (e)
    {}

    return false;
}

function detectArchetype(text)
{
    for (var i = 0; i < ARCHETYPES.length; i++)
    {
        if (hasAny(text, ARCHETYPES[i].aliases))
        {
            return ARCHETYPES[i];
        }
    }

    return {
        id: "unknown",
        label: "Bilinmeyen sinif",
        tags: [],
        action: "ortami okuyup firsat bekleme",
        counter: "once bilgi cal, sonra olasiligi daralt"
    };
}

function addItemTags(text, tags)
{
    if (hasAny(text, ["spine", "spine gun"]))
    {
        pushUnique(tags, "spine");
    }

    if (hasAny(text, ["tft", "asa", "staff", "red staff", "kirmizi asa"]))
    {
        pushUnique(tags, "staff");
    }

    if (hasAny(text, ["caliburn"]))
    {
        pushUnique(tags, "caliburn");
    }

    if (hasAny(text, ["resetting", "reset sword"]))
    {
        pushUnique(tags, "resetting");
    }

    if (hasAny(text, ["altin", "gold", "gauntlet", "yumruk", "eldiven"]))
    {
        pushUnique(tags, "golden_gauntlet");
    }

    if (hasAny(text, ["revolver", "gun", "mermi"]))
    {
        pushUnique(tags, "projectile");
    }

    if (hasAny(text, ["circle", "daire", "halka"]))
    {
        pushUnique(tags, "circle");
    }
}

function hasTag(tags, tag)
{
    for (var i = 0; i < tags.length; i++)
    {
        if (tags[i] === tag)
        {
            return true;
        }
    }

    return false;
}

function movementScore(entity)
{
    var motion = entity.getMotion();

    return Math.sqrt(motion.x * motion.x + motion.z * motion.z);
}

function readProfile(entity)
{
    var text = entityText(entity);
    var archetype = detectArchetype(text);
    var tags = [];

    for (var i = 0; i < archetype.tags.length; i++)
    {
        pushUnique(tags, archetype.tags[i]);
    }

    addItemTags(text, tags);

    var gameMode = getGameMode(entity);

    if (gameMode === 3)
    {
        pushUnique(tags, "gm3");
        pushUnique(tags, "disappear");
    }

    if (isFlying(entity))
    {
        pushUnique(tags, "flight");
    }

    if (entity.isSneaking())
    {
        pushUnique(tags, "ambush");
    }

    var hpRatio = entity.getMaxHp() <= 0 ? 1 : entity.getHp() / entity.getMaxHp();
    var risk = 35;

    if (archetype.id !== "unknown") risk += 20;
    if (hasTag(tags, "spine")) risk += 22;
    if (hasTag(tags, "red_circle") || hasTag(tags, "circle")) risk += 18;
    if (hasTag(tags, "black_dimension") || hasTag(tags, "fantasma_dimension") || hasTag(tags, "abyss")) risk += 16;
    if (hasTag(tags, "data_break") || hasTag(tags, "glitch") || hasTag(tags, "crash")) risk += 15;
    if (hasTag(tags, "gm3") || hasTag(tags, "disappear") || hasTag(tags, "hologram")) risk += 14;
    if (hasTag(tags, "knockout") || hasTag(tags, "dismember")) risk += 12;
    if (entity.isSprinting() || movementScore(entity) > 0.18) risk += 8;
    if (hpRatio < 0.35) risk -= 8;

    var action = archetype.action;

    if (hasTag(tags, "gm3"))
    {
        action = "gm3/yok olma ile hedef acisini bozma";
    }
    else if (hasTag(tags, "spine"))
    {
        action = "spine gun ile baglayip hareketi kapatma";
    }
    else if (hasTag(tags, "red_circle") || hasTag(tags, "circle"))
    {
        action = "daire kurup kilitleme/patlatma";
    }
    else if (hasTag(tags, "black_dimension") || hasTag(tags, "fantasma_dimension"))
    {
        action = "boyuta cekip disari cikisi kontrol etme";
    }
    else if (hasTag(tags, "telekinesis"))
    {
        action = "telekineziyle havaya alıp bayiltma";
    }

    return {
        id: archetype.id,
        label: archetype.label,
        tags: tags,
        action: action,
        counter: archetype.counter,
        probability: clamp(55 + risk * 0.45, 0, 99),
        risk: clamp(risk, 0, 100),
        gameMode: gameMode,
        hpRatio: hpRatio
    };
}

function directionName(entity)
{
    var yaw = Number(entity.getYaw());
    yaw = ((yaw % 360) + 360) % 360;

    if (yaw >= 315 || yaw < 45) return "guney";
    if (yaw >= 45 && yaw < 135) return "bati";
    if (yaw >= 135 && yaw < 225) return "kuzey";

    return "dogu";
}

function scan(observer)
{
    var pos = observer.getPosition();
    var entities = observer.getWorld().getEntities(pos.x - RANGE, pos.y - RANGE, pos.z - RANGE, pos.x + RANGE, pos.y + RANGE, pos.z + RANGE);
    var rows = [];
    var totalRisk = 0;

    for (var i = 0; i < entities.size(); i++)
    {
        var entity = entities.get(i);

        if (entity == null || entity.isSame(observer) || !entity.isLivingBase())
        {
            continue;
        }

        var entityPos = entity.getPosition();
        var distance = Math.sqrt(distanceSq(pos, entityPos));

        if (distance > RANGE)
        {
            continue;
        }

        var profile = readProfile(entity);
        var risk = clamp(profile.risk + Math.max(0, 12 - distance) * 1.5, 0, 100);

        totalRisk += risk;
        rows.push({
            name: String(entity.getName()),
            uuid: String(entity.getUniqueId()),
            distance: Math.round(distance * 10) / 10,
            className: profile.label,
            action: profile.action,
            counter: profile.counter,
            probability: Math.round(profile.probability),
            risk: Math.round(risk),
            direction: directionName(entity),
            tags: profile.tags
        });
    }

    rows.sort(function (a, b)
    {
        if (b.risk !== a.risk)
        {
            return b.risk - a.risk;
        }

        return b.probability - a.probability;
    });

    var averageRisk = rows.length === 0 ? 0 : Math.round(totalRisk / rows.length);
    var bestDecision = "ortam temiz";

    if (rows.length > 0)
    {
        if (rows[0].tags.indexOf("spine") >= 0 || rows[0].tags.indexOf("gm3") >= 0)
        {
            bestDecision = "once baglama/yok olma penceresini kapat";
        }
        else if (rows[0].tags.indexOf("black_dimension") >= 0 || rows[0].tags.indexOf("abyss") >= 0)
        {
            bestDecision = "boyut kapisini hesapla ve merkezden cik";
        }
        else if (averageRisk >= 78)
        {
            bestDecision = "en yuksek riski mat aklina al";
        }
        else
        {
            bestDecision = "bilgi topla, olasiligi daralt";
        }
    }

    return {
        rows: rows,
        averageRisk: averageRisk,
        bestDecision: bestDecision,
        actionBar: "Perspectiva: " + rows.length + " degisken | risk " + averageRisk + "% | " + bestDecision
    };
}

function sendReport(player, report)
{
    player.send("Perspectiva de Probabilidad sonucu:");
    player.send("Karar: " + report.bestDecision + " | Genel risk: " + report.averageRisk + "%");

    if (report.rows.length === 0)
    {
        player.send("Cevrede hesaplanacak canli degisken yok.");
        return;
    }

    var limit = Math.min(6, report.rows.length);

    for (var i = 0; i < limit; i++)
    {
        var row = report.rows[i];

        player.send((i + 1) + ". " + row.name + " [" + row.className + "] -> " + row.action + " | " + row.probability + "% | risk " + row.risk + "% | " + row.distance + " blok/" + row.direction);
        player.send("   Rey karari: " + row.counter);
    }
}

function saveState(player, runId, ticks)
{
    mappet.set(STATE_KEY, {
        caster: String(player.getUniqueId()),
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

    var player = c.getServer().getEntity(String(state.caster));

    if (player == null || !player.isPlayer())
    {
        mappet.set(STATE_KEY, null);
        return;
    }

    var report = scan(player);
    var ticks = Number(state.ticks || 0) + INTERVAL;

    mappet.set(LAST_KEY_PREFIX + player.getUniqueId(), report);
    applyPotion(player, "speed", 20, 0);
    applyPotion(player, "night_vision", 220, 0);
    player.sendActionBar(report.actionBar);

    if (ticks >= DURATION)
    {
        sendReport(player, report);
        mappet.set(STATE_KEY, null);
        return;
    }

    saveState(player, runId, ticks);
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

    var runId = new Date().getTime();

    saveState(player, runId, 0);
    player.send("Perspectiva de Probabilidad aktif: ortam Rey denklemiyle okunuyor.");
    loop(c, runId);
}

function stop(c)
{
    var player = requirePlayer(c);

    mappet.set(STATE_KEY, null);

    if (player != null)
    {
        player.send("Perspectiva de Probabilidad durduruldu.");
    }
}