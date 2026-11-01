// =====================================================================
//  TROL YAGMURU — gokten iksir, Pepsi, ors, tavuk, skin... (Mappet 1.12.2)
// =====================================================================
//  Sag tik          : Secili turu yagdir
//  Egilerek sag tik : Menu (Tur / Iksir / Alan & Sayilar / Skin)
//
//  KURULUM (script adi: potion_rain; dosya adi DEGISMEMELI, gorsel turler
//  yere degince "mp script exec @s potion_rain impact" ile buraya doner):
//    • Scripted item triggerlari, UCUNE de: Script potion_rain, Entry main
//        - "Player: On air interaction"    (bosluga bakarken sag tik)
//        - "Player: On block interaction"  (bloga bakarken sag tik)
//        - "Player: On entity interaction" (mob/NPC'ye bakarken sag tik)
//    • Gorsel turler Blockbuster mermisi olarak duser (Blockbuster yuklu).
//
//  NOTLAR:
//    • Gercek turler (iksir, kar topu, yumurta, ok) vanilla entity'dir.
//    • TNT yere degince gercekten patlar (canlilara hasar), blok KIRMAZ.
//      Esya cercevesi, tablo ve zirh standi da entity oldugu icin zarar gorur.
//    • Ors ve oklar yere saplanir, "Kalma (sn)" kadar durup silinir;
//      dunyaya gercek blok konmaz.
//    • Gorsel turler yere degince kendi efektini yapar; "Carpinca iksir"
//      aciksa ya da tur Skin/Ozel Morph ise secili iksir de patlar.
//    • Dagilim: alan hucrelere bolunur, her hucreye sirayla duser (esit
//      ve sik, kumelenme/bosluk yok).
//    • "Etrafim" + zarar veren tur/iksirde oyuncunun cevresi 5 blok bos.
//    • Bir yagmur bitmeden yenisi baslamaz ("Durdur" keser), sonra 3 sn.
// =====================================================================

var SCRIPT_ID = "potion_rain";

var PEPSI_URL = "https://share.bariskeser.com/pepsi.png";
var BK_URL    = "https://share.bariskeser.com/bariskafa.png";
// Barisin verdigi Pepsi item morph'u (doku share sunucusundan)
var PEPSI_ITEM = '{Transform:"",Texture:"' + PEPSI_URL + '",Name:"item",ForcedSettings:0b,' +
    'Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}}';

// Elle girilen sayilar: varsayilan / alt / ust sinir
var LIMITS = {
    count:    { def: 400, min: 1,   max: 2000, label: "Adet" },
    duration: { def: 10,  min: 1,   max: 120,  label: "Sure (sn)" },
    rate:     { def: 10,  min: 1,   max: 30,   label: "Hiz / tick" },
    height:   { def: 25,  min: 3,   max: 200,  label: "Yukseklik" },
    size:     { def: 1,   min: 0.2, max: 5,    label: "Boyut" },
    stay:     { def: 5,   min: 0,   max: 60,   label: "Kalma (sn)" },   // ors ve ok yerde bu kadar kalir
    radius:   { def: 8,   min: 1,   max: 50,   label: "Yaricap" },
    width:    { def: 16,  min: 1,   max: 100,  label: "En" },
    depth:    { def: 16,  min: 1,   max: 100,  label: "Boy" }
};

var MIN_Y             = 2;
var MAX_Y             = 250;   // spawn 0-255 disinda olusmaz
var LOOK_DIST         = 60;
var SAFE_RADIUS       = 5;     // splash etkisi 4 blok; 5 blok bosluk guvenli
var TNT_POWER         = 2.5;   // patlama gucu (etki ~5 blok); blok KIRMAZ
var COOLDOWN_MS       = 3000;
var CLICK_DEBOUNCE_MS = 350;   // basili tutulan / cift tetiklenen sag tiki yut
var SPIN_STEP_TICKS   = 5;     // donme: 4 x 90 derece, 5'er tick = saniyede 1 tur

// Oyuncu state anahtarlari (kalici)
var K_KIND  = "prain_kind";
var K_POT   = "prain_potion";
var K_MODE  = "prain_mode";    // 0 baktigim nokta, 1 etrafim
var K_SHAPE = "prain_shape";   // 0 daire, 1 kare
var K_TIMED = "prain_timed";   // 0 adet, 1 sure
var K_SPIN  = "prain_spin";    // 1 donsun (varsayilan)
var K_IPOT  = "prain_ipot";    // 1 gorsel turlerde carpinca iksir de
var K_PAGE  = "prain_page";
var K_SKIN  = "prain_skin";
var K_MORPH = "prain_morph";
var K_NUM   = "prain_n_";      // + LIMITS anahtari

// mappet.set anahtarlari (bellekte)
var G_BUSY  = "prain_busy_";   // + isim -> bu zamana kadar yeni yagmur yok (ms)
var G_STOP  = "prain_stop_";   // + isim -> 1: aktif yagmuru kes
var G_CLICK = "prain_click_";

