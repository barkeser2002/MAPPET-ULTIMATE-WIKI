// =====================================================================
//  ZIHIN GUCU v2  -  Telepati: Oku  \u2022  Fisilda  \u2022  Koru   (Mappet 1.12.2)
//  Script adi: zihin_gucu   (Mappet panelinde sonuna .js yazma)
//
//  YENILIKLER (v2)
//   * ZIHIN RADARI: yakindaki zihinleri radarda gor, noktaya TIKLAYARAK sec.
//   * KADEMELI OKUMA: yuzey (niyet) -> derin (can, esya, duygu) -> tam (odagi, dusunce).
//     Zihin gucun yukseldikce derinlige daha hizli inersin.
//   * VURUSA KALAN SURE: hedef sana kosuyorsa "Vurusa 0.8 sn" geri sayimi.
//   * KALKAN MODLARI:  DUVAR (engeller) | YANILSAMA (okuyan sahte seyler gorur,
//     fark etmez) | AYNA (engeller + okuyani sersemletir ve kimligini aciga cikarir).
//   * ZIHIN PATLAMASI: seni okuyanlarin baglantisini koparir, yakindakileri sersemletir.
//   * ZIHNIMI TARA: seni su an kimin okudugunu ogren (guc ustunlugune gore).
//   * ZIHIN BAGI: iki oyuncu karsilikli onayla bag kurar; birbirinizin can ve
//     konumunu pusula oklariyla surekli hissedersiniz. Kalkani gecer.
//
//  ZIHIN GUCU (1-5): iki zihin karsilasinca guc yuksek olan ustun gelir.
//  Belirli oyunculara guc vermek icin:   var POWER = { "Oyuncu1": 5, "Oyuncu2": 4 };
//
//  GIRIS NOKTALARI (item / tus / komut blogu / katilma tetikleyicisine bagla)
//     main(c)          -> paneli acar
//     zihin_oku(c)     -> bakilan canliyi okumaya baslar
//     zihin_bitir(c)   -> okumayi bitirir
//     zihin_kalkan(c)  -> kalkani ac / kapat
//     zihin_dalga(c)   -> zihin patlamasi
//     zihin_tara(c)    -> kendi zihnini tara
//     zihin_yanit(c)   -> son mesaji gonderene yanit paneli
//     zihin_kabul(c)   -> gelen zihin bagi istegini kabul et
//     restore(c)       -> oyuncu girince kalkani / bagi yeniden canlandirir
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
//  Nashorn (ES5) uyumlu.
// =====================================================================

var TITLE_TXT = "Z\u0130H\u0130N G\u00dc\u00c7\u00dc";
var SUB_TXT = "Oku \u2022 F\u0131s\u0131lda \u2022 Koru";
var CHAT = "\u00a75[\u00a7dZihin\u00a75] \u00a7f";

var DEFAULT_POWER = 3;        // 1..5
var POWER = {};               // oyuncu adi -> zihin gucu (1..5)
var STAFF = [];               // girisim / okuma olaylarini bildirmek istedigin yetkili adlari

var READ_RANGE = 45;          // okuma / radar menzili (blok)  (en fazla 45)
var READ_COST = 15;           // okuma baslatma odak maliyeti
var READ_DRAIN = 1.5;         // okurken saniyede odak kaybi
var AIM_RANGE = 40;           // bakisla hedef secme menzili
var AIM_COS = 0.97;           // bakis hassasiyeti (yaklasik 14 derece)
var STAGE2 = 80;              // derin okuma icin gereken sure (tick) - zihin gucuyle azalir
var STAGE3 = 200;             // tam okuma icin gereken sure (tick)

var FOCUS_MAX = 100;
var FOCUS_REGEN = 1.6;        // kalkan kapaliyken saniyede odak
var SHIELD_DRAIN = 0.35;      // kalkan acikken saniyede odak kaybi
var SHIELD_MIN = 15;          // kalkan yukseltmek icin gereken odak
var SHIELD_LOCK = 200;        // kirilan kalkan kac tick yeniden kurulamaz (10 sn)
var BURST_COST = 40;          // zihin patlamasi maliyeti
var SCAN_COST = 10;           // zihin taramasi maliyeti
var BOND_REQ_TICKS = 1200;    // bag istegi gecerlilik suresi (60 sn)

var MSG_MAX = 140;            // mesaj uzunlugu siniri
var MSG_RANGE = 0;            // 0 = sinirsiz, >0: bu kadar blok

var DEF = { time: 20, path: 0, thoughts: 1, alerts: 1, backlash: 1, glow: 1, snd: 1, mobs: 1, smode: 0 };

var PW = 300, PH = 300;

// radar yerlesimi (panel icinde)
var RX = 16, RY = 98, RS = 132, RC = 66, RR = 62;

// ---------------------------------------------------------------- yardimcilar
function C(a, rgb) { return (a << 24) | (rgb & 0xffffff); }

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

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

function ptype(name) { return mappet.getParticleType(name); }

function part(world, type, x, y, z, r, g, b) { world.spawnParticles(type, true, x, y, z, 0, r, g, b, 1.0); }

function snd(world, id, x, y, z, vol, pitch) { world.playSound(id, x, y, z, vol, pitch); }

function clean(s) { return String(s).replace(/\u00a7./g, "").replace(/[\r\n]+/g, " "); }

function fmtTime(ticks)
{
    var s = Math.max(0, Math.ceil(ticks / 20)), m = Math.floor(s / 60), r = s % 60;

    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
}

function resolvePlayer(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var name = c.getValue("mzName");

        if (name) p = c.getServer().getPlayer(String(name));
    }

    return p;
}

function dist3(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }

// hedefe gore yon oku (oyuncunun bakisina gore)
var ARROWS = ["\u2191", "\u2197", "\u2192", "\u2198", "\u2193", "\u2199", "\u2190", "\u2196"];

function arrowTo(p, tpos)
{
    var pp = p.getPosition(), dx = tpos.x - pp.x, dz = tpos.z - pp.z;
    var yawTo = Math.atan2(-dx, dz) * 180 / Math.PI;
    var rel = yawTo - p.getYaw();

    while (rel > 180) rel -= 360;
    while (rel < -180) rel += 360;

    var idx = Math.round(rel / 45);

    if (idx < 0) idx += 8;

    return ARROWS[idx % 8];
}

// ---------------------------------------------------------------- ayarlar / durum (oyuncu state'inde kalici)
function pcfg(p, k)
{
    var st = p.getStates(), id = "mz." + k;

    return st.has(id) ? st.getNumber(id) : DEF[k];
}

function setPcfg(p, k, v) { p.getStates().setNumber("mz." + k, v); }

function powerOf(p)
{
    var n = nm(p);

    if (POWER[n] !== undefined) return clamp(POWER[n], 1, 5);

    var st = p.getStates();

    return st.has("mz.power") ? clamp(st.getNumber("mz.power"), 1, 5) : DEFAULT_POWER;
}

function shieldOn(p) { return p.getStates().getNumber("mz.shield") > 0; }

function smode(p) { return clamp(Math.round(pcfg(p, "smode")), 0, 2); }

var MODE_NAMES = ["Duvar", "Yan\u0131lsama", "Ayna"];

// odak: tembel (lazy) hesaplanir; kalkan acikken azalir, kapaliyken dolar
function focusSync(p)
{
    var st = p.getStates(), now = worldTime(p);
    var f = st.has("mz.focus") ? st.getNumber("mz.focus") : FOCUS_MAX;
    var ft = st.has("mz.ft") ? st.getNumber("mz.ft") : now;
    var dt = Math.max(0, (now - ft) / 20);
    var on = shieldOn(p);

    f = clamp(on ? f - SHIELD_DRAIN * dt : f + FOCUS_REGEN * dt, 0, FOCUS_MAX);

    st.setNumber("mz.focus", f);
    st.setNumber("mz.ft", now);

    if (on && f <= 0) shieldBreak(p);

    return f;
}

function focusAdd(p, d)
{
    var f = clamp(focusSync(p) + d, 0, FOCUS_MAX);

    p.getStates().setNumber("mz.focus", f);

    if (shieldOn(p) && f <= 0) shieldBreak(p);

    return f;
}

function trustList(p)
{
    var st = p.getStates();

    if (!st.has("mz.trust")) return [];

    var raw = String(st.getString("mz.trust")), out = [], parts = raw.split(",");

    for (var i = 0; i < parts.length; i++) if (parts[i].length > 0) out.push(parts[i]);

    return out;
}

function setTrust(p, list) { p.getStates().setString("mz.trust", list.join(",")); }

function bondName(p)
{
    var st = p.getStates();

    return st.has("mz.bond") ? String(st.getString("mz.bond")) : "";
}

function isTrusted(owner, name) { return trustList(owner).indexOf(name) >= 0 || bondName(owner) === name; }

function staffNotify(c, text)
{
    mappet.getLogger().info("[ZIHIN] " + text.replace(/\u00a7./g, ""));

    for (var i = 0; i < STAFF.length; i++)
    {
        var s = c.getServer().getPlayer(STAFF[i]);

        if (s) s.send(CHAT + text);
    }
}

// ---------------------------------------------------------------- okuyanlar kaydi (hedef -> okuyanlar)
function readersGet(tname, now)
{
    var arr = jget("mz.readers." + tname) || [], out = [];

    for (var i = 0; i < arr.length; i++) if (arr[i].u > now) out.push(arr[i]);

    return out;
}

function readersAdd(target, reader, until, now)
{
    var arr = readersGet(nm(target), now), rn = nm(reader), out = [];

    for (var i = 0; i < arr.length; i++) if (arr[i].n !== rn) out.push(arr[i]);

    out.push({ n: rn, p: powerOf(reader), u: until });
    jset("mz.readers." + nm(target), out);
}

function readersRemove(tname, rname, now)
{
    var arr = readersGet(tname, now), out = [];

    for (var i = 0; i < arr.length; i++) if (arr[i].n !== rname) out.push(arr[i]);

    jset("mz.readers." + tname, out);
}

// ---------------------------------------------------------------- kalkan
function shieldBreak(p)
{
    var st = p.getStates(), pos = p.getPosition(), w = p.getWorld();

    st.setNumber("mz.shield", 0);
    st.setNumber("mz.lock", worldTime(p) + SHIELD_LOCK);

    var T = { dust: ptype("reddust"), cloud: ptype("cloud") };

    for (var i = 0; i < 16; i++)
    {
        var a = i * Math.PI / 8;

        part(w, T.dust, pos.x + Math.cos(a) * 0.7, pos.y + 1.7, pos.z + Math.sin(a) * 0.7, 0.9, 0.2, 0.6);
    }

    w.spawnParticles(T.cloud, true, pos.x, pos.y + 1.7, pos.z, 8, 0.4, 0.3, 0.4, 0.05);
    snd(w, "minecraft:block.glass.break", pos.x, pos.y, pos.z, 0.9, 0.6);

    p.sendTitle("\u00a7cKALKAN KIRILDI");
    p.sendSubtitle("\u00a77Zihnin a\u00e7\u0131kta! (" + Math.round(SHIELD_LOCK / 20) + " sn toparlan\u0131yor)");
    p.send(CHAT + "\u00a7cZihinsel kalkan\u0131n k\u0131r\u0131ld\u0131! Odak t\u00fckendi.");
}

