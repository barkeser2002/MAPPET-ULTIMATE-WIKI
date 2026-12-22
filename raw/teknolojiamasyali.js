// =====================================================================
//  T E K N O L O J İ K   H A K İ M İ Y E T   -   Technological Dominance
//                                              (script adı: tech_dominance)
//
//  Tek giriş noktası:  main(c)  -> NEURAL LINK terminalini açar.
//  Her şey panelden yapılır. Kısayollar: 1-5 sekmeler | Enter ana eylem | R tara
//
//  TARAMA     : çevredeki elektronik sistemleri (demir kapı, lamba, piston,
//               dağıtıcı, nota bloğu, raylar) ve robotları (demir golem, kar
//               golemi, shulker, endermite, "robot" etiketli varlıklar) bulur.
//               "Ele Geçir" ile canlı ilerleme çubuğuyla erişim kırılır.
//  SİSTEMLER  : ele geçirilen cihazlar ağa eklenir. Uzaktan aç/kapat, darbe,
//               aşırı yükleme. Cihazın yakınında olmana gerek yok.
//  ROBOTLAR   : ele geçirilen robotlar takip eder, saldırır, bekler, kapanır,
//               hızlanır. Başkasının robotunu da ele geçirebilirsin.
//  SİBER      : elektronik parazit, sahte alarm, sistem çöküşü (EMP).
//  AYARLAR    : filtreler, hack gücü, enerji, dost listesi, acil serbest bırakma.
//
//  Hiçbir güç doğrudan hasar vermez. Cihazlar, bir kırmızıtaş bloğunun
//  yanlarına geçici yerleştirilmesiyle çalıştırılır ve kapatılınca kaldırılır.
// =====================================================================

// ------------------------- AYARLAR -----------------------------------
var TICK = 1;
var MAX_ENERGY = 100;
var REGEN = 0.08;

var SCAN_MAX = 14;             // tarama yarıçapı sınırı (blok)
var MAX_NODES = 24;
var MAX_ROBOTS = 12;
var SKILL_FACTOR = [1.0, 0.7, 0.45];     // hack gücüne göre süre çarpanı
var HACK_BASE = { device: 40, robot: 80 };   // tick
var AGGRO_FOLLOW = 16, AGGRO_HOLD = 8, AGGRO_ATTACK = 40;
var TARGET_RANGE = 30;
var RANGE = 40;
var BOSS_HP = 300;

var DEVICE_NAMES = {
    iron_door: "Demir Kapı", iron_trapdoor: "Demir Kapak", redstone_lamp: "Lamba", piston: "Piston", dispenser: "Dağıtıcı",
    dropper: "Bırakıcı", noteblock: "Nota Bloğu", golden_rail: "Güç Rayı", activator_rail: "Aktivatör Ray"
};

var FORBIDDEN_NEAR = ["tnt", "command_block"];
var ROBOT_TYPES = ["iron_golem", "snowman", "shulker", "endermite", "silverfish"];
var ROBOT_TAGS = ["robot", "doom_bot"];

// renkler (0..1 RGB)
var C_CYAN = [0.10, 0.90, 1.00];
var C_BLUE = [0.10, 0.40, 1.00];
var C_MAG  = [1.00, 0.20, 0.80];
var C_WHITE = [0.85, 1.00, 1.00];
var C_DEEP = [0.02, 0.25, 0.35];

var GLITCH_TEXT = ["ERROR 0x7F3A: GÖRÜNTÜ BOZULDU", "BAĞLANTI KOPTU...", "SİSTEM ELE GEÇİRİLDİ", "ŞİFRELEME ÇÖKTÜ", "YETKİSİZ ERİŞİM", "VERİ SIZINTISI"];

// ------------------------- DURUM -------------------------------------
var S = {};
var PL = {};
var glitches = [];     // parazit / alarm işleri
var empLocks = [];     // EMP ile kapatılan robotlar
var looping = false;
var gt = 0;
var nid = 0;

function getS(name)
{
    if (!S[name])
    {
        S[name] = {
            opts: { players: true, mobs: true, energy: true, skill: 2 }, allies: {}, energy: MAX_ENERGY,
            page: "tara", scr: 8, emr: 8, emd: 6, allBots: false,
            found: [], flabels: [], selFound: -1, nodes: [], nlabels: [], selNode: -1, robots: [], rlabels: [], selRobot: -1,
            targets: [], tlabels: [], sel: null, hack: null, note: "", uiOpen: false, owner: name
        };
    }

    return S[name];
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

function refreshPlayers(c)
{
    PL = {};

    var list = toArr(c.getServer().getEntities("@a"));

    for (var i = 0; i < list.length; i++) PL[list[i].getName()] = list[i];
}

function ensureLoop(c)
{
    if (!looping)
    {
        looping = true;
        c.scheduleScript("tick", TICK);
    }
}

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function unit(v)
{
    var len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);

    if (len < 0.001) return null;

    return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function eyePos(s)
{
    var p = s.getPosition();

    return { x: p.x, y: p.y + (s.isSneaking() ? 1.27 : 1.62), z: p.z };
}

function solid(w, x, y, z)
{
    var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    return w.getBlock(X, Y, Z).hasCollision(w, X, Y, Z);
}

function normId(id)
{
    var t = String(id);

    return t.indexOf(":") < 0 ? "minecraft:" + t : t;
}

function title(e, text, sub, color)
{
    e.executeCommand("title @s times 6 30 10");
    e.executeCommand('title @s subtitle {"text":"' + sub + '","color":"gray","italic":true}');
    e.executeCommand('title @s title {"text":"' + text + '","color":"' + color + '","bold":true}');
}

function bar(e, text, color)
{
    e.executeCommand('title @s actionbar {"text":"' + String(text).replace(/"/g, "'") + '","color":"' + (color || "aqua") + '"}');
}

function pc(ex, x, y, z, col)
{
    ex.executeCommand("particle mobSpell " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)
        + " " + col[0] + " " + col[1] + " " + col[2] + " 1 0");
}

function pp(ex, name, x, y, z, vx, vy, vz, speed, count)
{
    ex.executeCommand("particle " + name + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)
        + " " + vx + " " + vy + " " + vz + " " + speed + " " + count);
}

function ps(ex, sound, x, y, z, vol, pitch)
{
    ex.executeCommand("playsound minecraft:" + sound + " hostile @a[x=" + Math.floor(x) + ",y=" + Math.floor(y) + ",z=" + Math.floor(z)
        + ",r=48] " + x.toFixed(1) + " " + y.toFixed(1) + " " + z.toFixed(1) + " " + vol + " " + pitch);
}

function psSelf(e, sound, vol, pitch)
{
    e.executeCommand("playsound minecraft:" + sound + " hostile @s ~ ~ ~ " + vol + " " + pitch);
}

function ring(ex, x, y, z, r, n, col, rot)
{
    for (var i = 0; i < n; i++)
    {
        var a = rot + i * 6.2832 / n;

        pc(ex, x + Math.cos(a) * r, y, z + Math.sin(a) * r, col);
    }
}

function burst(ex, x, y, z, speed, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i / n * 6.2832;

        pp(ex, "fireworksSpark", x, y, z, Math.cos(a), 0.1, Math.sin(a), speed * 0.3, 0);
        pc(ex, x + Math.cos(a) * 0.6, y + 0.3, z + Math.sin(a) * 0.6, i % 2 === 0 ? C_CYAN : C_MAG);
    }
}

// bağlantı ışını: kullanıcıdan hedefe veri akışı
function beam(ex, a, b, t, col)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (d > 48 || d < 0.5) return;

    var n = clamp(Math.round(d), 4, 18);

    for (var i = 1; i <= n; i++)
    {
        var f = ((i + (t % 6) / 6) / (n + 1)) % 1;

        pc(ex, a.x + dx * f, a.y + dy * f, a.z + dz * f, i % 3 === 0 ? C_WHITE : col);
    }
}

function bearing(dx, dz) { return (Math.atan2(dx, -dz) * 57.2958 + 360) % 360; }

var DIRS = ["K", "KD", "D", "GD", "G", "GB", "B", "KB"];

function dir8(deg) { return DIRS[Math.round(deg / 45) % 8]; }

function spend(st, n)
{
    if (!st.opts.energy) return true;
    if (st.energy < n) return false;

    st.energy -= n;

    return true;
}

function noEnergy(n, st) { return "Yetersiz sistem gücü: " + Math.ceil(n) + " gerekli, " + Math.floor(st.energy) + " mevcut."; }

