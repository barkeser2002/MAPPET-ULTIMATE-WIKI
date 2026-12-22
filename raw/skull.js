// =====================================================================
//  KURU KAFALAR  -  Mistik guc scripti (Mappet 1.12.2)
//  Script adi: kuru_kafalar   (Mappet panelinde sonuna .js yazma)
//
//  Gucu acinca arkanda 5 dev kafatasi yukselir; her birinin agzindan
//  kirmizi bir isin cikip baktigin noktada birlesir.
//
//  Giris noktalari (tusa / item'a / komut blogu'na / katilma tetikleyicisine bagla):
//     main(c)          -> Guc panelini (GUI) acar
//     power_on(c)      -> Gucu dogrudan acar
//     power_off(c)     -> Gucu dogrudan kapatir
//     power_toggle(c)  -> Ac / kapat
//     salvo(c)         -> Buyuk kizil salvo (gucun acik olmasi gerekir)
//     restore(c)       -> Oyuncu girince acik kalan gucu yeniden baslatir
//
//  Panel: GUC / AYARLAR / EFEKTLER sekmeleri. Ayarlar oyuncunun kendi
//  state'lerinde kalici saklanir (sunucu yeniden baslasa da kaybolmaz).
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
//  Nashorn (ES5) uyumlu.
// =====================================================================

var TITLE_TXT = "KURU KAFALAR";
var SUB_TXT = "Kafatas\u0131 ordusu arkandan y\u00fckselir";
var CHAT = "\u00a74[\u00a7cKuru Kafalar\u00a74] \u00a7f";

var HIT_NPCS = false;                 // Mappet NPC'lerine de hasar verilsin mi
var SALVO_COOLDOWN = 200;             // buyuk salvo bekleme suresi (tick)
var SALVO_TICKS = 28;                 // buyuk salvo suresi (tick)

// varsayilan ayarlar (oyuncu panelden degistirebilir)
var DEF = { range: 30, dmg: 1, assist: 1, mobs: 1, players: 0, crouch: 0, fx: 1, glow: 1, quality: 2, size: 1 };

var PW = 300, PH = 292;

// ---------------------------------------------------------------- yardimcilar
function C(a, rgb) { return (a << 24) | (rgb & 0xffffff); }

function mix(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

function R(g, x, y, w, h, col)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    g.rect(Math.round(x), Math.round(y), iw, ih, col);
}

function GR(g, x, y, w, h, c1, c2, horiz)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    if (horiz) g.gradient(Math.round(x), Math.round(y), iw, ih, c1, c2, true);
    else g.gradient(Math.round(x), Math.round(y), iw, ih, c1, c2);
}

function TX(g, str, x, y, col, ax, ay)
{
    if (ax === undefined) g.text(String(str), Math.round(x), Math.round(y), col);
    else g.text(String(str), Math.round(x), Math.round(y), col, ax, ay);
}

function layer(ui, id)
{
    return ui.graphics().id(id).rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
}

function border(g, x, y, w, h, t, col)
{
    R(g, x, y, w, t, col);
    R(g, x, y + h - t, w, t, col);
    R(g, x, y, t, h, col);
    R(g, x + w - t, y, t, h, col);
}

function jget(key)
{
    var raw = mappet.get(key);

    if (raw === null || raw === undefined) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}

function jset(key, obj) { mappet.set(key, JSON.stringify(obj)); }

function nm(p) { return String(p.getName()); }

function worldTime(p) { return Number(p.getWorld().getTotalTime()); }

function resolvePlayer(c, key)
{
    var p = c.getSubject();

    if (!p)
    {
        var name = c.getValue(key || "skName");

        if (name) p = c.getServer().getPlayer(String(name));
    }

    return p;
}

// ---------------------------------------------------------------- ayarlar (oyuncu state'inde kalici)
function cfg(p, k)
{
    var st = p.getStates(), id = "sk." + k;

    return st.has(id) ? st.getNumber(id) : DEF[k];
}

function setCfg(p, k, v) { p.getStates().setNumber("sk." + k, v); }

function isOn(p) { return p.getStates().getNumber("sk.on") > 0; }

// ---------------------------------------------------------------- kafatasi (16x16)
//  # kemik   r kizil goz par\u0131ltisi   . bos
var SKULL = [
    "....########....",
    "..############..",
    ".##############.",
    ".##############.",
    "################",
    "###....##....###",
    "###....##....###",
    "###.rr.##.rr.###",
    "###.rr.##.rr.###",
    "################",
    ".######..######.",
    "..############..",
    "...##########...",
    "...#.##..##.#...",
    "...#.##..##.#...",
    "....########...."
];

