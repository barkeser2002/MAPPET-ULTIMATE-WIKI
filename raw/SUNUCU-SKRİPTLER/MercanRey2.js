var RANGE = 32;
var OBSERVE_TICKS = 40;
var INTERVAL = 5;
var STATE_KEY = "rey_ladron_informacion_state";
var KNOWLEDGE_KEY = "rey_knowledge_v2";
var OLD_KNOWLEDGE_KEY = "rey_knowledge_v1";

var LORE = [
    {
        id: "great_master",
        aliases: ["great master", "yuce usta", "herobrine"],
        className: "Great Master / Herobrine",
        group: "Divine Council",
        will: "mutlak",
        playerData: false,
        tags: ["absolute_will", "inventory_access", "mask", "fear_aura", "lightning", "hologram", "cannot_carry", "locked_items"],
        enemies: ["TFT", "Entity303", "Entity404", "Entity909", "Resistance Council"],
        access: ["Code-Man Sunucusu", "Konsey Kalesi"],
        weakness: "gun isiginda uzun sure kalirsa gucu duser; maske kurali ve siyah oda penceresi vardir",
        plan: "maskeyi ve konsey alanini hesapla; tasima denemesi bilinc kapanmadan bos"
    },
    {
        id: "entity303",
        aliases: ["entity303", "303"],
        className: "Entity303",
        group: "Zorunlu Denge",
        will: "mutlak",
        playerData: false,
        tags: ["absolute_will", "stare_damage", "npc_hack", "red_potion", "stone_clone", "cannot_carry", "locked_items"],
        enemies: ["Divine Council", "TFT", "Resistance Council"],
        access: ["Code-Man Sunucusu"],
        weakness: "kirmizi iksir kurallari ve 10 saniyelik gozluk tespiti penceresi",
        plan: "goz temasini kes, tasima yerine bilinc kapatma veya sureli pencere ara"
    },
    {
        id: "entity404",
        aliases: ["entity404", "404"],
        className: "Entity404",
        group: "Glitch otorite",
        will: "mutlak",
        playerData: false,
        tags: ["absolute_will", "enslave", "strong_knockout", "head_prison", "regeneration"],
        enemies: ["Divine Council", "Resistance Council", "TFT"],
        access: [],
        weakness: "cogu kilit yalnizca cok kisa sure isler",
        plan: "kisa sureli pencereleri say; uzun kontrol bekleme"
    },
    {
        id: "entity909",
        aliases: ["entity909", "909"],
        className: "Entity909",
        group: "303 + Great Master birlesimi",
        will: "mutlak",
        playerData: false,
        tags: ["absolute_will", "berserk", "unstoppable", "locked_items"],
        enemies: ["herkes"],
        access: [],
        weakness: "yalnizca 303/Great Master kisa sure ve Voidlar eldiveni daire penceresi",
        plan: "savasma; 5-10 saniyelik kural penceresi disinda uzak dur"
    },
    {
        id: "tft",
        aliases: ["tft", "voidlar", "void", "bhiro", "bhior", "divior", "twilight forest"],
        className: "T.F.T / Voidlar",
        group: "Twilight Forest Trio",
        will: "maxmana ise mutlak",
        playerData: false,
        tags: ["spine", "red_circle", "beam", "teleport", "flight", "shapeshift", "hologram", "gm3", "caliburn", "resetting", "golden_fist", "dimension_travel", "maxmana"],
        enemies: ["Divine Council", "Entity303", "Entity909", "Ballmani oldurenler"],
        access: ["Code-Man Sunucusu", "TFT evrenleri"],
        weakness: "maxmana icin kulelere bagli; kule bozulursa mana bozulur",
        plan: "spine ve daire penceresini boz; kule/maxmana durumunu hesapla"
    },
    {
        id: "miskel",
        aliases: ["miskel"],
        className: "Miskel / Primordial Five",
        group: "Primordial Five",
        will: "konsey korumali",
        playerData: true,
        tags: ["mind_read", "illusion", "black_dimension", "portal", "inventory_access", "flight", "shapeshift", "immortal_zone", "manipulation"],
        enemies: ["TFT olayi sonrasi konsey disi riskler"],
        access: ["Konsey Kalesi", "Iceika", "Manipulasyon Boyutu"],
        weakness: "delirtme/kopekle zihin kontrolu kosullu; konsey disi konum onemli",
        plan: "isteklerini sakla; portal ve zihin okuma penceresini mat et"
    },
    {
        id: "harkos",
        aliases: ["harkos", "el!harkos", "elharkos", "el harkos"],
        className: "El!Harkos / Harkos",
        group: "Primordial Five / TFT baglanti",
        will: "yuksek",
        playerData: false,
        tags: ["teleport", "statue_tracking", "grave", "fireball", "staff", "knockout", "spine", "shapeshift", "soldiers", "abyss"],
        enemies: ["duruma gore Konsey/TFT dengesi"],
        access: ["Konsey Kalesi", "Abyss"],
        weakness: "heykel baglantisi ve konsey kurallari takip edilebilir",
        plan: "heykel capini ve kime kilik girdigini denkleme al"
    },
    {
        id: "codeman",
        aliases: ["code-man", "codeman", "code man"],
        className: "Code-Man",
        group: "Aile Uyeleri",
        will: "white/black cure disinda guclu",
        playerData: false,
        tags: ["creative", "command_power", "ban_open", "world_owner", "server_destroy", "family_tree", "gm1"],
        enemies: ["Aile Uyeleri dusmanlari", "Kurbanlar dusmanlari"],
        access: ["Code-Man Sunucusu"],
        weakness: "komutlari full acarsa koruma scriptleri kalkar; gm1 sure/cooldown penceresi var",
        plan: "evren sahipligi ve soy agaci bagini oku"
    },
    {
        id: "player3914785",
        aliases: ["player3914785", "player 3914785", "eyeless player"],
        className: "Player3914785",
        group: "Rabbit Land",
        will: "mutlak",
        playerData: true,
        tags: ["absolute_will", "white_area", "reality", "time_self_reset", "giant_alex_access", "explosion_immune", "experiment_control"],
        enemies: ["H.E.O", "Rabbit Land dusmanlari"],
        access: ["Giant Alex Dunyasi", "Rabbit Land"],
        weakness: "bilinci kapanirsa kendi zamanini geri alamaz",
        plan: "bilinc kapanma kosulunu ara; beyaz alan ve denek kontrolunu hesapla"
    },
    {
        id: "shadow_ancient",
        aliases: ["shadow ancient", "shadowancient"],
        className: "Shadow Ancient",
        group: "Cirkinler",
        will: "mutlak sayilan direncli",
        playerData: false,
        tags: ["virus", "capsule", "high_regen", "shadow_box", "madness", "ban_open_item"],
        enemies: ["duruma gore Konsey"],
        access: ["Golge evreni"],
        weakness: "kendi evreninde yalniz ust seviye gucler isler",
        plan: "virus/kapsul temasini engelle; Shadow Arrival sahipligini oku"
    },
    {
        id: "necromancer",
        aliases: ["necromancer", "immortallisurgent"],
        className: "Immortallisurgent Necromancer",
        group: "Cirkinler",
        will: "mutlak itaat direncli",
        playerData: false,
        tags: ["immortal", "dismember_resist", "knockout_resist", "curse_hunter", "void_weakness"],
        enemies: ["konsey uyesi oldurenler"],
        access: [],
        weakness: "Void tarafindan oldurulebilir",
        plan: "parcalama/bayiltma yerine void veya kural penceresi hesapla"
    },
    {
        id: "fallen",
        aliases: ["fallen"],
        className: "Fallen",
        group: "Kurbanlar",
        will: "duruma bagli",
        playerData: true,
        tags: ["time_clock", "immortality_potion", "gm3_grant", "transparent_grant", "creative_own_world"],
        enemies: ["Aile Uyeleri", "Code-Man"],
        access: [],
        weakness: "zaman saati ve iksir takas kurallari",
        plan: "time clock sahipligini ve gm3 verdigi kisileri oku"
    },
    {
        id: "rapporteur",
        aliases: ["rapporteur", "r.t.f", "rtf", "pds"],
        className: "Rapporteur / R.T.F",
        group: "Resist The Force",
        will: "direncli",
        playerData: false,
        tags: ["lifeless_dimension", "item_ban", "reality_outside", "glitch", "bind", "prison"],
        enemies: [],
        access: ["RTF Kosku"],
        weakness: "resetting sword ile oldugunde 30 dakika gucsuz kalir",
        plan: "cansiz evren riskini ve item yasagini onceden hesapla"
    },
    {
        id: "lady",
        aliases: ["lady"],
        className: "LADY",
        group: "Aile Uyeleri",
        will: "ozel",
        playerData: true,
        tags: ["special_item_theft", "gm3", "disappear"],
        enemies: ["Divine Council istisnalari", "Entity303/404/909", "Voidlar itemleri"],
        access: [],
        weakness: "kilitli itemler ve ust varlik esyalari istisna",
        plan: "hangi itemi calabilecegini ayir; kilitli iteme guvenme"
    },
    {
        id: "enigma",
        aliases: ["enigma", "rey"],
        className: "Enigma / Rey baglantisi",
        group: "Kurbanlar",
        will: "mutlak",
        playerData: true,
        tags: ["analysis", "knockout_ball", "teleport_ball", "gm3", "absolute_will"],
        enemies: ["Aile Uyeleri dusmanlari"],
        access: [],
        weakness: "bilgi toplamadan mat eksik kalir",
        plan: "bilgi seviyesi yukselt, sonra Cha ile kesinlestir"
    }
];