function allowedEntity(s, st, e)
{
    var n = e.getName();
    var pl = e.isPlayer();

    if (n === s.getName() || st.allies[n]) return false;
    if (pl && !st.opts.players) return false;
    if (!pl && !st.opts.mobs) return false;
    if (e.getMaxHp() > BOSS_HP || e.getMaxHp() <= 0) return false;

    return true;
}

// ---------------------------------------------------------------------
//  CİHAZ TANIMA
// ---------------------------------------------------------------------
function devKey(id)
{
    var t = String(id).toLowerCase();

    if (t.indexOf("piston_head") >= 0 || t.indexOf("piston_extension") >= 0) return null;

    for (var k in DEVICE_NAMES)
    {
        if (t.indexOf(k) >= 0) return k;
    }

    return null;
}

function isRobotEntity(e)
{
    var id = String(e.getEntityId()).toLowerCase();

    for (var i = 0; i < ROBOT_TYPES.length; i++) if (id.indexOf(ROBOT_TYPES[i]) >= 0) return true;

    return false;
}

// ---------------------------------------------------------------------
//  TARAMA
// ---------------------------------------------------------------------
function collectRobots(c, p, R, owner)
{
    var out = [];
    var seen = {};
    var base = "@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z) + ",r=" + R;
    var sels = [];
    var i;

    for (i = 0; i < ROBOT_TYPES.length; i++) sels.push(base + ",type=" + ROBOT_TYPES[i] + "]");
    for (i = 0; i < ROBOT_TAGS.length; i++) sels.push(base + ",tag=" + ROBOT_TAGS[i] + "]");

    for (var s = 0; s < sels.length; s++)
    {
        var list = toArr(c.getServer().getEntities(sels[s]));

        for (var k = 0; k < list.length; k++)
        {
            var e = list[k];
            var key = String(e.getUniqueId());

            if (seen[key] || e.isPlayer() || e.getHp() <= 0) continue;

            seen[key] = true;
            out.push(e);
        }
    }

    return out;
}

function doScan(c, s, st)
{
    var R = clamp(st.scr, 4, SCAN_MAX);
    var cost = 5 + R;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var w = s.getWorld();
    var p = s.getPosition();
    var bx = Math.floor(p.x), by = Math.floor(p.y), bz = Math.floor(p.z);
    var found = [];

    for (var dx = -R; dx <= R; dx++)
    {
        for (var dy = -R; dy <= R; dy++)
        {
            for (var dz = -R; dz <= R; dz++)
            {
                var d2 = dx * dx + dy * dy + dz * dz;

                if (d2 > R * R) continue;

                var b = w.getBlock(bx + dx, by + dy, bz + dz);

                if (b.isAir()) continue;

                var id = normId(b.getBlockId());
                var key = devKey(id);

                if (key === null) continue;
                if (key === "iron_door" && (b.getMeta() & 8) !== 0) continue;

                found.push({ kind: "device", x: bx + dx, y: by + dy, z: bz + dz, key: key, d: Math.sqrt(d2), bear: bearing(dx, dz) });
            }
        }
    }

    var robots = collectRobots(c, p, R, s.getName());

    for (var i = 0; i < robots.length; i++)
    {
        var e = robots[i];
        var ep = e.getPosition();
        var ddx = ep.x - p.x, ddz = ep.z - p.z;

        found.push({ kind: "robot", e: e, uid: String(e.getUniqueId()), name: e.getName(), d: Math.sqrt(ddx * ddx + (ep.y - p.y) * (ep.y - p.y) + ddz * ddz), bear: bearing(ddx, ddz) });
    }

    found.sort(function (a, b) { return a.d - b.d; });
    found = found.slice(0, 30);

    st.found = found;
    st.selFound = -1;

    var nd = 0, nr = 0;

    for (var f = 0; f < found.length; f++) { if (found[f].kind === "device") nd++; else nr++; }

    // sonar halkası
    ring(s, p.x, p.y + 0.2, p.z, 1.2, 14, C_CYAN, 0);
    ring(s, p.x, p.y + 0.2, p.z, 2.4, 22, C_BLUE, 0.3);
    ps(s, "block.note.bit", p.x, p.y, p.z, 0.8, 1.8);
    ps(s, "block.note.bit", p.x, p.y, p.z, 0.8, 1.2);

    return "Tarama tamamlandı: " + nd + " cihaz, " + nr + " robot (" + R + " blok).";
}

function foundLabel(f, i)
{
    if (f.kind === "device") return "[" + (DEVICE_NAMES[f.key] || f.key) + "] " + Math.round(f.d) + "m " + dir8(f.bear);

    return "[Robot] " + f.name.substring(0, 12) + " " + Math.round(f.d) + "m " + dir8(f.bear);
}

// ---------------------------------------------------------------------
//  HACK (erişim kırma)
// ---------------------------------------------------------------------
function hackDuration(st, kind)
{
    return Math.round(HACK_BASE[kind] * SKILL_FACTOR[st.opts.skill - 1]);
}

function doHack(c, s, st)
{
    if (st.hack) return "Başka bir erişim sürüyor. Önce iptal et.";

    var f = st.found[st.selFound];

    if (!f) return "Listeden bir sistem seç.";

    if (f.kind === "device")
    {
        for (var i = 0; i < st.nodes.length; i++)
        {
            var n = st.nodes[i];

            if (n.x === f.x && n.y === f.y && n.z === f.z) return "Bu sistem zaten ağda.";
        }

        if (st.nodes.length >= MAX_NODES) return "Ağ sınırı: " + MAX_NODES + " sistem.";
    }
    else
    {
        for (var k = 0; k < st.robots.length; k++) if (st.robots[k].uid === f.uid) return "Bu robot zaten ağda.";

        if (st.robots.length >= MAX_ROBOTS) return "Robot sınırı: " + MAX_ROBOTS + ".";
    }

    if (!spend(st, 10)) return noEnergy(10, st);

    st.hack = { item: f, t: 0, dur: hackDuration(st, f.kind) };

    return "Erişim kırılıyor: " + foundLabel(f, 0) + " (" + Math.round(st.hack.dur / 20 * 10) / 10 + " sn)";
}

// bakılan cihazı doğrudan hedef al
function doHackLook(c, s, st)
{
    var eye = eyePos(s);
    var look = unit(s.getLook());

    if (look === null) return "Yön alınamadı.";

    var w = s.getWorld();

    for (var d = 0.6; d <= RANGE; d += 0.25)
    {
        var x = Math.floor(eye.x + look.x * d), y = Math.floor(eye.y + look.y * d), z = Math.floor(eye.z + look.z * d);

        if (solid(w, x, y, z))
        {
            var b = w.getBlock(x, y, z);
            var key = devKey(normId(b.getBlockId()));

            if (key === null) return "Baktığın blok bir cihaz değil.";

            var cx = x, cy = y;

            if (key === "iron_door" && (b.getMeta() & 8) !== 0) cy = y - 1;

            var p = s.getPosition();

            st.found = [{ kind: "device", x: cx, y: cy, z: z, key: key, d: d, bear: bearing(x - p.x, z - p.z) }];
            st.selFound = 0;

            return doHack(c, s, st);
        }
    }

    return "Baktığın yönde cihaz yok.";
}

function doHackCancel(st)
{
    if (!st.hack) return "Aktif erişim yok.";

    st.hack = null;

    return "Erişim iptal edildi.";
}

