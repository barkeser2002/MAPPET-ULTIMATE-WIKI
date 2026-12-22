// =====================================================================
//  K N U L L   -   K A R A N L I K   A S K E R   O R D U S U
//                                                (script adı: knull_army)
//
//  main(c)   : komuta paneli
//  panel(c)  : panel butonları
//  tick(c)   : ritüel / ordu yapay zekâsı / ejderha döngüsü
//
//  Özellikler:
//   - Karanlık Çağrı ritüeli: yerde rün çemberi, kızıl sütun, şimşek,
//     askerler karanlıktan teker teker yükselir
//   - 3 asker tipi: Asker, Avcı (hızlı), Muhafız (ağır)
//   - Emirler: Takip (formasyon), Bekle, Saldırı, Hedef Kilitle
//   - Müttefik sistemi (ordu müttefike saldırmaz)
//   - Karanlık Çökmesi: düşmanları kör eder, orduyu güçlendirir
//   - Simbiyot Ejderhası: gökyüzünde uçan parçacık ejderhası
//   - Ömür sınırı, ordu sınırı, tek tuşla dağıtma
//
//  ACİL TEMİZLİK (admin): /kill @e[tag=knull_army]
// =====================================================================

// ------------------------- AYARLAR -----------------------------------
var QUALITY = 2;               // 1 = hafif, 2 = normal, 3 = ağır görsel
var RANGE = 8;                 // panelde müttefik seçme menzili
var TICK = 2;                  // döngü aralığı (tick)
var MAX_ARMY = 40;             // kişi başı en fazla asker
var LIFETIME = 12000;          // askerin ömrü (tick, 12000 = 10 dk)

var AGGRO_FOLLOW = 16;         // takip modunda saldırı menzili
var AGGRO_HOLD = 8;            // bekle modunda saldırı menzili
var AGGRO_CHARGE = 60;         // saldırı modunda arama menzili

var RITUAL_STEPS = 50;         // ritüel süresi (adım; 50 adım = 100 tick = 5 sn)
var SPAWN_START = 22;          // askerler bu adımdan itibaren yükselir
var DRAGON_STEPS = 70;         // ejderha uçuş süresi (adım)
var DARK_CD = 1200;            // Karanlık Çökmesi bekleme (tick, 1200 = 60 sn)
var DARK_RANGE = 30;           // Karanlık Çökmesi menzili

// renkler (0..1 RGB)
var C_RED   = [0.85, 0.02, 0.05];
var C_BLACK = [0.02, 0.00, 0.03];
var C_WHITE = [0.95, 0.95, 1.00];

// deri zırh renkleri (int)
var BLACK = 1052688;
var DRED = 5505024;

// ------------------------- ASKER TİPLERİ -----------------------------
function leather(piece, color)
{
    return '{id:"minecraft:leather_' + piece + '",Count:1b,tag:{display:{color:' + color + '}}}';
}

var TYPES = {
    soldier: {
        entity: "husk", name: "\u00a74Karanl\u0131k Asker", show: false,
        hp: 30, speed: 0.27, dmg: 5, kb: 0.2, weapon: "iron_sword",
        boots: leather("boots", BLACK), legs: leather("leggings", BLACK),
        chest: leather("chestplate", DRED), head: leather("helmet", BLACK)
    },
    hunter: {
        entity: "husk", name: "\u00a7cAv\u0131 Simbiyot", show: false,
        hp: 20, speed: 0.36, dmg: 4, kb: 0.0, weapon: "stone_sword",
        boots: leather("boots", BLACK), legs: leather("leggings", BLACK),
        chest: "{}", head: "{}"
    },
    brute: {
        entity: "wither_skeleton", name: "\u00a74\u00a7lKaranl\u0131k Muhaf\u0131z", show: true,
        hp: 60, speed: 0.25, dmg: 10, kb: 0.8, weapon: "iron_axe",
        boots: leather("boots", BLACK), legs: leather("leggings", BLACK),
        chest: leather("chestplate", BLACK), head: leather("helmet", DRED)
    }
};

// ------------------------- DURUM -------------------------------------
var armies = {};   // komutanAdı -> ordu kaydı
var looping = false;
var gt = 0;        // döngü sayacı

function newArmy()
{
    return { mode: "follow", focus: null, allies: {}, size: 0, ritual: null, dragon: null, cdDark: 0 };
}