var ITEM_RULES = [
    { words: ["great master maskesi", "master mask", "great master mask"], kind: "kilitli", note: "Great Master maskesi calinamaz/kopyalanamaz; bayginken elden alinabilir penceresi var" },
    { words: ["spine gun", "spine"], kind: "kilitli", note: "Spine Gun dagitilamaz; Yuce Usta konseye verebilir" },
    { words: ["golden revolver"], kind: "kilitli", note: "Golden Revolver sadece Entity303 ve Yuce Usta tarafindan calinabilir" },
    { words: ["resetting sword", "resetting"], kind: "ozel", note: "Resetting Sword elden ele dagitilamaz; Lady/Hades penceresi disinda alinmaz" },
    { words: ["tft asa", "t.f.t asa", "primordial staff"], kind: "ozel", note: "TFT asalari calinabilir/yok edilebilir ama baskasi kullanamaz" },
    { words: ["voidlar eldiveni", "void glove"], kind: "kilitli", note: "Voidlar Eldiveni calinamaz/kopyalanamaz" },
    { words: ["glitch cube", "glitch cupe", "glitch kup"], kind: "kilitli", note: "Glitch Cube sadece Marcus/Minebay doktorlari tutabilir" },
    { words: ["worldbuster", "world buster"], kind: "kilitli", note: "WorldBuster sadece Chris tarafindan bulundurulup aktive edilir" },
    { words: ["zaman saati"], kind: "kilitli", note: "Zaman Saati varsayilan Fallen; calinamaz/kopyalanamaz" },
    { words: ["olumsuzluk iksiri", "immortality potion"], kind: "kilitli", note: "Olumsuzluk iksiri calinamaz, kopyalanamaz, dagitilamaz" },
    { words: ["white cure"], kind: "cure", note: "White Cure konusmayi keser ve baska cure/hack etkilerini engelleyebilir" },
    { words: ["red secure"], kind: "cure", note: "Red Secure cure etkisi ve itaat/direnc kurallari dogurur" }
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
    if (value == null || value === "")
    {
        return;
    }

    for (var i = 0; i < list.length; i++)
    {
        if (list[i] === value)
        {
            return;
        }
    }

    list.push(value);
}