function hackStep(c, owner, st, me)
{
    var h = st.hack;
    var f = h.item;

    h.t++;

    var target = f.kind === "device" ? { x: f.x + 0.5, y: f.y + 0.5, z: f.z + 0.5 } : null;

    if (f.kind === "robot")
    {
        if (f.e.getHp() <= 0) { st.hack = null; st.note = "Hedef robot artık yok."; return; }

        var rp = f.e.getPosition();

        target = { x: rp.x, y: rp.y + 1.0, z: rp.z };
    }

    var eye = eyePos(me);

    if (h.t % 2 === 0)
    {
        beam(me, { x: eye.x, y: eye.y - 0.3, z: eye.z }, target, h.t, C_CYAN);

        // hedef etrafında dönen veri halkaları
        var a = h.t * 0.3;

        pc(me, target.x + Math.cos(a) * 0.8, target.y + (h.t % 10) * 0.08, target.z + Math.sin(a) * 0.8, C_MAG);
        pc(me, target.x - Math.cos(a) * 0.8, target.y + (h.t % 10) * 0.08, target.z - Math.sin(a) * 0.8, C_CYAN);
    }

    if (h.t % 8 === 0) ps(me, "block.note.bit", target.x, target.y, target.z, 0.5, 0.6 + h.t / h.dur * 1.4);

    if (h.t < h.dur) return;

    // tamamlandı
    st.hack = null;

    if (f.kind === "device")
    {
        var w = me.getWorld();
        var key = devKey(normId(w.getBlock(f.x, f.y, f.z).getBlockId()));

        if (key === null) { st.note = "Erişim başarısız: cihaz artık yok."; return; }

        var node = { id: ++nid, name: (DEVICE_NAMES[key] || key) + " #" + nid, key: key, x: f.x, y: f.y, z: f.z, dim: me.getDimension(), state: false, pcell: null, task: null };

        st.nodes.push(node);
        st.note = "ERİŞİM SAĞLANDI: " + node.name + " ağa eklendi.";
    }
    else
    {
        var e = f.e;

        // başkasının robotunu ele geçir
        for (var o in S) if (o !== owner) releaseRobotFrom(S[o], f.uid);

        e.executeCommand("tag @s add tech_hacked");

        st.robots.push({ e: e, uid: f.uid, name: f.name, mode: "follow", turbo: false, ai: e.isAIEnabled(), n: ++nid });
        st.note = "ERİŞİM SAĞLANDI: " + f.name + " robot ağına katıldı.";
    }

    burst(me, target.x, target.y, target.z, 1.0, 18);
    ps(me, "block.note.chime", target.x, target.y, target.z, 0.8, 1.9);
    title(me, "ERİŞİM SAĞLANDI", f.kind === "device" ? "Sistem kontrolün altında." : "Robot kontrolün altında.", "aqua");

    // listeleri yenile
    if (st.uiOpen && (st.page === "sistem" || st.page === "robot" || st.page === "tara")) openPage(c, me, st);
}

function releaseRobotFrom(st, uid)
{
    for (var i = st.robots.length - 1; i >= 0; i--)
    {
        if (st.robots[i].uid === uid) st.robots.splice(i, 1);
    }
}

// ---------------------------------------------------------------------
//  CİHAZ GÜCÜ (kırmızıtaş bloğu yöntemi)
// ---------------------------------------------------------------------
function cellsOf(node)
{
    var c = [{ x: node.x, y: node.y, z: node.z }];

    if (node.key === "iron_door") c.push({ x: node.x, y: node.y + 1, z: node.z });

    return c;
}

var NEIGH = [[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, -1, 0]];

function nearForbidden(w, x, y, z)
{
    for (var i = 0; i < NEIGH.length; i++)
    {
        var id = String(w.getBlock(x + NEIGH[i][0], y + NEIGH[i][1], z + NEIGH[i][2]).getBlockId()).toLowerCase();

        for (var k = 0; k < FORBIDDEN_NEAR.length; k++) if (id.indexOf(FORBIDDEN_NEAR[k]) >= 0) return true;
    }

    return false;
}

function findPowerCell(w, node)
{
    var cells = cellsOf(node);

    for (var c = 0; c < cells.length; c++)
    {
        for (var n = 0; n < NEIGH.length; n++)
        {
            var x = cells[c].x + NEIGH[n][0], y = cells[c].y + NEIGH[n][1], z = cells[c].z + NEIGH[n][2];

            if (!w.getBlock(x, y, z).isAir()) continue;
            if (nearForbidden(w, x, y, z)) continue;

            return { x: x, y: y, z: z };
        }
    }

    return null;
}

function nodeOnline(w, node)
{
    return devKey(normId(w.getBlock(node.x, node.y, node.z).getBlockId())) !== null;
}

function setPower(ex, node, on)
{
    var w = ex.getWorld();

    if (on)
    {
        if (node.pcell) { node.state = true; return true; }

        var cell = findPowerCell(w, node);

        if (cell === null) return false;

        ex.executeCommand("setblock " + cell.x + " " + cell.y + " " + cell.z + " minecraft:redstone_block");
        node.pcell = cell;
        node.state = true;
    }
    else
    {
        if (node.pcell)
        {
            var pc0 = node.pcell;

            if (normId(w.getBlock(pc0.x, pc0.y, pc0.z).getBlockId()) === "minecraft:redstone_block")
            {
                ex.executeCommand("setblock " + pc0.x + " " + pc0.y + " " + pc0.z + " minecraft:air");
            }

            node.pcell = null;
        }

        node.state = false;
    }

    return true;
}

function nodeFx(ex, node, col)
{
    var x = node.x + 0.5, y = node.y + 0.6, z = node.z + 0.5;

    for (var i = 0; i < 6; i++) pc(ex, x + (Math.random() - 0.5) * 1.2, y + Math.random() * 1.2, z + (Math.random() - 0.5) * 1.2, i % 2 === 0 ? col : C_WHITE);

    pp(ex, "fireworksSpark", x, y + 0.3, z, 0.2, 0.2, 0.2, 0.05, 4);
}

function selNode(st)
{
    return st.nodes[st.selNode];
}

function nodeReady(c, s, st, node)
{
    if (!node) return "Listeden bir sistem seç.";
    if (node.dim !== s.getDimension()) return "Sistem farklı bir boyutta.";
    if (!nodeOnline(s.getWorld(), node)) return node.name + " çevrimdışı (yüklü olmayan alan veya yok edildi).";

    return "";
}

function doToggle(c, s, st)
{
    var node = selNode(st);
    var err = nodeReady(c, s, st, node);

    if (err !== "") return err;
    if (!spend(st, 2)) return noEnergy(2, st);

    node.task = null;

    var on = !node.state;

    if (!setPower(s, node, on)) return "Güç verilemedi: cihazın çevresinde boş yer yok.";

    nodeFx(s, node, on ? C_CYAN : C_MAG);
    ps(s, "block.note.bit", node.x, node.y, node.z, 0.6, on ? 1.8 : 0.7);

    return node.name + ": " + (on ? "AÇIK" : "KAPALI");
}

function doPulse(c, s, st)
{
    var node = selNode(st);
    var err = nodeReady(c, s, st, node);

    if (err !== "") return err;
    if (!spend(st, 3)) return noEnergy(3, st);

    if (!setPower(s, node, true)) return "Güç verilemedi: cihazın çevresinde boş yer yok.";

    node.task = { kind: "pulse", off: gt + 20 };

    nodeFx(s, node, C_CYAN);
    ps(s, "block.note.bit", node.x, node.y, node.z, 0.6, 1.5);

    return node.name + ": 1 saniyelik darbe.";
}

function doOverload(c, s, st)
{
    var node = selNode(st);
    var err = nodeReady(c, s, st, node);

    if (err !== "") return err;
    if (!spend(st, 10)) return noEnergy(10, st);

    node.task = { kind: "flick", until: gt + 100, next: gt };

    ps(s, "entity.generic.explode", node.x, node.y, node.z, 0.3, 2.0);

    return node.name + ": aşırı yükleme (5 sn).";
}

function doRemoveNode(c, s, st)
{
    var node = selNode(st);

    if (!node) return "Listeden bir sistem seç.";

    setPower(s, node, false);
    st.nodes.splice(st.selNode, 1);
    st.selNode = -1;

    return node.name + " ağdan çıkarıldı.";
}

function doAllOff(c, s, st)
{
    var n = 0;

    for (var i = 0; i < st.nodes.length; i++)
    {
        var node = st.nodes[i];

        node.task = null;

        if (node.state && node.dim === s.getDimension()) { setPower(s, node, false); n++; }
    }

    return n > 0 ? n + " sistem kapatıldı." : "Açık sistem yok.";
}

function nodeStep(me, st)
{
    for (var i = 0; i < st.nodes.length; i++)
    {
        var node = st.nodes[i];

        if (!node.task || node.dim !== me.getDimension()) continue;

        if (node.task.kind === "pulse")
        {
            if (gt >= node.task.off) { setPower(me, node, false); node.task = null; nodeFx(me, node, C_MAG); }
        }
        else if (node.task.kind === "flick")
        {
            if (gt >= node.task.until)
            {
                setPower(me, node, false);
                node.task = null;
            }
            else if (gt >= node.task.next)
            {
                setPower(me, node, !node.state);
                node.task.next = gt + 4;
                nodeFx(me, node, node.state ? C_CYAN : C_MAG);
            }
        }
    }
}

// ---------------------------------------------------------------------
//  ROBOT AĞI
// ---------------------------------------------------------------------
function robotTargets(st)
{
    if (st.allBots || st.selRobot < 0) return st.robots.slice();

    return st.robots[st.selRobot] ? [st.robots[st.selRobot]] : [];
}