// formasyon: sag (+), yukari, geri (oyuncunun arkasi)
var FORM = [
    { r: 0.0, u: 3.7, b: 3.4 },
    { r: -3.1, u: 2.9, b: 3.0 },
    { r: 3.1, u: 2.9, b: 3.0 },
    { r: -5.8, u: 2.0, b: 2.2 },
    { r: 5.8, u: 2.0, b: 2.2 }
];

var SKULL_STEP = 0.16;               // kafatasi piksel araligi (blok)
var SK_EVERY = [0, 8, 6, 4];         // kafatasi yenileme (tick)  [kalite 1..3]
var BEAM_EVERY = [0, 6, 4, 4];       // isin yenileme (tick)
var BEAM_STEP = [0, 0.8, 0.55, 0.4]; // isin parcacik araligi (blok)

// ---------------------------------------------------------------- parcacik / ses
function part(world, type, x, y, z, r, g, b)
{
    // reddust: n = 0 iken ofsetler renk (r,g,b) olur
    world.spawnParticles(type, true, x, y, z, 0, r, g, b, 1.0);
}

function snd(world, id, x, y, z, vol, pitch) { world.playSound(id, x, y, z, vol, pitch); }

function ptype(name)
{
    var t = mappet.getParticleType(name);

    return t;
}

// ---------------------------------------------------------------- geometri
function frame(p)
{
    var pos = p.getPosition(), yaw = p.getYaw() * Math.PI / 180;

    return {
        px: pos.x, py: pos.y, pz: pos.z,
        fx: -Math.sin(yaw), fz: Math.cos(yaw),      // ileri
        rx: -Math.cos(yaw), rz: -Math.sin(yaw)      // sag
    };
}

function skullCenter(F, i, size, e, bob)
{
    var S = FORM[i];

    return {
        x: F.px + F.rx * S.r * size - F.fx * S.b * size,
        y: F.py + S.u * size * e + bob * (i % 2 === 0 ? 0.12 : -0.12) - (1 - e) * 2.4,
        z: F.pz + F.rz * S.r * size - F.fz * S.b * size
    };
}

function mouthOf(F, ctr, size, e)
{
    var s = SKULL_STEP * size * e;

    return { x: ctr.x + F.fx * 0.2, y: ctr.y - 5 * s, z: ctr.z + F.fz * 0.2 };
}

// ---------------------------------------------------------------- cizim (parcacik)
function drawSkull(world, T, F, ctr, size, e, q, glow, fxOn)
{
    var s = SKULL_STEP * size * Math.max(0.35, e);

    for (var r = 0; r < 16; r++)
    {
        for (var c = 0; c < 16; c++)
        {
            var ch = SKULL[r].charAt(c);

            if (ch === ".") continue;

            if (ch === "#")
            {
                if (q === 1 && ((r + c) & 1) === 1) continue;
                if (q === 2 && ((r * 3 + c * 5) & 7) === 0) continue;
            }

            var ox = (c - 7.5) * s, oy = (7.5 - r) * s;
            var x = ctr.x + F.rx * ox, y = ctr.y + oy, z = ctr.z + F.rz * ox;

            if (ch === "#") part(world, T.dust, x, y, z, 0.96, 0.91, 0.8);
            else if (glow) part(world, T.dust, x, y, z, 1.0, 0.1, 0.06);
        }
    }
}

function drawBeam(world, T, mx, my, mz, ax, ay, az, step, thick)
{
    var dx = ax - mx, dy = ay - my, dz = az - mz;
    var len = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (len < 0.5) return;

    var n = Math.min(70, Math.floor(len / step));

    for (var i = 0; i <= n; i++)
    {
        var t = i / n;
        var x = mx + dx * t, y = my + dy * t, z = mz + dz * t;

        if (i % 3 === 0) part(world, T.dust, x, y, z, 1.0, 0.5, 0.4);
        else part(world, T.dust, x, y, z, 1.0, 0.06, 0.04);

        if (thick && i % 2 === 0)
        {
            part(world, T.dust, x + 0.14, y, z, 1.0, 0.1, 0.05);
            part(world, T.dust, x - 0.14, y, z, 1.0, 0.1, 0.05);
            part(world, T.dust, x, y + 0.14, z, 1.0, 0.1, 0.05);
            part(world, T.dust, x, y - 0.14, z, 1.0, 0.1, 0.05);
        }
    }
}