function raiseShield(c, p)
{
    var now = worldTime(p), st = p.getStates();

    if (shieldOn(p)) return false;

    if (now < st.getNumber("mz.lock"))
    {
        p.send(CHAT + "\u00a7cKalkan hen\u00fcz toparlanm\u0131yor (" + Math.ceil((st.getNumber("mz.lock") - now) / 20) + " sn).");

        return false;
    }

    if (focusSync(p) < SHIELD_MIN)
    {
        p.send(CHAT + "\u00a7cKalkan i\u00e7in yeterli odak\u0131n yok.");

        return false;
    }

    st.setNumber("mz.shield", 1);
    ensureLoop(c, p);

    var pos = p.getPosition();

    if (pcfg(p, "snd") > 0) snd(p.getWorld(), "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.5, 1.8);

    p.sendTitle("\u00a7dZ\u0130H\u0130NSEL KALKAN");
    p.sendSubtitle("\u00a77Mod: " + MODE_NAMES[smode(p)]);

    return true;
}

function lowerShield(p)
{
    if (!shieldOn(p)) return false;

    focusSync(p);
    p.getStates().setNumber("mz.shield", 0);

    var pos = p.getPosition();

    if (pcfg(p, "snd") > 0) snd(p.getWorld(), "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 0.5, 1.8);

    p.send(CHAT + "Kalkan\u0131 indirdin.");

    return true;
}

// kalkan etrafinda halka: moda gore renk
function shieldAura(p, tick)
{
    if (pcfg(p, "glow") <= 0) return;

    var pos = p.getPosition(), w = p.getWorld(), T = { dust: ptype("reddust") };
    var f = clamp(focusSync(p) / FOCUS_MAX, 0, 1), m = smode(p);
    var col = m === 0 ? [0.55 + 0.35 * f, 0.15, 0.95] : (m === 1 ? [0.3, 0.9, 0.95] : [0.95, 0.85, 0.3]);

    for (var i = 0; i < 8; i++)
    {
        var a = i * Math.PI / 4 + tick * 0.12;

        part(w, T.dust, pos.x + Math.cos(a) * 0.62, pos.y + 1.95 + Math.sin(tick * 0.2 + i) * 0.04, pos.z + Math.sin(a) * 0.62, col[0], col[1], col[2]);
    }
}

// ---------------------------------------------------------------- girisim (okuma / mesaj) ve savunma
function revealName(reader, target, force)
{
    return (force || powerOf(target) >= powerOf(reader)) ? nm(reader) : "Bilinmeyen biri";
}

function blockedFeedback(c, reader, target, cost, kind, mirror)
{
    var tp = target.getPosition(), w = target.getWorld(), T = { dust: ptype("reddust") };

    if (cost > 0) focusAdd(target, -cost);

    for (var i = 0; i < 10; i++)
    {
        var a = i * Math.PI / 5;

        part(w, T.dust, tp.x + Math.cos(a) * 0.65, tp.y + 1.9, tp.z + Math.sin(a) * 0.65, mirror ? 1.0 : 0.95, mirror ? 0.9 : 0.4, mirror ? 0.3 : 1.0);
    }

    if (pcfg(target, "snd") > 0) snd(w, "minecraft:block.anvil.land", tp.x, tp.y, tp.z, 0.35, 1.9);

    if (pcfg(target, "alerts") > 0)
    {
        target.sendTitle("\u00a75Zihnine girilmeye \u00e7al\u0131\u015f\u0131ld\u0131");
        target.sendSubtitle("\u00a77" + revealName(reader, target, mirror) + " \u2022 " + (mirror ? "ayna geri yans\u0131tt\u0131" : "kalkan\u0131n tuttu"));
    }

    target.send(CHAT + "\u00a77" + revealName(reader, target, mirror) + " zihnine " + (kind === "mesaj" ? "mesaj g\u00f6ndermeye" : "girmeye") + " \u00e7al\u0131\u015ft\u0131. \u00a78(-" + Math.round(cost) + " odak)");

    reader.sendTitle("\u00a78Zihinsel bir duvar");
    reader.sendSubtitle(mirror ? "\u00a7eAyna seni geri yans\u0131tt\u0131!" : "\u00a77Geri itildin");

    if (pcfg(target, "backlash") > 0 || mirror)
    {
        var pot = mappet.getPotion("slowness");

        if (pot) reader.applyPotion(pot, mirror ? 80 : 50, 1, false);

        if (mirror)
        {
            var bl = mappet.getPotion("blindness");

            if (bl) reader.applyPotion(bl, 50, 0, false);
        }
    }

    staffNotify(c, "\u00a7d" + nm(reader) + " \u00a77\u2192 \u00a7d" + nm(target) + " \u00a77(" + kind + ", engellendi)");
}

// sonuc: { ok, partial, decoy }
function intrusion(c, reader, target, kind)
{
    var rn = nm(reader);

    if (isTrusted(target, rn)) return { ok: true, partial: false, decoy: false };

    if (shieldOn(target) && focusSync(target) > 0)
    {
        var m = smode(target);

        if (kind === "mesaj")
        {
            blockedFeedback(c, reader, target, 6, kind, m === 2);

            return { ok: false, partial: false, decoy: false };
        }

        var f = focusSync(target);
        var att = powerOf(reader) + Math.random() * 2;
        var def = powerOf(target) + 0.5 + f / FOCUS_MAX;

        if (m === 2)
        {
            // AYNA: her zaman yansitir, daha pahali, okuyanin kimligi acik
            blockedFeedback(c, reader, target, 10 + 4 * powerOf(reader), kind, true);

            return { ok: false, partial: false, decoy: false };
        }

        if (m === 1)
        {
            // YANILSAMA: okuyan ustun degilse sahte veri gorur ve fark etmez
            focusAdd(target, -5);

            if (att > def)
            {
                if (pcfg(target, "alerts") > 0)
                {
                    target.sendTitle("\u00a7bYan\u0131lsama \u00e7\u00f6zd\u00fc");
                    target.sendSubtitle("\u00a77Birisi ger\u00e7e\u011fi g\u00f6rd\u00fc");
                }

                return { ok: true, partial: true, decoy: false };
            }

            if (pcfg(target, "alerts") > 0) target.sendActionBar("\u00a7b\u2726 Yan\u0131lsaman " + revealName(reader, target, false) + " zihnini yan\u0131lt\u0131yor");

            return { ok: true, partial: false, decoy: true };
        }

        if (att > def)
        {
            focusAdd(target, -25);

            if (pcfg(target, "alerts") > 0)
            {
                target.sendTitle("\u00a7cKALKANIN DEL\u0130ND\u0130");
                target.sendSubtitle("\u00a77Birisi zihnine s\u0131zd\u0131!");
            }

            return { ok: true, partial: true, decoy: false };
        }

        blockedFeedback(c, reader, target, 8 + 4 * powerOf(reader), kind, false);

        return { ok: false, partial: false, decoy: false };
    }

    return { ok: true, partial: false, decoy: false };
}

// kalkan olmasa da guclu zihin okumayi hissedebilir
function senseRead(reader, target)
{
    if (pcfg(target, "alerts") <= 0) return;

    var tp = powerOf(target), rp = powerOf(reader);

    if (tp > rp || (tp === rp && Math.random() < 0.5))
    {
        target.sendActionBar("\u00a78Zihninde bir yabanc\u0131 varl\u0131k hissettin...");
    }
}

// ---------------------------------------------------------------- zihin bagi
function bondPartner(c, p)
{
    var n = bondName(p);

    return n.length > 0 ? c.getServer().getPlayer(n) : null;
}

function bondRequest(c, p, tname)
{
    var t = c.getServer().getPlayer(tname);

    if (!t || t.isSame(p)) { p.send(CHAT + "\u00a7cBa\u011f kurulacak oyuncu bulunamad\u0131."); return false; }
    if (bondName(p).length > 0) { p.send(CHAT + "\u00a7cZaten bir zihin ba\u011f\u0131n var (\u00a7d" + bondName(p) + "\u00a7c). \u00d6nce kopar."); return false; }
    if (bondName(t).length > 0) { p.send(CHAT + "\u00a7c" + nm(t) + " zaten ba\u011fl\u0131."); return false; }

    jset("mz.breq." + nm(t), { from: nm(p), t: worldTime(p) });

    t.sendTitle("\u00a76Zihin ba\u011f\u0131 iste\u011fi");
    t.sendSubtitle("\u00a77" + nm(p) + " zihnini ba\u011flamak istiyor");
    t.send(CHAT + "\u00a76" + nm(p) + " \u00a7fseninle zihinsel ba\u011f kurmak istiyor. \u00a77Panel \u2192 SESS\u0130Z sekmesinden kabul et.");
    p.send(CHAT + "\u00a77Ba\u011f iste\u011fi g\u00f6nderildi \u2192 \u00a76" + nm(t));

    return true;
}

function bondPending(p)
{
    var q = jget("mz.breq." + nm(p));

    if (!q) return null;

    if (worldTime(p) - q.t > BOND_REQ_TICKS) return null;

    return q;
}

function bondAccept(c, p)
{
    var q = bondPending(p);

    if (!q) { p.send(CHAT + "\u00a7cBekleyen bir ba\u011f iste\u011fi yok."); return false; }

    var o = c.getServer().getPlayer(q.from);

    if (!o) { p.send(CHAT + "\u00a7c" + q.from + " \u00e7evrimd\u0131\u015f\u0131."); return false; }
    if (bondName(o).length > 0 || bondName(p).length > 0) { p.send(CHAT + "\u00a7cBa\u011f kurulamad\u0131."); return false; }

    o.getStates().setString("mz.bond", nm(p));
    p.getStates().setString("mz.bond", nm(o));
    jset("mz.breq." + nm(p), null);

    var pos = p.getPosition();

    snd(p.getWorld(), "minecraft:block.beacon.power_select", pos.x, pos.y, pos.z, 0.7, 1.4);

    o.sendTitle("\u00a76ZIHIN BA\u011eI");
    o.sendSubtitle("\u00a77" + nm(p) + " ile zihinleriniz birle\u015fti");
    p.sendTitle("\u00a76ZIHIN BA\u011eI");
    p.sendSubtitle("\u00a77" + nm(o) + " ile zihinleriniz birle\u015fti");

    ensureLoop(c, p);
    ensureLoop(c, o);

    staffNotify(c, "\u00a76" + nm(o) + " \u00a77\u21c4 \u00a76" + nm(p) + " \u00a77zihin ba\u011f\u0131 kurdu.");

    return true;
}

function bondBreak(c, p)
{
    var n = bondName(p);

    if (n.length === 0) return false;

    var o = c.getServer().getPlayer(n);

    p.getStates().setString("mz.bond", "");

    if (o)
    {
        o.getStates().setString("mz.bond", "");
        o.send(CHAT + "\u00a77" + nm(p) + " zihin ba\u011f\u0131n\u0131 kopard\u0131.");
    }

    p.send(CHAT + "\u00a77Zihin ba\u011f\u0131n\u0131 kopard\u0131n.");

    return true;
}

// ba\u011f bilgisi satiri (aksiyon cubugu icin)
function bondLine(c, p)
{
    var o = bondPartner(c, p);

    if (!o) return "";

    if (o.getDimension() !== p.getDimension()) return "\u00a76\u21c4 " + nm(o) + " \u00a78(farkl\u0131 boyut)";

    var d = Math.round(dist3(p.getPosition(), o.getPosition()));

    return "\u00a76\u21c4 " + nm(o) + " " + arrowTo(p, o.getPosition()) + " \u00a77" + d + "m \u00a7c\u2764" + Math.round(o.getHp()) + "/" + Math.round(o.getMaxHp());
}

// ---------------------------------------------------------------- zihin okuma: niyet analizi
function itemKind(e)
{
    try
    {
        var s = e.getMainItem();

        if (!s || s.isEmpty()) return { kind: "bos", name: "bo\u015f el" };

        var id = String(s.getItem().getId()).toLowerCase();
        var name = String(s.getDisplayName());

        if (id.indexOf("bow") >= 0 || id.indexOf("gun") >= 0 || id.indexOf("rifle") >= 0 || id.indexOf("pistol") >= 0) return { kind: "menzilli", name: name };
        if (id.indexOf("wand") >= 0 || id.indexOf("staff") >= 0 || id.indexOf("book") >= 0 || id.indexOf("spell") >= 0 || id.indexOf("scroll") >= 0) return { kind: "buyu", name: name };
        if (id.indexOf("sword") >= 0 || id.indexOf("axe") >= 0 || id.indexOf("blade") >= 0 || id.indexOf("dagger") >= 0 || id.indexOf("hammer") >= 0) return { kind: "yakin", name: name };

        return { kind: "diger", name: name };
    }
    catch (err)
    {
        return { kind: "bos", name: "?" };
    }
}

var INTENTS = {
    vurmak: { text: "Sana vurmak \u00fczere!", short: "VURMAK \u00dcZERE", conf: 0.92, danger: true },
    nisan: { text: "Ni\u015fan al\u0131yor (menzilli sald\u0131r\u0131)", short: "N\u0130\u015eAN ALIYOR", conf: 0.85, danger: true },
    buyu: { text: "B\u00fcy\u00fc haz\u0131rl\u0131yor", short: "B\u00dcY\u00dc HAZIRLIYOR", conf: 0.8, danger: true },
    atilis: { text: "Sana do\u011fru at\u0131l\u0131yor", short: "SANA DO\u011eRU", conf: 0.78, danger: true },
    kacis: { text: "Geri \u00e7ekiliyor / ka\u00e7\u0131yor", short: "KA\u00c7IYOR", conf: 0.8, danger: false },
    zipla: { text: "Havaya s\u0131\u00e7rad\u0131", short: "SI\u00c7RIYOR", conf: 0.6, danger: false },
    yan: { text: "Yandan dolan\u0131yor", short: "DOLANIYOR", conf: 0.65, danger: true },
    pusu: { text: "Pusuya yat\u0131yor", short: "PUSUDA", conf: 0.7, danger: true },
    bekle: { text: "Ba\u015fka y\u00f6ne bak\u0131yor, bekliyor", short: "BEKL\u0130YOR", conf: 0.6, danger: false },
    izle: { text: "Seni izliyor", short: "\u0130Z\u0130L\u0130YOR", conf: 0.55, danger: false },
    dusun: { text: "Ne yapaca\u011f\u0131n\u0131 d\u00fc\u015f\u00fcn\u00fcyor", short: "D\u00dc\u015e\u00dcN\u00dcYOR", conf: 0.4, danger: false }
};

function mkIntent(id, danger)
{
    var b = INTENTS[id];

    return { id: id, text: b.text, short: b.short, conf: b.conf, danger: danger === undefined ? b.danger : danger };
}

// Z: oturum (son konum / hiz)  -> { id, text, short, conf, danger }
function analyze(p, t, Z)
{
    var tp = t.getPosition(), pp = p.getPosition();
    var dx = pp.x - tp.x, dy = (pp.y + 1.0) - (tp.y + 1.0), dz = pp.z - tp.z;
    var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var look = t.getLook();
    var facing = dist > 0.05 ? (look.x * dx + look.y * dy + look.z * dz) / dist : 1;
    var hd = Math.sqrt(dx * dx + dz * dz);
    var sp = Math.sqrt(Z.vx * Z.vx + Z.vz * Z.vz) * 20;           // blok/sn
    var approach = (sp > 0.2 && hd > 0.05) ? (Z.vx * 20 * dx + Z.vz * 20 * dz) / (sp * hd) : 0;
    var it = itemKind(t);
    var sneak = false, air = false;

    try { sneak = t.isSneaking(); air = !t.isOnGround(); } catch (e) {}

    Z.dist = dist;
    Z.item = it;
    Z.facing = facing;
    Z.sp = sp;

    if (dist <= 3.4 && facing > 0.8 && (it.kind === "yakin" || it.kind === "bos" || it.kind === "diger")) return mkIntent("vurmak");
    if (it.kind === "menzilli" && facing > 0.93 && dist > 3.5) return mkIntent("nisan");
    if (it.kind === "buyu" && facing > 0.9) return mkIntent("buyu");
    if (approach > 0.6 && sp > 3.5 && facing > 0.55 && dist < 14) return mkIntent("atilis", dist < 8);
    if (approach < -0.5 && sp > 3) return mkIntent("kacis");
    if (air && Z.vy > 0.08) return mkIntent("zipla");
    if (sp > 3 && Math.abs(approach) < 0.35) return mkIntent("yan", dist < 8);
    if (sneak && sp < 1) return mkIntent("pusu", dist < 7);
    if (sp < 0.4 && facing < 0.3) return mkIntent("bekle");
    if (sp < 0.4) return mkIntent("izle");

    return mkIntent("dusun");
}

// yanilsama kalkani: sahte (ama makul) niyet
function fakeIntent(Z, real, age)
{
    if (!Z.fakeId || age > (Z.fakeUntil || 0))
    {
        var ids = ["kacis", "bekle", "izle", "dusun", "pusu", "yan", "zipla"], pick = real.id;

        while (pick === real.id) pick = ids[Math.floor(Math.random() * ids.length)];

        Z.fakeId = pick;
        Z.fakeUntil = age + 60;
    }

    return mkIntent(Z.fakeId, false);
}

var EMOTIONS = { vurmak: "\u00f6fkeli", nisan: "odaklanm\u0131\u015f", buyu: "kararl\u0131", atilis: "h\u0131rsl\u0131", kacis: "korkmu\u015f", zipla: "tetikte", yan: "s\u0131nay\u0131c\u0131", pusu: "sab\u0131rl\u0131", bekle: "sakin", izle: "tedirgin", dusun: "karars\u0131z" };

function emotionOf(a, hpFrac)
{
    if (hpFrac < 0.3) return "paniklemi\u015f";

    return EMOTIONS[a.id] || "belirsiz";
}

var THOUGHTS = {
    vurmak: ["Tam vaktidir... vuraca\u011f\u0131m.", "A\u00e7\u0131\u011f\u0131n\u0131 g\u00f6rd\u00fcm.", "\u015eimdi!"],
    nisan: ["Nefesimi tutmal\u0131y\u0131m...", "Tam hedefte.", "Bir at\u0131\u015f yeter."],
    buyu: ["S\u00f6zc\u00fckler dilimin ucunda...", "G\u00fcc\u00fc topluyorum."],
    atilis: ["Ona yeti\u015fmeliyim!", "Yak\u0131n d\u00f6v\u00fc\u015fte \u00fcst\u00fcn\u00fcm."],
    kacis: ["Burada kalamam...", "Geri \u00e7ekilmeliyim.", "Bu iyi de\u011fil."],
    zipla: ["Havadan yakalayay\u0131m."],
    yan: ["Arkas\u0131na ge\u00e7ebilirsem...", "A\u00e7\u0131 de\u011fi\u015ftiriyorum."],
    pusu: ["Sessiz ol... sessiz.", "Beklemeliyim, hen\u00fcz de\u011fil."],
    bekle: ["Etraf sakin.", "Bir ses mi duydum?"],
    izle: ["Beni fark etti mi?", "Dikkatli olmal\u0131y\u0131m."],
    dusun: ["Ne yapmal\u0131y\u0131m...", "Kafam kar\u0131\u015f\u0131k."],
    yarali: ["\u00c7ok yaral\u0131y\u0131m... dayanamayaca\u011f\u0131m.", "Can\u0131m \u00e7ekiliyor."]
};

function thoughtFor(a, hpFrac, n)
{
    var arr = (hpFrac < 0.3) ? THOUGHTS.yarali : (THOUGHTS[a.id] || THOUGHTS.dusun);

    return arr[n % arr.length];
}

// hedefin su an baktigi canli (varsa)
function focusOf(t)
{
    try
    {
        var ray = t.rayTrace(24);

        if (ray && ray.isEntity()) return String(ray.getEntity().getName());
    }
    catch (err) {}

    return "bo\u015fluk";
}

// ---------------------------------------------------------------- dongu (token'li)
function ensureLoop(c, p)
{
    var name = nm(p);
    var L = jget("mz.loop." + name) || { tok: 0, age: 0, read: null };

    if (L.run && worldTime(p) - (L.t || 0) <= 40) return;

    L.tok = (L.tok || 0) + 1;
    L.t = worldTime(p);
    L.run = true;
    jset("mz.loop." + name, L);

    c.setValue("mzName", name);
    c.setValue("mzTok", String(L.tok));
    c.scheduleScript("mzTick", 2);
}

function endRead(p, L, why)
{
    if (!L.read) return;

    var n = L.read.name, tn = L.read.tname;

    L.read = null;
    p.sendActionBar("");
    p.send(CHAT + "Zihin okumas\u0131 bitti: \u00a7d" + n + " \u00a78(" + why + ")");

    if (tn) readersRemove(tn, nm(p), worldTime(p));
}

function readStep(c, p, L)
{
    var Z = L.read, server = c.getServer();

    if (!server.entityExists(Z.uuid)) { endRead(p, L, "hedef kayboldu"); return false; }

    var t = server.getEntity(Z.uuid);

    if (!t || t.getHp() <= 0) { endRead(p, L, "hedef \u00f6ld\u00fc"); return false; }
    if (t.getDimension() !== p.getDimension()) { endRead(p, L, "farkl\u0131 boyut"); return false; }
    if (L.age >= Z.until) { endRead(p, L, "s\u00fcre doldu"); return false; }

    if (focusAdd(p, -READ_DRAIN * 0.1) <= 0) { endRead(p, L, "odak t\u00fckendi"); return false; }

    var tp = t.getPosition(), pp = p.getPosition();
    var dist = dist3(tp, pp);

    if (dist > READ_RANGE + 10) { endRead(p, L, "menzil d\u0131\u015f\u0131"); return false; }

    // hiz (blok/tick, 2 tick'te bir ornek) ve yaklasma hizi
    var nvx = (tp.x - Z.lx) / 2, nvy = (tp.y - Z.ly) / 2, nvz = (tp.z - Z.lz) / 2;

    Z.vx = Z.vx * 0.5 + nvx * 0.5;
    Z.vy = Z.vy * 0.5 + nvy * 0.5;
    Z.vz = Z.vz * 0.5 + nvz * 0.5;
    Z.lx = tp.x; Z.ly = tp.y; Z.lz = tp.z;

    var closing = Z.pd !== undefined ? (Z.pd - dist) / 2 * 20 : 0;     // blok/sn (+ = yaklasiyor)

    Z.cl = (Z.cl || 0) * 0.6 + closing * 0.4;
    Z.pd = dist;

    var a = analyze(p, t, Z);

    if (Z.decoy) a = fakeIntent(Z, a, L.age);

    var hpFrac = t.getMaxHp() > 0 ? t.getHp() / t.getMaxHp() : 1;
    var world = p.getWorld(), T = { dust: ptype("reddust") };
    var el = L.age - Z.start, sc = 1.4 - 0.1 * powerOf(p);
    var depth = Z.partial ? 1 : (el >= STAGE3 * sc ? 3 : (el >= STAGE2 * sc ? 2 : 1));

    if (depth > (Z.depth || 1))
    {
        Z.depth = depth;
        p.sendTitle("\u00a7dDerin okuma: seviye " + depth);
        p.sendSubtitle(depth === 2 ? "\u00a77Can, e\u015fya ve duygu a\u00e7\u0131ld\u0131" : "\u00a77Odak ve d\u00fc\u015f\u00fcnceler a\u00e7\u0131ld\u0131");

        if (pcfg(p, "snd") > 0) snd(world, "minecraft:block.note.pling", pp.x, pp.y, pp.z, 0.5, 0.6 + depth * 0.4);
    }

    Z.depth = depth;

    // vurusa kalan sure tahmini
    var eta = -1;

    if (!Z.decoy && Z.cl > 0.8 && dist > 3.3 && (a.id === "atilis" || a.id === "vurmak")) eta = (dist - 3.3) / Z.cl;
    else if (!Z.decoy && a.id === "vurmak") eta = 0.3;

    if (Z.last !== a.id) { Z.last = a.id; Z.lastAt = L.age; }

    Z.intent = a;
    Z.eta = eta;

    // ekran gosterimi
    if (L.age % 4 === 0)
    {
        var line = "\u00a75\u25c9 \u00a7d" + Z.name + " \u00a78\u2502 " + (a.danger ? "\u00a7c" : "\u00a7f") + a.text;

        if (eta >= 0 && eta < 3) line += " \u00a78\u2502 \u00a7cVuru\u015fa " + eta.toFixed(1) + "s";

        if (Z.partial) line += " \u00a78(bulan\u0131k)";
        else
        {
            line += " \u00a78\u2502 \u00a77" + Math.round(a.conf * 100) + "% \u00a78\u2502 \u00a77" + Math.round(dist) + "m";

            if (depth >= 2) line += " \u00a78\u2502 \u00a7c\u2764" + Math.round(t.getHp()) + "/" + Math.round(t.getMaxHp()) + " \u00a78\u2502 \u00a77" + Z.item.name + " \u00a78\u2502 \u00a7e" + emotionOf(a, hpFrac);
            if (depth >= 3) line += " \u00a78\u2502 \u00a7dodak: " + focusOf(t);
        }

        var bl = bondLine(c, p);

        if (bl.length > 0) line += "   " + bl;

        p.sendActionBar(line);
    }

    // yuzey dusunceleri (derin okumadan itibaren)
    if (pcfg(p, "thoughts") > 0 && depth >= 2 && !Z.partial && L.age % 60 === 0 && L.age > Z.start)
    {
        Z.tn = (Z.tn || 0) + 1;
        p.send(CHAT + "\u00a78\u00a7o" + Z.name + " d\u00fc\u015f\u00fcn\u00fcyor: \u00a77\u00a7o\"" + thoughtFor(a, hpFrac, Z.tn) + "\"");
    }

    // tehlike uyarisi
    if (a.danger && a.conf >= 0.75 && L.age - (Z.lastAlert || -999) > 30)
    {
        Z.lastAlert = L.age;
        p.sendTitle("\u00a7c\u26a0 " + a.short);
        p.sendSubtitle("\u00a77" + Z.name + (eta >= 0 && eta < 3 ? " \u2022 vuru\u015fa " + eta.toFixed(1) + " sn" : " hamlesini yapmadan \u00f6nce okundu"));

        if (pcfg(p, "snd") > 0) snd(world, "minecraft:block.note.bass", pp.x, pp.y, pp.z, 0.7, 0.7);
    }

    // tahmin yolu (herkese gorunur parcaciklar; varsayilan kapali)
    if (pcfg(p, "path") > 0 && L.age % 6 === 0)
    {
        var hv = Math.sqrt(Z.vx * Z.vx + Z.vz * Z.vz);
        var sp = Math.min(0.6, hv);
        var hx = hv > 0.001 ? Z.vx / hv : 0;
        var hz = hv > 0.001 ? Z.vz / hv : 0;

        for (var k = 1; k <= 4; k++)
        {
            part(world, T.dust, tp.x + hx * sp * 10 * k * 0.5, tp.y + 0.2, tp.z + hz * sp * 10 * k * 0.5, 0.7, 0.3, 1.0);
        }

        part(world, T.dust, tp.x, tp.y + t.getHeight() + 0.25, tp.z, 0.8, 0.4, 1.0);
    }

    return true;
}

function mzTick(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var L = jget("mz.loop." + name);

    if (!L || String(L.tok) !== String(c.getValue("mzTok"))) return;

    if (p.getHp() <= 0)
    {
        if (L.read) readersRemove(L.read.tname, name, worldTime(p));

        L.read = null;
        L.run = false;
        jset("mz.loop." + name, L);

        return;
    }

    L.age = (L.age || 0) + 2;
    L.t = worldTime(p);

    var any = false;

    try
    {
        if (shieldOn(p))
        {
            focusSync(p);

            if (shieldOn(p))
            {
                any = true;

                if (L.age % 4 === 0) shieldAura(p, L.age);
            }
        }

        if (L.read && readStep(c, p, L)) any = true;

        // zihin bagi: partner cevrimiciyse surekli his
        var partner = bondPartner(c, p);

        if (partner)
        {
            any = true;

            if (!L.read && L.age % 20 === 0) p.sendActionBar(bondLine(c, p));
        }
    }
    catch (err)
    {
        mappet.getLogger().error("ZIHIN GUCU hata: " + err);
    }

    if (!any) { L.run = false; jset("mz.loop." + name, L); return; }

    jset("mz.loop." + name, L);

    // panel aciksa yazilari tazele
    if (L.age % 10 === 0)
    {
        var ctx = p.getUIContext();

        if (ctx && !ctx.isClosed() && ctx.get("mz_dyn"))
        {
            drawDyn(ctx.get("mz_dyn"), c, p, L);
            ctx.sendToPlayer();
        }
    }

    c.scheduleScript("mzTick", 2);
}

// ---------------------------------------------------------------- okuma baslat
function aimEntity(c, p)
{
    try
    {
        var ray = p.rayTrace(AIM_RANGE);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isLivingBase() && !e.isSame(p)) return e;
        }
    }
    catch (err) {}

    var pos = p.getPosition(), eyeY = pos.y + p.getEyeHeight(), look = p.getLook(), world = p.getWorld();
    var r = Math.min(AIM_RANGE, 45);
    var list = world.getEntities(pos.x - r, eyeY - r, pos.z - r, pos.x + r, eyeY + r, pos.z + r);
    var best = null, bc = AIM_COS;

    for (var i = 0; i < list.length; i++)
    {
        var t = list[i];

        if (!t || t.isSame(p) || !t.isLivingBase()) continue;

        var tp = t.getPosition();
        var vx = tp.x - pos.x, vy = tp.y + 0.9 - eyeY, vz = tp.z - pos.z;
        var d = Math.sqrt(vx * vx + vy * vy + vz * vz);

        if (d < 1 || d > AIM_RANGE) continue;

        var cs = (vx * look.x + vy * look.y + vz * look.z) / d;

        if (cs > bc) { bc = cs; best = t; }
    }

    return best;
}