// 1.12 iksir turleri. harmful: "Etrafim" modunda oyuncunun cevresi bos kalir
var POTIONS = [
    { id: "minecraft:strong_harming",       name: "Harming II",      col: "§4", harmful: true },
    { id: "minecraft:strong_healing",       name: "Healing II",      col: "§c", harmful: false },
    { id: "minecraft:strong_poison",        name: "Poison II",       col: "§2", harmful: true },
    { id: "minecraft:strong_regeneration",  name: "Regeneration II", col: "§d", harmful: false },
    { id: "minecraft:long_slowness",        name: "Slowness",        col: "§8", harmful: true },
    { id: "minecraft:long_weakness",        name: "Weakness",        col: "§7", harmful: true },
    { id: "minecraft:strong_swiftness",     name: "Swiftness II",    col: "§b", harmful: false },
    { id: "minecraft:strong_strength",      name: "Strength II",     col: "§6", harmful: false },
    { id: "minecraft:long_invisibility",    name: "Invisibility",    col: "§f", harmful: false },
    { id: "minecraft:long_fire_resistance", name: "Fire Resistance", col: "§e", harmful: false },
    { id: "minecraft:long_night_vision",    name: "Night Vision",    col: "§9", harmful: false },
    { id: "",                               name: "Karisik",         col: "§a", harmful: true }   // her sise rastgele
];

// Yere degince efekt (ses + parcacik); gorsel turler impact() icinde oynatir
var FX = {
    fizz:    { sound: "minecraft:block.fire.extinguish",   vol: 0.5, pitch: 1.5, part: "splash",        n: 10 },
    burp:    { sound: "minecraft:entity.player.burp",      vol: 0.7, pitch: 1.0, part: "heart",         n: 2 },
    anvil:   { sound: "minecraft:block.anvil.land",        vol: 0.4, pitch: 1.0, part: "crit",          n: 6 },
    hiss:    { sound: "minecraft:entity.creeper.primed",   vol: 0.6, pitch: 1.0, part: "smoke",         n: 8 },
    chicken: { sound: "minecraft:entity.chicken.hurt",     vol: 0.6, pitch: 1.0, part: "cloud",         n: 5 },
    cow:     { sound: "minecraft:entity.cow.hurt",         vol: 0.6, pitch: 1.0, part: "cloud",         n: 5 },
    flop:    { sound: "minecraft:entity.guardian.flop",    vol: 0.6, pitch: 1.2, part: "splash",        n: 6 },
    eat:     { sound: "minecraft:entity.generic.eat",      vol: 0.6, pitch: 1.0, part: "crit",          n: 3 },
    nope:    { sound: "minecraft:entity.villager.no",      vol: 0.6, pitch: 1.0, part: "angryVillager", n: 2 },
    skin:    { sound: "minecraft:entity.player.hurt",      vol: 0.5, pitch: 1.0, part: "crit",          n: 4 },
    none:    null
};

// Yagmur turleri (menudeki trol listesi)
//   vanilla : gercek entity (entity id)
//   image   : Blockbuster resim morph'u; spin=donen, billboard=kameraya bakar
//   morph   : sabit morph NBT; flip=bas asagi, tilt=rastgele egik
//   skin    : fred modeli + Skin sekmesindeki skin, bas asagi
//   custom  : Skin sekmesindeki morph NBT
//   harm    : kendisi zarar verir ("Etrafim"da oyuncunun cevresi bos kalir;
//             safe: bu turun bosluk yaricapi)
//   stick   : yere saplanir, "Kalma" suresi sonra kaybolur
//   explode : yere degince gercek patlama (entity'lere hasar, blok kirmaz)
var KINDS = [
    { key: "potion",   name: "Iksir",         col: "§d", type: "vanilla", entity: "minecraft:potion" },
    { key: "pepsi",    name: "Donen Pepsi",   col: "§9", type: "image",   tex: PEPSI_URL, fx: "fizz" },
    { key: "pepsi3d",  name: "Pepsi 3D",      col: "§9", type: "morph",   morph: PEPSI_ITEM, tilt: true, fx: "fizz" },
    { key: "bkafa",    name: "Baris Kafasi",  col: "§6", type: "image",   tex: BK_URL, billboard: true, fx: "burp" },
    { key: "anvil",    name: "Ors",           col: "§7", type: "morph",   morph: '{Name:"block",Block:"minecraft:anvil"}', tilt: true, fx: "anvil", damage: 6, harm: true, stick: true },
    { key: "tnt",      name: "TNT",           col: "§c", type: "morph",   morph: '{Name:"block",Block:"minecraft:tnt"}', tilt: true, fx: "none", explode: true, harm: true, safe: 8 },
    { key: "creeper",  name: "Creeper",       col: "§a", type: "morph",   morph: '{Name:"minecraft:creeper"}', flip: true, fx: "hiss" },
    { key: "chicken",  name: "Tavuk",         col: "§f", type: "morph",   morph: '{Name:"minecraft:chicken"}', flip: true, fx: "chicken" },
    { key: "cow",      name: "Inek",          col: "§6", type: "morph",   morph: '{Name:"minecraft:cow"}', flip: true, fx: "cow" },
    { key: "fish",     name: "Balik",         col: "§3", type: "image",   tex: "minecraft:textures/items/fish_cod_raw.png", fx: "flop" },
    { key: "cookie",   name: "Kurabiye",      col: "§6", type: "image",   tex: "minecraft:textures/items/cookie.png", fx: "eat" },
    { key: "diamond",  name: "Sahte Elmas",   col: "§b", type: "image",   tex: "minecraft:textures/items/diamond.png", fx: "nope" },
    { key: "gold",     name: "Sahte Altin",   col: "§e", type: "image",   tex: "minecraft:textures/items/gold_ingot.png", fx: "nope" },
    { key: "snowball", name: "Kar Topu",      col: "§f", type: "vanilla", entity: "minecraft:snowball" },
    { key: "egg",      name: "Yumurta",       col: "§e", type: "vanilla", entity: "minecraft:egg" },
    { key: "arrow",    name: "Ok",            col: "§7", type: "vanilla", entity: "minecraft:arrow", harm: true },
    { key: "skin",     name: "Karakter Skin", col: "§d", type: "skin",    flip: true, fx: "skin" },
    { key: "morph",    name: "Ozel Morph",    col: "§d", type: "custom",  fx: "none" }
];