function setRobotMode(c, s, st, mode, label)
{
    var list = robotTargets(st);

    if (list.length === 0) return "Robot ağı boş. Önce bir robotu ele geçir.";
    if (!spend(st, 2)) return noEnergy(2, st);

    for (var i = 0; i < list.length; i++)
    {
        var r = list[i];

        r.mode = mode;

        if (mode === "off") { r.e.setAIEnabled(false); r.e.clearEntityPatrols(); }
        else if (mode === "follow" || mode === "attack" || mode === "hold") r.e.setAIEnabled(true);
    }

    return label + " (" + list.length + " robot)";
}

function doTurbo(c, s, st)
{
    var list = robotTargets(st);

    if (list.length === 0) return "Robot ağı boş.";
    if (!spend(st, 5)) return noEnergy(5, st);

    var on = !list[0].turbo;

    for (var i = 0; i < list.length; i++) list[i].turbo = on;

    return "Hızlandırma " + (on ? "açık" : "kapalı") + " (" + list.length + " robot).";
}

function doRestart(c, s, st)
{
    var list = robotTargets(st);

    if (list.length === 0) return "Robot ağı boş.";
    if (!spend(st, 3)) return noEnergy(3, st);

    for (var i = 0; i < list.length; i++)
    {
        list[i].mode = "follow";
        list[i].e.setAIEnabled(true);
        pp(s, "fireworksSpark", list[i].e.getPosition().x, list[i].e.getPosition().y + 1, list[i].e.getPosition().z, 0.3, 0.3, 0.3, 0.1, 8);
    }

    return list.length + " robot yeniden başlatıldı.";
}

function releaseRobot(r)
{
    r.e.executeCommand("tag @s remove tech_hacked");
    r.e.setAIEnabled(true);
    r.e.clearEntityPatrols();
}

function doReleaseRobots(c, s, st)
{
    var list = robotTargets(st);

    if (list.length === 0) return "Serbest bırakılacak robot yok.";

    for (var i = 0; i < list.length; i++)
    {
        releaseRobot(list[i]);
        st.robots.splice(st.robots.indexOf(list[i]), 1);
    }

    st.selRobot = -1;

    return list.length + " robot serbest bırakıldı.";
}

function robotStep(c, owner, st, me)
{
    if (st.robots.length === 0) return;

    var mp = me.getPosition();
    var enemies = [];

    for (var n in PL)
    {
        if (n !== owner && !st.allies[n] && st.opts.players) enemies.push(PL[n]);
    }

    var yaw = me.getYaw() * 0.017453;
    var fwx = -Math.sin(yaw), fwz = Math.cos(yaw);
    var rtx = Math.cos(yaw), rtz = Math.sin(yaw);

    for (var i = st.robots.length - 1; i >= 0; i--)
    {
        var r = st.robots[i];

        if (r.e.getHp() <= 0) { st.robots.splice(i, 1); continue; }
        if (r.mode === "off") continue;

        var sp = r.e.getPosition();

        // gözler: cyan sensör ışığı
        if (gt % 12 === 0) pc(r.e, sp.x, sp.y + 1.6, sp.z, r.turbo ? C_MAG : C_CYAN);

        if (r.turbo && gt % 24 === 0)
        {
            r.e.executeCommand("effect @s speed 2 2 true");
            r.e.executeCommand("effect @s strength 2 1 true");
        }

        var aggro = r.mode === "hold" ? AGGRO_HOLD : (r.mode === "attack" ? AGGRO_ATTACK : AGGRO_FOLLOW);
        var tgt = null;
        var bd = aggro * aggro;

        for (var e = 0; e < enemies.length; e++)
        {
            if (enemies[e].getDimension() !== r.e.getDimension()) continue;

            var ep = enemies[e].getPosition();
            var dd = (ep.x - sp.x) * (ep.x - sp.x) + (ep.y - sp.y) * (ep.y - sp.y) + (ep.z - sp.z) * (ep.z - sp.z);

            if (dd < bd) { bd = dd; tgt = enemies[e]; }
        }

        if (tgt !== null) { r.e.setTarget(tgt); continue; }

        var cur = r.e.getTarget();

        if (cur !== null && cur !== undefined && (cur.getName() === owner || st.allies[cur.getName()]))
        {
            try { r.e.setTarget(null); } catch (err) { }
        }

        if (r.mode === "follow" && me.getDimension() === r.e.getDimension())
        {
            var row = Math.floor(i / 5);
            var col = (i % 5) - 2;
            var tx = mp.x - fwx * (2.5 + row * 1.8) + rtx * col * 1.6;
            var tz = mp.z - fwz * (2.5 + row * 1.8) + rtz * col * 1.6;
            var dx = tx - sp.x, dz = tz - sp.z;

            if (dx * dx + dz * dz > 9)
            {
                r.e.clearEntityPatrols();
                r.e.addEntityPatrol(tx, mp.y, tz, 1.15, false, "tp @s ~ ~ ~");
            }
        }
    }
}

function modeName(m)
{
    return m === "attack" ? "SALDIR" : (m === "hold" ? "BEKLE" : (m === "off" ? "KAPALI" : "TAKİP"));
}

// ---------------------------------------------------------------------
//  SİBER SAVAŞ
// ---------------------------------------------------------------------
function rayEntity(c, s, st)
{
    var eye = eyePos(s);
    var look = unit(s.getLook());

    if (look === null) return null;

    var list = toArr(c.getServer().getEntities("@e[x=" + Math.floor(eye.x) + ",y=" + Math.floor(eye.y) + ",z=" + Math.floor(eye.z)
        + ",r=" + RANGE + "]"));
    var best = null, bestD = 9999;

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (!allowedEntity(s, st, e)) continue;

        var p = e.getPosition();
        var vx = p.x - eye.x, vy = (p.y + 0.9) - eye.y, vz = p.z - eye.z;
        var proj = vx * look.x + vy * look.y + vz * look.z;

        if (proj < 0.5 || proj > RANGE) continue;

        var ax = vx - look.x * proj, ay = vy - look.y * proj, az = vz - look.z * proj;

        if (Math.sqrt(ax * ax + ay * ay + az * az) < 1.1 && proj < bestD) { bestD = proj; best = e; }
    }

    return best;
}

function refreshTargets(c, s, st)
{
    var p = s.getPosition();
    var list = toArr(c.getServer().getEntities("@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z)
        + ",r=" + TARGET_RANGE + "]"));
    var out = [];

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (!allowedEntity(s, st, e)) continue;

        var ep = e.getPosition();
        var d = Math.sqrt((ep.x - p.x) * (ep.x - p.x) + (ep.y - p.y) * (ep.y - p.y) + (ep.z - p.z) * (ep.z - p.z));

        out.push({ e: e, name: e.getName(), d: d, player: e.isPlayer() });
    }

    out.sort(function (a, b) { return (b.player ? 1 : 0) - (a.player ? 1 : 0) || a.d - b.d; });

    st.targets = out.slice(0, 8);
}

function getTarget(c, s, st)
{
    if (st.sel)
    {
        var e = st.sel.player ? PL[st.sel.name] : st.sel.e;

        if (e !== undefined && e !== null && (st.sel.player || e.getHp() > 0)) return e;
    }

    return rayEntity(c, s, st);
}

function doGlitch(c, s, st)
{
    var e = getTarget(c, s, st);

    if (e === null) return "Hedef yok. Listeden seç ya da hedefe bakarak paneli aç.";
    if (!spend(st, 15)) return noEnergy(15, st);

    var dur = st.emd * 20;

    glitches.push({ kind: "glitch", owner: s.getName(), name: e.getName(), player: e.isPlayer(), e: e, until: gt + dur, t: 0 });

    e.executeCommand("effect @s nausea " + (st.emd + 1) + " 0 true");

    if (e.isPlayer())
    {
        e.send("\u00a73[SİSTEM] \u00a7cCihazına yetkisiz erişim algılandı.");
        title(e, "ELEKTRONİK PARAZİT", "Sistemlerin bozuluyor...", "aqua");
    }

    var p = e.getPosition();

    burst(e, p.x, p.y + 1.0, p.z, 0.9, 14);

    return "Elektronik parazit: " + e.getName() + " (" + st.emd + " sn).";
}