function startRead(c, p, t)
{
    if (!t || !t.isLivingBase() || t.isSame(p))
    {
        p.send(CHAT + "\u00a7cOkunacak bir zihin bulunamad\u0131.");

        return false;
    }

    if (t.getDimension() !== p.getDimension()) { p.send(CHAT + "\u00a7cHedef farkl\u0131 bir boyutta."); return false; }

    var pp = p.getPosition(), tp = t.getPosition();
    var dist = dist3(pp, tp);

    if (dist > READ_RANGE) { p.send(CHAT + "\u00a7cHedef menzil d\u0131\u015f\u0131nda (" + Math.round(dist) + " / " + READ_RANGE + " blok)."); return false; }

    if (focusSync(p) < READ_COST) { p.send(CHAT + "\u00a7cOkuma i\u00e7in yeterli odak\u0131n yok."); return false; }

    var partial = false, decoy = false, tname = t.isPlayer() ? nm(t) : String(t.getName());

    if (t.isPlayer())
    {
        var res = intrusion(c, p, t, "oku");

        if (!res.ok) { focusAdd(p, -READ_COST * 0.5); return false; }

        partial = res.partial;
        decoy = res.decoy;

        if (!res.partial && !res.decoy && !isTrusted(t, nm(p))) senseRead(p, t);
    }

    focusAdd(p, -READ_COST);

    var name = nm(p);
    var L = jget("mz.loop." + name) || { tok: 0, age: 0 };
    var dur = clamp(pcfg(p, "time"), 5, 60) * 20;

    if (L.read) endRead(p, L, "yeni okuma");

    L.age = L.age || 0;
    L.read = {
        uuid: String(t.getUniqueId()), name: tname, tname: t.isPlayer() ? tname : "", start: L.age, until: L.age + dur,
        partial: partial, decoy: decoy, depth: 1,
        lx: tp.x, ly: tp.y, lz: tp.z, vx: 0, vy: 0, vz: 0, last: "", lastAt: 0, lastAlert: -999, tn: 0
    };

    jset("mz.loop." + name, L);
    ensureLoop(c, p);

    if (t.isPlayer()) readersAdd(t, p, worldTime(p) + dur, worldTime(p));

    var w = p.getWorld();

    if (pcfg(p, "snd") > 0) snd(w, "minecraft:block.enchantment_table.use", pp.x, pp.y, pp.z, 0.6, 0.7);

    var T = { ench: ptype("enchantmenttable") };

    w.spawnParticles(T.ench, true, pp.x, pp.y + 1.9, pp.z, 14, 0.35, 0.3, 0.35, 0.6);

    p.sendTitle("\u00a7d" + tname.toUpperCase());
    p.sendSubtitle(partial ? "\u00a78Zihin bulan\u0131k okunuyor..." : "\u00a77Zihni okunuyor...");
    p.send(CHAT + "\u00a7d" + tname + " \u00a7fzihnini okumaya ba\u015flad\u0131n. \u00a78(" + Math.round(dur / 20) + " sn)" + (partial ? " \u00a78Kalkan\u0131 deldin ama okuma bulan\u0131k." : ""));

    if (t.isPlayer()) staffNotify(c, "\u00a7d" + name + " \u00a77\u2192 \u00a7d" + tname + " \u00a77zihin okuyor" + (decoy ? " (yan\u0131lsama)" : ""));

    return true;
}