function getArmy(name)
{
    if (!armies[name]) armies[name] = newArmy();

    return armies[name];
}

function ensureLoop(c)
{
    if (!looping)
    {
        looping = true;
        c.scheduleScript("tick", TICK);
    }
}

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function toArr(l)
{
    var a = [];
    if (l === null || l === undefined) return a;
    if (l.length !== undefined) { for (var i = 0; i < l.length; i++) a.push(l[i]); }
    else { for (var j = 0; j < l.size(); j++) a.push(l.get(j)); }
    return a;
}

function players(c)
{
    return toArr(c.getServer().getEntities("@a"));
}

function soldiersOf(c, owner)
{
    return toArr(c.getServer().getEntities("@e[tag=kown_" + owner + "]"));
}

function rel(v) { return "~" + v.toFixed(2); }

function fx(e, name, dx, dy, dz, vx, vy, vz, speed, count)
{
    e.executeCommand("particle " + name + " " + rel(dx) + " " + rel(dy) + " " + rel(dz)
        + " " + vx + " " + vy + " " + vz + " " + speed + " " + count);
}

function cfx(e, dx, dy, dz, col)
{
    e.executeCommand("particle mobSpell " + rel(dx) + " " + rel(dy) + " " + rel(dz)
        + " " + col[0] + " " + col[1] + " " + col[2] + " 1 0");
}

// mutlak koordinatlı parçacıklar (sunucu üzerinden)
function ap(c, name, x, y, z, vx, vy, vz, speed, count)
{
    c.executeCommand("particle " + name + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)
        + " " + vx + " " + vy + " " + vz + " " + speed + " " + count);
}

function acfx(c, x, y, z, col)
{
    c.executeCommand("particle mobSpell " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)
        + " " + col[0] + " " + col[1] + " " + col[2] + " 1 0");
}

function asnd(c, sound, x, y, z, vol, pitch)
{
    c.executeCommand("playsound minecraft:" + sound + " hostile @a " + x.toFixed(1) + " " + y.toFixed(1) + " " + z.toFixed(1)
        + " " + vol + " " + pitch);
}

function snd(e, sound, vol, pitch, radius)
{
    e.executeCommand("playsound minecraft:" + sound + " hostile @a[r=" + radius + "] ~ ~ ~ " + vol + " " + pitch);
}

function title(e, text, sub, color)
{
    e.executeCommand("title @s times 10 50 15");
    e.executeCommand('title @s subtitle {"text":"' + sub + '","color":"gray","italic":true}');
    e.executeCommand('title @s title {"text":"' + text + '","color":"' + color + '","bold":true}');
}

function actionbar(e, selector, json)
{
    e.executeCommand("title " + selector + " actionbar " + json);
}

function burst(e, speed, n, col)
{
    for (var i = 0; i < n; i++)
    {
        var a = i / n * 6.2832;

        fx(e, "largesmoke", 0, 0.2, 0, Math.cos(a), 0.05, Math.sin(a), speed * 0.3, 0);
        cfx(e, Math.cos(a) * 0.6, 0.7, Math.sin(a) * 0.6, col);
    }
}

function dist2(a, b)
{
    return (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z);
}

function secs(ticks) { return Math.ceil(ticks / 20); }

function solid(w, x, y, z)
{
    var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    return w.getBlock(X, Y, Z).hasCollision(w, X, Y, Z);
}

// (x,z) üzerinde ayakta durulabilecek en yakın zemin yüksekliği
function groundY(w, x, y, z)
{
    var by = Math.floor(y);

    for (var dy = 3; dy >= -8; dy--)
    {
        if (!solid(w, x, by + dy, z) && !solid(w, x, by + dy + 1, z) && solid(w, x, by + dy - 1, z)) return by + dy;
    }

    return null;
}

function horizontalLook(e)
{
    var look = e.getLook();
    var hl = Math.sqrt(look.x * look.x + look.z * look.z);

    if (hl < 0.001) return { x: 0, z: 1 };

    return { x: look.x / hl, z: look.z / hl };
}

// ---------------------------------------------------------------------
//  PANEL
// ---------------------------------------------------------------------
function btn(ui, label, id, rx, ry, w, ax, color)
{
    var b = ui.button(label).id(id);

    b.rxy(rx, ry).wh(w, 18).anchor(ax, 0.5);
    b.background(color);
}