function distPointSeg(px, py, pz, ax, ay, az, bx, by, bz)
{
    var vx = bx - ax, vy = by - ay, vz = bz - az;
    var wx = px - ax, wy = py - ay, wz = pz - az;
    var l2 = vx * vx + vy * vy + vz * vz;
    var t = l2 > 0 ? (wx * vx + wy * vy + wz * vz) / l2 : 0;

    t = Math.max(0, Math.min(1, t));

    var cx = ax + vx * t - px, cy = ay + vy * t - py, cz = az + vz * t - pz;

    return Math.sqrt(cx * cx + cy * cy + cz * cz);
}

// ---------------------------------------------------------------- nisan / hasar
function entityCenter(e)
{
    var ep = e.getPosition();

    return { x: ep.x, y: ep.y + e.getHeight() * 0.55, z: ep.z };
}

function validTarget(p, e, mobs, players)
{
    if (!e || e.isSame(p)) return false;
    if (!e.isLivingBase()) return false;
    if (e.isPlayer()) return players;
    if (e.isNPC() && !HIT_NPCS) return false;

    try
    {
        var cn = String(e.getMinecraftEntity().getClass().getSimpleName());

        if (cn === "EntityArmorStand") return false;
    }
    catch (err) {}

    return mobs;
}

function scanEntities(world, x, y, z, range)
{
    var r = Math.min(range, 45);

    return world.getEntities(x - r, y - r, z - r, x + r, y + r, z + r);
}

// ---------------------------------------------------------------- guc dongusu
function startLoop(c, p, fresh)
{
    var name = nm(p);
    var L = jget("sk.loop." + name) || { tok: 0 };

    L.tok = (L.tok || 0) + 1;

    if (fresh)
    {
        L.age = 0;
        L.hits = 0;
        L.names = [];
        L.cd = 0;
        L.until = 0;
        L.ax = 0; L.ay = 0; L.az = 0; L.has = false;
    }

    L.run = true;
    jset("sk.loop." + name, L);

    c.setValue("skName", name);
    c.setValue("skTok", String(L.tok));
    c.scheduleScript("skTick", 2);
}

function stopLoop(p)
{
    var name = nm(p);
    var L = jget("sk.loop." + name);

    if (!L) return;

    L.tok = (L.tok || 0) + 1;
    L.run = false;
    jset("sk.loop." + name, L);
}

function activate(c, p)
{
    if (isOn(p)) return false;

    p.getStates().setNumber("sk.on", 1);
    startLoop(c, p, true);

    var pos = p.getPosition(), w = p.getWorld();

    snd(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.55, 1.5);
    p.send(CHAT + "Kafataslar\u0131 y\u00fckseliyor...");

    return true;
}

function deactivate(c, p)
{
    if (!isOn(p)) return false;

    var F = frame(p), w = p.getWorld(), T = { smoke: ptype("largesmoke"), flame: ptype("flame") };
    var size = cfg(p, "size");

    for (var i = 0; i < FORM.length; i++)
    {
        var ctr = skullCenter(F, i, size, 1, 0);

        w.spawnParticles(T.smoke, true, ctr.x, ctr.y, ctr.z, 6, 0.5, 0.5, 0.5, 0.02);
        w.spawnParticles(T.flame, true, ctr.x, ctr.y, ctr.z, 8, 0.5, 0.5, 0.5, 0.03);
    }

    snd(w, "minecraft:entity.skeleton.death", F.px, F.py, F.pz, 0.9, 0.6);

    p.getStates().setNumber("sk.on", 0);
    stopLoop(p);
    p.send(CHAT + "Kafataslar\u0131 da\u011f\u0131ld\u0131.");

    return true;
}

function salvoFire(c, p)
{
    if (!isOn(p)) { p.send(CHAT + "\u00d6nce g\u00fcc\u00fc aktif et."); return false; }

    var name = nm(p), L = jget("sk.loop." + name);

    if (!L) return false;

    var now = worldTime(p);

    if (now < (L.cd || 0))
    {
        p.send(CHAT + "Salvo haz\u0131r de\u011fil (" + Math.ceil(((L.cd || 0) - now) / 20) + " sn).");
        return false;
    }

    L.cd = now + SALVO_COOLDOWN;
    L.until = (L.age || 0) + SALVO_TICKS;
    jset("sk.loop." + name, L);

    var F = frame(p);

    snd(p.getWorld(), "minecraft:entity.wither.shoot", F.px, F.py, F.pz, 0.9, 0.7);
    snd(p.getWorld(), "minecraft:entity.guardian.attack", F.px, F.py, F.pz, 0.9, 0.5);

    return true;
}