function stopRead(c, p)
{
    var name = nm(p), L = jget("mz.loop." + name);

    if (!L || !L.read) return false;

    endRead(p, L, "elle bitirildi");
    jset("mz.loop." + name, L);

    return true;
}

// ---------------------------------------------------------------- patlama / tarama
function zihinDalga(c, p)
{
    if (focusSync(p) < BURST_COST) { p.send(CHAT + "\u00a7cZihin patlamas\u0131 i\u00e7in yeterli odak\u0131n yok (" + BURST_COST + ")."); return false; }

    focusAdd(p, -BURST_COST);

    var now = worldTime(p), pos = p.getPosition(), w = p.getWorld(), name = nm(p);
    var arr = readersGet(name, now), cut = 0, i;

    for (i = 0; i < arr.length; i++)
    {
        var r = c.getServer().getPlayer(arr[i].n);

        if (!r) continue;

        var rl = jget("mz.loop." + arr[i].n);

        if (rl && rl.read && rl.read.tname === name)
        {
            rl.read = null;
            jset("mz.loop." + arr[i].n, rl);
            r.sendActionBar("");
            r.sendTitle("\u00a7cBA\u011eLANTI KOPTU");
            r.sendSubtitle("\u00a77Zihinsel bir dalga seni geri f\u0131rlatt\u0131");

            var bl = mappet.getPotion("blindness");

            if (bl) r.applyPotion(bl, 40, 0, false);

            cut++;
        }
    }

    jset("mz.readers." + name, []);

    // yakindaki oyuncular sersemler
    var all = c.getServer().getAllPlayers(), slow = mappet.getPotion("slowness");

    for (i = 0; i < all.length; i++)
    {
        var o = all[i];

        if (!o || o.isSame(p) || o.getDimension() !== p.getDimension()) continue;

        if (dist3(pos, o.getPosition()) <= 8 && !isTrusted(p, nm(o)) && slow) o.applyPotion(slow, 40, 1, false);
    }

    var T = { dust: ptype("reddust") };

    for (var ring = 1; ring <= 3; ring++)
    {
        for (var k = 0; k < 20; k++)
        {
            var a = k * Math.PI / 10;

            part(w, T.dust, pos.x + Math.cos(a) * ring * 1.2, pos.y + 1.0, pos.z + Math.sin(a) * ring * 1.2, 0.8, 0.3, 1.0);
        }
    }

    snd(w, "minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 0.4, 1.8);
    snd(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.2, 2.0);

    p.sendTitle("\u00a7dZ\u0130H\u0130N PATLAMASI");
    p.sendSubtitle("\u00a77" + cut + " ba\u011flant\u0131 kopar\u0131ld\u0131");

    return true;
}

function zihinTara(c, p)
{
    if (focusSync(p) < SCAN_COST) { p.send(CHAT + "\u00a7cTarama i\u00e7in yeterli odak\u0131n yok."); return false; }

    focusAdd(p, -SCAN_COST);

    var arr = readersGet(nm(p), worldTime(p));

    if (arr.length === 0) p.send(CHAT + "\u00a77Zihnin \u015fu an temiz. Kimse seni okumuyor.");
    else
    {
        p.send(CHAT + "\u00a7cZihnin okunuyor! \u00a77(" + arr.length + " okuyucu)");

        for (var i = 0; i < arr.length; i++)
        {
            var known = powerOf(p) >= arr[i].p;

            p.send(CHAT + "\u00a78\u2022 " + (known ? "\u00a7d" + arr[i].n : "\u00a77Bilinmeyen bir zihin") + " \u00a78(g\u00fc\u00e7 " + (known ? arr[i].p : "?") + ", " + Math.ceil((arr[i].u - worldTime(p)) / 20) + " sn kald\u0131)");
        }
    }

    var bn = bondName(p);

    if (bn.length > 0) p.send(CHAT + "\u00a76\u21c4 Zihin ba\u011f\u0131: \u00a7f" + bn);

    return true;
}

// ---------------------------------------------------------------- sessiz iletisim
function inboxPush(name, from, text)
{
    var box = jget("mz.inbox." + name) || [];

    box.push({ f: from, t: text });

    while (box.length > 5) box.shift();

    jset("mz.inbox." + name, box);
    mappet.set("mz.last." + name, from);
}

function deliver(c, p, t, text)
{
    var from = nm(p);

    t.send("\u00a75\u00a7o[Zihin] \u00a7d\u00a7o" + from + "\u00a77\u00a7o: \u00a7f\u00a7o" + text);

    if (pcfg(t, "alerts") > 0) t.sendActionBar("\u00a75\u2726 \u00a7dZihin mesaj\u0131: \u00a7f" + from);

    inboxPush(nm(t), from, text);

    var tp = t.getPosition(), w = t.getWorld(), pp = p.getPosition();

    if (pcfg(t, "snd") > 0) snd(w, "minecraft:entity.vex.ambient", tp.x, tp.y, tp.z, 0.25, 1.9);

    if (pcfg(p, "glow") > 0)
    {
        var T = { ench: ptype("enchantmenttable") };

        w.spawnParticles(T.ench, true, tp.x, tp.y + 1.9, tp.z, 10, 0.3, 0.25, 0.3, 0.5);
        p.getWorld().spawnParticles(T.ench, true, pp.x, pp.y + 1.9, pp.z, 6, 0.3, 0.25, 0.3, 0.4);
    }
}

function sendThought(c, p, tname, raw)
{
    var text = clean(raw).substring(0, MSG_MAX);

    if (text.length === 0) { p.send(CHAT + "\u00a7cBo\u015f mesaj g\u00f6nderilemez."); return false; }

    var t = c.getServer().getPlayer(tname);

    if (!t || t.isSame(p)) { p.send(CHAT + "\u00a7cAl\u0131c\u0131 bulunamad\u0131."); return false; }

    if (MSG_RANGE > 0 && bondName(p) !== tname)
    {
        if (t.getDimension() !== p.getDimension() || dist3(p.getPosition(), t.getPosition()) > MSG_RANGE)
        {
            p.send(CHAT + "\u00a7cZihin ba\u011flant\u0131s\u0131 i\u00e7in \u00e7ok uzaks\u0131n (" + MSG_RANGE + " blok).");

            return false;
        }
    }

    var res = intrusion(c, p, t, "mesaj");

    if (!res.ok) return false;

    deliver(c, p, t, text);
    p.send(CHAT + "\u00a77\u0130letildi \u2192 \u00a7d" + nm(t) + "\u00a77: \u00a78\u00a7o" + text);

    return true;
}

function broadcastTrusted(c, p, raw)
{
    var list = trustList(p), n = 0, text = clean(raw).substring(0, MSG_MAX), bn = bondName(p);

    if (text.length === 0) { p.send(CHAT + "\u00a7cBo\u015f mesaj g\u00f6nderilemez."); return 0; }

    if (bn.length > 0 && list.indexOf(bn) < 0) list.push(bn);

    for (var i = 0; i < list.length; i++)
    {
        var t = c.getServer().getPlayer(list[i]);

        if (t && !t.isSame(p)) { deliver(c, p, t, text); n++; }
    }

    p.send(CHAT + (n > 0 ? "\u00a77G\u00fcvenilir " + n + " zihne yay\u0131n yap\u0131ld\u0131." : "\u00a7cG\u00fcvenilir listende \u00e7evrimi\u00e7i kimse yok."));

    return n;
}

// ---------------------------------------------------------------- radar
// yakindaki zihinler: { x, y (radar merkezine gore piksel), uuid, name, kind, dist }
function radarDots(c, p)
{
    var pos = p.getPosition(), yaw = p.getYaw() * Math.PI / 180, world = p.getWorld();
    var fx = -Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = -Math.sin(yaw);
    var r = Math.min(READ_RANGE, 45), sc = RR / READ_RANGE, out = [];
    var list = world.getEntities(pos.x - r, pos.y - r, pos.z - r, pos.x + r, pos.y + r, pos.z + r);
    var bn = bondName(p), mobs = pcfg(p, "mobs") > 0;

    for (var i = 0; i < list.length; i++)
    {
        var t = list[i];

        if (!t || t.isSame(p) || !t.isLivingBase() || t.getHp() <= 0) continue;

        var isP = t.isPlayer();

        if (!isP && !mobs) continue;

        var tp = t.getPosition(), dx = tp.x - pos.x, dz = tp.z - pos.z;
        var d = Math.sqrt(dx * dx + dz * dz);

        if (d > READ_RANGE) continue;

        var kind = "mob", name = String(t.getName());

        if (isP)
        {
            name = nm(t);
            kind = "player";

            if (bn === name) kind = "bond";
            else if (shieldOn(t) && powerOf(p) > powerOf(t)) kind = "closed";
        }

        out.push({
            x: (dx * rx + dz * rz) * sc, y: -(dx * fx + dz * fz) * sc,
            uuid: String(t.getUniqueId()), name: name, kind: kind, dist: d
        });
    }

    // partner menzil disinda olsa da kenarda gosterilir
    if (bn.length > 0)
    {
        var o = c.getServer().getPlayer(bn), has = false;

        for (var k = 0; k < out.length; k++) if (out[k].name === bn) has = true;

        if (o && !has && o.getDimension() === p.getDimension())
        {
            var op = o.getPosition(), ox = op.x - pos.x, oz = op.z - pos.z, od = Math.sqrt(ox * ox + oz * oz);
            var px = (ox * rx + oz * rz) / od * (RR - 3), py = -(ox * fx + oz * fz) / od * (RR - 3);

            out.push({ x: px, y: py, uuid: String(o.getUniqueId()), name: bn, kind: "bond", dist: od });
        }
    }

    return out;
}

function dotColor(kind)
{
    if (kind === "bond") return 0xffd54f;
    if (kind === "player") return 0xe1bbff;
    if (kind === "closed") return 0x7d7da0;

    return 0x8a8aa8;
}

function drawRadarDots(g, dots, selu, ph)
{
    var pulse = Math.round(0x70 + 0x8f * (0.5 + 0.5 * Math.sin(ph * 0.6)));

    for (var i = 0; i < dots.length; i++)
    {
        var d = dots[i], x = RX + RC + d.x, y = RY + RC + d.y, col = dotColor(d.kind), big = (d.kind === "player" || d.kind === "bond");

        if (d.kind === "closed")
        {
            border(g, x - 2, y - 2, 5, 5, 1, C(0xff, col));
        }
        else
        {
            R(g, x - (big ? 2 : 1), y - (big ? 2 : 1), big ? 5 : 3, big ? 5 : 3, C(0xff, col));
            R(g, x - 3, y - 3, 7, 7, C(0x30, col));
        }

        if (d.uuid === selu) border(g, x - 5, y - 5, 11, 11, 1, C(pulse, 0xffffff));
    }
}

function drawRadarSweep(g, ph)
{
    for (var t = 0; t < 4; t++)
    {
        var a = ph * 0.16 - t * 0.1;

        for (var r = 6; r <= RR - 2; r += 3)
        {
            R(g, RX + RC + Math.cos(a) * r, RY + RC + Math.sin(a) * r, 1, 1, C(Math.round(0x60 / (t + 1)), 0xb36bff));
        }
    }
}

function drawRadarBase(g)
{
    R(g, RX - 1, RY - 1, RS + 2, RS + 2, C(0xff, 0x3b2a66));
    R(g, RX, RY, RS, RS, C(0xff, 0x0a0714));
    GR(g, RX, RY, RS, RS, C(0x30, 0x5a2d91), C(0x00, 0x5a2d91));

    for (var ring = 1; ring <= 3; ring++)
    {
        var rr = RR * ring / 3;

        for (var k = 0; k < 48; k++)
        {
            var a = k * Math.PI / 24;

            R(g, RX + RC + Math.cos(a) * rr, RY + RC + Math.sin(a) * rr, 1, 1, C(ring === 3 ? 0x90 : 0x50, 0x8a6ad8));
        }
    }

    R(g, RX + RC, RY + 2, 1, RS - 4, C(0x28, 0x8a6ad8));
    R(g, RX + 2, RY + RC, RS - 4, 1, C(0x28, 0x8a6ad8));

    // ben (ucgen) + ileri yonu
    R(g, RX + RC - 1, RY + RC - 1, 3, 3, C(0xff, 0xffffff));
    R(g, RX + RC, RY + RC - 4, 1, 3, C(0xff, 0xffffff));
    TX(g, "\u00d6N", RX + RC, RY + 3, 0x8a6ad8, 0.5, 0);
}

// ---------------------------------------------------------------- panel
var VI = 0xb36bff, VI_L = 0xe1bbff;

var EYE = [
    "....#######....",
    "..###########..",
    ".####ooooo####.",
    "#####opppo#####",
    "#####opppo#####",
    "#####opppo#####",
    ".####ooooo####.",
    "..###########..",
    "....#######...."
];

function drawEye(g, x, y, s, a)
{
    for (var r = 0; r < 9; r++)
    {
        var c = 0;

        while (c < 15)
        {
            var ch = EYE[r].charAt(c);

            if (ch === ".") { c++; continue; }

            var e = c + 1;

            while (e < 15 && EYE[r].charAt(e) === ch) e++;

            var col = ch === "#" ? C(0xff, mix(0x9a7bd8, 0x3a2a6a, r / 9)) : (ch === "o" ? C(0xff, 0xb36bff) : C(a === undefined ? 0xff : a, 0xf5e8ff));

            R(g, x + c * s, y + r * s, (e - c) * s, s, col);
            c = e;
        }
    }
}

function drawBase(g, tab)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);

    R(g, 0, 0, PW, PH, C(0xff, VI));
    R(g, 2, 2, PW - 4, PH - 4, C(0xff, 0x0d0a1a));
    R(g, 3, 3, PW - 6, 1, C(0x60, 0xffffff));

    GR(g, 2, 2, PW - 4, 46, C(0xff, 0x0b0814), C(0xff, 0x34195c));
    GR(g, 2, 30, PW - 4, 18, C(0x00, 0x000000), C(0x50, VI));
    TX(g, TITLE_TXT, PW / 2, 13, VI_L, 0.5, 0);
    TX(g, SUB_TXT, PW / 2, 30, 0xa89cc8, 0.5, 0);

    drawEye(g, 12, 14, 2, 0xff);
    drawEye(g, PW - 12 - 30, 14, 2, 0xff);

    R(g, 16, 90, PW - 32, 1, C(0xff, VI));
    R(g, 16, 91, PW - 32, 1, C(0x40, VI));

    if (tab === 0) drawRadarBase(g);
    if (tab === 1) TX(g, "Al\u0131c\u0131", PW / 2, 97, 0xdddddd, 0.5, 0);
    if (tab === 3) TX(g, "Okuma s\u00fcresi (sn)", PW / 2, 97, 0xdddddd, 0.5, 0);
}