var KIND_MAP = {};
for (var ki = 0; ki < KINDS.length; ki++) KIND_MAP[KINDS[ki].key] = KINDS[ki];

// =====================================================================
//  YARDIMCILAR
// =====================================================================
// Not: Mappet sinif filtresi java.lang.System'a izin vermez; Date.now kullan
function now() {
    return Date.now();
}

function trim(s) {
    return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, "");
}

// NBT sayisi: bilimsel gosterim (1e-7) NBT'de gecersiz
function fx3(v) {
    return Number(v).toFixed(3);
}

// NBT string'i: tirnak ve ters bolu kacisli
function q(s) {
    return '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
}

function clampNum(name, v) {
    var L = LIMITS[name];
    v = Number(v);
    if (!isFinite(v)) v = L.def;
    if (v < L.min) v = L.min;
    if (v > L.max) v = L.max;
    return L.min < 1 ? Math.round(v * 100) / 100 : Math.round(v);
}

function getNum(st, name) {
    return st.has(K_NUM + name) ? clampNum(name, st.getNumber(K_NUM + name)) : LIMITS[name].def;
}

function getFlag(st, key, def) {
    return st.has(key) ? st.getNumber(key) === 1 : def;
}

function getIndex(st, key, len) {
    var i = Math.floor(st.getNumber(key));
    return (i >= 0 && i < len) ? i : 0;
}

function readConfig(p) {
    var st = p.getStates();
    var cfg = {
        kind: KINDS[getIndex(st, K_KIND, KINDS.length)],
        pot: getIndex(st, K_POT, POTIONS.length),
        mode: getFlag(st, K_MODE, false) ? 1 : 0,
        shape: getFlag(st, K_SHAPE, false) ? 1 : 0,
        timed: getFlag(st, K_TIMED, false),
        spin: getFlag(st, K_SPIN, true),
        ipot: getFlag(st, K_IPOT, false),
        skin: trim(st.getString(K_SKIN)),
        morph: trim(st.getString(K_MORPH))
    };
    for (var name in LIMITS) cfg[name] = getNum(st, name);
    return cfg;
}

// Tur yere degince iksir patlatir mi
function carriesPotion(k, cfg) {
    if (k.type === "vanilla") return k.key === "potion";
    return k.type === "skin" || k.type === "custom" || cfg.ipot;
}

function areaText(cfg) {
    return cfg.shape === 1 ? (cfg.width + "x" + cfg.depth + " kare") : ("r" + cfg.radius + " daire");
}

// =====================================================================
//  MORPH / NBT URETIMI
// =====================================================================
// Blockbuster resim morph'u. angle: billboard'da duzlem ici (Rotation),
// degilse Y ekseni etrafinda (Pose R). anim > 0: onceki kareden yumusak gecis
function imageMorph(k, angle, anim, size) {
    var s = fx3(size) + "f";
    var nbt = '{Name:"blockbuster.image",Texture:' + q(k.tex) + ',ForcedSettings:0b';
    if (k.billboard) {
        nbt += ',Billboard:1b,FacingMode:"lookat_xyz",RemoveParentSpace:1b,Rotation:' + fx3(angle) + 'f' +
            ',Pose:{S:[' + s + ',' + s + ',' + s + ']}';
    } else {
        nbt += ',Pose:{S:[' + s + ',' + s + ',' + s + '],R:[0f,' + fx3(angle) + 'f,0f]}';
    }
    nbt += anim > 0 ? ',Animation:{Animates:1b,Duration:' + anim + ',Interp:0}' : ',Animation:{Animates:0b}';
    return nbt + '}';
}