function step(c, p, L)
{
    var world = p.getWorld();
    var q = Math.max(1, Math.min(3, Math.round(cfg(p, "quality"))));
    var size = Math.max(0.6, Math.min(1.6, cfg(p, "size")));
    var range = Math.max(8, Math.min(45, cfg(p, "range")));
    var glow = cfg(p, "glow") > 0, fxOn = cfg(p, "fx") > 0, assist = cfg(p, "assist") > 0;
    var T = { dust: ptype("reddust"), flame: ptype("flame"), smoke: ptype("largesmoke"), expl: ptype("explode") };
    var F = frame(p);

    L.age = (L.age || 0) + 2;

    var rise = Math.min(1, L.age / 26), e = 1 - Math.pow(1 - rise, 3);
    var bob = Math.sin(L.age * 0.12);
    var ctrs = [], mouths = [], i;

    for (i = 0; i < FORM.length; i++)
    {
        ctrs.push(skullCenter(F, i, size, e, bob));
        mouths.push(mouthOf(F, ctrs[i], size, e));
    }

    // dogus efekti
    if (L.age === 2 && fxOn)
    {
        for (i = 0; i < FORM.length; i++) world.spawnParticles(T.smoke, true, ctrs[i].x, ctrs[i].y - 1, ctrs[i].z, 5, 0.4, 0.2, 0.4, 0.01);
    }

    // kafatasi cizimi
    if (L.age % SK_EVERY[q] === 0 || L.age === 2)
    {
        for (i = 0; i < FORM.length; i++) drawSkull(world, T, F, ctrs[i], size, e, q, glow, fxOn);
    }

    var eyeY = F.py + p.getEyeHeight();
    var canFire = rise >= 1 && (cfg(p, "crouch") === 0 || p.isSneaking());
    var isSalvo = !!(L.until && L.age <= L.until);

    if (!canFire) { L.has = false; return; }

    // --- nisan noktasi
    var look = p.getLook();
    var ax, ay, az, hitEnt = null;
    var rt = p.rayTrace(range);

    if (rt && !rt.isMissed())
    {
        var hp = rt.getHitPosition();

        ax = hp.x; ay = hp.y; az = hp.z;

        if (rt.isEntity()) hitEnt = rt.getEntity();
    }
    else
    {
        ax = F.px + look.x * range; ay = eyeY + look.y * range; az = F.pz + look.z * range;
    }

    var mobs = cfg(p, "mobs") > 0, players = cfg(p, "players") > 0;
    var ents = null;

    if ((assist && !hitEnt) || (cfg(p, "dmg") > 0 && L.age % 10 === 0))
    {
        if (L.age % 4 === 0 || (L.age % 10 === 0)) ents = scanEntities(world, F.px, eyeY, F.pz, range);
    }

    // nisan yardimi: crosshair'e yakin en uygun canli
    if (assist && !hitEnt)
    {
        if (ents)
        {
            var best = -1, bx = 0, by = 0, bz = 0;

            for (i = 0; i < ents.length; i++)
            {
                var en = ents[i];

                if (!validTarget(p, en, mobs, players)) continue;

                var cc = entityCenter(en);
                var vx = cc.x - F.px, vy = cc.y - eyeY, vz = cc.z - F.pz;
                var d = Math.sqrt(vx * vx + vy * vy + vz * vz);

                if (d < 1 || d > range) continue;

                var cs = (vx * look.x + vy * look.y + vz * look.z) / d;

                if (cs > 0.965 && cs > best) { best = cs; bx = cc.x; by = cc.y; bz = cc.z; }
            }

            if (best > 0) { L.ax = bx; L.ay = by; L.az = bz; L.has = true; }
            else L.has = false;
        }

        if (L.has) { ax = L.ax; ay = L.ay; az = L.az; }
    }
    else if (hitEnt) { var hc = entityCenter(hitEnt); ax = hc.x; ay = hc.y; az = hc.z; L.has = false; }

    // --- isinlari ciz
    if (L.age % BEAM_EVERY[q] === 0)
    {
        for (i = 0; i < FORM.length; i++)
        {
            drawBeam(world, T, mouths[i].x, mouths[i].y, mouths[i].z, ax, ay, az, BEAM_STEP[q], isSalvo);

            if (fxOn) part(world, T.dust, mouths[i].x, mouths[i].y, mouths[i].z, 1.0, 0.7, 0.6);
        }

        if (fxOn)
        {
            world.spawnParticles(T.flame, true, ax, ay, az, isSalvo ? 12 : 5, 0.25, 0.25, 0.25, 0.02);
            world.spawnParticles(T.smoke, true, ax, ay, az, 1, 0.2, 0.2, 0.2, 0.0);
        }
    }

    if (fxOn && L.age % 24 === 0) snd(world, "minecraft:entity.guardian.attack", F.px, F.py, F.pz, 0.35, 0.6);

    // --- hasar (yarim saniyede bir)
    var dmg = cfg(p, "dmg");

    if (dmg > 0 && (L.age % 10 === 0) && ents)
    {
        var hp2 = dmg * 2 * (isSalvo ? 2 : 1), hitNow = 0;

        for (var k = 0; k < ents.length; k++)
        {
            var t = ents[k];

            if (!validTarget(p, t, mobs, players)) continue;

            var tc = entityCenter(t), tw = t.getWidth() * 0.5 + 0.85, hit = false;

            for (i = 0; i < FORM.length && !hit; i++)
            {
                if (distPointSeg(tc.x, tc.y, tc.z, mouths[i].x, mouths[i].y, mouths[i].z, ax, ay, az) < tw) hit = true;
            }

            if (hit)
            {
                t.damageAs(p, hp2);
                hitNow++;
                L.hits = (L.hits || 0) + 1;

                var nmv = String(t.getName());

                L.names = L.names || [];

                if (L.names.indexOf(nmv) < 0) { L.names.push(nmv); if (L.names.length > 3) L.names.shift(); }
            }
        }

        if (hitNow > 0 && fxOn) snd(world, "minecraft:entity.generic.explode", ax, ay, az, 0.25, 1.6);
    }
}