function bar(g, x, y, w, h, frac, col)
{
    R(g, x - 1, y - 1, w + 2, h + 2, C(0xff, 0x3b2a66));
    R(g, x, y, w, h, C(0xff, 0x120c22));
    R(g, x, y, Math.round(w * clamp(frac, 0, 1)), h, C(0xff, col));
    R(g, x, y, Math.round(w * clamp(frac, 0, 1)), 2, C(0x60, 0xffffff));
}

function wrapText(str, n)
{
    var words = String(str).split(" "), lines = [], cur = "";

    for (var i = 0; i < words.length; i++)
    {
        if (cur.length > 0 && (cur + " " + words[i]).length > n) { lines.push(cur); cur = words[i]; }
        else cur = cur.length > 0 ? cur + " " + words[i] : words[i];
    }

    if (cur.length > 0) lines.push(cur);

    return lines;
}

function selectedEntity(c, p)
{
    var u = String(mappet.get("mz.selu." + nm(p)) || "");

    if (u.length === 0) return null;

    return c.getServer().entityExists(u) ? c.getServer().getEntity(u) : null;
}

function drawDyn(g, c, p, L)
{
    g.removeAll();

    var name = nm(p);
    var tab = Math.round(Number(mappet.get("mz.tab." + name) || 0));
    var f = focusSync(p), sel = String(mappet.get("mz.sel." + name) || "");

    if (tab === 0)
    {
        var X = 156, W = 128;

        TX(g, "SE\u00c7\u0130L\u0130 Z\u0130H\u0130N", X, 98, 0x8a6ad8);

        var te = selectedEntity(c, p);

        if (te)
        {
            var tn = te.isPlayer() ? nm(te) : String(te.getName());
            var d = Math.round(dist3(p.getPosition(), te.getPosition()));

            TX(g, tn, X, 110, 0xffffff);
            TX(g, d + "m  " + arrowTo(p, te.getPosition()), X, 122, 0xb39ddb);

            var ms = "Basit zihin";

            if (te.isPlayer())
            {
                if (shieldOn(te) && powerOf(p) > powerOf(te)) ms = "\u00a78Kapal\u0131 zihin";
                else if (bondName(p) === tn) ms = "\u00a76Ba\u011fl\u0131 zihin";
                else ms = "\u00a77A\u00e7\u0131k / bilinmiyor";
            }

            TX(g, ms, X, 134, 0xaaaaaa);
        }
        else
        {
            TX(g, "Radardan bir noktaya", X, 110, 0x6a6088);
            TX(g, "t\u0131kla ya da bak\u0131\u015fla", X, 121, 0x6a6088);
            TX(g, "bir zihin se\u00e7", X, 132, 0x6a6088);
        }

        var Y = 148;

        if (L && L.read)
        {
            var left = Math.max(0, L.read.until - (L.age || 0));
            var Z = L.read;

            TX(g, "\u25cf OKUNAN \u2022 " + fmtTime(left), X, Y, 0xb36bff);
            TX(g, "Derinlik " + (Z.depth || 1) + "/3" + (Z.partial ? " (bulan\u0131k)" : ""), X, Y + 11, 0xd7b8ff);

            var ls = wrapText(Z.intent ? Z.intent.text : "Zihin okunuyor...", 21);

            for (var i = 0; i < ls.length && i < 2; i++) TX(g, ls[i], X, Y + 24 + i * 11, Z.intent && Z.intent.danger ? 0xff7777 : 0xcfc2ee);

            if (Z.eta !== undefined && Z.eta >= 0 && Z.eta < 3) TX(g, "VURU\u015eA " + Z.eta.toFixed(1) + " sn", X, Y + 46, 0xff5555);
        }
        else
        {
            TX(g, "\u25cf OKUMA: KAPALI", X, Y, 0x8a8aa8);
            TX(g, "Seni okuyan: " + readersGet(name, worldTime(p)).length, X, Y + 11, 0x6a6088);
        }

        TX(g, "Odak " + Math.round(f) + "%", X, 202, 0xffffff);
        bar(g, X, 213, W, 5, f / FOCUS_MAX, shieldOn(p) ? 0x55e6ff : VI);
        TX(g, "G\u00fc\u00e7 " + powerOf(p) + "  \u2022  " + (shieldOn(p) ? "Kalkan: " + MODE_NAMES[smode(p)] : "Kalkan yok"), X, 222, 0x8a7ab0);
    }
    else if (tab === 1)
    {
        var bn = bondName(p), q = bondPending(p);

        if (bn.length > 0)
        {
            var o = c.getServer().getPlayer(bn);

            TX(g, "\u00a76\u21c4 Ba\u011f: \u00a7f" + bn + (o ? " \u00a77" + arrowTo(p, o.getPosition()) + " " + Math.round(dist3(p.getPosition(), o.getPosition())) + "m" : " \u00a78(\u00e7evrimd\u0131\u015f\u0131)"), PW / 2, 238, 0xffffff, 0.5, 0);
        }
        else if (q) TX(g, "\u00a76Bekleyen ba\u011f iste\u011fi: \u00a7f" + q.from, PW / 2, 238, 0xffffff, 0.5, 0);
        else TX(g, "Zihin ba\u011f\u0131: yok", PW / 2, 238, 0x6a6088, 0.5, 0);

        var box = jget("mz.inbox." + name) || [], y = 258;

        for (var j = Math.max(0, box.length - 2); j < box.length; j++)
        {
            var t = box[j].t;

            TX(g, "\u00a75" + box[j].f + "\u00a78: \u00a77" + (t.length > 34 ? t.substring(0, 33) + ".." : t), PW / 2, y, 0xaaaaaa, 0.5, 0);
            y += 10;
        }

        if (box.length === 0 && !q) TX(g, "Gelen mesaj yok", PW / 2, 258, 0x5c5878, 0.5, 0);
    }
    else if (tab === 2)
    {
        var on = shieldOn(p), now = worldTime(p), lock = p.getStates().getNumber("mz.lock");
        var txt = on ? "\u25cf KALKAN: A\u00c7IK \u2022 " + MODE_NAMES[smode(p)] : (now < lock ? "\u25cf KALKAN: KIRILDI (" + Math.ceil((lock - now) / 20) + " sn)" : "\u25cf KALKAN: KAPALI");
        var col = on ? 0x55e6ff : (now < lock ? 0xff5555 : 0x8a8aa8);

        TX(g, txt, PW / 2, 96, col, 0.5, 0);
        bar(g, 40, 107, 220, 6, f / FOCUS_MAX, on ? 0x55e6ff : VI);
        TX(g, "Odak: " + Math.round(f) + "%", PW / 2, 116, 0xffffff, 0.5, 0);

        var tl = trustList(p);

        TX(g, tl.length > 0 ? "G\u00fcvenilir: " + tl.join(", ") : "G\u00fcvenilir zihin yok", PW / 2, 264, 0x8a7ab0, 0.5, 0);
    }
}