function main(c)
{
    var s = c.getSubject();

    if (!s.isPlayer()) return;

    // script yeniden yüklendiyse ordu kaydını ve döngüyü geri kur
    var a = getArmy(s.getName());

    if (soldiersOf(c, s.getName()).length > 0) a.size = Math.max(a.size, 1);
    ensureLoop(c);

    var ui = mappet.createUI(c, "panel").background();

    var head = ui.label("[l[4K A R A N L I K   O R D U[r").id("head");
    head.rxy(0.5, 0.15).wh(280, 20).anchor(0.5);
    head.labelAnchor(0.5);

    var inf = ui.label(info(c, s)).id("info");
    inf.rxy(0.5, 0.21).wh(300, 20).anchor(0.5);
    inf.labelAnchor(0.5);

    btn(ui, "Küçük Çağrı (6)", "call6", 0.495, 0.28, 112, 1, 0x7a1010);
    btn(ui, "Orta Çağrı (12)", "call12", 0.505, 0.28, 112, 0, 0x7a1010);
    btn(ui, "Büyük Çağrı (20)", "call20", 0.495, 0.34, 112, 1, 0x5a0808);
    btn(ui, "Ejderha Uçuşu", "dragon", 0.505, 0.34, 112, 0, 0x2a0a3a);
    btn(ui, "Takip Et", "follow", 0.495, 0.41, 112, 1, 0x3a3a3a);
    btn(ui, "Pozisyon Tut", "hold", 0.505, 0.41, 112, 0, 0x3a3a3a);
    btn(ui, "Saldırı Emri", "charge", 0.495, 0.47, 112, 1, 0x8a0a0a);
    btn(ui, "Hedef Kilitle", "focus", 0.505, 0.47, 112, 0, 0x6a0a2a);
    btn(ui, "Müttefik Ekle/Çıkar", "ally", 0.495, 0.53, 112, 1, 0x1a3a1a);
    btn(ui, "Karanlık Çökmesi", "dark", 0.505, 0.53, 112, 0, 0x101030);
    btn(ui, "Orduyu Dağıt", "disband", 0.5, 0.60, 230, 0.5, 0x5a1a1a);

    var st = ui.label("[7Hazır.").id("status");
    st.rxy(0.5, 0.68).wh(300, 20).anchor(0.5);
    st.labelAnchor(0.5);

    s.openUI(ui);
}

function modeName(m)
{
    return m === "hold" ? "Bekle" : (m === "charge" ? "Saldırı" : "Takip");
}

function info(c, s)
{
    var n = s.getName();
    var a = getArmy(n);
    var t = "[4Ordu: [f" + soldiersOf(c, n).length + " [7| [4" + modeName(a.mode);

    if (a.focus) t += " [7| Hedef: [c" + a.focus;
    if (a.cdDark > 0) t += " [7| Çökme " + secs(a.cdDark) + "s";

    return t;
}

function panel(c)
{
    var s = c.getSubject();
    var a = getArmy(s.getName());
    var last = s.getUIContext().getLast();
    var msg = "";

    if (last === "call6") msg = callArmy(c, s, a, 6);
    else if (last === "call12") msg = callArmy(c, s, a, 12);
    else if (last === "call20") msg = callArmy(c, s, a, 20);
    else if (last === "dragon") msg = startDragon(c, s, a);
    else if (last === "follow") msg = setMode(a, "follow", "[7Ordu seni takip ediyor.");
    else if (last === "hold") msg = setMode(a, "hold", "[7Ordu pozisyonunu tutuyor.");
    else if (last === "charge") msg = setMode(a, "charge", "[4Ordu saldırıyor!");
    else if (last === "focus") msg = focusTarget(c, s, a);
    else if (last === "ally") msg = toggleAlly(c, s, a);
    else if (last === "dark") msg = darkness(c, s, a);
    else if (last === "disband") msg = disband(c, s, a);

    s.getUIContext().get("info").label(info(c, s));
    if (msg !== "") s.getUIContext().get("status").label(msg);
}

function setMode(a, mode, msg)
{
    a.mode = mode;

    return msg;
}