// Donen resim: 0 (aninda) -> 90 -> 180 -> 270 -> 360 (yumusak), dongu.
// 360'tan 0'a gecis animasyonsuz oldugu icin geri donus olmaz.
function spinMorph(k, size) {
    var list = ['{Morph:' + imageMorph(k, 0, 0, size) + ',Duration:1f}'];
    for (var i = 1; i <= 4; i++) {
        list.push('{Morph:' + imageMorph(k, i * 90, SPIN_STEP_TICKS, size) + ',Duration:' + SPIN_STEP_TICKS + 'f}');
    }
    return '{Name:"sequencer",List:[' + list.join(',') + '],Loop:1b}';
}

// Tur icin morph NBT'si (rastgele egim mermi Transform'unda)
function morphFor(k, cfg) {
    if (k.type === "image") return cfg.spin ? spinMorph(k, cfg.size) : imageMorph(k, Math.random() * 360, 0, cfg.size);
    if (k.type === "skin") return '{Name:"blockbuster.fred",Skin:' + q(cfg.skin) + '}';
    if (k.type === "custom") return cfg.morph;
    return k.morph;
}

// Mermi Transform'u: boyut + bas asagi / rastgele egim
function transformFor(k, cfg) {
    if (k.type === "image") return "";   // resimlerde boyut ve donus morph'un kendi Pose'unda
    var s = fx3(cfg.size) + "f";
    var r;
    if (k.flip) r = '180f,' + fx3(Math.random() * 360) + 'f,0f';
    else if (k.tilt && cfg.spin) r = fx3((Math.random() - 0.5) * 80) + 'f,' + fx3(Math.random() * 360) + 'f,' + fx3((Math.random() - 0.5) * 80) + 'f';
    else r = '0f,0f,0f';
    return 'Transform:{S:[' + s + ',' + s + ',' + s + '],R:[' + r + ']},';
}

// Blockbuster mermisi NBT'si: duz asagi, yercekimi, yere degince impact()
function gunNbt(k, cfg, morphNbt, owner) {
    var cmd = 'mp script exec @s ' + SCRIPT_ID + ' impact {t:' + k.key + ',p:' + cfg.pot +
        ',i:' + (carriesPotion(k, cfg) ? 1 : 0) + ',o:' + q(owner) + '}';
    // stick: yere saplanir, Kalma suresi kadar durur (VDelay), son saniyede solar
    var stay = k.stick ? Math.round(cfg.stay * 20) : 0;
    var life = 200 + cfg.height * 3 + stay;
    return '{Gun:{Projectile:' + morphNbt + ',' + transformFor(k, cfg) +
        'Gravity:0.04f,Speed:0.5f,Friction:0.98f,LifeSpan:' + life + ',Yaw:0b,Pitch:0b,' +
        'Vanish:1b,VDelay:' + stay + ',Stick:' + (k.stick ? '1b' : '0b') + ',Hits:1,HX:0.5f,HY:0.5f,' +
        'FadeIn:0,FadeOut:' + Math.min(20, stay) + ',' +
        'Damage:' + fx3(k.damage || 0) + 'f,' +
        'ImpactCommand:' + q(cmd) + ',ImpactEntityCommand:' + q(cmd) + '}}';
}

function potionAt(i) {
    var pot = POTIONS[i];
    return pot.id ? pot.id : POTIONS[Math.floor(Math.random() * (POTIONS.length - 1))].id;
}

// Vanilla entity NBT'si (asagi dogru hareket + sahip)
function vanillaNbt(k, cfg, owner) {
    var motion = 'Motion:[' + fx3((Math.random() - 0.5) * 0.1) + 'd,' + fx3(-0.3 - Math.random() * 0.3) + 'd,' +
        fx3((Math.random() - 0.5) * 0.1) + 'd]';
    if (k.key === "potion") {
        return '{Potion:{id:"minecraft:splash_potion",Count:1b,tag:{Potion:"' + potionAt(cfg.pot) + '"}},' +
            motion + ',ownerName:' + q(owner) + '}';
    }
    if (k.key === "arrow") {
        // yerden alinamaz; vanilla ok yerde 1200 tick sonra silinir, "life"
        // o sayacin baslangici: Kalma suresi kadar kalip kaybolur
        return '{' + motion + ',pickup:0b,damage:2.0d,life:' + Math.round(1200 - cfg.stay * 20) + 's}';
    }
    return '{' + motion + ',ownerName:' + q(owner) + '}';
}

// =====================================================================
//  ALAN: ESIT VE SIK DAGILIM
// =====================================================================
// Alani hucrelere bol (hucre boyu ~ alan / beklenen adet, en az 1 blok),
// karistir; her dusus siradaki hucreye (hucre icinde rastgele) gider.
function buildCells(cfg, safe, expected) {
    var area = cfg.shape === 1 ? cfg.width * cfg.depth : Math.PI * cfg.radius * cfg.radius;
    var cell = Math.max(1, Math.sqrt(area / Math.max(1, expected)));
    var cells = [];
    var hw, hd, x, z;
    if (cfg.shape === 1) {
        hw = cfg.width / 2; hd = cfg.depth / 2;
        for (x = -hw + cell / 2; x < hw; x += cell) {
            for (z = -hd + cell / 2; z < hd; z += cell) {
                if (safe > 0 && x * x + z * z < safe * safe) continue;
                cells.push([x, z]);
            }
        }
    } else {
        var r = cfg.radius;
        for (x = -r + cell / 2; x < r; x += cell) {
            for (z = -r + cell / 2; z < r; z += cell) {
                var d2 = x * x + z * z;
                if (d2 > r * r) continue;
                if (safe > 0 && d2 < safe * safe) continue;
                cells.push([x, z]);
            }
        }
    }
    if (cells.length === 0) cells.push(safe > 0 ? [safe + 0.5, 0] : [0, 0]);
    shuffle(cells);
    return { cells: cells, cell: cell, idx: 0 };
}