// panel animasyonu: gozler, kenar isigi, kivilcimlar (+ sekme 0: radar noktalari ve tarama cizgisi)
function drawGuiFx(g, ph, tab, c, p)
{
    g.removeAll();

    var a = Math.round(0x70 + 0x8f * (0.5 + 0.5 * Math.sin(ph * 0.4)));

    R(g, 12 + 12, 14 + 6, 6, 6, C(a, 0xffffff));
    R(g, PW - 12 - 30 + 12, 14 + 6, 6, 6, C(a, 0xffffff));
    R(g, 12 + 10, 14 + 4, 10, 10, C(Math.round(a * 0.25), 0xb36bff));
    R(g, PW - 12 - 30 + 10, 14 + 4, 10, 10, C(Math.round(a * 0.25), 0xb36bff));

    var bx = (ph * 8) % (PW + 80) - 40, lo = Math.max(2, bx - 30), hi = Math.min(PW - 2, bx + 30);

    if (hi > lo) GR(g, lo, 2, hi - lo, 2, C(0x00, VI_L), C(0xff, VI_L), true);

    var bx2 = PW - bx, lo2 = Math.max(2, bx2 - 30), hi2 = Math.min(PW - 2, bx2 + 30);

    if (hi2 > lo2) GR(g, lo2, PH - 4, hi2 - lo2, 2, C(0xff, VI_L), C(0x00, VI_L), true);

    for (var e = 0; e < 8; e++)
    {
        var ex = 24 + ((e * 37 + ph * 2) % 252);
        var ey = 48 - ((ph * 1.3 + e * 11) % 46);
        var ea = Math.round(0xb0 * (1 - (48 - ey) / 46));

        if (ea > 8) R(g, ex, ey, 1, 1, C(ea, 0xd7b8ff));
    }

    if (tab === 0 && c && p)
    {
        drawRadarSweep(g, ph);
        drawRadarDots(g, radarDots(c, p), String(mappet.get("mz.selu." + nm(p)) || ""), ph);
    }
}