// zamanlayici: her 2 tick
function skTick(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var L = jget("sk.loop." + name);

    if (!L || String(L.tok) !== String(c.getValue("skTok"))) return;

    if (!isOn(p) || p.getHp() <= 0)
    {
        p.getStates().setNumber("sk.on", 0);
        L.run = false;
        jset("sk.loop." + name, L);

        return;
    }

    try { step(c, p, L); }
    catch (err) { mappet.getLogger().error("KURU KAFALAR hata: " + err); }

    jset("sk.loop." + name, L);

    // panel aciksa durum yazilarini tazele
    if (L.age % 10 === 0)
    {
        var ctx = p.getUIContext();

        if (ctx && !ctx.isClosed() && ctx.get("sk_dyn"))
        {
            drawDyn(ctx.get("sk_dyn"), p, L);
            ctx.sendToPlayer();
        }
    }

    c.scheduleScript("skTick", 2);
}

// ---------------------------------------------------------------- GUI cizimi
var GOLD = 0xc9a227, GOLD_L = 0xffe14d, BONE = 0xf5ead0;

// 12 piksel kafatasi simgesi (16x16 bitmap, olcek s)
function drawSkullIcon(g, x, y, s, glowA)
{
    for (var r = 0; r < 16; r++)
    {
        var c = 0;

        while (c < 16)
        {
            var ch = SKULL[r].charAt(c);

            if (ch === ".") { c++; continue; }

            var e = c + 1;

            while (e < 16 && SKULL[r].charAt(e) === ch) e++;

            if (ch === "#") R(g, x + c * s, y + r * s, (e - c) * s, s, C(0xff, mix(BONE, 0x6a5a3a, r / 20)));
            else R(g, x + c * s, y + r * s, (e - c) * s, s, C(glowA === undefined ? 0xff : glowA, 0xff2a1a));

            c = e;
        }
    }
}