// ---------------------------------------------------------------------
//  MÜTTEFİK / HEDEF
// ---------------------------------------------------------------------
function toggleAlly(c, s, a)
{
    var sp = s.getPosition();
    var best = null;
    var bestD = RANGE * RANGE;
    var list = players(c);

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (e.getName() === s.getName()) continue;
        if (e.getDimension() !== s.getDimension()) continue;

        var d = dist2(e.getPosition(), sp);

        if (d < bestD) { bestD = d; best = e; }
    }

    if (best === null) return "[cYakında (" + RANGE + " blok) oyuncu yok.";

    var n = best.getName();

    if (a.allies[n])
    {
        delete a.allies[n];
        return "[7" + n + " artık düşman.";
    }

    a.allies[n] = true;

    if (a.focus === n) a.focus = null;

    return "[2" + n + " müttefik oldu.";
}

function focusTarget(c, s, a)
{
    var look = s.getLook();
    var len = Math.sqrt(look.x * look.x + look.y * look.y + look.z * look.z);

    if (len < 0.001) return "[cYön alınamadı.";

    var lx = look.x / len, ly = look.y / len, lz = look.z / len;
    var sp = s.getPosition();
    var best = null;
    var bestDot = 0.97;    // ~14 derece
    var list = players(c);

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];
        var n = e.getName();

        if (n === s.getName() || a.allies[n]) continue;
        if (e.getDimension() !== s.getDimension()) continue;

        var p = e.getPosition();
        var vx = p.x - sp.x, vy = (p.y + 1.0) - (sp.y + 1.5), vz = p.z - sp.z;
        var d = Math.sqrt(vx * vx + vy * vy + vz * vz);

        if (d < 1 || d > 50) continue;

        var dot = (vx * lx + vy * ly + vz * lz) / d;

        if (dot > bestDot) { bestDot = dot; best = e; }
    }

    if (best === null)
    {
        if (a.focus)
        {
            var old = a.focus;

            a.focus = null;
            return "[7Hedef bırakıldı (" + old + ").";
        }

        return "[cBaktığın yönde hedef yok.";
    }

    a.focus = best.getName();
    a.mode = "charge";

    best.executeCommand('title @s actionbar {"text":"Karanlık ordu seni işaretledi!","color":"dark_red","bold":true}');
    best.executeCommand("playsound minecraft:entity.wither.ambient hostile @s ~ ~ ~ 0.8 0.5");

    return "[4Hedef kilitlendi: [c" + a.focus;
}

// ---------------------------------------------------------------------
//  ASKER ÜRETİMİ
// ---------------------------------------------------------------------
function soldierNBT(type, owner)
{
    var t = TYPES[type];

    return '{CustomName:"' + t.name + '",CustomNameVisible:' + (t.show ? 1 : 0) + 'b,'
        + 'Tags:["knull_army","kown_' + owner + '"],'
        + 'PersistenceRequired:1b,CanPickUpLoot:0b,DeathLootTable:"minecraft:empty",Health:' + t.hp + 'f,'
        + 'Attributes:[{Name:"generic.maxHealth",Base:' + t.hp + 'd},{Name:"generic.movementSpeed",Base:' + t.speed + 'd},'
        + '{Name:"generic.attackDamage",Base:' + t.dmg + 'd},{Name:"generic.followRange",Base:48d},'
        + '{Name:"generic.knockbackResistance",Base:' + t.kb + 'd}],'
        + 'HandItems:[{id:"minecraft:' + t.weapon + '",Count:1b,tag:{display:{Name:"\u00a74All-Black Par\u00e7as\u0131"}}},{}],'
        + 'HandDropChances:[0.0f,0.0f],'
        + 'ArmorItems:[' + t.boots + ',' + t.legs + ',' + t.chest + ',' + t.head + '],'
        + 'ArmorDropChances:[0.0f,0.0f,0.0f,0.0f],'
        + 'ActiveEffects:[{Id:11b,Amplifier:3b,Duration:80,ShowParticles:0b},{Id:12b,Amplifier:0b,Duration:999999,ShowParticles:0b}]}';
}

function buildQueue(n)
{
    var q = [];
    var brutes = Math.max(1, Math.round(n * 0.15));
    var hunters = Math.round(n * 0.25);

    for (var i = 0; i < n; i++)
    {
        q.push(i < brutes ? "brute" : (i < brutes + hunters ? "hunter" : "soldier"));
    }

    for (var k = q.length - 1; k > 0; k--)
    {
        var j = Math.floor(Math.random() * (k + 1));
        var tmp = q[k]; q[k] = q[j]; q[j] = tmp;
    }

    return q;
}