function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
    }
}

function nextOffset(grid, safe) {
    if (grid.idx >= grid.cells.length) {
        shuffle(grid.cells);
        grid.idx = 0;
    }
    var c = grid.cells[grid.idx++];
    var x = c[0] + (Math.random() - 0.5) * grid.cell;
    var z = c[1] + (Math.random() - 0.5) * grid.cell;
    if (safe > 0 && x * x + z * z < safe * safe) { x = c[0]; z = c[1]; }   // hucre kaymasi boslugu delmesin
    return [x, z];
}

// Yagmurun merkezi: baktigin blok/entity (60 blok), bos havaya bakiyorsan
// bakis yonunde 60 blok ilerisi; "Etrafim" modunda oyuncunun kendisi
function findCenter(p, mode) {
    var pos = p.getPosition();
    if (mode === 1) return { x: pos.x, y: pos.y, z: pos.z };

    var ray = p.rayTrace(LOOK_DIST);
    if (ray && !ray.isMissed()) {
        var h = ray.getHitPosition();
        return { x: h.x, y: h.y, z: h.z };
    }
    var look = p.getLook();
    return {
        x: pos.x + look.x * LOOK_DIST,
        y: pos.y + p.getEyeHeight() + look.y * LOOK_DIST,
        z: pos.z + look.z * LOOK_DIST
    };
}

// =====================================================================
//  ENTRY
// =====================================================================
function main(c) {
    var p = c.getPlayer();
    if (!p) return;

    // Kayan pencere: basili tutulan sag tik her 200 ms'de tekrar gelir,
    // hepsi tek tik sayilir
    var name = p.getName();
    var t = now();
    var lastClick = mappet.get(G_CLICK + name);
    mappet.set(G_CLICK + name, t);
    if (lastClick !== null && lastClick !== undefined && t - Number(lastClick) < CLICK_DEBOUNCE_MS) return;

    if (p.isSneaking()) {
        openMenu(c, p);
        return;
    }
    startRain(c, p);
}

// Gorsel turler yere degince: mp script exec @s potion_rain impact {t,p,i,o}
// Subject = carpan Blockbuster mermisi
function impact(c) {
    var e = null;
    try { e = c.getSubject(); } catch (e0) {}
    if (!e) return;
    var k = KIND_MAP[String(c.getValue("t"))];
    if (!k) return;
    var w = e.getWorld();
    var pos = e.getPosition();

    if (k.explode) {
        // Gercek patlama: canlilara hasar + geri itme, blok kirmaz, ates yok
        try { w.explode(e, pos.x, pos.y, pos.z, TNT_POWER, false, false); } catch (e4) {}
    }

    var f = FX[k.fx];
    if (f) {
        try { w.playSound(f.sound, pos.x, pos.y, pos.z, f.vol, f.pitch * (0.9 + Math.random() * 0.2)); } catch (e1) {}
        try {
            var type = mappet.getParticleType(f.part);
            if (type) w.spawnParticles(type, true, pos.x, pos.y + 0.3, pos.z, f.n, 0.3, 0.2, 0.3, 0.05);
        } catch (e2) {}
    }

    if (Number(c.getValue("i")) === 1) {
        var pi = Math.floor(Number(c.getValue("p")));
        if (!(pi >= 0 && pi < POTIONS.length)) pi = 0;
        var owner = String(c.getValue("o") || "");
        var nbt = '{Potion:{id:"minecraft:splash_potion",Count:1b,tag:{Potion:"' + potionAt(pi) + '"}},' +
            'Motion:[0d,-0.3d,0d],ownerName:' + q(owner) + '}';
        try { w.spawnEntity("minecraft:potion", pos.x, pos.y + 0.4, pos.z, mappet.createCompound(nbt)); } catch (e3) {}
    }
}