function drawBase(g, tab)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);

    // cerceve + panel
    R(g, 0, 0, PW, PH, C(0xff, GOLD));
    R(g, 2, 2, PW - 4, PH - 4, C(0xff, 0x151515));
    R(g, 3, 3, PW - 6, 1, C(0x60, 0xffffff));

    // baslik
    GR(g, 2, 2, PW - 4, 46, C(0xff, 0x12100a), C(0xff, 0x4a3a08));
    GR(g, 2, 30, PW - 4, 18, C(0x00, 0x000000), C(0x50, GOLD));
    TX(g, TITLE_TXT, PW / 2, 13, GOLD_L, 0.5, 0);
    TX(g, SUB_TXT, PW / 2, 30, 0xc9c9c9, 0.5, 0);

    drawSkullIcon(g, 12, 12, 2, 0xff);
    drawSkullIcon(g, PW - 44, 12, 2, 0xff);

    // ayirici cizgi
    R(g, 16, 90, PW - 32, 1, C(0xff, GOLD));
    R(g, 16, 91, PW - 32, 1, C(0x40, GOLD));

    if (tab === 1)
    {
        TX(g, "I\u015f\u0131n menzili (blok)", PW / 2, 98, 0xdddddd, 0.5, 0);
        TX(g, "I\u015f\u0131n hasar\u0131 (kalp)  \u2022  0 = sadece g\u00f6rsel", PW / 2, 136, 0xdddddd, 0.5, 0);
    }
    else if (tab === 2)
    {
        TX(g, "Efekt kalitesi (1 hafif \u2022 3 y\u00fcksek)", PW / 2, 98, 0xdddddd, 0.5, 0);
        TX(g, "Kafatas\u0131 boyutu", PW / 2, 136, 0xdddddd, 0.5, 0);
        TX(g, "D\u00fc\u015f\u00fck kalite sunucuyu ve FPS'ini rahatlat\u0131r", PW / 2, 236, 0x5c5c5c, 0.5, 0);
        TX(g, "Ayarlar sadece senin g\u00fcc\u00fcn\u00fc etkiler", PW / 2, 248, 0x5c5c5c, 0.5, 0);
    }
}

// guc sekmesi: canli durum yazilari
function drawDyn(g, p, L)
{
    g.removeAll();

    var on = isOn(p);
    var running = !!(L && L.run);

    TX(g, on ? "\u25cf G\u00dc\u00c7: A\u00c7IK" : "\u25cf G\u00dc\u00c7: KAPALI", PW / 2, 100, on ? 0x55ff55 : 0xff5555, 0.5, 0);
    TX(g, on ? "Kafatas\u0131n \u0131\u015f\u0131n sa\u00e7\u0131yor" : "Be\u015f kafatas\u0131 arkandan y\u00fckselir", PW / 2, 114, 0x6c6c6c, 0.5, 0);

    var hits = L && L.hits ? L.hits : 0;

    TX(g, "Vurulan: ", PW / 2 - 4, 224, 0xffffff, 1, 0);
    TX(g, String(hits), PW / 2 - 2, 224, 0xffe14d);

    var names = L && L.names && L.names.length > 0 ? L.names.join(", ") : "(kimse vurulmad\u0131)";

    TX(g, names.length > 38 ? names.substring(0, 36) + ".." : names, PW / 2, 235, 0x6c6c6c, 0.5, 0);

    var cdLeft = 0;

    if (L && L.cd && p.getWorld()) cdLeft = Math.max(0, Math.ceil((L.cd - worldTime(p)) / 20));

    TX(g, "D\u00f6ng\u00fc: ", PW / 2 - 4, 246, 0xffffff, 1, 0);
    TX(g, running && on ? "\u00e7al\u0131\u015f\u0131yor" : "durdu", PW / 2 - 2, 246, running && on ? 0x55ff55 : 0xff5555);

    if (on) TX(g, cdLeft > 0 ? "Salvo: " + cdLeft + " sn" : "Salvo: haz\u0131r", PW / 2, 257, cdLeft > 0 ? 0xffb74d : 0x69f0ae, 0.5, 0);
}

// panel animasyonu (kafatasi gozleri, kor, kenar par\u0131ltisi)
function drawGuiFx(g, ph)
{
    g.removeAll();

    var a = Math.round(0x70 + 0x8f * (0.5 + 0.5 * Math.sin(ph * 0.5)));

    // goz par\u0131ltisi
    var sx = [12, PW - 44];

    for (var k = 0; k < 2; k++)
    {
        R(g, sx[k] + 6, 12 + 14, 8, 8, C(Math.round(a * 0.35), 0xff2a1a));
        R(g, sx[k] + 18, 12 + 14, 8, 8, C(Math.round(a * 0.35), 0xff2a1a));
        R(g, sx[k] + 8, 12 + 14, 4, 6, C(a, 0xff6a4a));
        R(g, sx[k] + 20, 12 + 14, 4, 6, C(a, 0xff6a4a));
    }

    // kenarda gezen altin isik
    var bx = (ph * 9) % (PW + 80) - 40;

    var lo = Math.max(2, bx - 30), hi = Math.min(PW - 2, bx + 30);

    if (hi > lo) GR(g, lo, 2, hi - lo, 2, C(0x00, 0xffe14d), C(0xff, 0xffe14d), true);

    var bx2 = PW - bx, lo2 = Math.max(2, bx2 - 30), hi2 = Math.min(PW - 2, bx2 + 30);

    if (hi2 > lo2) GR(g, lo2, PH - 4, hi2 - lo2, 2, C(0xff, 0xffe14d), C(0x00, 0xffe14d), true);

    // yukselen kor
    for (var e = 0; e < 7; e++)
    {
        var ex = 30 + ((e * 41 + ph * 2) % 240);
        var ey = 46 - ((ph * 1.5 + e * 13) % 44);
        var ea = Math.round(0xb0 * (1 - (46 - ey) / 44));

        if (ea > 8) R(g, ex, ey, 1, 1, C(ea, 0xff7a3a));
    }
}