function callArmy(c, s, a, n)
{
    var name = s.getName();

    if (a.ritual) return "[cRitüel zaten sürüyor.";

    var current = soldiersOf(c, name).length;

    if (current + n > MAX_ARMY) return "[cOrdu sınırı: " + MAX_ARMY + " (şu an " + current + ").";

    var h = horizontalLook(s);
    var p = s.getPosition();
    var cx = p.x + h.x * 8;
    var cz = p.z + h.z * 8;
    var gy = groundY(s.getWorld(), cx, p.y, cz);

    if (gy === null) return "[cÖnünde uygun zemin yok. Başka yöne bak.";

    a.size = Math.max(a.size, 1);
    a.ritual = { x: cx, y: gy, z: cz, t: 0, queue: buildQueue(n), n: n, spawned: 0 };

    ensureLoop(c);

    return "[4Karanlık Çağrı başladı...";
}

function spawnOne(c, w, a, owner, r)
{
    var ang = Math.random() * 6.2832;
    var rad = 1.2 + Math.random() * 2.8;
    var x = r.x + Math.cos(ang) * rad;
    var z = r.z + Math.sin(ang) * rad;
    var gy = groundY(w, x, r.y, z);

    if (gy === null) return false;

    var type = r.queue.shift();
    var T = TYPES[type];

    c.executeCommand("summon minecraft:" + T.entity + " " + x.toFixed(2) + " " + gy + " " + z.toFixed(2) + " " + soldierNBT(type, owner));

    // yükseliş efekti
    for (var k = 0; k < 6; k++)
    {
        acfx(c, x + (Math.random() - 0.5) * 0.6, gy + k * 0.35, z + (Math.random() - 0.5) * 0.6, k % 2 ? C_RED : C_BLACK);
    }

    ap(c, "largesmoke", x, gy + 0.2, z, 0, 0.05, 0, 0.04, 6);
    r.spawned++;

    return true;
}