// ---------------------------------------------------------------- GUI bilesenleri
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

function playerNames(c, p)
{
    var all = c.getServer().getAllPlayers(), out = [];

    for (var i = 0; i < all.length; i++)
    {
        var t = all[i];

        if (!t || t.isSame(p)) continue;

        out.push(nm(t));
    }

    out.sort();

    return out;
}

function plist(ui, id, names, sel, x, y, w, h)
{
    var idx = names.indexOf(sel);

    if (names.length === 0) names = ["(\u00e7evrimi\u00e7i oyuncu yok)"];

    var sl = ui.stringList(names, Math.max(0, idx));

    sl.id(id);
    sl.background(0x88000000);
    sl.rx(0.5, x - PW / 2);
    sl.ry(0.5, y - PH / 2);
    sl.wh(w, h);

    return sl;
}

function render(c, p, tab)
{
    var ui = mappet.createUI(c, "mzHandler").background();
    var name = nm(p), L = jget("mz.loop." + name);
    var sel = String(mappet.get("mz.sel." + name) || "");

    ui.paused(false);
    mappet.set("mz.tab." + name, tab);

    drawBase(layer(ui, "mz_bg"), tab);

    var tabs = [["ZIHIN", 14], ["SESS\u0130Z", 84], ["KALKAN", 154], ["AYAR", 224]];

    for (var i = 0; i < 4; i++)
    {
        var active = (i === tab);

        btn(ui, "mz_tab" + i, active ? "\u00a7d\u00a7l\u203a " + tabs[i][0] + " \u2039" : "\u00a77" + tabs[i][0], tabs[i][1], 58, 64, 24, active ? 0x4a2a8a : 0x1a1530);
    }

    var names = playerNames(c, p);
    var reading = !!(L && L.read);

    drawDyn(layer(ui, "mz_dyn"), c, p, L);

    if (tab === 0)
    {
        ui.click().id("mz_radar").rx(0.5, RX - PW / 2).ry(0.5, RY - PH / 2).wh(RS, RS);

        btn(ui, "mz_read", "\u00a7d\u00a7lSe\u00e7ili Oku", 16, 238, 132, 22, 0x5a2d91, true);
        btn(ui, "mz_aim", "\u00a7fBakt\u0131\u011f\u0131m\u0131 Oku", 152, 238, 132, 22, 0x3a2470, true);
        btn(ui, "mz_stop", "\u00a77Okumay\u0131 Bitir", 16, 262, 268, 16, 0x2a2540, reading);
    }
    else if (tab === 1)
    {
        plist(ui, "mz_list", names, sel, 30, 112, 240, 32);

        var tb = ui.textbox("", MSG_MAX);

        tb.id("mz_text");
        tb.rx(0.5, 30 - PW / 2);
        tb.ry(0.5, 148 - PH / 2);
        tb.wh(240, 18);

        btn(ui, "mz_send", "\u00a7d\u00a7lZihinden F\u0131s\u0131lda", 30, 170, 240, 22, 0x5a2d91, true);
        btn(ui, "mz_all", "\u00a7fG\u00fcvenilirlere Yay", 30, 196, 118, 18, 0x3a2470, true);

        var lastFrom = String(mappet.get("mz.last." + name) || "");

        btn(ui, "mz_reply", lastFrom.length > 0 ? "\u00a77Yan\u0131tla: \u00a7d" + lastFrom : "\u00a77Yan\u0131tla", 152, 196, 118, 18, 0x2a2540, lastFrom.length > 0);

        var hasBond = bondName(p).length > 0, pend = bondPending(p);

        btn(ui, "mz_bond", "\u00a76Ba\u011f Kur", 30, 218, 118, 18, 0x6a4a10, !hasBond);
        btn(ui, "mz_unbond", "\u00a77Ba\u011f\u0131 Kopar", 152, 218, 118, 18, 0x2a2540, hasBond);

        if (pend) btn(ui, "mz_accept", "\u00a76Ba\u011f \u0130ste\u011fini Kabul Et: \u00a7f" + pend.from, 30, 250, 240, 16, 0x6a4a10, true);
    }
    else if (tab === 2)
    {
        var on = shieldOn(p), m = smode(p);

        for (var k = 0; k < 3; k++)
        {
            btn(ui, "mz_mode" + k, (k === m ? "\u00a7b\u00a7l" : "\u00a77") + MODE_NAMES[k], 14 + k * 90, 130, 86, 18, k === m ? 0x1d5d7a : 0x1a1530);
        }

        btn(ui, "mz_raise", "\u00a7b\u00a7lKalkan\u0131 Y\u00fckselt", 14, 152, 134, 20, 0x1d5d7a, !on);
        btn(ui, "mz_lower", "\u00a77Kalkan\u0131 \u0130ndir", 152, 152, 134, 20, 0x2a2540, on);

        btn(ui, "mz_burst", "\u00a7dZihin Patlamas\u0131 \u00a78(-" + BURST_COST + ")", 14, 176, 134, 20, 0x5a2d91, true);
        btn(ui, "mz_scan", "\u00a7fZihnimi Tara \u00a78(-" + SCAN_COST + ")", 152, 176, 134, 20, 0x3a2470, true);

        TX(layer(ui, "mz_lbl"), "G\u00fcvenilir zihinler (kalkandan ge\u00e7er)", PW / 2, 199, 0xdddddd, 0.5, 0);

        plist(ui, "mz_list", names, sel, 30, 209, 240, 26);
        btn(ui, "mz_trust", "\u00a7dSe\u00e7ili \u2192 Ekle / \u00c7\u0131kar", 30, 239, 240, 16, 0x3a2470, true);
    }
    else
    {
        pad(ui, "mz_time", 30, 108, 240, 5, 60, pcfg(p, "time"), 1, true);

        toggle(ui, "mz_mobs", "Radarda canl\u0131lar\u0131 g\u00f6ster", 30, 134, 240, pcfg(p, "mobs") > 0);
        toggle(ui, "mz_thoughts", "D\u00fc\u015f\u00fcnce sat\u0131rlar\u0131 (derin okuma)", 30, 154, 240, pcfg(p, "thoughts") > 0);
        toggle(ui, "mz_alerts", "Giri\u015fim uyar\u0131lar\u0131 (ba\u015fl\u0131k)", 30, 174, 240, pcfg(p, "alerts") > 0);
        toggle(ui, "mz_backlash", "Geri tepme (okuyan\u0131 yava\u015flat\u0131r)", 30, 194, 240, pcfg(p, "backlash") > 0);
        toggle(ui, "mz_glow", "Kalkan par\u0131lt\u0131s\u0131 (ba\u015fkalar\u0131 g\u00f6rs\u00fcn)", 30, 214, 240, pcfg(p, "glow") > 0);
        toggle(ui, "mz_path", "Tahmin yolu par\u00e7ac\u0131klar\u0131 (herkese g\u00f6r\u00fcn\u00fcr)", 30, 234, 240, pcfg(p, "path") > 0);
        toggle(ui, "mz_snd", "Ses efektleri", 30, 254, 240, pcfg(p, "snd") > 0);
    }

    btn(ui, "mz_close", "Kapat", 95, 282, 110, 16, 0x1a1530);

    drawGuiFx(layer(ui, "mz_fx"), 0, tab, tab === 0 ? c : null, p);

    var root = ui.getCurrent();

    root.keybind(2, "mz_t0", "Zihin");
    root.keybind(3, "mz_t1", "Sessiz");
    root.keybind(4, "mz_t2", "Kalkan");
    root.keybind(5, "mz_t3", "Ayar");

    p.openUI(ui);
    startGuiFx(c, p);
}