// =====================================================================
//  YAGMUR
// =====================================================================
function startRain(c, p) {
    var name = p.getName();
    var t = now();
    var busy = mappet.get(G_BUSY + name);
    if (busy !== null && busy !== undefined && t < Number(busy)) {
        var left = Math.max(1, Math.ceil((Number(busy) - t) / 1000));
        p.sendActionBar("§cYagmur hazir degil §8| §7" + left + " sn §8(menude Durdur)");
        return false;
    }

    var cfg = readConfig(p);
    var k = cfg.kind;
    if (k.type === "skin" && !cfg.skin) {
        p.sendActionBar("§cSkin bos §8| §7egilip sag tik > Skin sekmesi");
        return false;
    }
    if (k.type === "custom" && !cfg.morph) {
        p.sendActionBar("§cMorph NBT bos §8| §7egilip sag tik > Skin sekmesi");
        return false;
    }

    var pot = POTIONS[cfg.pot];
    var dangerous = k.harm || (carriesPotion(k, cfg) && pot.harmful);
    var safe = (cfg.mode === 1 && dangerous) ? (k.safe || SAFE_RADIUS) : 0;
    if (safe > 0 && cfg.shape === 0 && cfg.radius < safe + 2) cfg.radius = safe + 2;

    var totalTicks = cfg.timed ? cfg.duration * 20 : Math.ceil(cfg.count / cfg.rate);
    var expected = cfg.timed ? cfg.rate * totalTicks : cfg.count;
    var grid = buildCells(cfg, safe, expected);

    var center = findCenter(p, cfg.mode);
    var world = p.getWorld();
    var server = c.getServer();
    var visual = k.type !== "vanilla";
    var staticMorph = (k.type === "image" && cfg.spin) || k.type === "skin" || k.type === "custom" ||
        (k.type === "morph" && !k.flip && !(k.tilt && cfg.spin));
    var morphCache = staticMorph ? morphFor(k, cfg) : null;
    var gunCache = (visual && staticMorph && k.type === "image") ? gunNbt(k, cfg, morphCache, name) : null;

    var sent = 0;
    var tick = 0;
    var failed = 0;

    // Bitince kilit COOLDOWN_MS'e iner; loop olurse en gec failsafe sonra acilir
    mappet.set(G_STOP + name, 0);
    mappet.set(G_BUSY + name, t + totalTicks * 150 + 60000);

    function dropOne(w, shooter, cx, cy, cz) {
        var off = nextOffset(grid, safe);
        var x = cx + off[0];
        var z = cz + off[1];
        var y = Math.floor(cy) + cfg.height + Math.random() * 2;
        if (y > MAX_Y) y = MAX_Y - Math.random() * 2;
        if (y < MIN_Y) y = MIN_Y;

        if (!visual) {
            return w.spawnEntity(k.entity, x, y, z, mappet.createCompound(vanillaNbt(k, cfg, name)));
        }
        var nbt = gunCache || gunNbt(k, cfg, morphCache || morphFor(k, cfg), name);
        return w.shootBBGunProjectile(shooter, x, y, z, 0, 90, nbt);
    }

    function wave(ctx) {
        var stop = Number(mappet.get(G_STOP + name)) === 1;
        var w = world, cx = center.x, cy = center.y, cz = center.z;
        var shooter = p;
        var pp = null;
        try { pp = server.getPlayer(name); } catch (e0) {}
        if (pp) shooter = pp;
        if (cfg.mode === 1 && pp) {
            // "Etrafim": yagmur oyuncuyla birlikte hareket eder
            var pos = pp.getPosition();
            w = pp.getWorld();
            cx = pos.x; cy = pos.y; cz = pos.z;
        }

        if (!stop) {
            var n = cfg.timed ? cfg.rate : Math.min(cfg.rate, cfg.count - sent);
            for (var i = 0; i < n; i++) {
                var ent = null;
                try { ent = dropOne(w, shooter, cx, cy, cz); } catch (e1) {}
                if (!ent) failed++;
                sent++;
            }
        }
        tick++;

        var more = !stop && (cfg.timed ? tick < totalTicks : sent < cfg.count);
        if (more) {
            ctx.scheduleScript(0, wave);   // 0 = bir sonraki tick
            return;
        }
        mappet.set(G_STOP + name, 0);
        mappet.set(G_BUSY + name, now() + COOLDOWN_MS);
        if (stop && pp) pp.sendActionBar("§eYagmur durduruldu §8| §7" + sent + " adet dustu");
    }

    wave(c);   // ilk dalga hemen

    try { world.playSound("minecraft:entity.splash_potion.throw", center.x, center.y, center.z, 2.0, 0.6); } catch (e2) {}
    p.playStaticSound("minecraft:entity.witch.throw", 1.0, 0.8);
    p.sendActionBar("§dYagmur: " + k.col + k.name + (carriesPotion(k, cfg) ? " §8+ " + pot.col + pot.name : "") +
        " §8| §7" + (cfg.timed ? cfg.duration + " sn, " + cfg.rate + "/tick" : cfg.count + " adet") +
        " §8| §7" + areaText(cfg));
    return true;
}

function stopRain(p) {
    var name = p.getName();
    var busy = mappet.get(G_BUSY + name);
    if (busy !== null && busy !== undefined && now() < Number(busy)) mappet.set(G_STOP + name, 1);
}

// =====================================================================
//  UI — MENU (4 sekme)
// =====================================================================
var UI_W = 340;
var UI_H = 314;
var TABS = ["Tur", "Iksir", "Alan & Sayilar", "Skin"];