// ---------------------------------------------------------------------
//  RİTÜEL ADIMI
// ---------------------------------------------------------------------
function ritualStep(c, owner, a, me)
{
    var r = a.ritual;

    r.t++;

    var t = r.t;
    var R = Math.min(5.0, 0.6 + t * 0.11);
    var pts = 10 + QUALITY * 3;

    if (t === 1)
    {
        title(me, "KARANLIK ÇAĞRI", "Ordu uyanıyor...", "dark_red");
        asnd(c, "entity.elder_guardian.curse", r.x, r.y, r.z, 3.0, 0.4);
        c.executeCommand("playsound minecraft:entity.wither.ambient hostile @a " + r.x.toFixed(1) + " " + r.y.toFixed(1) + " " + r.z.toFixed(1) + " 3 0.5");

        var near = "@a[x=" + Math.floor(r.x) + ",y=" + Math.floor(r.y) + ",z=" + Math.floor(r.z) + ",r=30,name=!" + owner + "]";

        actionbar(me, near, '{"text":"Zemin kararıyor... bir şey yükseliyor.","color":"dark_red","italic":true}');
    }

    // dış halka (kızıl) ve iç halka (ters yönde, karanlık)
    for (var i = 0; i < pts; i++)
    {
        var a1 = t * 0.12 + i * 6.2832 / pts;
        var a2 = -t * 0.16 + i * 6.2832 / pts;

        acfx(c, r.x + Math.cos(a1) * R, r.y + 0.1, r.z + Math.sin(a1) * R, C_RED);
        acfx(c, r.x + Math.cos(a2) * R * 0.55, r.y + 0.1, r.z + Math.sin(a2) * R * 0.55, C_BLACK);
    }

    // rün çizgileri
    if (t % 3 === 0)
    {
        for (var k = 0; k < 6; k++)
        {
            var sa = t * 0.05 + k * 1.0472;

            for (var q = 1; q <= 4; q++)
            {
                acfx(c, r.x + Math.cos(sa) * R * q / 4, r.y + 0.12, r.z + Math.sin(sa) * R * q / 4, C_RED);
            }
        }
    }

    // yükselen kızıl sütun
    var hgt = Math.min(14, t * 0.35);

    for (var j = 0; j < 3 + QUALITY; j++)
    {
        var py = r.y + Math.random() * hgt;

        ap(c, "largesmoke", r.x + (Math.random() - 0.5) * 0.8, py, r.z + (Math.random() - 0.5) * 0.8, 0, 0.06, 0, 0.02, 1);
        acfx(c, r.x + (Math.random() - 0.5) * 0.6, py, r.z + (Math.random() - 0.5) * 0.6, C_RED);
    }

    // zikzaklı şimşek
    if (t > 8 && t % 5 === 0)
    {
        var lx = r.x, lz = r.z;

        for (var y = r.y + 14; y > r.y; y -= 1.2)
        {
            lx += (Math.random() - 0.5) * 1.2;
            lz += (Math.random() - 0.5) * 1.2;
            acfx(c, lx, y, lz, t % 10 === 0 ? C_WHITE : C_RED);
        }

        asnd(c, "entity.lightning.thunder", r.x, r.y, r.z, 1.5, 0.6);
    }

    if (t % 12 === 0) asnd(c, "entity.wither.ambient", r.x, r.y, r.z, 1.5, 0.5);

    // askerlerin yükselişi
    if (t >= SPAWN_START && r.queue.length > 0)
    {
        var w = me.getWorld();
        var per = r.n >= 20 ? 3 : 2;

        for (var s = 0; s < per && r.queue.length > 0; s++)
        {
            if (!spawnOne(c, w, a, owner, r)) r.queue.shift();
        }
    }

    // bitiş
    if (t >= RITUAL_STEPS && r.queue.length === 0)
    {
        asnd(c, "entity.enderdragon.growl", r.x, r.y, r.z, 3.0, 0.6);
        asnd(c, "entity.wither.spawn", r.x, r.y, r.z, 2.0, 0.6);

        for (var b = 0; b < 40; b++)
        {
            var ba = b / 40 * 6.2832;

            ap(c, "largesmoke", r.x, r.y + 0.3, r.z, Math.cos(ba), 0.05, Math.sin(ba), 0.6, 0);
            ap(c, "witchMagic", r.x, r.y + 0.8, r.z, Math.cos(ba), 0.1, Math.sin(ba), 0.5, 0);
        }

        title(me, "ORDU HAZIR", r.spawned + " asker emrinde.", "dark_red");

        var big = r.n >= 20;

        a.ritual = null;

        if (big && !a.dragon) a.dragon = { t: 0 };
    }
}

// ---------------------------------------------------------------------
//  SİMBİYOT EJDERHASI (parçacık)
// ---------------------------------------------------------------------
function startDragon(c, s, a)
{
    if (a.dragon) return "[cEjderha zaten havada.";

    a.dragon = { t: 0 };
    a.size = Math.max(a.size, 1);
    ensureLoop(c);

    return "[5Simbiyot Ejderhası yükseliyor...";
}

function dragonPoint(cx, cy, cz, ang, h, wave)
{
    return { x: cx + Math.cos(ang) * 16, y: cy + h + wave, z: cz + Math.sin(ang) * 16 };
}

