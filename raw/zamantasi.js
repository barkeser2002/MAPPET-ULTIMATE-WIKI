// =====================================================================
//  Z A M A N   T A Ş I   -   Eye of Agamotto
//                                              (script adı: time_stone)
//
//  Tek giriş noktası:  main(c)  -> Zaman Taşı panelini açar.
//  Her şey panelden yapılır. Kısayollar: 1-4 sekmeler | Enter ana eylem | R geri sar
//
//  ZAMAN AKIŞI : Zamanı Durdur (varlıklar ve havadaki mermiler donar),
//                Yavaşlatma Alanı (mermiler ve düşmanlar yavaşlar),
//                Hızlanma (ardıl görüntülü), Agamotto Aurası.
//  GERİ SAR    : Varlıkları geçmişteki konumuna ve canına geri sarar,
//                Zaman Çıpası, Bölge Kaydı + Bölgeyi Onar (bloklar geri sarılır),
//                Tam Sarma (varlıklar + bloklar birlikte).
//  DÖNGÜ & ÇAĞ : Dormammu Döngüsü (hedef sürekli başa döner),
//                Yaşlandır / Gençleştir (taş, kırık taş, yosunlu taş).
//  AYARLAR     : filtreler, güç, enerji, kayıt, dost listesi, acil çözme.
//
//  Panel açıkken kamera sabittir: nişan gereken eylemler paneli AÇTIĞIN
//  andaki bakışa göre çalışır. Hedefi listeden de seçebilirsin.
// =====================================================================

// ------------------------- AYARLAR -----------------------------------
var TICK = 1;
var MAX_ENERGY = 100;
var REGEN = 0.08;              // tick başına enerji (~1.6/sn)
var HASTE_DRAIN = 0.05;
var AURA_DRAIN = 0.01;

var RADIUS_CAP = [6, 9, 12];   // güç seviyesine göre en büyük yarıçap
var DUR_CAP = [8, 12, 20];     // dondurma/yavaşlatma süresi sınırı (sn)
var REWIND_CAP = [8, 12, 15];  // geri sarma süresi sınırı (sn)
var SLOW_FACTOR = 0.2;         // yavaşlatma alanında mermi hızı çarpanı
var REC_EVERY = 4;             // geçmiş kayıt aralığı (tick)
var REC_RANGE = 32;            // kayıt menzili
var MAX_SAMPLES = 75;          // 75 örnek x 4 tick = 15 sn
var MAX_REWIND_ENTRIES = 12;

var PER_TICK = 70;             // tick başına en fazla blok işlemi
var MAX_USE_BLOCKS = 3000;
var FX_EVERY = 3;
var TARGET_RANGE = 30;
var RANGE = 40;
var BOSS_HP = 300;
var PROJECTILES = ["arrow", "spectral_arrow", "snowball", "fireball", "small_fireball", "egg"];

// renkler (0..1 RGB)
var C_GREEN = [0.15, 1.00, 0.35];
var C_LIME  = [0.60, 1.00, 0.40];
var C_GOLD  = [1.00, 0.85, 0.30];
var C_DEEP  = [0.03, 0.40, 0.12];
var C_WHITE = [0.90, 1.00, 0.90];

var PROTECTED = ["bedrock", "barrier", "command", "chest", "spawner", "portal", "gateway", "structure", "furnace", "hopper",
    "dispenser", "dropper", "sign", "banner", "skull", "shulker", "beacon", "enchanting", "brewing", "jukebox", "noteblock",
    "piston", "bed", "door", "anvil", "tnt", "cauldron", "flower_pot", "head", "lever", "button", "lava", "water"];

var SCOPES = ["Kendim", "Seçili hedef", "Bölgedeki herkes"];

// ------------------------- DURUM -------------------------------------
var S = {};
var hist = {};          // uniqueId -> { e, name, player, samples[], seen }
var freezes = [];       // donmuş bölgeler
var domes = [];         // yavaşlatma alanları
var rewinds = [];       // oynatılan geri sarmalar
var loops = [];         // Dormammu döngüleri
var applyB = [];        // uygulanacak blok grupları
var revertB = [];       // geri dönecek blok grupları
var changed = {};       // "x,y,z" -> { batch, orig, id }
var PL = {};
var looping = false;
var gt = 0;