// ---------------------------------------------------------------- GUI
function btn(ui, id, label, x, y, w, h, bg, enabled)
{
    var b = ui.button(label);

    b.id(id);
    b.background(bg);
    b.rx(0.5, x - PW / 2);
    b.ry(0.5, y - PH / 2);
    b.wh(w, h);

    if (enabled === false) b.enabled(false);

    return b;
}

function toggle(ui, id, label, x, y, w, state)
{
    var t = ui.toggle(label);

    t.id(id);
    t.state(state);
    t.rx(0.5, x - PW / 2);
    t.ry(0.5, y - PH / 2);
    t.wh(w, 20);

    return t;
}

function pad(ui, id, x, y, w, min, max, value, inc, integer)
{
    var t = ui.trackpad();

    t.id(id);
    t.limit(min, max, integer === true);
    t.increment(inc);
    t.value(value);
    t.rx(0.5, x - PW / 2);
    t.ry(0.5, y - PH / 2);
    t.wh(w, 20);

    return t;
}

function render(c, p, tab)
{
    var ui = mappet.createUI(c, "skHandler").background();
    var on = isOn(p), name = nm(p);
    var L = jget("sk.loop." + name);

    ui.paused(false);

    drawBase(layer(ui, "sk_bg"), tab);

    // sekmeler
    var tabs = [["G\u00dc\u00c7", 14], ["AYARLAR", 106], ["EFEKTLER", 198]];

    for (var i = 0; i < 3; i++)
    {
        var active = (i === tab);

        btn(ui, "sk_tab" + i, active ? "\u00a7e\u00a7l\u203a " + tabs[i][0] + " \u2039" : "\u00a77" + tabs[i][0], tabs[i][1], 58, 88, 24, active ? 0x8a6a00 : 0x23232d);
    }

    if (tab === 0)
    {
        drawDyn(layer(ui, "sk_dyn"), p, L);

        btn(ui, "sk_on", "\u00a7e\u00a7lG\u00fcc\u00fc Aktif Et", 30, 132, 240, 26, 0x8a6a00, !on);
        btn(ui, "sk_off", "\u00a7c\u00a7lG\u00fcc\u00fc Kapat", 30, 164, 240, 26, 0x4a1010, on);
        btn(ui, "sk_salvo", "\u00a7d\u00a7lK\u0131z\u0131l Salvo \u00a77(b\u00fcy\u00fck \u0131\u015f\u0131n)", 30, 196, 240, 22, 0x3a1a4a, on);
    }
    else if (tab === 1)
    {
        pad(ui, "sk_range", 30, 108, 240, 8, 45, cfg(p, "range"), 1, true);
        pad(ui, "sk_dmg", 30, 146, 240, 0, 10, cfg(p, "dmg"), 0.5, false);

        toggle(ui, "sk_assist", "Ni\u015fan yard\u0131m\u0131 (yak\u0131n canl\u0131y\u0131 yakala)", 30, 176, 240, cfg(p, "assist") > 0);
        toggle(ui, "sk_mobs", "Canl\u0131lara / mob'lara hasar ver", 30, 198, 240, cfg(p, "mobs") > 0);
        toggle(ui, "sk_players", "Oyunculara da hasar ver", 30, 220, 240, cfg(p, "players") > 0);
        toggle(ui, "sk_crouch", "Sadece \u00e7\u00f6melirken ate\u015fle", 30, 242, 240, cfg(p, "crouch") > 0);
    }
    else
    {
        pad(ui, "sk_quality", 30, 108, 240, 1, 3, cfg(p, "quality"), 1, true);
        pad(ui, "sk_size", 30, 146, 240, 0.6, 1.6, cfg(p, "size"), 0.1, false);

        toggle(ui, "sk_fx", "Ses ve par\u00e7ac\u0131k efektleri", 30, 176, 240, cfg(p, "fx") > 0);
        toggle(ui, "sk_glow", "G\u00f6zlerde k\u0131z\u0131l par\u0131lt\u0131", 30, 198, 240, cfg(p, "glow") > 0);
    }

    btn(ui, "sk_close", "Kapat", 95, 270, 110, 18, 0x23232d);

    drawGuiFx(layer(ui, "sk_fx"), 0);

    var root = ui.getCurrent();

    root.keybind(2, "sk_t0", "Guc");
    root.keybind(3, "sk_t1", "Ayarlar");
    root.keybind(4, "sk_t2", "Efektler");

    mappet.set("sk.tab." + name, tab);
    p.openUI(ui);
    startGuiFx(c, p);
}