function dragonStep(c, owner, d, me)
{
    d.t++;

    var t = d.t;
    var mp = me.getPosition();
    var ang = t * 0.09;
    var H = 15;

    if (t === 1 || t === 35)
    {
        asnd(c, "entity.enderdragon.growl", mp.x, mp.y + H, mp.z, 4.0, 0.7);
    }

    // gövde ve kuyruk
    for (var i = 0; i <= 12; i++)
    {
        var p = dragonPoint(mp.x, mp.y, mp.z, ang - i * 0.075, H, Math.sin(t * 0.2 - i * 0.5) * 1.2);

        if (i === 0)
        {
            ap(c, "largesmoke", p.x, p.y, p.z, 0, 0, 0, 0.01, 2);
            acfx(c, p.x, p.y + 0.3, p.z, C_WHITE);
            acfx(c, p.x + 0.4, p.y + 0.3, p.z, C_RED);
        }
        else
        {
            ap(c, "largesmoke", p.x, p.y, p.z, 0, 0, 0, 0.01, 1);
            if (i <= 3) acfx(c, p.x, p.y + 0.4, p.z, C_RED);
        }
    }

    // kanatlar (3. ve 4. omurdan)
    for (var seg = 3; seg <= 4; seg++)
    {
        var base = dragonPoint(mp.x, mp.y, mp.z, ang - seg * 0.075, H, Math.sin(t * 0.2 - seg * 0.5) * 1.2);
        var rx = Math.cos(ang - seg * 0.075), rz = Math.sin(ang - seg * 0.075);       // radyal
        var tx = -rz, tz = rx;                                                         // teğet

        for (var side = -1; side <= 1; side += 2)
        {
            for (var w = 1; w <= 4; w++)
            {
                var flap = Math.sin(t * 0.35) * w * 0.7 + w * 0.2;

                acfx(c, base.x + rx * side * w * 1.4 - tx * w * 0.6, base.y + flap, base.z + rz * side * w * 1.4 - tz * w * 0.6,
                    w === 4 ? C_RED : C_BLACK);
            }
        }
    }

    // abis yağmuru: yere inen kızıl lekeler
    if (t > 20 && t % 6 === 0)
    {
        var ra = Math.random() * 6.2832;
        var rr = 4 + Math.random() * 10;
        var gx = mp.x + Math.cos(ra) * rr;
        var gz = mp.z + Math.sin(ra) * rr;

        for (var y = H; y >= 0; y -= 1.5)
        {
            acfx(c, gx, mp.y + y, gz, C_RED);
        }

        ap(c, "largesmoke", gx, mp.y + 0.2, gz, 0.2, 0.1, 0.2, 0.1, 8);
        asnd(c, "entity.generic.explode", gx, mp.y, gz, 0.5, 0.5);
    }

    if (t >= DRAGON_STEPS) return false;

    return true;
}

// ---------------------------------------------------------------------
//  KARANLIK ÇÖKMESİ
// ---------------------------------------------------------------------
function darkness(c, s, a)
{
    var name = s.getName();

    if (a.cdDark > 0) return "[cHazır değil: " + secs(a.cdDark) + " sn";

    a.cdDark = DARK_CD;

    var sp = s.getPosition();
    var list = players(c);
    var hit = 0;

    burst(s, 2.2, 40, C_RED);
    snd(s, "entity.wither.spawn", 0.5, 0.5, 30);
    snd(s, "entity.enderdragon.growl", 0.8, 0.5, 40);

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];
        var n = e.getName();

        if (n === name || a.allies[n]) continue;
        if (e.getDimension() !== s.getDimension()) continue;
        if (dist2(e.getPosition(), sp) > DARK_RANGE * DARK_RANGE) continue;

        c.executeCommand("effect " + n + " blindness 5 0 true");
        c.executeCommand("effect " + n + " slowness 5 1 true");
        c.executeCommand("effect " + n + " nausea 4 0 true");
        e.executeCommand('title @s actionbar {"text":"Işık söndü... karanlık geliyor.","color":"dark_red","bold":true}');
        hit++;
    }

    // ordu güçlenir
    c.executeCommand("effect @e[tag=kown_" + name + "] strength 12 1 true");
    c.executeCommand("effect @e[tag=kown_" + name + "] speed 12 1 true");

    return "[4Karanlık Çökmesi! (" + hit + " kişi körleşti, ordu güçlendi)";
}

// ---------------------------------------------------------------------
//  DAĞIT
// ---------------------------------------------------------------------
function fade(s)
{
    fx(s, "largesmoke", 0, 1.0, 0, 0.2, 0.1, 0.2, 0.1, 10);
    cfx(s, 0, 1.0, 0, C_RED);
    s.remove();
}

function disband(c, s, a)
{
    var list = soldiersOf(c, s.getName());

    if (list.length === 0 && !a.ritual) return "[7Dağıtılacak ordu yok.";

    for (var i = 0; i < list.length; i++) fade(list[i]);

    a.ritual = null;
    a.dragon = null;
    a.focus = null;
    a.size = 0;

    snd(s, "entity.ghast.scream", 0.3, 0.5, 20);

    return "[7Ordu karanlığa geri döndü (" + list.length + " asker).";
}