function mergeUnique(target, source)
{
    if (source == null)
    {
        return target;
    }

    for (var i = 0; i < source.length; i++)
    {
        pushUnique(target, source[i]);
    }

    return target;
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

function distanceSq(a, b)
{
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz;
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

function stackText(stack)
{
    if (stack == null || stack.isEmpty())
    {
        return "";
    }

    var parts = [];

    try { parts.push(stack.getItem().getId()); } catch (e) {}
    try { parts.push(stack.getDisplayName()); } catch (e2) {}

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

function addContact(contacts, entity)
{
    contacts[String(entity.getUniqueId())] = String(entity.getName());
}

function collectContacts(target, observer)
{
    var contacts = {};
    var pos = target.getPosition();
    var entities = target.getWorld().getEntities(pos.x - 28, pos.y - 14, pos.z - 28, pos.x + 28, pos.y + 14, pos.z + 28);

    for (var i = 0; i < entities.size(); i++)
    {
        var entity = entities.get(i);

        if (entity == null || entity.isSame(target) || entity.isSame(observer) || !entity.isLivingBase())
        {
            continue;
        }

        if (entity.isPlayer() || entity.isNPC())
        {
            addContact(contacts, entity);
        }
    }

    return contacts;
}

function makeContactList(contacts)
{
    var list = [];

    for (var key in contacts)
    {
        if (Object.prototype.hasOwnProperty.call(contacts, key))
        {
            list.push(contacts[key] + "#" + key);
        }
    }

    return list;
}

function detectLore(text)
{
    for (var i = 0; i < LORE.length; i++)
    {
        if (hasAny(text, LORE[i].aliases))
        {
            return LORE[i];
        }
    }

    return {
        id: "unknown",
        className: "Bilinmeyen efsane/oyuncu",
        group: "Bilinmeyen",
        will: "bilinmiyor",
        playerData: true,
        tags: [],
        enemies: [],
        access: [],
        weakness: "once daha fazla gozlem gerekli",
        plan: "bilgi toplamadan mat kurma"
    };
}

function detectItemRules(text)
{
    var result = [];

    for (var i = 0; i < ITEM_RULES.length; i++)
    {
        if (hasAny(text, ITEM_RULES[i].words))
        {
            result.push(ITEM_RULES[i].kind + ": " + ITEM_RULES[i].note);
        }
    }

    return result;
}

function addKeywordTags(text, tags)
{
    if (hasAny(text, ["spine"])) pushUnique(tags, "spine");
    if (hasAny(text, ["bayilt", "bayiltma", "morfin"])) pushUnique(tags, "knockout");
    if (hasAny(text, ["parcala", "parcalama", "uzuv", "kafa kop"])) pushUnique(tags, "dismember");
    if (hasAny(text, ["gm3", "yok olabilir", "yok olma"])) pushUnique(tags, "gm3");
    if (hasAny(text, ["hologram", "saydam", "hitbox"])) pushUnique(tags, "untouchable");
    if (hasAny(text, ["portal", "evren", "boyut", "dimension", "abyss", "silentum"])) pushUnique(tags, "dimension");
    if (hasAny(text, ["glitch", "data", "virus", "kod", "crash", "pc"])) pushUnique(tags, "digital");
    if (hasAny(text, ["akil", "zihin", "manipulasyon", "delirt", "kontrol", "itaat"])) pushUnique(tags, "mind");
    if (hasAny(text, ["envanter", "item cal", "esya cal"])) pushUnique(tags, "inventory_access");
    if (hasAny(text, ["daire", "circle", "halka"])) pushUnique(tags, "circle");
    if (hasAny(text, ["beam", "isin"])) pushUnique(tags, "beam");
    if (hasAny(text, ["telekinezi", "gravity", "havaya"])) pushUnique(tags, "telekinesis");
    if (hasAny(text, ["resetting"])) pushUnique(tags, "resetting");
    if (hasAny(text, ["caliburn"])) pushUnique(tags, "caliburn");
}

function threatSentence(tags, lore)
{
    if (tags.indexOf("spine") >= 0) return "spine gun ile baglama ve hareket kapatma";
    if (tags.indexOf("gm3") >= 0) return "gm3/yok olma ile hedef acisini bozma";
    if (tags.indexOf("dimension") >= 0) return "boyut/evren kapisi ile sahadan cikarma";
    if (tags.indexOf("digital") >= 0) return "data, glitch veya crash temelli bozma";
    if (tags.indexOf("mind") >= 0) return "zihin/irade baskisi ve karar bozma";
    if (tags.indexOf("dismember") >= 0) return "parcalama/uzuv koparma penceresi";
    if (tags.indexOf("knockout") >= 0) return "bayiltma ve pasif birakma";
    if (tags.indexOf("telekinesis") >= 0) return "telekinezi ile havaya alma";

    return lore.plan;
}

function habitSentence(state)
{
    var habits = [];

    if (state.gm3Samples > 0) habits.push("gm3/yok olma penceresi kullaniyor");
    if (state.flyingSamples > 0) habits.push("ucusla aci degistiriyor");
    if (state.sprintSamples > state.samples / 2) habits.push("hizli baski kuruyor");
    if (state.sneakSamples > 0) habits.push("saklanarak pusu deniyor");
    if (state.maxSpeed < 0.05) habits.push("yerinde bekleyip tepki okuyor");
    if (state.lowHpSamples > 0) habits.push("can dusunce geri cekiliyor");

    if (habits.length === 0)
    {
        habits.push("once ortam okuyor, sonra item/guc penceresi ariyor");
    }

    return habits.join(", ");
}

function fearSentence(state)
{
    var fears = [];

    if (state.tags.indexOf("locked_items") >= 0) fears.push("kilitli item kaybi degil, kural penceresi");
    if (state.tags.indexOf("gm3") >= 0) fears.push("yok olma penceresinin okunmasi");
    if (state.tags.indexOf("dimension") >= 0) fears.push("boyut kapisinin bozulmasi");
    if (state.tags.indexOf("spine") >= 0) fears.push("spine hattinin baitlenmesi");
    if (state.hpRatio < 0.35) fears.push("uzayan takas");
    if (state.loreId === "unknown") fears.push("kimliginin cozulmesi");

    if (fears.length === 0)
    {
        fears.push("kontrolu kaybetmek");
    }

    return fears.join(", ");
}

function decisionSentence(state)
{
    if (state.tags.indexOf("spine") >= 0) return "Once baglar, sonra yer degistirme veya parcalama penceresi arar.";
    if (state.tags.indexOf("circle") >= 0) return "Daireyi kurup cikisi kapatir, patlama/kill penceresi bekler.";
    if (state.tags.indexOf("dimension") >= 0) return "Hedefi saha disina, boyut/evren kurali olan yere cekmeye calisir.";
    if (state.tags.indexOf("gm3") >= 0) return "Zor durumda gm3/yok olma ile aciyi sifirlar.";
    if (state.tags.indexOf("mind") >= 0) return "Once zihni okur, sonra karar mekanizmasini bozar.";
    if (state.tags.indexOf("digital") >= 0) return "Playerdata veya sistem acigindan vurur.";
    if (state.flyingSamples > 0) return "Dikey aci kullanir ama hava savasi kuralini gozetmek gerekir.";

    return "Rakibin ilk hamlesini bekler, sonra en zayif kurala kayar.";
}

function createEmptyState(caster, target)
{
    var targetPos = target.getPosition();
    var casterPos = caster.getPosition();
    var text = entityText(target);
    var lore = detectLore(text);
    var tags = [];

    mergeUnique(tags, lore.tags);
    addKeywordTags(text, tags);

    if (getGameMode(target) === 3) pushUnique(tags, "gm3");
    if (isFlying(target)) pushUnique(tags, "flight");

    return {
        caster: String(caster.getUniqueId()),
        target: String(target.getUniqueId()),
        runId: new Date().getTime(),
        ticks: 0,
        samples: 0,
        sprintSamples: 0,
        sneakSamples: 0,
        flyingSamples: 0,
        gm3Samples: 0,
        lowHpSamples: 0,
        maxSpeed: 0,
        hpRatio: target.getMaxHp() <= 0 ? 1 : target.getHp() / target.getMaxHp(),
        distanceToObserver: Math.sqrt(distanceSq(targetPos, casterPos)),
        loreId: lore.id,
        className: lore.className,
        group: lore.group,
        will: lore.will,
        playerData: lore.playerData,
        weakness: lore.weakness,
        basePlan: lore.plan,
        enemies: [].concat(lore.enemies),
        access: [].concat(lore.access),
        tags: tags,
        itemWarnings: detectItemRules(text),
        contacts: {}
    };
}

function sampleState(state, caster, target)
{
    var hpRatio = target.getMaxHp() <= 0 ? 1 : target.getHp() / target.getMaxHp();
    var targetPos = target.getPosition();
    var casterPos = caster.getPosition();
    var contacts = collectContacts(target, caster);
    var text = entityText(target);
    var lore = detectLore(text);

    state.samples += 1;
    state.hpRatio = hpRatio;
    state.distanceToObserver = Math.sqrt(distanceSq(targetPos, casterPos));
    state.maxSpeed = Math.max(state.maxSpeed, getMotionSpeed(target));

    if (lore.id !== "unknown")
    {
        state.loreId = lore.id;
        state.className = lore.className;
        state.group = lore.group;
        state.will = lore.will;
        state.playerData = lore.playerData;
        state.weakness = lore.weakness;
        state.basePlan = lore.plan;
        mergeUnique(state.enemies, lore.enemies);
        mergeUnique(state.access, lore.access);
        mergeUnique(state.tags, lore.tags);
    }

    addKeywordTags(text, state.tags);
    mergeUnique(state.itemWarnings, detectItemRules(text));

    if (target.isSprinting()) state.sprintSamples += 1;
    if (target.isSneaking()) state.sneakSamples += 1;
    if (isFlying(target)) state.flyingSamples += 1;
    if (getGameMode(target) === 3)
    {
        state.gm3Samples += 1;
        pushUnique(state.tags, "gm3");
    }

    if (hpRatio < 0.4) state.lowHpSamples += 1;

    for (var key in contacts)
    {
        if (Object.prototype.hasOwnProperty.call(contacts, key))
        {
            state.contacts[key] = contacts[key];
        }
    }

    return state;
}

function getKnowledgeDb()
{
    var db = mappet.get(KNOWLEDGE_KEY);

    if (db == null || db.people == null)
    {
        var old = mappet.get(OLD_KNOWLEDGE_KEY);
        db = old != null && old.people != null ? old : { people: {} };
    }

    return db;
}

function saveProfile(c, caster, target, state)
{
    var db = getKnowledgeDb();
    var uuid = String(target.getUniqueId());
    var old = db.people[uuid];
    var oldKnowledge = old == null ? 0 : Number(old.knowledge || 0);
    var pos = target.getPosition();
    var plan = threatSentence(state.tags, { plan: state.basePlan });

    db.people[uuid] = {
        uuid: uuid,
        name: String(target.getName()),
        observedBy: String(caster.getUniqueId()),
        knowledge: Math.min(100, oldKnowledge + 50),
        observations: old == null ? 1 : Number(old.observations || 0) + 1,
        className: state.className,
        group: state.group,
        will: state.will,
        playerData: Boolean(state.playerData),
        tags: state.tags,
        fightStyle: plan,
        habits: habitSentence(state),
        fears: fearSentence(state),
        decision: decisionSentence(state),
        weakness: state.weakness,
        itemWarnings: state.itemWarnings,
        contacts: makeContactList(state.contacts),
        enemies: state.enemies,
        access: state.access,
        hpRatio: Math.round(state.hpRatio * 100),
        lastDimension: target.getDimension(),
        lastX: Math.round(pos.x),
        lastY: Math.round(pos.y),
        lastZ: Math.round(pos.z),
        lastSeenTick: c.getWorld().getTotalTime()
    };

    mappet.set(KNOWLEDGE_KEY, db);
    mappet.set(OLD_KNOWLEDGE_KEY, db);

    return db.people[uuid];
}

function joinOrNone(list, fallback)
{
    if (list == null || list.length === 0)
    {
        return fallback;
    }

    return list.join(", ");
}

function sendProfile(player, profile)
{
    player.send("Ladron de Informacion tamamlandi: " + profile.name);
    player.send("Sinif: " + profile.className + " | Grup: " + profile.group + " | Bilgi: " + profile.knowledge + "%");
    player.send("Dovus/guc tarzi: " + profile.fightStyle);
    player.send("Aliskanlik: " + profile.habits);
    player.send("Korku/zayif pencere: " + profile.fears);
    player.send("Karar mekanizmasi: " + profile.decision);
    player.send("Direnc/irade: " + profile.will + " | PlayerData: " + (profile.playerData ? "var" : "yok"));
    player.send("Kural notu: " + profile.weakness);

    if (profile.itemWarnings.length > 0)
    {
        player.send("Item uyarisi: " + profile.itemWarnings.join(" | "));
    }

    if (profile.enemies.length > 0)
    {
        player.send("Dusman/gerilim: " + joinOrNone(profile.enemies, "yok"));
    }

    if (profile.access.length > 0)
    {
        player.send("Girebildigi/etkili oldugu yerler: " + joinOrNone(profile.access, "belirsiz"));
    }

    player.send("Baglantilar: " + joinOrNone(profile.contacts, "yakin cevrede okunabilir bag yok"));
}

function observe(c, runId)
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

    state = sampleState(state, caster, target);
    state.ticks = Number(state.ticks || 0) + INTERVAL;

    if (state.ticks >= OBSERVE_TICKS)
    {
        var profile = saveProfile(c, caster, target, state);

        sendProfile(caster, profile);
        mappet.set(STATE_KEY, null);
        return;
    }

    mappet.set(STATE_KEY, state);
    caster.sendActionBar("Ladron de Informacion: " + target.getName() + " | " + state.className + " okunuyor " + Math.round(state.ticks * 100 / OBSERVE_TICKS) + "%");
    c.scheduleScript(INTERVAL, function (context)
    {
        observe(context, runId);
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
        player.send("Ladron de Informacion: kisa sure gozlemlenecek bir hedefe bak.");
        return;
    }

    var state = createEmptyState(player, target);

    mappet.set(STATE_KEY, state);
    player.send("Ladron de Informacion basladi: " + target.getName() + " okunuyor.");
    observe(c, state.runId);
}

function stop(c)
{
    var player = requirePlayer(c);

    mappet.set(STATE_KEY, null);

    if (player != null)
    {
        player.send("Ladron de Informacion durduruldu.");
    }
}