function startGuiFx(c, p)
{
    var name = nm(p);
    var G = jget("sk.gfx." + name) || { tok: 0, ph: 0 };

    G.tok = (G.tok || 0) + 1;
    G.ph = 0;
    jset("sk.gfx." + name, G);

    c.setValue("skName", name);
    c.setValue("skGTok", String(G.tok));
    c.scheduleScript("skGuiFx", 3);
}

function skGuiFx(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var G = jget("sk.gfx." + name);

    if (!G || String(G.tok) !== String(c.getValue("skGTok"))) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("sk_fx")) return;

    G.ph = (G.ph || 0) + 1;
    jset("sk.gfx." + name, G);

    drawGuiFx(ctx.get("sk_fx"), G.ph);
    ctx.sendToPlayer();

    c.scheduleScript("skGuiFx", 3);
}

function skHandler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("sk_bg")) return;

    var last = String(ctx.getLast()), key = String(ctx.getHotkey());
    var id = key.length > 0 ? key : last;
    var data = ctx.getData();

    if (id === "sk_tab0" || id === "sk_t0") render(c, p, 0);
    else if (id === "sk_tab1" || id === "sk_t1") render(c, p, 1);
    else if (id === "sk_tab2" || id === "sk_t2") render(c, p, 2);
    else if (id === "sk_on") { activate(c, p); render(c, p, 0); }
    else if (id === "sk_off") { deactivate(c, p); render(c, p, 0); }
    else if (id === "sk_salvo")
    {
        salvoFire(c, p);

        if (ctx.get("sk_dyn")) drawDyn(ctx.get("sk_dyn"), p, jget("sk.loop." + nm(p)));
    }
    else if (id === "sk_close") p.closeUI();
    else if (id === "sk_range") setCfg(p, "range", Math.round(data.getDouble("sk_range")));
    else if (id === "sk_dmg") setCfg(p, "dmg", Math.round(data.getDouble("sk_dmg") * 2) / 2);
    else if (id === "sk_quality") setCfg(p, "quality", Math.max(1, Math.min(3, Math.round(data.getDouble("sk_quality")))));
    else if (id === "sk_size") setCfg(p, "size", Math.round(data.getDouble("sk_size") * 10) / 10);
    else if (id === "sk_assist") setCfg(p, "assist", data.getBoolean("sk_assist") ? 1 : 0);
    else if (id === "sk_mobs") setCfg(p, "mobs", data.getBoolean("sk_mobs") ? 1 : 0);
    else if (id === "sk_players") setCfg(p, "players", data.getBoolean("sk_players") ? 1 : 0);
    else if (id === "sk_crouch") setCfg(p, "crouch", data.getBoolean("sk_crouch") ? 1 : 0);
    else if (id === "sk_fx") setCfg(p, "fx", data.getBoolean("sk_fx") ? 1 : 0);
    else if (id === "sk_glow") setCfg(p, "glow", data.getBoolean("sk_glow") ? 1 : 0);
}

// ---------------------------------------------------------------- giris noktalari
function ensureRunning(c, p)
{
    if (!isOn(p)) return;

    var L = jget("sk.loop." + nm(p));

    if (!L || !L.run) startLoop(c, p, false);
}

function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    ensureRunning(c, p);
    render(c, p, 0);
}

function power_on(c) { var p = c.getSubject(); if (p) activate(c, p); }
function power_off(c) { var p = c.getSubject(); if (p) deactivate(c, p); }
function power_toggle(c) { var p = c.getSubject(); if (!p) return; if (isOn(p)) deactivate(c, p); else activate(c, p); }
function salvo(c) { var p = c.getSubject(); if (p) salvoFire(c, p); }
function restore(c) { var p = c.getSubject(); if (p) ensureRunning(c, p); }