// ---------------------------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------------------------
function tick(c)
{
    gt++;

    var owners = Object.keys(armies);
    var active = false;

    // oyuncu haritası
    var ents = {};
    var list = players(c);

    for (var i = 0; i < list.length; i++) ents[list[i].getName()] = list[i];

    for (var k = 0; k < owners.length; k++)
    {
        var owner = owners[k];
        var a = armies[owner];
        var me = ents[owner];

        if (a.cdDark > 0) a.cdDark -= TICK;

        if (a.size > 0 || a.ritual || a.dragon) active = true;
        else continue;

        if (me === undefined) continue;   // komutan çevrimdışı: ordu bekler

        if (a.ritual) ritualStep(c, owner, a, me);

        if (a.dragon && !dragonStep(c, owner, a.dragon, me)) a.dragon = null;

        if (gt % 3 === 0)
        {
            var soldiers = soldiersOf(c, owner);

            a.size = soldiers.length;

            think(owner, a, ents, soldiers);
        }
    }

    if (active) c.scheduleScript("tick", TICK);
    else looping = false;
}

// ---------------------------------------------------------------------
//  ORDU YAPAY ZEKÂSI
// ---------------------------------------------------------------------
function think(owner, a, ents, soldiers)
{
    var me = ents[owner];
    var mp = me.getPosition();
    var enemies = [];

    for (var n in ents)
    {
        if (n !== owner && !a.allies[n]) enemies.push(ents[n]);
    }

    var focus = (a.focus && ents[a.focus] && !a.allies[a.focus]) ? ents[a.focus] : null;
    var aggro = a.mode === "hold" ? AGGRO_HOLD : (a.mode === "charge" ? AGGRO_CHARGE : AGGRO_FOLLOW);

    var yaw = me.getYaw() * 0.017453;
    var fwx = -Math.sin(yaw), fwz = Math.cos(yaw);
    var rtx = Math.cos(yaw), rtz = Math.sin(yaw);

    for (var i = 0; i < soldiers.length; i++)
    {
        var s = soldiers[i];

        if (s.getTicks() > LIFETIME)
        {
            fade(s);
            continue;
        }

        soldierFx(s);

        var sp = s.getPosition();
        var tgt = null;
        var bd = aggro * aggro;

        if (focus !== null && focus.getDimension() === s.getDimension())
        {
            tgt = focus;
        }
        else
        {
            for (var e = 0; e < enemies.length; e++)
            {
                if (enemies[e].getDimension() !== s.getDimension()) continue;

                var d = dist2(enemies[e].getPosition(), sp);

                if (d < bd) { bd = d; tgt = enemies[e]; }
            }
        }

        if (tgt !== null)
        {
            s.setTarget(tgt);
            continue;
        }

        // düşman yok: müttefiki/komutanı hedef almışsa bırak
        var cur = s.getTarget();

        if (cur !== null && cur !== undefined)
        {
            var cn = cur.getName();

            if (cn === owner || a.allies[cn])
            {
                try { s.setTarget(null); } catch (err) { }
            }
        }

        // formasyonda komutanı takip et
        if (a.mode === "follow" && me.getDimension() === s.getDimension())
        {
            var row = Math.floor(i / 6);
            var col = (i % 6) - 2.5;
            var tx = mp.x - fwx * (2.5 + row * 1.7) + rtx * col * 1.5;
            var tz = mp.z - fwz * (2.5 + row * 1.7) + rtz * col * 1.5;
            var dx = tx - sp.x, dz = tz - sp.z;

            if (dx * dx + dz * dz > 9)
            {
                s.clearEntityPatrols();
                s.addEntityPatrol(tx, mp.y, tz, 1.15, false, "tp @s ~ ~ ~");
            }
        }
    }
}

// askerlerin kızıl gözleri ve gölge dumanı
function soldierFx(s)
{
    var yaw = s.getYaw() * 0.017453;
    var fxv = -Math.sin(yaw), fzv = Math.cos(yaw);
    var rx = Math.cos(yaw), rz = Math.sin(yaw);
    var big = s.getMaxHp() >= 50;
    var ey = big ? 1.85 : 1.62;

    fx(s, "largesmoke", (Math.random() - 0.5) * 0.6, 0.3 + Math.random() * 1.4, (Math.random() - 0.5) * 0.6, 0, 0.02, 0, 0.01, 1);

    for (var side = -1; side <= 1; side += 2)
    {
        cfx(s, fxv * 0.26 + rx * 0.12 * side, ey, fzv * 0.26 + rz * 0.12 * side, C_RED);
    }

    if (big && QUALITY >= 2) fx(s, "dragonbreath", (Math.random() - 0.5) * 0.5, 0.5 + Math.random() * 1.5, (Math.random() - 0.5) * 0.5, 0, 0.03, 0, 0.02, 1);
}