function doAlarm(c, s, st)
{
    var e = getTarget(c, s, st);

    if (e === null) return "Hedef yok. Listeden seç ya da hedefe bakarak paneli aç.";
    if (!spend(st, 8)) return noEnergy(8, st);

    glitches.push({ kind: "alarm", owner: s.getName(), name: e.getName(), player: e.isPlayer(), e: e, until: gt + 100, t: 0 });

    if (e.isPlayer()) title(e, "GÜVENLİK İHLALİ", "Cihazın tehlikede. Bağlantı izleniyor.", "red");

    return "Sahte alarm gönderildi: " + e.getName();
}

function doEmp(c, s, st)
{
    var R = clamp(st.emr, 3, 14);
    var cost = 30 + R;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var p = s.getPosition();
    var offNodes = 0, lockedBots = 0, hitPlayers = 0;

    // ağdaki sistemler kapanır
    for (var i = 0; i < st.nodes.length; i++)
    {
        var node = st.nodes[i];
        var dx = node.x - p.x, dy = node.y - p.y, dz = node.z - p.z;

        if (node.dim === s.getDimension() && dx * dx + dy * dy + dz * dz <= R * R && node.state)
        {
            node.task = null;
            setPower(s, node, false);
            offNodes++;
        }
    }

    // başkasına ait robotlar geçici olarak kapanır
    var mine = {};

    for (var m = 0; m < st.robots.length; m++) mine[st.robots[m].uid] = true;

    var robots = collectRobots(c, p, R, s.getName());

    for (var r = 0; r < robots.length; r++)
    {
        var e = robots[r];
        var uid = String(e.getUniqueId());

        if (mine[uid]) continue;

        empLocks.push({ e: e, until: gt + st.emd * 20, ai: e.isAIEnabled() });
        e.setAIEnabled(false);
        lockedBots++;
    }

    // oyuncular
    var players = toArr(c.getServer().getEntities("@a[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z) + ",r=" + R + "]"));

    for (var k = 0; k < players.length; k++)
    {
        var pl = players[k];
        var n = pl.getName();

        if (n === s.getName() || st.allies[n] || !st.opts.players) continue;

        pl.executeCommand("effect @s slowness 3 1 true");
        pl.executeCommand("effect @s mining_fatigue 4 1 true");
        pl.executeCommand('title @s actionbar {"text":"ELEKTROMANYETİK DARBE: sistemler devre dışı!","color":"aqua","bold":true}');
        hitPlayers++;
    }

    for (var q = 1; q <= 4; q++) ring(s, p.x, p.y + 0.15, p.z, q * R / 4, 10 + q * 5, q % 2 === 0 ? C_MAG : C_CYAN, q);

    ps(s, "entity.lightning.thunder", p.x, p.y, p.z, 0.8, 1.8);
    ps(s, "block.beacon.deactivate", p.x, p.y, p.z, 1.2, 1.0);

    return "Sistem çöküşü: " + offNodes + " sistem, " + lockedBots + " robot, " + hitPlayers + " kişi etkilendi.";
}

function glitchStep(c)
{
    for (var i = glitches.length - 1; i >= 0; i--)
    {
        var g = glitches[i];
        var e = g.player ? PL[g.name] : g.e;

        if (e === undefined || e === null || gt > g.until) { glitches.splice(i, 1); continue; }

        g.t++;

        var p = e.getPosition();

        if (g.kind === "glitch")
        {
            if (g.t % 4 === 0)
            {
                for (var k = 0; k < 4; k++) pc(e, p.x + (Math.random() - 0.5) * 1.6, p.y + Math.random() * 2, p.z + (Math.random() - 0.5) * 1.6, Math.random() < 0.5 ? C_CYAN : C_MAG);

                psSelf(e, "block.note.bit", 0.6, 0.5 + Math.random() * 1.5);
            }

            if (g.t % 10 === 0 && Math.random() < 0.5) e.executeCommand("effect @s blindness 1 0 true");

            if (g.t % 14 === 0 && g.player) bar(e, GLITCH_TEXT[Math.floor(Math.random() * GLITCH_TEXT.length)], Math.random() < 0.5 ? "aqua" : "light_purple");
        }
        else if (g.kind === "alarm")
        {
            if (g.t % 10 === 0)
            {
                psSelf(e, "block.note.bass", 1.0, (g.t / 10) % 2 === 0 ? 1.4 : 0.6);

                if (g.player) bar(e, (g.t / 10) % 2 === 0 ? "!! GÜVENLİK İHLALİ !!" : "!! BAĞLANTI İZLENİYOR !!", "red");
            }
        }
    }

    for (var j = empLocks.length - 1; j >= 0; j--)
    {
        if (gt >= empLocks[j].until)
        {
            empLocks[j].e.setAIEnabled(empLocks[j].ai);
            empLocks.splice(j, 1);
        }
    }
}

// ---------------------------------------------------------------------
//  ACİL DURUM / DOST
// ---------------------------------------------------------------------
function doPanic(c, s, st)
{
    var n = 0;
    var i;

    for (i = 0; i < st.nodes.length; i++)
    {
        if (st.nodes[i].dim === s.getDimension()) { st.nodes[i].task = null; setPower(s, st.nodes[i], false); n++; }
    }

    var tagged = toArr(c.getServer().getEntities("@e[tag=tech_hacked]"));

    for (i = 0; i < tagged.length; i++)
    {
        tagged[i].setAIEnabled(true);
        tagged[i].clearEntityPatrols();
        tagged[i].executeCommand("tag @s remove tech_hacked");
        n++;
    }

    for (i = 0; i < empLocks.length; i++) empLocks[i].e.setAIEnabled(empLocks[i].ai);

    empLocks = [];
    glitches = [];
    st.robots = [];
    st.hack = null;

    return "Acil serbest bırakma: " + n + " sistem/robot sıfırlandı.";
}

function doAlly(c, s, st, name)
{
    if (name === null || name === undefined || String(name) === "") return "Bir oyuncu adı yaz.";

    refreshPlayers(c);

    var t = String(name).toLowerCase();
    var found = null;

    for (var n in PL) if (n.toLowerCase().indexOf(t) === 0) { found = n; break; }

    if (found === null) return "Oyuncu bulunamadı.";
    if (found === s.getName()) return "Zaten komutansın.";

    if (st.allies[found]) { delete st.allies[found]; return found + " artık dost değil."; }

    st.allies[found] = true;

    return found + " dost olarak işaretlendi.";
}

// ---------------------------------------------------------------------
//  ARAYÜZ
// ---------------------------------------------------------------------
var PW = 340, PH = 244;

function argb(a, r, g, b) { return ((a & 255) << 24) | ((r & 255) << 16) | ((g & 255) << 8) | (b & 255); }

var K_BORDER = argb(255, 30, 190, 225);
var K_MAG = argb(255, 255, 60, 200);
var K_CYAN = argb(255, 90, 235, 255);
var K_DIM = argb(255, 110, 150, 165);

var TABS = [
    { id: "tara", name: "Tarama", key: 2 },
    { id: "sistem", name: "Sistemler", key: 3 },
    { id: "robot", name: "Robotlar", key: 4 },
    { id: "siber", name: "Siber", key: 5 },
    { id: "ayar", name: "Ayarlar", key: 6 }
];

function pos(comp, x, y, w, h)
{
    comp.rx(0.5, x - PW / 2).ry(0.5, y - PH / 2).wh(w, h);

    return comp;
}

function onoff(v) { return v ? "AÇIK" : "KAPALI"; }

function mkBtn(ui, label, id, x, y, w, h, color, tip)
{
    var b = ui.button(label).id(id);

    pos(b, x, y, w, h);
    b.background(color);

    if (tip) b.tooltip(tip);

    return b;
}

function mkLabel(ui, text, id, x, y, w, h, color)
{
    var l = ui.label(text).id(id);

    pos(l, x, y, w, h);
    l.color(color === undefined ? 0xa8f4ff : color);
    l.labelAnchor(0, 0.5);

    return l;
}

// başlıktaki düğüm simgesi: merkezde çip, çevresinde bağlantı uçları
function drawNode(g, cx, cy)
{
    g.shadow(cx - 11, cy - 11, 22, 22, argb(170, 20, 220, 255), argb(0, 20, 220, 255), 10);

    g.rect(cx - 5, cy - 5, 11, 11, argb(255, 10, 60, 80));
    g.rect(cx - 4, cy - 4, 9, 9, argb(255, 40, 220, 255));
    g.rect(cx - 2, cy - 2, 5, 5, argb(255, 6, 40, 56));

    for (var i = -3; i <= 3; i += 3)
    {
        g.rect(cx + i, cy - 8, 1, 3, argb(255, 255, 60, 200));
        g.rect(cx + i, cy + 6, 1, 3, argb(255, 255, 60, 200));
        g.rect(cx - 8, cy + i, 3, 1, argb(255, 255, 60, 200));
        g.rect(cx + 6, cy + i, 3, 1, argb(255, 255, 60, 200));
    }
}

function drawFrame(ui)
{
    var g = ui.graphics();

    pos(g, 0, 0, PW, PH);

    g.shadow(0, 0, PW, PH, argb(170, 0, 0, 0), argb(0, 0, 0, 0), 14);
    g.gradient(0, 0, PW, PH, argb(248, 4, 12, 22), argb(248, 8, 26, 42));

    // tarama çizgileri
    for (var y = 31; y < PH - 2; y += 4) g.rect(1, y, PW - 2, 1, argb(14, 0, 255, 255));

    g.rect(0, 0, PW, 1, K_BORDER);
    g.rect(0, PH - 1, PW, 1, K_BORDER);
    g.rect(0, 0, 1, PH, K_BORDER);
    g.rect(PW - 1, 0, 1, PH, K_BORDER);

    // köşe vurguları
    g.rect(0, 0, 12, 2, K_MAG); g.rect(0, 0, 2, 12, K_MAG);
    g.rect(PW - 12, 0, 12, 2, K_MAG); g.rect(PW - 2, 0, 2, 12, K_MAG);
    g.rect(0, PH - 2, 12, 2, K_MAG); g.rect(0, PH - 12, 2, 12, K_MAG);
    g.rect(PW - 12, PH - 2, 12, 2, K_MAG); g.rect(PW - 2, PH - 12, 2, 12, K_MAG);

    g.gradient(1, 1, PW - 2, 28, argb(255, 10, 70, 100), argb(255, 4, 24, 40));
    g.rect(1, 29, PW - 2, 1, argb(255, 30, 160, 200));

    drawNode(g, 18, 15);

    g.text("TEKNOLOJİK HAKİMİYET", 34, 6, K_CYAN);
    g.text("NEURAL LINK  //  ONLINE", 34, 17, K_MAG);

    g.rect(6, 34, 88, 176, argb(100, 0, 0, 0));
    g.rect(6, 214, PW - 12, 16, argb(140, 0, 0, 0));
    g.rect(97, 34, 1, 176, argb(120, 20, 150, 190));

    g.text("1-5 Sekmeler    Enter Ana eylem    R Tara    Esc Kapat", PW / 2, 234, argb(255, 90, 125, 140), 0.5, 0);

    return g;
}

function flagText(st)
{
    var p = [];

    if (st.hack) p.push("HACK");

    for (var i = 0; i < st.nodes.length; i++) if (st.nodes[i].state) { p.push("AÇIK:" + countOn(st)); break; }

    return p.join(" ");
}

function countOn(st)
{
    var n = 0;

    for (var i = 0; i < st.nodes.length; i++) if (st.nodes[i].state) n++;

    return n;
}

function hackText(st)
{
    if (!st.hack) return "Aktif erişim yok.";

    return "Hedef: " + foundLabel(st.hack.item, 0) + "  -  %" + Math.round(st.hack.t / st.hack.dur * 100);
}

function hackWidth(st)
{
    if (!st.hack) return 1;

    return Math.max(1, Math.round(230 * st.hack.t / st.hack.dur));
}

function header(ui, st)
{
    var head = ui.label(" ").id("head");

    pos(head, 0, 0, PW, 30);

    for (var i = 0; i < TABS.length; i++) head.keybind(TABS[i].key, "hk_" + TABS[i].id, TABS[i].name + " sekmesi");

    head.keybind(28, "hk_main", "Ana eylem");
    head.keybind(19, "hk_scan", "Tara");

    var track = ui.label(" ").id("etrack");

    pos(track, 222, 8, 108, 9);
    track.background(argb(190, 0, 0, 0));

    var w = Math.max(1, Math.round(106 * st.energy / MAX_ENERGY));
    var fill = ui.label(" ").id("efill");

    pos(fill, 223, 9, w, 7);
    fill.background(st.energy < 25 ? argb(255, 255, 60, 90) : argb(255, 40, 220, 255));

    mkLabel(ui, st.opts.energy ? "SİSTEM GÜCÜ " + Math.floor(st.energy) + "%" : "GÜÇ SINIRSIZ", "etxt", 222, 18, 108, 10, 0xa8f4ff);
    mkLabel(ui, flagText(st), "flags", 168, 5, 50, 10, 0xff70d8);
    mkLabel(ui, st.hack ? "HACK %" + Math.round(st.hack.t / st.hack.dur * 100) : "", "work", 168, 17, 50, 10, 0x80b8c8);
}

function sideTabs(ui, st)
{
    for (var i = 0; i < TABS.length; i++)
    {
        var active = st.page === TABS[i].id;

        mkBtn(ui, (active ? "> " : "") + TABS[i].name, "tab_" + TABS[i].id, 10, 38 + i * 24, 80, 20, active ? 0x1488aa : 0x0c3a4c,
            TABS[i].name + " sekmesi (" + (i + 1) + ")");
    }
}

function footer(ui, text)
{
    mkLabel(ui, text, "status", 12, 215, 236, 14, 0xa8f4ff);

    // ağ trafiği göstergesi (canlı)
    for (var i = 0; i < 4; i++)
    {
        var b = ui.label(" ").id("nb" + i);

        pos(b, 254, 217 + i * 3, 20 + i * 12, 2);
        b.background(i % 2 === 0 ? argb(220, 40, 220, 255) : argb(220, 255, 60, 200));
    }
}

function listLabels(items, fn)
{
    var out = [];

    for (var i = 0; i < items.length; i++) out.push(fn(items[i], i));

    return out;
}

function pageTara(ui, g, st)
{
    g.text("TARAMA YARIÇAPI", 100, 36, K_CYAN);
    g.text("BULUNAN SİSTEMLER", 100, 68, K_CYAN);
    g.text("ERİŞİM İLERLEMESİ", 100, 168, K_CYAN);

    var scr = ui.trackpad(st.scr).id("scr").limit(4, SCAN_MAX, true);

    pos(scr, 100, 46, 112, 16);
    scr.tooltip("Tarama yarıçapı");

    mkBtn(ui, "AĞI TARA", "t_scan", 218, 46, 114, 16, 0x1488aa, "Cihazları ve robotları arar (R)");

    var labels = listLabels(st.found, foundLabel);

    st.flabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(henüz tarama yapılmadı)"]).id("flist");

    pos(list, 100, 78, 232, 86);
    list.background(argb(120, 0, 0, 0));
    list.tooltip("Ele geçirilecek sistemi seç");

    var track = ui.label(" ").id("htrack");

    pos(track, 100, 178, 232, 8);
    track.background(argb(170, 0, 0, 0));

    var fill = ui.label(" ").id("hfill");

    pos(fill, 101, 179, hackWidth(st), 6);
    fill.background(argb(255, 255, 60, 200));

    mkLabel(ui, hackText(st), "htxt", 100, 190, 232, 12, 0xa8f4ff);

    mkBtn(ui, "ELE GEÇİR", "side_main", 10, 164, 80, 22, 0x14a0c8, "Seçili sistemin erişimini kırar (Enter)");
    mkBtn(ui, "Erişimi İptal Et", "side_sec", 10, 190, 80, 16, 0x6a1a3a);
}

function pageSistem(ui, g, st)
{
    g.text("BAĞLI SİSTEMLER", 100, 36, K_CYAN);

    var labels = listLabels(st.nodes, function (n)
    {
        return n.name + "  " + n.x + "," + n.y + "," + n.z + "  " + (n.task ? (n.task.kind === "flick" ? "YÜKLÜ" : "DARBE") : (n.state ? "AÇIK" : "KAPALI"));
    });

    st.nlabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(ağda sistem yok: Tarama sekmesinden ele geçir)"]).id("nlist");

    pos(list, 100, 46, 232, 100);
    list.background(argb(120, 0, 0, 0));
    list.tooltip("Kontrol edilecek sistemi seç");

    mkBtn(ui, "Aç / Kapat", "n_toggle", 100, 152, 74, 18, 0x14a0c8, "Seçili sistemi açar veya kapatır");
    mkBtn(ui, "Darbe", "n_pulse", 178, 152, 74, 18, 0x1488aa, "1 saniyelik güç darbesi");
    mkBtn(ui, "Aşırı Yükle", "n_overload", 256, 152, 76, 18, 0xa01a6a, "5 saniye boyunca hızla aç-kapat");
    mkBtn(ui, "Baktığımı Bağla", "n_look", 100, 174, 114, 18, 0x0c6a8a, "Baktığın cihazı doğrudan ele geçirmeyi başlat");
    mkBtn(ui, "Bağlantıyı Kes", "n_remove", 218, 174, 114, 18, 0x6a1a3a, "Seçili sistemi ağdan çıkarır");

    mkLabel(ui, "Uzaktan çalışır, yeter ki alan yüklü olsun.", "ninfo", 100, 198, 232, 10, 0x80b8c8);

    mkBtn(ui, "AÇ / KAPAT", "side_main", 10, 164, 80, 22, 0x14a0c8, "Seçili sistemi aç/kapat (Enter)");
    mkBtn(ui, "Hepsini Kapat", "side_sec", 10, 190, 80, 16, 0x6a1a3a, "Ağdaki tüm sistemlerin gücünü keser");
}

function pageRobot(ui, g, st)
{
    g.text("ROBOT AĞI", 100, 36, K_CYAN);
    g.text("EMİRLER", 218, 36, K_CYAN);

    var labels = listLabels(st.robots, function (r) { return r.name.substring(0, 11) + " #" + r.n + " " + modeName(r.mode) + (r.turbo ? " +" : ""); });

    st.rlabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(robot yok)"]).id("rlist");

    pos(list, 100, 46, 112, 124);
    list.background(argb(120, 0, 0, 0));
    list.tooltip("Bir robot seç (emirler ona uygulanır)");

    var all = ui.toggle("Tüm ağa uygula", st.allBots).id("tg_all");

    pos(all, 100, 176, 112, 14);
    all.tooltip("Açıkken emirler tüm robotlara gider");

    mkBtn(ui, "Takip Et", "b_follow", 218, 46, 114, 18, 0x14a0c8, "Seni formasyonda takip eder");
    mkBtn(ui, "Saldır", "b_attack", 218, 68, 114, 18, 0xa01a3a, "Yakındaki düşmanlara saldırır");
    mkBtn(ui, "Pozisyon Tut", "b_hold", 218, 90, 114, 18, 0x0c6a8a, "Yerinde bekler, yakına gelene saldırır");
    mkBtn(ui, "Kapat", "b_off", 218, 112, 114, 18, 0x444444, "Yapay zekâyı kapatır");
    mkBtn(ui, "Yeniden Başlat", "b_restart", 218, 134, 114, 18, 0x1488aa, "Yapay zekâyı açar, takip moduna alır");
    mkBtn(ui, "Hızlandır (aç/kapat)", "b_turbo", 218, 156, 114, 18, 0xa01a6a, "Hız ve güç bonusu");
    mkBtn(ui, "Serbest Bırak", "b_release", 218, 178, 114, 18, 0x6a1a3a, "Robotun kontrolünü bırakır");

    mkBtn(ui, "SALDIRI EMRİ", "side_main", 10, 164, 80, 22, 0xa01a3a, "Tüm robotlar saldırıya geçer (Enter)");
    mkBtn(ui, "Hepsi Takip", "side_sec", 10, 190, 80, 16, 0x14a0c8, "Tüm robotlar seni takip eder");
}

function pageSiber(ui, g, st)
{
    g.text("HEDEF", 100, 36, K_CYAN);
    g.text("EMP YARIÇAPI", 218, 36, K_CYAN);
    g.text("SÜRE (sn)", 218, 68, K_CYAN);

    var labels = listLabels(st.targets, function (t) { return (t.player ? "[Oy] " : "") + t.name.substring(0, 10) + " " + Math.round(t.d) + "m"; });

    st.tlabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(hedef yok)"]).id("tlist");

    pos(list, 100, 46, 112, 110);
    list.background(argb(120, 0, 0, 0));
    list.tooltip("Bir hedef seç");

    mkLabel(ui, "Seçili: " + (st.sel ? st.sel.name : "baktığın hedef"), "seltxt", 100, 160, 112, 12, 0xa8f4ff);

    var emr = ui.trackpad(st.emr).id("emr").limit(3, 14, true);

    pos(emr, 218, 46, 114, 16);
    emr.tooltip("Sistem çöküşü yarıçapı");

    var emd = ui.trackpad(st.emd).id("emd").limit(3, 15, true);

    pos(emd, 218, 78, 114, 16);
    emd.tooltip("Etki süresi");

    mkBtn(ui, "Elektronik Parazit", "s_glitch", 218, 102, 114, 18, 0x0c6a8a, "Hedefin ekranı ve sesi bozulur (hasarsız)");
    mkBtn(ui, "Sahte Alarm", "s_alarm", 218, 124, 114, 18, 0xa01a3a, "Hedefe sahte güvenlik ihlali gönderir");
    mkBtn(ui, "SİSTEM ÇÖKÜŞÜ (EMP)", "s_emp", 218, 146, 114, 22, 0xa01a6a, "Ağdaki sistemleri kapatır, düşman robotları ve oyuncuları etkiler");

    mkBtn(ui, "ELEKTRONİK PARAZİT", "side_main", 10, 164, 80, 22, 0x0c6a8a, "Hedefe parazit uygular (Enter)");
    mkBtn(ui, "Listeyi Yenile", "refresh", 10, 190, 80, 16, 0x444444, "Yakındaki hedefleri yeniden tara");
}

function pageAyar(ui, g, st)
{
    g.text("ETKİLEŞİM", 100, 36, K_CYAN);
    g.text("HACK GÜCÜ", 100, 112, K_CYAN);
    g.text("DOST LİSTESİ", 100, 150, K_CYAN);

    var t1 = ui.toggle("Oyuncuları etkile", st.opts.players).id("tg_players");
    var t2 = ui.toggle("Mobları etkile", st.opts.mobs).id("tg_mobs");
    var t3 = ui.toggle("Sistem gücü (enerji)", st.opts.energy).id("tg_energy");

    pos(t1, 100, 46, 232, 16);
    pos(t2, 100, 66, 232, 16);
    pos(t3, 100, 86, 232, 16);
    t3.tooltip("Kapalıyken güçler sınırsız kullanılır");

    var sk = ui.trackpad(st.opts.skill).id("skill").limit(1, 3, true);

    pos(sk, 100, 122, 232, 16);
    sk.tooltip("Yüksek seviye erişimi daha hızlı kırar");

    var tb = ui.textbox().id("allyname").tooltip("Dost yapılacak oyuncunun adı...");

    pos(tb, 100, 160, 150, 16);
    tb.maxLength(32);

    mkBtn(ui, "Ekle / Çıkar", "ally", 254, 160, 78, 16, 0x1a4a5a, "Dostlar hiçbir güçten etkilenmez");

    var names = Object.keys(st.allies);

    mkLabel(ui, names.length > 0 ? "Dostlar: " + names.join(", ") : "Dostlar: yok", "allies", 100, 182, 232, 10, 0x90c8d8);

    mkBtn(ui, "ACİL: Hepsini Sıfırla", "panic", 100, 196, 232, 14, 0x8a1a2a, "Tüm sistemleri kapatır, robotları serbest bırakır");

}

function buildUI(c, s, st)
{
    var ui = mappet.createUI(c, "panel").background().paused(false);
    var g = drawFrame(ui);

    header(ui, st);
    sideTabs(ui, st);

    if (st.page === "tara") pageTara(ui, g, st);
    else if (st.page === "sistem") pageSistem(ui, g, st);
    else if (st.page === "robot") pageRobot(ui, g, st);
    else if (st.page === "siber") pageSiber(ui, g, st);
    else pageAyar(ui, g, st);

    var note = st.note !== "" ? st.note : "Sistem hazır.";

    st.note = "";
    footer(ui, note);

    return ui;
}

function setLabel(ctx, id, text)
{
    try { ctx.get(id).label(text); } catch (err) { }
}

function openPage(c, s, st)
{
    refreshPlayers(c);

    st.owner = s.getName();

    if (st.page === "siber") refreshTargets(c, s, st);

    st.uiOpen = true;
    s.openUI(buildUI(c, s, st));
}

function main(c)
{
    var s = c.getSubject();

    if (s === null || s === undefined || !s.isPlayer()) return;

    var st = getS(s.getName());

    st.page = "tara";
    ensureLoop(c);
    openPage(c, s, st);
}

function mainAction(c, s, st)
{
    if (st.page === "tara") return doHack(c, s, st);
    if (st.page === "sistem") return doToggle(c, s, st);
    if (st.page === "robot") return setRobotModeAll(c, s, st, "attack", "Saldırı emri verildi");
    if (st.page === "siber") return doGlitch(c, s, st);

    return "";
}

function setRobotModeAll(c, s, st, mode, label)
{
    var keep = st.allBots;

    st.allBots = true;

    var msg = setRobotMode(c, s, st, mode, label);

    st.allBots = keep;

    return msg;
}

function panel(c)
{
    var s = c.getSubject();
    var st = getS(s.getName());
    var ctx = s.getUIContext();

    if (ctx.isClosed()) { st.uiOpen = false; return; }

    refreshPlayers(c);
    ensureLoop(c);

    st.owner = s.getName();

    var hot = String(ctx.getHotkey());
    var id = hot !== "" ? hot : String(ctx.getLast());
    var data = ctx.getData();
    var msg = "";
    var rebuild = false;
    var tabHit = "";

    for (var t = 0; t < TABS.length; t++) if (id === "tab_" + TABS[t].id || id === "hk_" + TABS[t].id) tabHit = TABS[t].id;

    if (tabHit !== "" || id === "refresh")
    {
        if (tabHit !== "") st.page = tabHit;

        openPage(c, s, st);
        return;
    }

    if (id === "side_main" || id === "hk_main") { msg = mainAction(c, s, st); rebuild = st.page === "robot" || st.page === "sistem"; }
    else if (id === "side_sec")
    {
        if (st.page === "tara") msg = doHackCancel(st);
        else if (st.page === "sistem") msg = doAllOff(c, s, st);
        else if (st.page === "robot") { msg = setRobotModeAll(c, s, st, "follow", "Tüm robotlar takipte"); rebuild = true; }
    }
    else if (id === "hk_scan" || id === "t_scan") { msg = doScan(c, s, st); rebuild = true; st.page = "tara"; }
    else if (id === "scr") { st.scr = clamp(data.getInt("scr"), 4, SCAN_MAX); msg = "Tarama yarıçapı: " + st.scr; }
    else if (id === "flist")
    {
        st.selFound = st.flabels.indexOf(String(data.getString("flist")));

        if (st.selFound >= 0) msg = "Seçildi: " + st.flabels[st.selFound];
    }
    else if (id === "nlist")
    {
        st.selNode = st.nlabels.indexOf(String(data.getString("nlist")));

        if (st.selNode >= 0) msg = "Seçildi: " + st.nodes[st.selNode].name;
    }
    else if (id === "rlist")
    {
        st.selRobot = st.rlabels.indexOf(String(data.getString("rlist")));

        if (st.selRobot >= 0) msg = "Seçildi: " + st.robots[st.selRobot].name + " #" + st.robots[st.selRobot].n;
    }
    else if (id === "tlist")
    {
        var idx = st.tlabels.indexOf(String(data.getString("tlist")));

        if (idx >= 0 && st.targets[idx])
        {
            var tg = st.targets[idx];

            st.sel = { name: tg.name, player: tg.player, e: tg.e };
            setLabel(ctx, "seltxt", "Seçili: " + tg.name);
            msg = "Hedef seçildi: " + tg.name;
        }
    }
    else if (id === "n_toggle") { msg = doToggle(c, s, st); rebuild = true; }
    else if (id === "n_pulse") { msg = doPulse(c, s, st); rebuild = true; }
    else if (id === "n_overload") { msg = doOverload(c, s, st); rebuild = true; }
    else if (id === "n_remove") { msg = doRemoveNode(c, s, st); rebuild = true; }
    else if (id === "n_look") msg = doHackLook(c, s, st);
    else if (id === "tg_all") { st.allBots = !!data.getBoolean("tg_all"); msg = st.allBots ? "Emirler tüm ağa uygulanacak." : "Emirler seçili robota uygulanacak."; }
    else if (id === "b_follow") { msg = setRobotMode(c, s, st, "follow", "Takip emri"); rebuild = true; }
    else if (id === "b_attack") { msg = setRobotMode(c, s, st, "attack", "Saldırı emri"); rebuild = true; }
    else if (id === "b_hold") { msg = setRobotMode(c, s, st, "hold", "Pozisyon emri"); rebuild = true; }
    else if (id === "b_off") { msg = setRobotMode(c, s, st, "off", "Robotlar kapatıldı"); rebuild = true; }
    else if (id === "b_restart") { msg = doRestart(c, s, st); rebuild = true; }
    else if (id === "b_turbo") { msg = doTurbo(c, s, st); rebuild = true; }
    else if (id === "b_release") { msg = doReleaseRobots(c, s, st); rebuild = true; }
    else if (id === "emr") { st.emr = clamp(data.getInt("emr"), 3, 14); msg = "EMP yarıçapı: " + st.emr; }
    else if (id === "emd") { st.emd = clamp(data.getInt("emd"), 3, 15); msg = "Süre: " + st.emd + " sn"; }
    else if (id === "s_glitch") msg = doGlitch(c, s, st);
    else if (id === "s_alarm") msg = doAlarm(c, s, st);
    else if (id === "s_emp") msg = doEmp(c, s, st);
    else if (id === "tg_players") { st.opts.players = !!data.getBoolean("tg_players"); msg = "Oyuncuları etkileme: " + onoff(st.opts.players); }
    else if (id === "tg_mobs") { st.opts.mobs = !!data.getBoolean("tg_mobs"); msg = "Mobları etkileme: " + onoff(st.opts.mobs); }
    else if (id === "tg_energy") { st.opts.energy = !!data.getBoolean("tg_energy"); msg = "Sistem gücü: " + onoff(st.opts.energy); }
    else if (id === "skill") { st.opts.skill = clamp(data.getInt("skill"), 1, 3); msg = "Hack gücü: " + st.opts.skill + "/3"; }
    else if (id === "ally")
    {
        msg = doAlly(c, s, st, data.getString("allyname"));

        var names = Object.keys(st.allies);

        setLabel(ctx, "allies", names.length > 0 ? "Dostlar: " + names.join(", ") : "Dostlar: yok");
    }
    else if (id === "panic") { msg = doPanic(c, s, st); rebuild = true; }

    if (rebuild)
    {
        st.note = msg;
        openPage(c, s, st);
        return;
    }

    if (msg !== "") setLabel(ctx, "status", msg);

    liveUpdate(s, st, ctx);
}

function liveUpdate(s, st, ctxIn)
{
    var ctx = ctxIn ? ctxIn : s.getUIContext();

    if (!ctx) { st.uiOpen = false; return; }

    try
    {
        var w = Math.max(1, Math.round(106 * st.energy / MAX_ENERGY));

        ctx.get("efill").w(w);
        ctx.get("efill").background(st.energy < 25 ? argb(255, 255, 60, 90) : argb(255, 40, 220, 255));
        ctx.get("etxt").label(st.opts.energy ? "SİSTEM GÜCÜ " + Math.floor(st.energy) + "%" : "GÜÇ SINIRSIZ");
        ctx.get("flags").label(flagText(st));
        ctx.get("work").label(st.hack ? "HACK %" + Math.round(st.hack.t / st.hack.dur * 100) : "");

        // ağ trafiği
        for (var i = 0; i < 4; i++) ctx.get("nb" + i).w(6 + Math.floor(Math.random() * (st.hack ? 70 : 34)));

        if (st.page === "tara")
        {
            ctx.get("hfill").w(hackWidth(st));
            ctx.get("htxt").label(hackText(st));
        }

        if (!ctxIn) ctx.sendToPlayer();
    }
    catch (err) { }
}

// ---------------------------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------------------------
function tick(c)
{
    gt++;
    refreshPlayers(c);

    var active = false;

    for (var owner in S)
    {
        var st = S[owner];
        var me = PL[owner];

        st.owner = owner;

        if (st.opts.energy && st.energy < MAX_ENERGY)
        {
            st.energy = Math.min(MAX_ENERGY, st.energy + REGEN);
            active = true;
        }

        if (st.uiOpen || st.hack || st.robots.length > 0) active = true;

        for (var i = 0; i < st.nodes.length; i++) if (st.nodes[i].task || st.nodes[i].state) active = true;

        if (me === undefined) continue;

        if (st.uiOpen && gt % 4 === 0) liveUpdate(me, st, null);

        if (st.hack) hackStep(c, owner, st, me);

        nodeStep(me, st);

        if (gt % 6 === 0) robotStep(c, owner, st, me);
    }

    if (glitches.length > 0 || empLocks.length > 0) { glitchStep(c); active = true; }

    if (active) c.scheduleScript("tick", TICK);
    else looping = false;
}