function startGuiFx(c, p)
{
    var name = nm(p);
    var G = jget("mz.gfx." + name) || { tok: 0, ph: 0 };

    G.tok = (G.tok || 0) + 1;
    G.ph = 0;
    jset("mz.gfx." + name, G);

    c.setValue("mzName", name);
    c.setValue("mzGTok", String(G.tok));
    c.scheduleScript("mzGuiFx", 3);
}

function mzGuiFx(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var G = jget("mz.gfx." + name);

    if (!G || String(G.tok) !== String(c.getValue("mzGTok"))) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("mz_fx")) return;

    G.ph = (G.ph || 0) + 1;
    jset("mz.gfx." + name, G);

    var tab = Math.round(Number(mappet.get("mz.tab." + name) || 0));

    try
    {
        drawGuiFx(ctx.get("mz_fx"), G.ph, tab, c, p);

        if (G.ph % 3 === 0 && ctx.get("mz_dyn")) drawDyn(ctx.get("mz_dyn"), c, p, jget("mz.loop." + name));
    }
    catch (err)
    {
        mappet.getLogger().error("ZIHIN GUCU panel hata: " + err);
    }

    ctx.sendToPlayer();

    c.scheduleScript("mzGuiFx", 3);
}

function setSelection(c, p, name, uuid, label)
{
    mappet.set("mz.selu." + nm(p), uuid);
    mappet.set("mz.sel." + nm(p), label);
}

function mzHandler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("mz_bg")) return;

    var name = nm(p), last = String(ctx.getLast()), key = String(ctx.getHotkey());
    var id = key.length > 0 ? key : last, data = ctx.getData();
    var sel = String(mappet.get("mz.sel." + name) || "");

    function chosen()
    {
        var s = "";

        try { s = String(data.getString("mz_list")); } catch (e) {}

        return (s.length > 0 && s.charAt(0) !== "(") ? s : sel;
    }

    function chosenEntity()
    {
        var u = String(mappet.get("mz.selu." + name) || "");

        if (u.length > 0 && c.getServer().entityExists(u)) return c.getServer().getEntity(u);

        var s = chosen();

        return s.length > 0 ? c.getServer().getPlayer(s) : null;
    }

    if (id === "mz_tab0" || id === "mz_t0") render(c, p, 0);
    else if (id === "mz_tab1" || id === "mz_t1") render(c, p, 1);
    else if (id === "mz_tab2" || id === "mz_t2") render(c, p, 2);
    else if (id === "mz_tab3" || id === "mz_t3") render(c, p, 3);
    else if (id === "mz_close") p.closeUI();
    else if (id === "mz_radar")
    {
        var bx = 0, by = 0, btnId = 0;

        try
        {
            var l = data.getList("mz_radar");

            bx = l.getFloat(0) - RC; by = l.getFloat(1) - RC; btnId = Math.floor(l.getFloat(4));
        }
        catch (e1) { return; }

        if (btnId === 1) { setSelection(c, p, name, "", ""); }
        else
        {
            var dots = radarDots(c, p), best = null, bd = 10;

            for (var i = 0; i < dots.length; i++)
            {
                var dd = Math.sqrt(Math.pow(dots[i].x - bx, 2) + Math.pow(dots[i].y - by, 2));

                if (dd < bd) { bd = dd; best = dots[i]; }
            }

            if (best) { setSelection(c, p, name, best.uuid, best.name); if (pcfg(p, "snd") > 0) snd(p.getWorld(), "minecraft:ui.button.click", p.getPosition().x, p.getPosition().y, p.getPosition().z, 0.5, 1.6); }
        }

        if (ctx.get("mz_dyn")) drawDyn(ctx.get("mz_dyn"), c, p, jget("mz.loop." + name));
    }
    else if (id === "mz_list")
    {
        var cs = chosen();
        var cp = cs.length > 0 ? c.getServer().getPlayer(cs) : null;

        setSelection(c, p, name, cp ? String(cp.getUniqueId()) : "", cs);

        if (ctx.get("mz_dyn")) drawDyn(ctx.get("mz_dyn"), c, p, jget("mz.loop." + name));
    }
    else if (id === "mz_read")
    {
        var te = chosenEntity();

        if (!te) { p.send(CHAT + "\u00a7cRadardan bir zihin se\u00e7."); return; }

        p.closeUI();
        startRead(c, p, te);
    }
    else if (id === "mz_aim") { p.closeUI(); startRead(c, p, aimEntity(c, p)); }
    else if (id === "mz_stop") { stopRead(c, p); render(c, p, 0); }
    else if (id === "mz_send")
    {
        var s1 = chosen(), txt = "";

        try { txt = String(data.getString("mz_text")); } catch (e2) {}

        if (s1.length === 0) { p.send(CHAT + "\u00a7cAl\u0131c\u0131 se\u00e7."); return; }

        var rp = c.getServer().getPlayer(s1);

        setSelection(c, p, name, rp ? String(rp.getUniqueId()) : "", s1);
        sendThought(c, p, s1, txt);
    }
    else if (id === "mz_all")
    {
        var txt2 = "";

        try { txt2 = String(data.getString("mz_text")); } catch (e3) {}

        broadcastTrusted(c, p, txt2);
    }
    else if (id === "mz_reply")
    {
        var lf = String(mappet.get("mz.last." + name) || "");

        if (lf.length > 0) { var lp = c.getServer().getPlayer(lf); setSelection(c, p, name, lp ? String(lp.getUniqueId()) : "", lf); render(c, p, 1); }
    }
    else if (id === "mz_bond")
    {
        var bs = chosen();

        if (bs.length === 0) { p.send(CHAT + "\u00a7cListeden bir oyuncu se\u00e7."); return; }

        bondRequest(c, p, bs);
        render(c, p, 1);
    }
    else if (id === "mz_unbond") { bondBreak(c, p); render(c, p, 1); }
    else if (id === "mz_accept") { bondAccept(c, p); render(c, p, 1); }
    else if (id === "mz_mode0" || id === "mz_mode1" || id === "mz_mode2") { setPcfg(p, "smode", Number(id.charAt(7))); render(c, p, 2); }
    else if (id === "mz_raise") { raiseShield(c, p); render(c, p, 2); }
    else if (id === "mz_lower") { lowerShield(p); render(c, p, 2); }
    else if (id === "mz_burst") { zihinDalga(c, p); render(c, p, 2); }
    else if (id === "mz_scan") { zihinTara(c, p); render(c, p, 2); }
    else if (id === "mz_trust")
    {
        var s2 = chosen();

        if (s2.length === 0) return;

        var tl = trustList(p), ix = tl.indexOf(s2);

        if (ix >= 0) { tl.splice(ix, 1); p.send(CHAT + "\u00a7d" + s2 + " \u00a77g\u00fcvenilir listesinden \u00e7\u0131kar\u0131ld\u0131."); }
        else { tl.push(s2); p.send(CHAT + "\u00a7d" + s2 + " \u00a77art\u0131k zihnine girebilir (g\u00fcvenilir)."); }

        setTrust(p, tl);
        mappet.set("mz.sel." + name, s2);
        render(c, p, 2);
    }
    else if (id === "mz_time") setPcfg(p, "time", clamp(Math.round(data.getDouble("mz_time")), 5, 60));
    else if (id === "mz_mobs") setPcfg(p, "mobs", data.getBoolean("mz_mobs") ? 1 : 0);
    else if (id === "mz_thoughts") setPcfg(p, "thoughts", data.getBoolean("mz_thoughts") ? 1 : 0);
    else if (id === "mz_alerts") setPcfg(p, "alerts", data.getBoolean("mz_alerts") ? 1 : 0);
    else if (id === "mz_backlash") setPcfg(p, "backlash", data.getBoolean("mz_backlash") ? 1 : 0);
    else if (id === "mz_glow") setPcfg(p, "glow", data.getBoolean("mz_glow") ? 1 : 0);
    else if (id === "mz_path") setPcfg(p, "path", data.getBoolean("mz_path") ? 1 : 0);
    else if (id === "mz_snd") setPcfg(p, "snd", data.getBoolean("mz_snd") ? 1 : 0);
}

// ---------------------------------------------------------------- giris noktalari
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    if (shieldOn(p) || bondName(p).length > 0) ensureLoop(c, p);

    render(c, p, 0);
}

function zihin_oku(c)
{
    var p = c.getSubject();

    if (!p) return;

    startRead(c, p, aimEntity(c, p));
}

function zihin_bitir(c)
{
    var p = c.getSubject();

    if (p) stopRead(c, p);
}

function zihin_kalkan(c)
{
    var p = c.getSubject();

    if (!p) return;

    if (shieldOn(p)) lowerShield(p);
    else raiseShield(c, p);
}

function zihin_dalga(c)
{
    var p = c.getSubject();

    if (p) zihinDalga(c, p);
}

function zihin_tara(c)
{
    var p = c.getSubject();

    if (p) zihinTara(c, p);
}

function zihin_kabul(c)
{
    var p = c.getSubject();

    if (p) bondAccept(c, p);
}

function zihin_yanit(c)
{
    var p = c.getSubject();

    if (!p) return;

    var lf = String(mappet.get("mz.last." + nm(p)) || "");

    if (lf.length > 0)
    {
        var lp = c.getServer().getPlayer(lf);

        setSelection(c, p, nm(p), lp ? String(lp.getUniqueId()) : "", lf);
    }

    render(c, p, 1);
}

function restore(c)
{
    var p = c.getSubject();

    if (p && (shieldOn(p) || bondName(p).length > 0)) ensureLoop(c, p);
}