function getS(name)
{
    if (!S[name])
    {
        S[name] = {
            opts: { players: true, mobs: true, energy: true, record: true, power: 2 }, allies: {}, energy: MAX_ENERGY,
            page: "akis", targets: [], tlabels: [], sel: null, uiOpen: false,
            rad: 5, dur: 6, rw: 8, snr: 5, lp: 6, lc: 3, scope: 0, perm: false,
            haste: false, aura: false, anchor: null, snap: null, trail: []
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

function isProtected(id)
{
    var t = String(id).toLowerCase();

    for (var i = 0; i < PROTECTED.length; i++) if (t.indexOf(PROTECTED[i]) >= 0) return true;

    return false;
}

function secs(ticks) { return Math.ceil(ticks / 20); }

function title(e, text, sub, color)
{
    e.executeCommand("title @s times 6 30 10");
    e.executeCommand('title @s subtitle {"text":"' + sub + '","color":"gray","italic":true}');
    e.executeCommand('title @s title {"text":"' + text + '","color":"' + color + '","bold":true}');
}

function bar(e, text)
{
    e.executeCommand('title @s actionbar {"text":"' + String(text).replace(/"/g, "'") + '","color":"green"}');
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

// zemine çizilen saat: halka, 12 saat çizgisi, akrep ve yelkovan
function clockFx(ex, x, y, z, r, t, detail)
{
    ring(ex, x, y + 0.1, z, r, detail ? 28 : 14, C_GREEN, 0);

    if (detail)
    {
        for (var i = 0; i < 12; i++)
        {
            var a = i * 0.5236;

            pc(ex, x + Math.cos(a) * (r - 0.3), y + 0.1, z + Math.sin(a) * (r - 0.3), C_GOLD);
            pc(ex, x + Math.cos(a) * (r - 0.55), y + 0.1, z + Math.sin(a) * (r - 0.55), C_GOLD);
        }
    }

    var ah = t * 0.012, ay = t * 0.09;

    for (var k = 1; k <= 3; k++) pc(ex, x + Math.cos(ah) * r * 0.5 * k / 3, y + 0.12, z + Math.sin(ah) * r * 0.5 * k / 3, C_LIME);
    for (var m = 1; m <= 4; m++) pc(ex, x + Math.cos(ay) * r * 0.85 * m / 4, y + 0.12, z + Math.sin(ay) * r * 0.85 * m / 4, C_WHITE);
}

function burst(ex, x, y, z, speed, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i / n * 6.2832;

        pp(ex, "happyVillager", x, y, z, Math.cos(a), 0.1, Math.sin(a), speed * 0.4, 0);
        pc(ex, x + Math.cos(a) * 0.6, y + 0.3, z + Math.sin(a) * 0.6, i % 2 === 0 ? C_GREEN : C_GOLD);
    }
}

// enerji
function spend(st, n)
{
    if (!st.opts.energy) return true;
    if (st.energy < n) return false;

    st.energy -= n;

    return true;
}

function noEnergy(n, st) { return "Yetersiz enerji: " + Math.ceil(n) + " gerekli, " + Math.floor(st.energy) + " mevcut."; }

function radiusCap(st) { return RADIUS_CAP[st.opts.power - 1]; }
function durCap(st) { return DUR_CAP[st.opts.power - 1]; }
function rewindCap(st) { return REWIND_CAP[st.opts.power - 1]; }

// ---------------------------------------------------------------------
//  HEDEFLEME
// ---------------------------------------------------------------------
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

function ray(c, s, st)
{
    var eye = eyePos(s);
    var look = unit(s.getLook());

    if (look === null) return { e: null, blk: null };

    var w = s.getWorld();
    var bd = RANGE + 1, blk = null;

    for (var d = 0.6; d <= RANGE; d += 0.25)
    {
        var x = eye.x + look.x * d, y = eye.y + look.y * d, z = eye.z + look.z * d;

        if (solid(w, x, y, z))
        {
            bd = d;
            blk = { x: Math.floor(x), y: Math.floor(y), z: Math.floor(z), d: d };
            break;
        }
    }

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

        if (proj < 0.5 || proj > Math.min(bd, RANGE)) continue;

        var ax = vx - look.x * proj, ay = vy - look.y * proj, az = vz - look.z * proj;

        if (Math.sqrt(ax * ax + ay * ay + az * az) < 1.1 && proj < bestD) { bestD = proj; best = e; }
    }

    return { e: (best !== null && bestD <= bd) ? best : null, blk: blk };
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

    return ray(c, s, st).e;
}

// ---------------------------------------------------------------------
//  BLOK MOTORU (dalga gibi yayılır; geri dönüşlü veya kalıcı)
// ---------------------------------------------------------------------
function enqueue(owner, items, ttlSec, noRevert)
{
    if (items.length === 0) return 0;

    items.sort(function (a, b) { return a.d - b.d; });

    for (var i = 0; i < items.length; i++)
    {
        items[i].off = Math.round(items[i].d * 0.9);
        items[i].done = false;
    }

    var rb = null;

    if (!noRevert) rb = { owner: owner, items: items, idx: 0, base: gt + ttlSec * 20, imm: false };

    applyB.push({ owner: owner, items: items, idx: 0, start: gt, pair: rb });

    if (rb !== null) revertB.push(rb);

    return items.length;
}

function itemKey(it) { return it.x + "," + it.y + "," + it.z; }

function applyItem(ex, b, it)
{
    var w = ex.getWorld();
    var cur = w.getBlock(it.x, it.y, it.z);

    if (!it.force)
    {
        if (it.onlyAir && !cur.isAir()) return;
        if (!it.onlyAir && cur.isAir()) return;
    }

    var key = itemKey(it);

    ex.executeCommand("setblock " + it.x + " " + it.y + " " + it.z + " " + it.bid + " " + it.mid);
    it.done = true;

    if (b.pair)
    {
        var prev = changed[key];

        changed[key] = { batch: b.pair, orig: prev ? prev.orig : it.orig, id: it.bid };
    }

    if (it.x % FX_EVERY === 0 || it.z % FX_EVERY === 0) pc(ex, it.x + 0.5, it.y + 1.1, it.z + 0.5, C_GREEN);
}

function revertItem(ex, b, it)
{
    if (!it.done) return;

    var key = itemKey(it);
    var ch = changed[key];

    if (!ch || ch.batch !== b) return;

    var w = ex.getWorld();
    var curId = normId(w.getBlock(it.x, it.y, it.z).getBlockId());

    if (ch.orig.id === "minecraft:air")
    {
        if (curId === ch.id) ex.executeCommand("setblock " + it.x + " " + it.y + " " + it.z + " minecraft:air");
    }
    else
    {
        ex.executeCommand("setblock " + it.x + " " + it.y + " " + it.z + " " + ch.orig.id + " " + ch.orig.meta);
    }

    delete changed[key];

    if (it.x % FX_EVERY === 0 || it.z % FX_EVERY === 0) pc(ex, it.x + 0.5, it.y + 1.1, it.z + 0.5, C_GOLD);
}

function blockOps()
{
    var budget = PER_TICK;
    var i = 0;

    while (i < applyB.length && budget > 0)
    {
        var b = applyB[i];
        var ex = PL[b.owner];

        if (ex === undefined) { i++; continue; }

        while (b.idx < b.items.length && budget > 0)
        {
            var it = b.items[b.idx];

            if (gt < b.start + it.off) break;

            applyItem(ex, b, it);
            b.idx++;
            budget--;
        }

        if (b.idx >= b.items.length) applyB.splice(i, 1);
        else i++;
    }

    i = 0;

    while (i < revertB.length && budget > 0)
    {
        var rb = revertB[i];
        var rex = PL[rb.owner];

        if (rex === undefined || (!rb.imm && gt < rb.base)) { i++; continue; }

        while (rb.idx < rb.items.length && budget > 0)
        {
            var ri = rb.items[rb.idx];

            if (!rb.imm && gt < rb.base + ri.off) break;

            revertItem(rex, rb, ri);
            rb.idx++;
            budget--;
        }

        if (rb.idx >= rb.items.length) revertB.splice(i, 1);
        else i++;
    }
}

function restoreAllBlocks(owner)
{
    var n = 0;

    for (var i = applyB.length - 1; i >= 0; i--) if (applyB[i].owner === owner) applyB.splice(i, 1);

    for (var j = 0; j < revertB.length; j++)
    {
        if (revertB[j].owner === owner)
        {
            revertB[j].imm = true;
            revertB[j].base = 0;
            n += revertB[j].items.length - revertB[j].idx;
        }
    }

    return n;
}

// ---------------------------------------------------------------------
//  GEÇMİŞ KAYDI
// ---------------------------------------------------------------------
function recordStep(c)
{
    if (gt % REC_EVERY !== 0) return;

    for (var owner in S)
    {
        var st = S[owner];
        var me = PL[owner];

        if (!st.opts.record || me === undefined) continue;

        var p = me.getPosition();
        var list = toArr(c.getServer().getEntities("@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z)
            + ",r=" + REC_RANGE + "]"));

        for (var i = 0; i < list.length; i++)
        {
            var e = list[i];

            if (e.getMaxHp() <= 0) continue;

            var key = String(e.getUniqueId());
            var rec = hist[key];

            if (!rec) rec = hist[key] = { e: e, name: e.getName(), player: e.isPlayer(), samples: [], seen: gt };

            rec.e = e;
            rec.seen = gt;

            var pos = e.getPosition();

            rec.samples.push({ x: pos.x, y: pos.y, z: pos.z, hp: e.getHp(), yaw: e.getYaw(), pitch: e.getPitch(), dim: e.getDimension(), t: gt });

            while (rec.samples.length > MAX_SAMPLES) rec.samples.shift();
        }
    }

    for (var k in hist) if (gt - hist[k].seen > 400) delete hist[k];
}

function recordCount()
{
    var n = 0;

    for (var k in hist) n++;

    return n;
}

// ---------------------------------------------------------------------
//  ZAMANI DURDUR
// ---------------------------------------------------------------------
function doFreeze(c, s, st)
{
    var R = Math.min(st.rad, radiusCap(st));
    var dur = Math.min(st.dur, durCap(st));
    var cost = 25 + R * 2 + dur;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var p = s.getPosition();
    var base = "@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z) + ",r=" + R;
    var entries = [];
    var living = 0, projs = 0;
    var list = toArr(c.getServer().getEntities(base + "]"));

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (!allowedEntity(s, st, e)) continue;

        var pos = e.getPosition();
        var pl = e.isPlayer();
        var en = { kind: "living", e: e, player: pl, name: e.getName(), x: pos.x, y: pos.y, z: pos.z, ai: pl ? true : e.isAIEnabled() };

        if (pl)
        {
            e.lockPosition(pos.x, pos.y, pos.z);
            e.lockRotation(e.getYaw(), e.getPitch(), e.getYawHead());
            e.executeCommand("effect @s resistance " + (dur + 1) + " 4 true");
            title(e, "ZAMAN DURDU", "Hareket edemiyorsun...", "green");
        }
        else
        {
            if (en.ai) e.setAIEnabled(false);

            e.lockPosition(pos.x, pos.y, pos.z);
        }

        entries.push(en);
        living++;
    }

    for (var t = 0; t < PROJECTILES.length; t++)
    {
        var pl2 = toArr(c.getServer().getEntities("@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z)
            + ",r=" + R + ",type=" + PROJECTILES[t] + "]"));

        for (var k = 0; k < pl2.length; k++)
        {
            var pr = pl2[k];
            var pp0 = pr.getPosition();
            var m = pr.getMotion();

            entries.push({ kind: "proj", e: pr, x: pp0.x, y: pp0.y, z: pp0.z, mx: m.x, my: m.y, mz: m.z });
            projs++;
        }
    }

    freezes.push({ owner: s.getName(), center: { x: p.x, y: p.y, z: p.z }, R: R, until: gt + dur * 20, entries: entries, t: 0 });

    ps(s, "entity.elder_guardian.curse", p.x, p.y, p.z, 0.6, 1.6);
    ps(s, "block.portal.trigger", p.x, p.y, p.z, 0.8, 1.8);
    clockFx(s, p.x, p.y, p.z, R, 0, true);
    burst(s, p.x, p.y + 0.5, p.z, 1.2, 24);

    return "Zaman durdu (" + dur + " sn): " + living + " varlık, " + projs + " mermi.";
}

function unfreezeEntry(en)
{
    var e = en.kind === "living" && en.player ? PL[en.name] : en.e;

    if (e === undefined || e === null) return;

    if (en.kind === "proj")
    {
        e.setMotion(en.mx, en.my, en.mz);
        return;
    }

    e.unlockPosition();

    if (en.player) e.unlockRotation();
    else if (en.ai) e.setAIEnabled(true);
}

function endFreeze(job, ex)
{
    for (var i = 0; i < job.entries.length; i++) unfreezeEntry(job.entries[i]);

    if (ex)
    {
        ps(ex, "block.portal.trigger", job.center.x, job.center.y, job.center.z, 0.6, 0.6);
        burst(ex, job.center.x, job.center.y + 0.5, job.center.z, 1.0, 18);
    }
}

function freezeStep(c)
{
    for (var i = freezes.length - 1; i >= 0; i--)
    {
        var job = freezes[i];
        var ex = PL[job.owner];

        if (gt >= job.until)
        {
            endFreeze(job, ex);
            freezes.splice(i, 1);
            continue;
        }

        job.t++;

        for (var k = 0; k < job.entries.length; k++)
        {
            var en = job.entries[k];

            if (en.kind === "proj")
            {
                en.e.setPosition(en.x, en.y, en.z);
                en.e.setMotion(0, 0, 0);
            }
            else if (job.t % 10 === 0)
            {
                var e = en.player ? PL[en.name] : en.e;

                if (e !== undefined && e !== null) pp(e, "endRod", en.x, en.y + 1.0, en.z, 0.3, 0.3, 0.3, 0.02, 3);
            }
        }

        if (ex !== undefined)
        {
            if (job.t % 4 === 0) clockFx(ex, job.center.x, job.center.y, job.center.z, job.R, job.t, false);
            if (job.t % 20 === 0) ps(ex, "block.note.hat", job.center.x, job.center.y, job.center.z, 0.6, 0.6);
        }
    }
}

// ---------------------------------------------------------------------
//  YAVAŞLATMA ALANI
// ---------------------------------------------------------------------
function doSlow(c, s, st)
{
    var R = Math.min(st.rad, radiusCap(st));
    var dur = Math.min(st.dur, durCap(st));
    var cost = 20 + R * 2 + dur * 0.5;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var p = s.getPosition();

    domes.push({ owner: s.getName(), center: { x: p.x, y: p.y, z: p.z }, R: R, until: gt + dur * 20, t: 0, projs: {} });

    ps(s, "block.portal.trigger", p.x, p.y, p.z, 0.8, 1.2);
    clockFx(s, p.x, p.y, p.z, R, 0, true);
    burst(s, p.x, p.y + 0.5, p.z, 1.0, 20);

    return "Yavaşlatma alanı kuruldu (" + dur + " sn, yarıçap " + R + ").";
}

function releaseDomeProjectiles(job)
{
    for (var key in job.projs)
    {
        var pr = job.projs[key];

        pr.e.setMotion(pr.vx, pr.vy, pr.vz);
    }

    job.projs = {};
}

function domeStep(c)
{
    for (var i = domes.length - 1; i >= 0; i--)
    {
        var job = domes[i];
        var ex = PL[job.owner];
        var st = getS(job.owner);

        if (gt >= job.until)
        {
            releaseDomeProjectiles(job);
            domes.splice(i, 1);
            continue;
        }

        job.t++;

        var ctr = job.center;
        var seen = {};

        // havadaki mermiler: gerçek hız saklanır, ekranda yavaş ilerler
        for (var t = 0; t < PROJECTILES.length; t++)
        {
            var list = toArr(c.getServer().getEntities("@e[x=" + Math.floor(ctr.x) + ",y=" + Math.floor(ctr.y) + ",z=" + Math.floor(ctr.z)
                + ",r=" + job.R + ",type=" + PROJECTILES[t] + "]"));

            for (var k = 0; k < list.length; k++)
            {
                var pr = list[k];
                var key = String(pr.getUniqueId());
                var rec = job.projs[key];

                if (!rec)
                {
                    var m = pr.getMotion();

                    rec = job.projs[key] = { e: pr, vx: m.x, vy: m.y, vz: m.z };
                }

                rec.vy -= 0.05 * SLOW_FACTOR;
                pr.setMotion(rec.vx * SLOW_FACTOR, rec.vy * SLOW_FACTOR, rec.vz * SLOW_FACTOR);
                seen[key] = true;
            }
        }

        // alandan çıkan mermi tam hızına döner
        for (var key2 in job.projs)
        {
            if (!seen[key2])
            {
                var out = job.projs[key2];

                out.e.setMotion(out.vx, out.vy, out.vz);
                delete job.projs[key2];
            }
        }

        // canlılar yavaşlar
        if (job.t % 10 === 0)
        {
            var all = toArr(c.getServer().getEntities("@e[x=" + Math.floor(ctr.x) + ",y=" + Math.floor(ctr.y) + ",z=" + Math.floor(ctr.z) + ",r=" + job.R + "]"));

            for (var a = 0; a < all.length; a++)
            {
                var e = all[a];

                if (e.getMaxHp() <= 0 || e.getName() === job.owner || st.allies[e.getName()]) continue;

                e.executeCommand("effect @s slowness 2 3 true");
                e.executeCommand("effect @s mining_fatigue 2 1 true");
                e.executeCommand("effect @s weakness 2 1 true");
            }
        }

        // kabarcık görseli: kabuk halkaları ve saat
        if (ex !== undefined && job.t % 3 === 0)
        {
            for (var lat = -0.6; lat <= 1.0; lat += 0.55)
            {
                ring(ex, ctr.x, ctr.y + 1 + job.R * Math.sin(lat) * 0.6, ctr.z, job.R * Math.cos(lat), 10, lat > 0.4 ? C_GOLD : C_GREEN, job.t * 0.04 * (lat < 0 ? -1 : 1));
            }

            if (job.t % 6 === 0) clockFx(ex, ctr.x, ctr.y, ctr.z, job.R * 0.55, job.t, false);
            if (job.t % 20 === 0) ps(ex, "block.note.hat", ctr.x, ctr.y, ctr.z, 0.5, 0.5);
        }
    }
}

// ---------------------------------------------------------------------
//  HIZLANMA VE AGAMOTTO AURASI
// ---------------------------------------------------------------------
function hasteStep(me, st)
{
    if (gt % 10 === 0)
    {
        me.executeCommand("effect @s speed 2 3 true");
        me.executeCommand("effect @s haste 2 2 true");
        me.executeCommand("effect @s jump_boost 2 1 true");
    }

    if (gt % 2 === 0)
    {
        var p = me.getPosition();

        st.trail.push({ x: p.x, y: p.y, z: p.z });

        while (st.trail.length > 6) st.trail.shift();

        // ardıl görüntüler: eski konumlarda solan yeşil siluetler
        for (var i = 0; i < st.trail.length - 1; i++)
        {
            var t = st.trail[i];
            var fade = i / st.trail.length;

            pc(me, t.x, t.y + 0.4, t.z, fade > 0.6 ? C_LIME : C_DEEP);
            pc(me, t.x, t.y + 1.0, t.z, fade > 0.6 ? C_GREEN : C_DEEP);
            pc(me, t.x, t.y + 1.6, t.z, fade > 0.6 ? C_WHITE : C_DEEP);
        }
    }
}

function auraStep(me, st)
{
    if (gt % 4 !== 0) return;

    var p = me.getPosition();

    clockFx(me, p.x, p.y, p.z, 1.5, gt, false);

    for (var i = 0; i < 3; i++)
    {
        var a = gt * 0.07 + i * 2.094;
        var h = ((gt * 0.025) + i * 0.7) % 2.0;

        pc(me, p.x + Math.cos(a) * 0.7, p.y + h, p.z + Math.sin(a) * 0.7, h > 1.2 ? C_GOLD : C_GREEN);
    }

    if (gt % 60 === 0) pp(me, "endRod", p.x, p.y + 1.0, p.z, 0.5, 0.5, 0.5, 0.05, 6);
}

// ---------------------------------------------------------------------
//  GERİ SARMA
// ---------------------------------------------------------------------
function scopeRecords(c, s, st)
{
    var recs = [];
    var p = s.getPosition();

    if (st.scope === 0)
    {
        var mine = hist[String(s.getUniqueId())];

        if (mine) recs.push(mine);
    }
    else if (st.scope === 1)
    {
        var t = getTarget(c, s, st);

        if (t !== null)
        {
            var r = hist[String(t.getUniqueId())];

            if (r) recs.push(r);
        }
    }
    else
    {
        var R = Math.min(st.rad, radiusCap(st));

        for (var k in hist)
        {
            var rec = hist[k];

            if (gt - rec.seen > REC_EVERY * 3) continue;

            var last = rec.samples[rec.samples.length - 1];

            if (!last || last.dim !== s.getDimension()) continue;
            if (rec.player && !st.opts.players && rec.name !== s.getName()) continue;
            if (!rec.player && !st.opts.mobs) continue;

            var dx = last.x - p.x, dy = last.y - p.y, dz = last.z - p.z;

            if (dx * dx + dy * dy + dz * dz <= R * R) recs.push(rec);
        }
    }

    return recs;
}

function startRewind(c, s, st, withBlocks)
{
    var secsBack = Math.min(st.rw, rewindCap(st));
    var recs = scopeRecords(c, s, st);

    if (recs.length === 0 && !(withBlocks && st.snap)) return "Geri sarılacak kayıt yok. Kayıt açıksa birkaç saniye bekle.";

    var cost = 15 + secsBack * 2 + (st.scope === 2 ? 15 : 0) + (withBlocks ? 20 : 0);

    if (!spend(st, cost)) return noEnergy(cost, st);

    var from = gt - secsBack * 20;
    var entries = [];
    var dim = s.getDimension();

    recs.sort(function (a, b) { return a.name < b.name ? -1 : 1; });

    for (var i = 0; i < recs.length && entries.length < MAX_REWIND_ENTRIES; i++)
    {
        var rec = recs[i];
        var win = [];

        for (var k = 0; k < rec.samples.length; k++)
        {
            if (rec.samples[k].t >= from && rec.samples[k].dim === dim) win.push(rec.samples[k]);
        }

        if (win.length < 2) continue;

        var e = rec.player ? PL[rec.name] : rec.e;

        if (e === undefined || e === null) continue;

        var path = win.slice().reverse();
        var en = { rec: rec, player: rec.player, name: rec.name, e: rec.e, path: path, idx: 0, hpEnd: win[0].hp, ai: rec.player ? true : e.isAIEnabled() };

        if (!rec.player && en.ai) e.setAIEnabled(false);

        if (rec.player) title(e, "ZAMAN GERİ SARILIYOR", secsBack + " saniye geriye...", "green");

        entries.push(en);
    }

    if (entries.length === 0 && !(withBlocks && st.snap)) return "Bu süre için yeterli geçmiş yok.";

    rewinds.push({ owner: s.getName(), entries: entries, t: 0 });

    var p = s.getPosition();

    ps(s, "block.portal.trigger", p.x, p.y, p.z, 0.8, 0.5);
    ps(s, "entity.elder_guardian.curse", p.x, p.y, p.z, 0.5, 2.0);
    clockFx(s, p.x, p.y, p.z, 2.0, 0, true);

    var extra = "";

    if (withBlocks)
    {
        var r2 = repairRegion(s, st);

        extra = " Bölge: " + r2 + " blok onarılıyor.";
    }

    return "Zaman " + secsBack + " saniye geri sarılıyor: " + entries.length + " varlık." + extra;
}

function rewindStep(c)
{
    for (var i = rewinds.length - 1; i >= 0; i--)
    {
        var job = rewinds[i];
        var ex = PL[job.owner];
        var running = 0;

        job.t++;

        for (var k = 0; k < job.entries.length; k++)
        {
            var en = job.entries[k];
            var e = en.player ? PL[en.name] : en.e;

            if (e === undefined || e === null) { en.idx = en.path.length; continue; }

            if (en.idx < en.path.length)
            {
                var pt = en.path[en.idx];

                e.setPosition(pt.x, pt.y, pt.z);
                e.setMotion(0, 0, 0);

                if (en.player) e.setRotations(pt.pitch, pt.yaw, pt.yaw);

                if (ex !== undefined && en.idx % 2 === 0) pc(ex, pt.x, pt.y + 1.0, pt.z, en.idx % 4 === 0 ? C_GREEN : C_GOLD);

                en.idx++;
                running++;
            }
            else if (!en.finished)
            {
                en.finished = true;

                var mx = e.getMaxHp();

                e.setHp(clamp(en.hpEnd, 1, mx));
                e.setFallDistance(0);
                e.executeCommand("effect @s resistance 3 4 true");

                if (!en.player && en.ai) e.setAIEnabled(true);

                var ep = e.getPosition();

                burst(e, ep.x, ep.y + 0.5, ep.z, 0.8, 12);

                if (en.player) title(e, "ZAMAN GERİ SARILDI", "Her şey eski haline döndü.", "green");
            }
        }

        if (ex !== undefined && job.t % 4 === 0)
        {
            var sp = ex.getPosition();

            ps(ex, "block.note.chime", sp.x, sp.y, sp.z, 0.7, Math.max(0.5, 1.6 - job.t * 0.02));
            clockFx(ex, sp.x, sp.y, sp.z, 2.0, -job.t * 2, false);
        }

        var allDone = true;

        for (var q = 0; q < job.entries.length; q++) if (!job.entries[q].finished) allDone = false;

        if (allDone && running === 0) rewinds.splice(i, 1);
    }
}

// ---------------------------------------------------------------------
//  ÇIPA
// ---------------------------------------------------------------------
function doAnchorSet(c, s, st)
{
    if (!spend(st, 3)) return noEnergy(3, st);

    var p = s.getPosition();

    st.anchor = { x: p.x, y: p.y, z: p.z, dim: s.getDimension(), hp: s.getHp() };

    clockFx(s, p.x, p.y, p.z, 1.2, 0, true);
    ps(s, "block.note.chime", p.x, p.y, p.z, 0.8, 1.6);

    return "Zaman çıpası kaydedildi: " + Math.round(p.x) + ", " + Math.round(p.y) + ", " + Math.round(p.z);
}

function doAnchorReturn(c, s, st)
{
    if (!st.anchor) return "Kayıtlı çıpa yok.";
    if (st.anchor.dim !== s.getDimension()) return "Çıpa farklı bir boyutta.";
    if (!spend(st, 10)) return noEnergy(10, st);

    var a = st.anchor;
    var p = s.getPosition();

    clockFx(s, p.x, p.y, p.z, 1.5, 0, true);
    s.setPosition(a.x, a.y, a.z);
    s.setHp(clamp(a.hp, 1, s.getMaxHp()));
    s.setFallDistance(0);
    s.executeCommand("effect @s resistance 3 4 true");

    clockFx(s, a.x, a.y, a.z, 1.5, 0, true);
    burst(s, a.x, a.y + 0.5, a.z, 1.0, 16);
    ps(s, "block.portal.trigger", a.x, a.y, a.z, 0.8, 1.4);

    return "Zaman çıpasına dönüldü.";
}

// ---------------------------------------------------------------------
//  BÖLGE KAYDI VE ONARIMI (bloklar geri sarılır)
// ---------------------------------------------------------------------
function doSnapshot(c, s, st)
{
    var R = clamp(st.snr, 2, 8);
    var cost = 8 + R * 2;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var w = s.getWorld();
    var p = s.getPosition();
    var cx = Math.floor(p.x), cy = Math.floor(p.y), cz = Math.floor(p.z);
    var cells = [];

    for (var dx = -R; dx <= R; dx++)
    {
        for (var dy = -R; dy <= R; dy++)
        {
            for (var dz = -R; dz <= R; dz++)
            {
                var b = w.getBlock(cx + dx, cy + dy, cz + dz);
                var air = b.isAir();
                var id = normId(b.getBlockId());

                if (!air && isProtected(id)) continue;

                cells.push({ x: cx + dx, y: cy + dy, z: cz + dz, air: air, id: id, meta: air ? 0 : b.getMeta() });
            }
        }
    }

    st.snap = { cx: cx, cy: cy, cz: cz, R: R, cells: cells, t: gt };

    clockFx(s, p.x, p.y, p.z, R, 0, true);
    ps(s, "block.note.chime", p.x, p.y, p.z, 0.8, 1.8);
    burst(s, p.x, p.y + 0.5, p.z, 1.0, 16);

    return "Bölge kaydedildi (yarıçap " + R + ", " + cells.length + " blok). Bozulursa 'Bölgeyi Onar'.";
}

function repairRegion(s, st)
{
    var snap = st.snap;

    if (!snap) return 0;

    var w = s.getWorld();
    var items = [];

    for (var i = 0; i < snap.cells.length && items.length < MAX_USE_BLOCKS; i++)
    {
        var cell = snap.cells[i];
        var cur = w.getBlock(cell.x, cell.y, cell.z);
        var curAir = cur.isAir();
        var curId = normId(cur.getBlockId());

        if (!curAir && isProtected(curId)) continue;

        var d = Math.sqrt((cell.x - snap.cx) * (cell.x - snap.cx) + (cell.y - snap.cy) * (cell.y - snap.cy) + (cell.z - snap.cz) * (cell.z - snap.cz));

        if (cell.air)
        {
            if (!curAir) items.push({ x: cell.x, y: cell.y, z: cell.z, d: d, bid: "minecraft:air", mid: 0, force: true, orig: null });
        }
        else if (curAir || curId !== cell.id || cur.getMeta() !== cell.meta)
        {
            items.push({ x: cell.x, y: cell.y, z: cell.z, d: d, bid: cell.id, mid: cell.meta, force: true, orig: null });
        }
    }

    return enqueue(s.getName(), items, 0, true);
}

function doRepair(c, s, st)
{
    if (!st.snap) return "Kayıtlı bölge yok. Önce 'Bölgeyi Kaydet'.";
    if (!spend(st, 15)) return noEnergy(15, st);

    var n = repairRegion(s, st);

    if (n === 0) { st.energy += st.opts.energy ? 15 : 0; return "Bölgede fark yok, her şey zaten eski haline uygun."; }

    var p = s.getPosition();

    ps(s, "block.portal.trigger", p.x, p.y, p.z, 0.8, 0.7);
    clockFx(s, p.x, p.y, p.z, st.snap.R, 0, true);

    return "Bölge geri sarılıyor: " + n + " blok onarılıyor.";
}

// ---------------------------------------------------------------------
//  DORMAMMU DÖNGÜSÜ
// ---------------------------------------------------------------------
function doLoop(c, s, st)
{
    var e = getTarget(c, s, st);

    if (e === null) return "Hedef yok. Listeden seç ya da hedefe bakarak paneli aç.";

    var cost = 35 + st.lc * 3;

    if (!spend(st, cost)) return noEnergy(cost, st);

    for (var i = 0; i < loops.length; i++) if (loops[i].name === e.getName() && loops[i].owner === s.getName()) return e.getName() + " zaten döngüde.";

    var p = e.getPosition();
    var period = st.lp * 20;

    loops.push({ owner: s.getName(), name: e.getName(), player: e.isPlayer(), e: e, x: p.x, y: p.y, z: p.z, dim: e.getDimension(),
        hp0: e.getHp(), period: period, count: 0, max: st.lc, next: gt + period });

    clockFx(s, p.x, p.y, p.z, 2.0, 0, true);
    burst(e, p.x, p.y + 1.0, p.z, 1.2, 20);
    ps(s, "entity.elder_guardian.curse", p.x, p.y, p.z, 0.7, 1.5);

    if (e.isPlayer()) title(e, "ZAMAN DÖNGÜSÜ", "Dormammu, bir anlaşma yapmaya geldim.", "green");

    return "Dormammu döngüsü: " + e.getName() + " (" + st.lp + " sn x " + st.lc + " tekrar).";
}

function endLoop(job)
{
    var e = job.player ? PL[job.name] : job.e;

    if (e !== undefined && e !== null && job.player) title(e, "DÖNGÜ SONA ERDİ", "Zaman yeniden akıyor.", "green");
}

function doLoopEnd(c, s, st)
{
    var n = 0;

    for (var i = loops.length - 1; i >= 0; i--)
    {
        if (loops[i].owner === s.getName())
        {
            endLoop(loops[i]);
            loops.splice(i, 1);
            n++;
        }
    }

    return n > 0 ? n + " döngü sonlandırıldı." : "Aktif döngü yok.";
}

function loopStep(c)
{
    for (var i = loops.length - 1; i >= 0; i--)
    {
        var job = loops[i];
        var e = job.player ? PL[job.name] : job.e;

        if (e === undefined || e === null || (!job.player && e.getHp() <= 0)) { loops.splice(i, 1); continue; }

        var left = job.next - gt;

        if (left > 0)
        {
            if (gt % 20 === 0)
            {
                bar(e, "DÖNGÜ " + (job.count + 1) + "/" + job.max + "  -  başa dönüşe " + Math.ceil(left / 20) + " sn");
                psSelf(e, "block.note.hat", 0.6, 0.5 + (1 - left / job.period));
            }

            continue;
        }

        // başa sar
        var cur = e.getPosition();

        clockFx(e, cur.x, cur.y, cur.z, 1.5, 0, true);

        if (e.getDimension() === job.dim) e.setPosition(job.x, job.y, job.z);

        e.setHp(clamp(job.hp0, 1, e.getMaxHp()));
        e.setFallDistance(0);
        e.setMotion(0, 0, 0);

        job.count++;
        job.next = gt + job.period;

        burst(e, job.x, job.y + 0.5, job.z, 1.0, 14);
        ps(e, "block.portal.trigger", job.x, job.y, job.z, 0.7, 1.6);

        if (job.player) title(e, "DÖNGÜ #" + job.count, "Her şey başa döndü...", "green");

        if (job.count >= job.max)
        {
            endLoop(job);
            loops.splice(i, 1);
        }
    }
}

// ---------------------------------------------------------------------
//  YAŞLANDIR / GENÇLEŞTİR
// ---------------------------------------------------------------------
function ageMap(id, meta, dir)
{
    if (dir > 0)
    {
        if (id === "minecraft:stone" && meta === 0) return { id: "minecraft:cobblestone", meta: 0 };
        if (id === "minecraft:cobblestone") return { id: "minecraft:mossy_cobblestone", meta: 0 };
        if (id === "minecraft:stonebrick" && meta === 0) return { id: "minecraft:stonebrick", meta: Math.random() < 0.5 ? 1 : 2 };
    }
    else
    {
        if (id === "minecraft:mossy_cobblestone") return { id: "minecraft:cobblestone", meta: 0 };
        if (id === "minecraft:cobblestone") return { id: "minecraft:stone", meta: 0 };
        if (id === "minecraft:stonebrick" && (meta === 1 || meta === 2)) return { id: "minecraft:stonebrick", meta: 0 };
    }

    return null;
}

function doAge(c, s, st, dir)
{
    var R = Math.min(st.rad, radiusCap(st), 8);
    var cost = 12 + R * 2;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var w = s.getWorld();
    var r = ray(c, s, st);
    var o;

    if (r.blk !== null) o = { x: r.blk.x, y: r.blk.y, z: r.blk.z };
    else
    {
        var p = s.getPosition();

        o = { x: Math.floor(p.x), y: Math.floor(p.y) - 1, z: Math.floor(p.z) };
    }

    var items = [];

    for (var dx = -R; dx <= R; dx++)
    {
        for (var dy = -R; dy <= R; dy++)
        {
            for (var dz = -R; dz <= R; dz++)
            {
                var d2 = dx * dx + dy * dy + dz * dz;

                if (d2 > R * R) continue;

                var b = w.getBlock(o.x + dx, o.y + dy, o.z + dz);

                if (b.isAir()) continue;

                var id = normId(b.getBlockId());
                var meta = b.getMeta();
                var to = ageMap(id, meta, dir);

                if (to === null) continue;

                items.push({ x: o.x + dx, y: o.y + dy, z: o.z + dz, d: Math.sqrt(d2), bid: to.id, mid: to.meta, force: false, onlyAir: false,
                    orig: { id: id, meta: meta } });

                if (items.length >= MAX_USE_BLOCKS) break;
            }
        }
    }

    if (items.length === 0)
    {
        st.energy += st.opts.energy ? cost : 0;

        return dir > 0 ? "Yaşlandırılacak taş bulunamadı (taş, kırık taş, yosunlu taş)." : "Gençleştirilecek yaşlı taş bulunamadı.";
    }

    var n = enqueue(s.getName(), items, clamp(st.dur * 8, 30, 120), st.perm);
    var pos = s.getPosition();

    ps(s, "block.portal.trigger", pos.x, pos.y, pos.z, 0.7, dir > 0 ? 0.6 : 1.6);
    clockFx(s, pos.x, pos.y, pos.z, 2.0, 0, true);

    return (dir > 0 ? "Zaman hızlanıyor: " : "Zaman geri akıyor: ") + n + " blok" + (st.perm ? " (kalıcı)." : " (geçici).");
}

// ---------------------------------------------------------------------
//  ÇÖZME / ACİL DURUM
// ---------------------------------------------------------------------
function doRelease(c, s, st)
{
    var owner = s.getName();
    var n = 0;
    var i;

    for (i = freezes.length - 1; i >= 0; i--)
    {
        if (freezes[i].owner === owner) { endFreeze(freezes[i], s); freezes.splice(i, 1); n++; }
    }

    for (i = domes.length - 1; i >= 0; i--)
    {
        if (domes[i].owner === owner) { releaseDomeProjectiles(domes[i]); domes.splice(i, 1); n++; }
    }

    for (i = loops.length - 1; i >= 0; i--)
    {
        if (loops[i].owner === owner) { endLoop(loops[i]); loops.splice(i, 1); n++; }
    }

    return n > 0 ? "Zaman yeniden akıyor (" + n + " etki sonlandırıldı)." : "Sonlandırılacak etki yok.";
}

function doRestoreBlocks(c, s, st)
{
    var n = restoreAllBlocks(s.getName());

    return n > 0 ? "Bloklar geri alınıyor (" + n + ")." : "Geri alınacak blok değişikliği yok.";
}

// kayıtlı durum kaybolsa bile herkesin kilidini açar
function doPanic(c, s, st)
{
    var n = 0;
    var players = toArr(c.getServer().getEntities("@a"));

    for (var i = 0; i < players.length; i++)
    {
        players[i].unlockPosition();
        players[i].unlockRotation();
        n++;
    }

    var p = s.getPosition();
    var near = toArr(c.getServer().getEntities("@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z) + ",r=64]"));

    for (var k = 0; k < near.length; k++)
    {
        var e = near[k];

        if (e.isPlayer() || e.getMaxHp() <= 0) continue;

        if (!e.isAIEnabled()) { e.setAIEnabled(true); n++; }
        if (e.isPositionLocked()) { e.unlockPosition(); n++; }
    }

    freezes = [];
    domes = [];
    rewinds = [];

    return "Acil çözme tamamlandı (" + n + " varlık serbest).";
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

var K_BORDER = argb(255, 40, 160, 70);
var K_GOLD = argb(255, 255, 214, 90);
var K_DIM = argb(255, 140, 165, 145);

var TABS = [
    { id: "akis", name: "Zaman Akışı", key: 2 },
    { id: "geri", name: "Geri Sar", key: 3 },
    { id: "dongu", name: "Döngü & Çağ", key: 4 },
    { id: "ayar", name: "Ayarlar", key: 5 }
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
    l.color(color === undefined ? 0xc8ffc8 : color);
    l.labelAnchor(0, 0.5);

    return l;
}

function drawGem(g, cx, cy)
{
    g.shadow(cx - 10, cy - 10, 20, 20, argb(170, 40, 255, 90), argb(0, 40, 255, 90), 10);

    for (var dy = -7; dy <= 7; dy++)
    {
        var hw = 7 - Math.abs(dy);

        g.rect(cx - hw, cy + dy, hw * 2 + 1, 1, dy < 0 ? argb(255, 120, 255, 140) : argb(255, 20, 150, 60));
    }

    // saat göstergesi
    g.rect(cx, cy - 4, 1, 5, argb(255, 10, 60, 25));
    g.rect(cx, cy, 4, 1, argb(255, 10, 60, 25));
}

function drawFrame(ui)
{
    var g = ui.graphics();

    pos(g, 0, 0, PW, PH);

    g.shadow(0, 0, PW, PH, argb(160, 0, 0, 0), argb(0, 0, 0, 0), 14);
    g.gradient(0, 0, PW, PH, argb(247, 6, 22, 14), argb(247, 10, 40, 24));

    g.rect(0, 0, PW, 1, K_BORDER);
    g.rect(0, PH - 1, PW, 1, K_BORDER);
    g.rect(0, 0, 1, PH, K_BORDER);
    g.rect(PW - 1, 0, 1, PH, K_BORDER);

    g.rect(0, 0, 10, 2, K_GOLD); g.rect(0, 0, 2, 10, K_GOLD);
    g.rect(PW - 10, 0, 10, 2, K_GOLD); g.rect(PW - 2, 0, 2, 10, K_GOLD);
    g.rect(0, PH - 2, 10, 2, K_GOLD); g.rect(0, PH - 10, 2, 10, K_GOLD);
    g.rect(PW - 10, PH - 2, 10, 2, K_GOLD); g.rect(PW - 2, PH - 10, 2, 10, K_GOLD);

    g.gradient(1, 1, PW - 2, 28, argb(255, 22, 110, 52), argb(255, 8, 48, 24));
    g.rect(1, 29, PW - 2, 1, argb(255, 90, 160, 60));

    drawGem(g, 18, 15);

    g.text("ZAMAN TAŞI", 34, 6, K_GOLD);
    g.text("Eye of Agamotto  -  Strange", 34, 17, K_DIM);

    g.rect(6, 34, 88, 176, argb(90, 0, 0, 0));
    g.rect(6, 214, PW - 12, 16, argb(130, 0, 0, 0));
    g.rect(97, 34, 1, 176, argb(120, 40, 140, 70));

    g.text("1-4 Sekmeler    Enter Ana eylem    R Geri sar    Esc Kapat", PW / 2, 234, argb(255, 100, 130, 105), 0.5, 0);

    return g;
}

function flagText(st)
{
    var p = [];

    if (st.haste) p.push("HIZ");
    if (st.aura) p.push("AURA");

    for (var i = 0; i < loops.length; i++) if (loops[i].owner === st.owner) { p.push("DÖNGÜ"); break; }

    return p.join(" ");
}

function jobsText(owner)
{
    var f = 0, d = 0, r = 0, l = 0, i;

    for (i = 0; i < freezes.length; i++) if (freezes[i].owner === owner) f++;
    for (i = 0; i < domes.length; i++) if (domes[i].owner === owner) d++;
    for (i = 0; i < rewinds.length; i++) if (rewinds[i].owner === owner) r++;
    for (i = 0; i < loops.length; i++) if (loops[i].owner === owner) l++;

    return "Donuk alan " + f + "  |  Yavaş alan " + d + "  |  Sarma " + r + "  |  Döngü " + l;
}

function workText(owner)
{
    var n = 0, back = 0, k;

    for (k = 0; k < applyB.length; k++) if (applyB[k].owner === owner) n += applyB[k].items.length - applyB[k].idx;
    for (k = 0; k < revertB.length; k++) if (revertB[k].owner === owner) back += revertB[k].items.length - revertB[k].idx;

    if (n > 0) return "Blok " + n;
    if (back > 0) return "Geri " + back;

    return "";
}

function header(ui, st, owner)
{
    var head = ui.label(" ").id("head");

    pos(head, 0, 0, PW, 30);

    for (var i = 0; i < TABS.length; i++) head.keybind(TABS[i].key, "hk_" + TABS[i].id, TABS[i].name + " sekmesi");

    head.keybind(28, "hk_main", "Ana eylem");
    head.keybind(19, "hk_rewind", "Geri sar");

    var track = ui.label(" ").id("etrack");

    pos(track, 222, 8, 108, 9);
    track.background(argb(190, 0, 0, 0));

    var w = Math.max(1, Math.round(106 * st.energy / MAX_ENERGY));
    var fill = ui.label(" ").id("efill");

    pos(fill, 223, 9, w, 7);
    fill.background(st.energy < 25 ? argb(255, 255, 80, 60) : argb(255, 60, 230, 110));

    mkLabel(ui, st.opts.energy ? "ENERJİ " + Math.floor(st.energy) + "%" : "ENERJİ SINIRSIZ", "etxt", 222, 18, 108, 10, 0xc8ffc8);
    mkLabel(ui, flagText(st), "flags", 150, 5, 68, 10, 0x7affa0);
    mkLabel(ui, workText(owner), "work", 150, 17, 68, 10, 0x8ab59a);
}

function sideTabs(ui, st)
{
    for (var i = 0; i < TABS.length; i++)
    {
        var active = st.page === TABS[i].id;

        mkBtn(ui, (active ? "> " : "") + TABS[i].name, "tab_" + TABS[i].id, 10, 38 + i * 26, 80, 22, active ? 0x1f9a4a : 0x124a28,
            TABS[i].name + " sekmesi (" + (i + 1) + ")");
    }
}

function targetList(ui, st, x, y, w, h)
{
    var labels = [];

    for (var i = 0; i < st.targets.length; i++)
    {
        var t = st.targets[i];

        labels.push((t.player ? "[Oy] " : "") + t.name.substring(0, 10) + " " + Math.round(t.d) + "m");
    }

    st.tlabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(hedef yok)"]).id("tlist");

    pos(list, x, y, w, h);
    list.background(argb(110, 0, 0, 0));
    list.tooltip("Bir hedef seç");
}

function pageAkis(ui, g, st)
{
    g.text("YARIÇAP", 100, 36, K_GOLD);
    g.text("SÜRE (sn)", 218, 36, K_GOLD);

    var rad = ui.trackpad(st.rad).id("rad").limit(2, 12, true);

    pos(rad, 100, 46, 112, 16);
    rad.tooltip("Etki yarıçapı (güç seviyesi sınırlar)");

    var dur = ui.trackpad(st.dur).id("dur").limit(3, 20, true);

    pos(dur, 218, 46, 114, 16);
    dur.tooltip("Etki süresi (güç seviyesi sınırlar)");

    mkBtn(ui, "Zamanı Durdur", "f_freeze", 100, 72, 114, 22, 0x1f8a4a, "Çevredeki varlıkları ve havadaki mermileri dondurur");
    g.text("Çevreyi dondurur", 100, 97, K_DIM);

    mkBtn(ui, "Yavaşlatma Alanı", "f_slow", 218, 72, 114, 22, 0x2a7a6a, "Alanda mermiler ve düşmanlar yavaş akar");
    g.text("Zaman kabarcığı", 218, 97, K_DIM);

    var haste = ui.toggle("Hızlanma", st.haste).id("tg_haste");

    pos(haste, 100, 114, 114, 18);
    haste.tooltip("Hız, çabukluk ve ardıl görüntüler (enerji harcar)");
    g.text("Hız + ardıl görüntü", 100, 135, K_DIM);

    var aura = ui.toggle("Agamotto Aurası", st.aura).id("tg_aura");

    pos(aura, 218, 114, 114, 18);
    aura.tooltip("Ayaklarında dönen saat halkaları");
    g.text("Saat halkaları", 218, 135, K_DIM);

    mkBtn(ui, "Zamanı Çöz (tüm etkileri bitir)", "f_release", 100, 152, 232, 18, 0x4a5a1a, "Donmuş ve yavaşlatılmış her şeyi serbest bırakır");

    mkLabel(ui, jobsText(st.owner), "jobs", 100, 178, 232, 12, 0x8ab59a);

    mkBtn(ui, "ZAMANI DURDUR", "side_main", 10, 148, 80, 28, 0x1fa04e, "Zamanı Durdur (Enter)");
    mkBtn(ui, "Zamanı Çöz", "side_sec", 10, 180, 80, 20, 0x4a5a1a);
}

function pageGeri(ui, g, st)
{
    g.text("KAPSAM", 100, 36, K_GOLD);
    g.text("HEDEF", 100, 112, K_GOLD);
    g.text("SÜRE (sn)", 218, 36, K_GOLD);
    g.text("BÖLGE YARIÇAPI", 218, 68, K_GOLD);

    var scope = ui.stringList(SCOPES, st.scope).id("scope");

    pos(scope, 100, 46, 112, 62);
    scope.background(argb(110, 0, 0, 0));
    scope.tooltip("Kimin zamanı geri sarılacak");

    targetList(ui, st, 100, 122, 112, 62);

    mkLabel(ui, "Seçili: " + (st.sel ? st.sel.name : "baktığın hedef"), "seltxt", 100, 188, 112, 12, 0xc8ffc8);

    var rw = ui.trackpad(st.rw).id("rw").limit(1, 15, true);

    pos(rw, 218, 46, 114, 16);
    rw.tooltip("Kaç saniye geriye sarılacak (güç seviyesi sınırlar)");

    var snr = ui.trackpad(st.snr).id("snr").limit(2, 8, true);

    pos(snr, 218, 78, 114, 16);
    snr.tooltip("Bölge kaydı yarıçapı");

    mkBtn(ui, "Çıpa Kaydet", "r_anchor", 218, 102, 114, 18, 0x1f8a4a, "Konumunu ve canını kaydeder");
    mkBtn(ui, "Çıpaya Dön", "r_return", 218, 124, 114, 18, 0x1f8a4a, "Kayıtlı çıpaya döner, canını geri alır");
    mkBtn(ui, "Bölgeyi Kaydet", "r_snap", 218, 146, 114, 18, 0x2a7a6a, "Etrafındaki blokların anlık görüntüsünü alır");
    mkBtn(ui, "Bölgeyi Onar", "r_repair", 218, 168, 114, 18, 0x2a7a6a, "Kayıttan sonra bozulan blokları geri sarar");

    mkLabel(ui, "Kayıt: " + recordCount() + " varlık" + (st.opts.record ? "" : " (kayıt kapalı)"), "rinfo", 218, 190, 114, 12, 0x8ab59a);

    mkBtn(ui, "GERİ SAR", "side_main", 10, 148, 80, 28, 0x1fa04e, "Seçili kapsamı geri sarar (Enter / R)");
    mkBtn(ui, "Tam Sarma", "side_sec", 10, 180, 80, 20, 0x2a7a6a, "Varlıklar ve kayıtlı bölge birlikte geri sarılır");
}

function pageDongu(ui, g, st)
{
    g.text("HEDEF", 100, 36, K_GOLD);
    g.text("DÖNGÜ SÜRESİ (sn)", 218, 36, K_GOLD);
    g.text("TEKRAR", 218, 68, K_GOLD);
    g.text("ÇAĞ DEĞİŞTİR", 218, 148, K_GOLD);

    targetList(ui, st, 100, 46, 112, 104);

    mkLabel(ui, "Seçili: " + (st.sel ? st.sel.name : "baktığın hedef"), "seltxt", 100, 154, 112, 12, 0xc8ffc8);
    g.text("Yaşlandırma yarıçapı", 100, 174, K_DIM);
    g.text("Akış sekmesinden gelir.", 100, 185, K_DIM);

    var lp = ui.trackpad(st.lp).id("lp").limit(3, 12, true);

    pos(lp, 218, 46, 114, 16);
    lp.tooltip("Her döngünün süresi");

    var lc = ui.trackpad(st.lc).id("lc").limit(1, 10, true);

    pos(lc, 218, 78, 114, 16);
    lc.tooltip("Kaç kez başa dönecek");

    mkBtn(ui, "Döngüye Hapset", "d_loop", 218, 102, 114, 20, 0x1f8a4a, "Hedef her dönüşte konumuna ve canına sıfırlanır");
    mkBtn(ui, "Döngüyü Bitir", "d_end", 218, 126, 114, 16, 0x4a5a1a);

    mkBtn(ui, "Yaşlandır", "d_age", 218, 158, 55, 18, 0x6a4a1a, "Taş > kırık/yosunlu taş");
    mkBtn(ui, "Gençleştir", "d_young", 277, 158, 55, 18, 0x1f8a4a, "Yaşlı taş > taze taş");

    var perm = ui.toggle("Kalıcı", st.perm).id("tg_perm");

    pos(perm, 218, 180, 114, 14);
    perm.tooltip("Açıkken yaşlandırma geri dönmez");

    mkBtn(ui, "DÖNGÜYE HAPSET", "side_main", 10, 148, 80, 28, 0x1fa04e, "Döngüye hapset (Enter)");
    mkBtn(ui, "Listeyi Yenile", "refresh", 10, 180, 80, 20, 0x444444, "Yakındaki hedefleri yeniden tara");
}

function pageAyar(ui, g, st)
{
    g.text("ETKİLEŞİM", 100, 36, K_GOLD);
    g.text("GÜÇ SEVİYESİ", 100, 130, K_GOLD);
    g.text("DOST LİSTESİ", 100, 168, K_GOLD);

    var t1 = ui.toggle("Oyuncuları etkile", st.opts.players).id("tg_players");
    var t2 = ui.toggle("Mobları etkile", st.opts.mobs).id("tg_mobs");
    var t3 = ui.toggle("Enerji sistemi", st.opts.energy).id("tg_energy");
    var t4 = ui.toggle("Geçmiş kaydı (geri sarma için)", st.opts.record).id("tg_record");

    pos(t1, 100, 46, 232, 16);
    pos(t2, 100, 66, 232, 16);
    pos(t3, 100, 86, 232, 16);
    pos(t4, 100, 106, 232, 16);
    t3.tooltip("Kapalıyken güçler sınırsız kullanılır");
    t4.tooltip("Kapalıyken geri sarma çalışmaz");

    var pw = ui.trackpad(st.opts.power).id("power").limit(1, 3, true);

    pos(pw, 100, 140, 232, 16);
    pw.tooltip("Yarıçap, süre ve geri sarma sınırlarını artırır");

    var tb = ui.textbox().id("allyname").tooltip("Dost yapılacak oyuncunun adı...");

    pos(tb, 100, 178, 150, 16);
    tb.maxLength(32);

    mkBtn(ui, "Ekle / Çıkar", "ally", 254, 178, 78, 16, 0x1a4a2a, "Dostlar hiçbir zaman etkisinden etkilenmez");

    var names = Object.keys(st.allies);

    mkLabel(ui, names.length > 0 ? "Dostlar: " + names.join(", ") : "Dostlar: yok", "allies", 100, 198, 232, 10, 0x9acc9a);

    mkBtn(ui, "ACİL: Herkesi Çöz", "panic", 10, 148, 80, 28, 0x8a1a1a, "Tüm kilitleri ve donmuş varlıkları serbest bırakır");
    mkBtn(ui, "Blokları Geri Al", "blocks", 10, 180, 80, 20, 0x4a5a1a, "Geçici blok değişikliklerini hemen geri alır");
}

function buildUI(c, s, st)
{
    var ui = mappet.createUI(c, "panel").background().paused(false);
    var g = drawFrame(ui);

    header(ui, st, s.getName());
    sideTabs(ui, st);

    if (st.page === "akis") pageAkis(ui, g, st);
    else if (st.page === "geri") pageGeri(ui, g, st);
    else if (st.page === "dongu") pageDongu(ui, g, st);
    else pageAyar(ui, g, st);

    mkLabel(ui, "Hazır.", "status", 12, 215, PW - 24, 14, 0xc8ffc8);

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

    if (st.page === "geri" || st.page === "dongu") refreshTargets(c, s, st);

    st.uiOpen = true;
    s.openUI(buildUI(c, s, st));
}

function main(c)
{
    var s = c.getSubject();

    if (s === null || s === undefined || !s.isPlayer()) return;

    var st = getS(s.getName());

    st.page = "akis";
    ensureLoop(c);
    openPage(c, s, st);
}

function mainAction(c, s, st)
{
    if (st.page === "akis") return doFreeze(c, s, st);
    if (st.page === "geri") return startRewind(c, s, st, false);
    if (st.page === "dongu") return doLoop(c, s, st);

    return "";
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
    var tabHit = "";

    for (var t = 0; t < TABS.length; t++) if (id === "tab_" + TABS[t].id || id === "hk_" + TABS[t].id) tabHit = TABS[t].id;

    if (tabHit !== "" || id === "refresh")
    {
        if (tabHit !== "") st.page = tabHit;

        openPage(c, s, st);
        return;
    }

    if (id === "side_main" || id === "hk_main") msg = mainAction(c, s, st);
    else if (id === "hk_rewind") msg = startRewind(c, s, st, false);
    else if (id === "side_sec")
    {
        if (st.page === "akis") msg = doRelease(c, s, st);
        else if (st.page === "geri") msg = startRewind(c, s, st, true);
    }
    else if (id === "rad") { st.rad = clamp(data.getInt("rad"), 2, 12); msg = "Yarıçap: " + Math.min(st.rad, radiusCap(st)) + (st.rad > radiusCap(st) ? " (güç sınırı " + radiusCap(st) + ")" : ""); }
    else if (id === "dur") { st.dur = clamp(data.getInt("dur"), 3, 20); msg = "Süre: " + Math.min(st.dur, durCap(st)) + " sn" + (st.dur > durCap(st) ? " (güç sınırı " + durCap(st) + ")" : ""); }
    else if (id === "rw") { st.rw = clamp(data.getInt("rw"), 1, 15); msg = "Geri sarma: " + Math.min(st.rw, rewindCap(st)) + " sn" + (st.rw > rewindCap(st) ? " (güç sınırı " + rewindCap(st) + ")" : ""); }
    else if (id === "snr") { st.snr = clamp(data.getInt("snr"), 2, 8); msg = "Bölge yarıçapı: " + st.snr; }
    else if (id === "lp") { st.lp = clamp(data.getInt("lp"), 3, 12); msg = "Döngü süresi: " + st.lp + " sn"; }
    else if (id === "lc") { st.lc = clamp(data.getInt("lc"), 1, 10); msg = "Tekrar: " + st.lc; }
    else if (id === "f_freeze") msg = doFreeze(c, s, st);
    else if (id === "f_slow") msg = doSlow(c, s, st);
    else if (id === "f_release") msg = doRelease(c, s, st);
    else if (id === "tg_haste") { st.haste = !!data.getBoolean("tg_haste"); st.trail = []; msg = st.haste ? "Hızlanma açık." : "Hızlanma kapandı."; }
    else if (id === "tg_aura") { st.aura = !!data.getBoolean("tg_aura"); msg = st.aura ? "Agamotto aurası açık." : "Agamotto aurası kapandı."; }
    else if (id === "scope")
    {
        var v = String(data.getString("scope"));
        var si = SCOPES.indexOf(v);

        if (si >= 0) { st.scope = si; msg = "Kapsam: " + SCOPES[si]; }
    }
    else if (id === "tlist")
    {
        var tv = String(data.getString("tlist"));
        var idx = st.tlabels ? st.tlabels.indexOf(tv) : -1;

        if (idx >= 0 && st.targets[idx])
        {
            var tg = st.targets[idx];

            st.sel = { name: tg.name, player: tg.player, e: tg.e };
            setLabel(ctx, "seltxt", "Seçili: " + tg.name);
            msg = "Hedef seçildi: " + tg.name;
        }
    }
    else if (id === "r_anchor") msg = doAnchorSet(c, s, st);
    else if (id === "r_return") msg = doAnchorReturn(c, s, st);
    else if (id === "r_snap") msg = doSnapshot(c, s, st);
    else if (id === "r_repair") msg = doRepair(c, s, st);
    else if (id === "d_loop") msg = doLoop(c, s, st);
    else if (id === "d_end") msg = doLoopEnd(c, s, st);
    else if (id === "d_age") msg = doAge(c, s, st, 1);
    else if (id === "d_young") msg = doAge(c, s, st, -1);
    else if (id === "tg_perm") { st.perm = !!data.getBoolean("tg_perm"); msg = st.perm ? "Yaşlandırma KALICI olacak." : "Yaşlandırma geçici (süre sonunda geri döner)."; }
    else if (id === "tg_players") { st.opts.players = !!data.getBoolean("tg_players"); msg = "Oyuncuları etkileme: " + onoff(st.opts.players); }
    else if (id === "tg_mobs") { st.opts.mobs = !!data.getBoolean("tg_mobs"); msg = "Mobları etkileme: " + onoff(st.opts.mobs); }
    else if (id === "tg_energy") { st.opts.energy = !!data.getBoolean("tg_energy"); msg = "Enerji sistemi: " + onoff(st.opts.energy); }
    else if (id === "tg_record") { st.opts.record = !!data.getBoolean("tg_record"); msg = "Geçmiş kaydı: " + onoff(st.opts.record); }
    else if (id === "power") { st.opts.power = clamp(data.getInt("power"), 1, 3); msg = "Güç seviyesi: " + st.opts.power + "/3 (yarıçap " + radiusCap(st) + ", süre " + durCap(st) + ", sarma " + rewindCap(st) + " sn)"; }
    else if (id === "ally")
    {
        msg = doAlly(c, s, st, data.getString("allyname"));

        var names = Object.keys(st.allies);

        setLabel(ctx, "allies", names.length > 0 ? "Dostlar: " + names.join(", ") : "Dostlar: yok");
    }
    else if (id === "panic") msg = doPanic(c, s, st);
    else if (id === "blocks") msg = doRestoreBlocks(c, s, st);

    if (msg !== "") setLabel(ctx, "status", msg);

    liveUpdate(s, st, s.getName(), ctx);
}

function liveUpdate(s, st, owner, ctxIn)
{
    var ctx = ctxIn ? ctxIn : s.getUIContext();

    if (!ctx) { st.uiOpen = false; return; }

    try
    {
        var w = Math.max(1, Math.round(106 * st.energy / MAX_ENERGY));

        ctx.get("efill").w(w);
        ctx.get("efill").background(st.energy < 25 ? argb(255, 255, 80, 60) : argb(255, 60, 230, 110));
        ctx.get("etxt").label(st.opts.energy ? "ENERJİ " + Math.floor(st.energy) + "%" : "ENERJİ SINIRSIZ");
        ctx.get("flags").label(flagText(st));
        ctx.get("work").label(workText(owner));

        if (st.page === "akis") ctx.get("jobs").label(jobsText(owner));
        if (st.page === "geri") ctx.get("rinfo").label("Kayıt: " + recordCount() + " varlık" + (st.opts.record ? "" : " (kayıt kapalı)"));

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

        if (st.haste || st.aura || st.uiOpen || st.opts.record) active = true;

        if (me === undefined) continue;

        if (st.uiOpen && gt % 5 === 0) liveUpdate(me, st, owner, null);

        if (st.haste)
        {
            hasteStep(me, st);

            if (st.opts.energy)
            {
                st.energy = Math.max(0, st.energy - HASTE_DRAIN);

                if (st.energy <= 0) { st.haste = false; bar(me, "Enerji bitti: hızlanma kapandı."); }
            }
        }

        if (st.aura)
        {
            auraStep(me, st);

            if (st.opts.energy) st.energy = Math.max(0, st.energy - AURA_DRAIN);
        }
    }

    recordStep(c);

    if (freezes.length > 0) { freezeStep(c); active = true; }
    if (domes.length > 0) { domeStep(c); active = true; }
    if (rewinds.length > 0) { rewindStep(c); active = true; }
    if (loops.length > 0) { loopStep(c); active = true; }

    if (applyB.length > 0 || revertB.length > 0)
    {
        blockOps();
        active = true;
    }

    if (active) c.scheduleScript("tick", TICK);
    else looping = false;
}