// Paneli ekranin ortasina gore yerlestir (Mappet root'u tum ekrani kaplar)
function at(comp, x, y, w, h) {
    return comp.rx(0.5, x - UI_W / 2).ry(0.5, y - UI_H / 2).wh(w, h).anchor(0, 0);
}

function pick(on, text) {
    return (on ? "§a§l» " : "§7") + text;
}

function kindText(i, sel) {
    var k = KINDS[i];
    return (i === sel ? "§l» " : "") + k.col + k.name;
}

function potionText(i, sel) {
    var pt = POTIONS[i];
    return (i === sel ? "§l» " : "") + pt.col + pt.name;
}

function summaryText(cfg) {
    var k = cfg.kind, pt = POTIONS[cfg.pot];
    return "§7" + k.col + k.name + (carriesPotion(k, cfg) ? " §8+ " + pt.col + pt.name : "") +
        " §8| §7" + (cfg.timed ? cfg.duration + " sn x " + cfg.rate + "/tick" : cfg.count + " adet") +
        " §8| §7" + areaText(cfg) + ", " + cfg.height + " blok";
}

function numBox(ui, name, value, x, y) {
    var L = LIMITS[name];
    at(ui.label("§7" + L.label), x, y, 100, 12);
    at(ui.textbox(String(value), 6).id("n_" + name), x, y + 12, 100, 18)
        .tooltip(L.label + ": " + L.min + " - " + L.max, 1);
}

function openMenu(c, p) {
    var st = p.getStates();
    var cfg = readConfig(p);
    var page = getIndex(st, K_PAGE, TABS.length);

    var ui = mappet.createUI(c, "uiHandler").background();

    var bg = ui.graphics().rxy(0.5, 0.5).wh(UI_W, UI_H).anchor(0.5, 0.5);
    bg.rect(0, 0, UI_W, UI_H, 0xE00C0A12);
    bg.rect(0, 0, UI_W, 28, 0xEE1A1424);
    bg.rect(0, 28, UI_W, 1, 0xFFB45CFF);
    bg.rect(0, 258, UI_W, 1, 0x40FFFFFF);

    at(ui.label("§d§lTrol Yagmuru §8- §7iksir, Pepsi, ors, tavuk..."), 12, 8, 280, 12).labelAnchor(0, 0.5);
    at(ui.icon("close").id("close"), UI_W - 24, 5, 18, 18);

    for (var ti = 0; ti < TABS.length; ti++) {
        at(ui.button(pick(ti === page, TABS[ti])).id("tab" + ti), 12 + ti * 80, 34, 76, 20);
    }

    var i;
    if (page === 0) {
        var kSel = getIndex(st, K_KIND, KINDS.length);
        for (i = 0; i < KINDS.length; i++) {
            at(ui.button(kindText(i, kSel)).id("kind" + i), 12 + (i % 3) * 107, 62 + Math.floor(i / 3) * 23, 101, 20);
        }
        at(ui.button(pick(cfg.spin, "Donme / egim")).id("spin"), 12, 204, 155, 20)
            .tooltip("Resimler doner, bloklar egik duser", 1);
        at(ui.button(pick(cfg.ipot, "Carpinca iksir")).id("ipot"), 173, 204, 155, 20)
            .tooltip("Gorsel turler yere degince secili iksir de patlar", 1);
        at(ui.label("§8Skin ve Ozel Morph: Skin sekmesinden. Yere degince hep iksir patlar."), 12, 232, 316, 12);
    } else if (page === 1) {
        var pSel = getIndex(st, K_POT, POTIONS.length);
        for (i = 0; i < POTIONS.length; i++) {
            at(ui.button(potionText(i, pSel)).id("pot" + i), 12 + (i % 3) * 107, 62 + Math.floor(i / 3) * 23, 101, 20);
        }
        at(ui.label("§8Iksir turunde dogrudan; gorsel turlerde \"Carpinca iksir\" aciksa kullanilir."), 12, 160, 316, 12);
    } else if (page === 2) {
        at(ui.button(pick(!cfg.timed, "Adet")).id("timed0"), 12, 62, 76, 20).tooltip("Toplam adet kadar yagar", 1);
        at(ui.button(pick(cfg.timed, "Sure")).id("timed1"), 92, 62, 76, 20).tooltip("Sure boyunca devamli yagar", 1);
        at(ui.button(pick(cfg.mode === 0, "Baktigim")).id("mode0"), 172, 62, 76, 20).tooltip("60 bloga kadar baktigin yer", 1);
        at(ui.button(pick(cfg.mode === 1, "Etrafim")).id("mode1"), 252, 62, 76, 20).tooltip("Seninle hareket eder", 1);
        at(ui.button(pick(cfg.shape === 0, "Daire")).id("shape0"), 12, 86, 76, 20);
        at(ui.button(pick(cfg.shape === 1, "Kare")).id("shape1"), 92, 86, 76, 20);

        // 3 x 3: adet/sure/hiz, yukseklik/boyut/kalma, yaricap/en/boy
        var order = ["count", "duration", "rate", "height", "size", "stay", "radius", "width", "depth"];
        for (i = 0; i < order.length; i++) {
            numBox(ui, order[i], cfg[order[i]], 12 + (i % 3) * 108, 112 + Math.floor(i / 3) * 38);
        }
        at(ui.label("§8Kalma: ors ve oklar yerde bu kadar saniye kalip silinir."), 12, 228, 316, 12);
    } else {
        at(ui.label("§7Skin §8(URL ya da b.a:... yolu) - Karakter Skin turu"), 12, 62, 316, 12);
        at(ui.textbox(cfg.skin, 512).id("t_skin"), 12, 75, 316, 20)
            .tooltip("Fred modeli bu skinle bas asagi duser", 1);
        at(ui.label("§7Ozel morph NBT §8(Blockbuster morph menusunden kopyala)"), 12, 104, 316, 12);
        at(ui.textbox(cfg.morph, 8192).id("t_morph"), 12, 117, 316, 20)
            .tooltip("Ozel Morph turu bu morph'u dusurur", 1);
        at(ui.label("§8Ikisinde de yere degince secili iksir patlar (Iksir sekmesi)."), 12, 146, 316, 12);
    }

    at(ui.label(summaryText(cfg)).id("msg"), 12, 266, 316, 12);
    at(ui.button("§d§lYagdir!").id("fire"), 12, 284, 200, 22).tooltip("Menuyu kapatir ve yagdirir", 1);
    at(ui.button("§c§lDurdur").id("stop"), 216, 284, 112, 22).tooltip("Aktif yagmuru keser", 1);

    p.openUI(ui, true);
}

function setLabel(ctx, id, text) {
    var comp = ctx.get(id);
    if (comp) comp.label(text);
}

// =====================================================================
//  UI HANDLER
// =====================================================================
function uiHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = String(ctx.getLast());
    var data = ctx.getData();
    var st = p.getStates();
    var i;

    if (last === "close") {
        p.closeUI();
        return;
    }
    if (last === "fire") {
        p.closeUI();
        startRain(c, p);
        return;
    }
    if (last === "stop") {
        stopRain(p);
        setLabel(ctx, "msg", "§eDurdurma istendi.");
        return;
    }

    if (last.indexOf("tab") === 0) {
        i = Number(last.substring(3));
        if (i >= 0 && i < TABS.length) {
            st.setNumber(K_PAGE, i);
            openMenu(c, p);
        }
        return;
    }

    if (last.indexOf("kind") === 0) {
        i = Number(last.substring(4));
        if (i >= 0 && i < KINDS.length) {
            st.setNumber(K_KIND, i);
            for (var a = 0; a < KINDS.length; a++) setLabel(ctx, "kind" + a, kindText(a, i));
        }
    } else if (last.indexOf("pot") === 0) {
        i = Number(last.substring(3));
        if (i >= 0 && i < POTIONS.length) {
            st.setNumber(K_POT, i);
            for (var b = 0; b < POTIONS.length; b++) setLabel(ctx, "pot" + b, potionText(b, i));
        }
    } else if (last === "spin" || last === "ipot") {
        var key = last === "spin" ? K_SPIN : K_IPOT;
        var on = !getFlag(st, key, last === "spin");
        st.setNumber(key, on ? 1 : 0);
        setLabel(ctx, last, pick(on, last === "spin" ? "Donme / egim" : "Carpinca iksir"));
    } else if (/^(timed|mode|shape)[01]$/.test(last)) {
        var group = last.substring(0, last.length - 1);
        var val = Number(last.charAt(last.length - 1));
        var skey = group === "timed" ? K_TIMED : group === "mode" ? K_MODE : K_SHAPE;
        st.setNumber(skey, val);
        var names = { timed: ["Adet", "Sure"], mode: ["Baktigim", "Etrafim"], shape: ["Daire", "Kare"] }[group];
        setLabel(ctx, group + "0", pick(val === 0, names[0]));
        setLabel(ctx, group + "1", pick(val === 1, names[1]));
    } else if (last.indexOf("n_") === 0) {
        // Elle girilen sayi: gecerliyse sinira cekip kaydet
        var nm = last.substring(2);
        if (!LIMITS[nm]) return;
        var raw = trim(data.getString(last)).replace(",", ".");
        var v = Number(raw);
        if (raw.length === 0 || !isFinite(v)) {
            setLabel(ctx, "msg", "§c" + LIMITS[nm].label + ": sayi gir (" + LIMITS[nm].min + "-" + LIMITS[nm].max + ")");
            return;
        }
        st.setNumber(K_NUM + nm, clampNum(nm, v));
    } else if (last === "t_skin") {
        st.setString(K_SKIN, trim(data.getString("t_skin")));
    } else if (last === "t_morph") {
        var m = trim(data.getString("t_morph"));
        if (m.length > 0) {
            var morph = null;
            try { morph = mappet.createMorph(m); } catch (e) {}
            if (!morph) {
                setLabel(ctx, "msg", "§cMorph NBT gecersiz, kaydedilmedi.");
                return;
            }
        }
        st.setString(K_MORPH, m);
    } else {
        return;
    }

    setLabel(ctx, "msg", summaryText(readConfig(p)));
}
