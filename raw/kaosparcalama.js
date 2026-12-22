// =====================================================================
//   KAOS B\u00dcY\u00dcS\u00dc - TELEK\u0130NET\u0130K PAR\u00c7ALAMA  (Mappet Script)  v1.0
//   (Avengers: Endgame - Wanda'n\u0131n Thanos'a yapt\u0131\u011f\u0131 g\u00fc\u00e7)
//
//   Bakt\u0131\u011f\u0131n hedefi k\u0131z\u0131l kaos enerjisiyle kavrar, havaya kald\u0131r\u0131r ve YAVA\u015e YAVA\u015e PAR\u00c7ALARINA AYIRIR:
//
//     1) KAVRAMA  : hedef havaya kalkar, k\u0131z\u0131l ip\u00e7ikler elinden bedenine dola\u015f\u0131r, titrer
//     2) KOPMA    : ba\u015f, g\u00f6vde, kollar ve bacaklar YAVA\u015e YAVA\u015e birbirinden ayr\u0131l\u0131r (k\u0131z\u0131l enerji
//                   par\u00e7alar\u0131); z\u0131rh par\u00e7alar\u0131 teker teker KIRILIR; ac\u0131 hasar\u0131 al\u0131r
//     3) \u00c7ARPMA    : par\u00e7alar yere f\u0131rlat\u0131l\u0131r, hedef yere yap\u0131\u015f\u0131r, k\u0131z\u0131l \u015fok dalgas\u0131
//     4) YERDE     : hedef PAR\u00c7ALI HALDE yerde yap\u0131\u015f\u0131k kal\u0131r (hareket edemez) ... sen b\u0131rakana dek
//     5) TOPARLANMA: "birak" dedi\u011finde par\u00e7alar geri uçup birle\u015fir, hedef serbest kal\u0131r
//
//   T\u00dcM g\u00f6rsel k\u0131z\u0131l parçac\u0131klarla yap\u0131l\u0131r; ger\u00e7ek v\u00fccut zarar g\u00f6rmez (kal\u0131c\u0131 de\u011fi\u015fiklik yok).
//   Z\u0131rh modu: KIR (yok olur) / D\u00dc\u015e\u00dcR (par\u00e7alan\u0131p yere d\u00fc\u015fer, ger\u00e7ek e\u015fya) / DOKUNMA.
//   Son modu : Yerde tut (varsay\u0131lan) / \u00d6ld\u00fcr / Hemen toparla.
//
//   Script ad\u0131 Mappet panelinde "kaos_parcalama" olmal\u0131 (sonuna .js yazma).
//
//   BA\u011eLANTILAR (Mappet e\u015fya olaylar\u0131 / tu\u015flar)
//   --------------------------------------
//   main        -> GUI (b\u00fcy\u00fc, ayarlar, rehber)
//   kullan      -> bakt\u0131\u011f\u0131n\u0131 par\u00e7alamaya ba\u015flar; kopma s\u0131ras\u0131nda tekrar kullan\u0131rsan H\u0130ZLANDIRIR  (sa\u011f t\u0131k)
//   birak       -> par\u00e7alar\u0131 toplay\u0131p hedefi serbest b\u0131rak\u0131r                                (shift + sa\u011f t\u0131k)
//   kaosGiris   -> oyuncu giri\u015fi tetikleyicisi (yar\u0131m kalan etkileri temizler)
//   kaosAcil    -> y\u00f6netici: herkesi an\u0131nda serbest b\u0131rak\u0131r
// =====================================================================

var AYAR = {
    kullanicilar: [],        // dolu ise sadece bu oyuncular (k\u00fc\u00e7\u00fck harf). Bo\u015f = e\u015fyaya sahip herkes
    korumali: [],            // etkilenmeyecek oyuncular (k\u00fc\u00e7\u00fck harf)
    menzil: 25,              // bakt\u0131\u011f\u0131n hedefe en fazla mesafe
    beklemeMs: 6000,         // iki b\u00fcy\u00fc aras\u0131 bekleme
    kavramaSn: 1.6,          // kavrama sahnesi
    carpmaSn: 0.9,           // yere \u00e7arpma sahnesi
    toparlaSn: 1.4,          // par\u00e7alar\u0131n geri birle\u015fmesi
    kaldirma: 1.5,           // hedef ne kadar yukar\u0131 kalkar (blok)
    aciHasar: 1.0,           // kopma s\u0131ras\u0131nda saniyede HP (\u00f6ld\u00fcrmez)
    maxEs: 2,                // ayn\u0131 anda par\u00e7alanabilecek ki\u015fi
    yaratici: false,         // creative/spectator oyuncular etkilenebilsin mi
    dongu: 2                 // d\u00f6ng\u00fc aral\u0131\u011f\u0131 (tick)
};

var SS = "\u00a7";

// kaos enerjisi renkleri
var KIRMIZI = [1.0, 0.1, 0.16];
var KOYU = [0.5, 0.0, 0.08];
var PEMBE = [1.0, 0.5, 0.62];
var BEYAZ = [1.0, 0.85, 0.9];

// v\u00fccut par\u00e7alar\u0131: merkez (yerel, ayak taban\u0131 ortas\u0131), boyut, ayr\u0131lma y\u00f6n\u00fc
var PARCA = [
    { n: "ba\u015f", c: [0, 1.75, 0], s: [0.5, 0.5, 0.5], d: [0.0, 1.0, 0.25] },
    { n: "g\u00f6vde", c: [0, 1.125, 0], s: [0.5, 0.75, 0.25], d: [0.0, 0.35, -0.9] },
    { n: "sol kol", c: [-0.375, 1.125, 0], s: [0.25, 0.75, 0.25], d: [-1.0, 0.45, 0.1] },
    { n: "sa\u011f kol", c: [0.375, 1.125, 0], s: [0.25, 0.75, 0.25], d: [1.0, 0.45, 0.1] },
    { n: "sol bacak", c: [-0.125, 0.375, 0], s: [0.25, 0.75, 0.25], d: [-0.7, -0.05, 0.8] },
    { n: "sa\u011f bacak", c: [0.125, 0.375, 0], s: [0.25, 0.75, 0.25], d: [0.7, -0.05, 0.8] }
];

// z\u0131rh k\u0131r\u0131lma s\u0131ras\u0131: [yuva, getter, setter, kopma oran\u0131, y\u00fcksek]
var ZIRH = [
    ["bot", "getBoots", "setBoots", 0.18, 0.2],
    ["pantolon", "getLeggings", "setLeggings", 0.38, 0.7],
    ["g\u00f6\u011f\u00fcsl\u00fck", "getChestplate", "setChestplate", 0.58, 1.3],
    ["kask", "getHelmet", "setHelmet", 0.78, 1.8]
];

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() { return new Date().getTime(); }
function lc(s) { return String(s).toLowerCase(); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function C(a, rgb) { return (a << 24) | rgb; }
function rnd(a, b) { return a + Math.random() * (b - a); }

function ease(t)
{
    t = clamp(t, 0, 1);

    return t * t * (3 - 2 * t);
}

// seed'e ba\u011fl\u0131, tekrarlanabilir rastgele
function hr(seed, i, j)
{
    var x = Math.sin(seed * 12.9898 + i * 78.233 + j * 37.719) * 43758.5453;

    return x - Math.floor(x);
}

function trunc(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, Math.max(0, n - 1)) + "\u2026" : s;
}

function num(st, k, d) { return st.has(k) ? Number(st.getNumber(k)) : d; }

function str(st, k) { return st.has(k) ? String(st.getString(k)) : ""; }

function liste(l)
{
    var a = [];

    if (l === null || l === undefined) return a;

    for (var i = 0; i < l.size(); i++) a.push(l.get(i));

    return a;
}

function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

        c.getSubject().send(SS + "c[Kaos hatas\u0131 @" + yer + "] " + SS + "f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) { }
}

function mesaj(p, m)
{
    try { p.sendActionBar(SS + "4\u2726 " + SS + "f" + m); } catch (err) { }
}

function cevrimici(c, ad)
{
    try { return c.getServer().getPlayer(String(ad)); } catch (err) { return null; }
}

function potion(ad)
{
    try { return mappet.getPotion(ad); } catch (err) { return null; }
}

function efektVer(h, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined && h.isLivingBase()) h.applyPotion(po, sure, seviye, false);
    }
    catch (err) { }
}

function efektAl(h, ad)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) h.removePotion(po);
    }
    catch (err) { }
}

var PT = {};

function ptip(ad)
{
    if (PT[ad] === undefined)
    {
        try { PT[ad] = mappet.getParticleType(ad); } catch (err) { PT[ad] = null; }
    }

    return PT[ad];
}

function par(w, ad, x, y, z, n, dx, dy, dz, hiz)
{
    var t = ptip(ad);

    if (t === null) return;

    try { w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) { }
}

function toz(w, x, y, z, col)
{
    par(w, "reddust", x, y, z, 0, Math.max(0.001, col[0]), Math.max(0.001, col[1]), Math.max(0.001, col[2]), 1.0);
}

function ses(w, olay, x, y, z, v, ton)
{
    try { w.playSound(olay, x, y, z, v, ton); } catch (err) { }
}

function kullanabilirMi(p)
{
    return AYAR.kullanicilar.length === 0 || AYAR.kullanicilar.indexOf(lc(p.getName())) >= 0;
}

// ---------------------------------------------------------------------
//  AYARLAR (oyuncuya \u00f6zel)
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        sure: num(st, "zk_s_sure", 10),             // kopma s\u00fcresi (sn)
        zirh: num(st, "zk_s_zirh", 1),              // 0 k\u0131r, 1 d\u00fc\u015f\u00fcr, 2 dokunma
        son: num(st, "zk_s_son", 0),                // 0 yerde tut, 1 \u00f6ld\u00fcr, 2 hemen toparla
        tut: num(st, "zk_s_tut", 30),               // yerde en fazla (sn), 0 = s\u0131n\u0131rs\u0131z
        fx: clamp(num(st, "zk_s_fx", 2), 1, 3),
        gizle: num(st, "zk_s_gizle", 0) === 1,      // ger\u00e7ek g\u00f6vdeyi gizle
        aci: num(st, "zk_s_aci", 1) === 1,
        poz: num(st, "zk_s_poz", 1) === 1,          // yerde yat\u0131\u015f pozu (Blockbuster)
        notify: num(st, "zk_s_notify", 1) === 1
    };
}

// ---------------------------------------------------------------------
//  KAYITLAR (bellekte JSON)
// ---------------------------------------------------------------------
function kayitOku(p)
{
    var raw = mappet.get("zk.a." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}

function kayitYaz(p, a) { mappet.set("zk.a." + lc(p.getName()), JSON.stringify(a)); }

// ---------------------------------------------------------------------
//  3B MATEMATİK: kutu \u00e7izimi i\u00e7in d\u00f6nd\u00fcrme
// ---------------------------------------------------------------------
function dondur(v, yaw, pitch, roll)
{
    var x = v[0], y = v[1], z = v[2], c, s, t;

    c = Math.cos(roll); s = Math.sin(roll); t = x * c - y * s; y = x * s + y * c; x = t;
    c = Math.cos(pitch); s = Math.sin(pitch); t = y * c - z * s; z = y * s + z * c; y = t;
    c = Math.cos(yaw); s = Math.sin(yaw); t = x * c + z * s; z = -x * s + z * c; x = t;

    return [x, y, z];
}

// 8 k\u00f6\u015fe, 12 kenar
var KENAR = [];

(function ()
{
    for (var a = 0; a < 8; a++)
    {
        for (var b = a + 1; b < 8; b++)
        {
            var x = a ^ b;

            if (x === 1 || x === 2 || x === 4) KENAR.push([a, b]);
        }
    }
})();

// merkezi (cx,cy,cz), boyutu s olan, (yaw,pitch,roll) d\u00f6nm\u00fc\u015f kutuyu k\u0131z\u0131l par\u00e7ac\u0131kla \u00e7izer
function kutuCiz(w, cx, cy, cz, s, yaw, pitch, roll, adim, dolgu, olcek)
{
    var hx = s[0] * 0.5 * olcek, hy = s[1] * 0.5 * olcek, hz = s[2] * 0.5 * olcek;
    var k = [], i;

    for (i = 0; i < 8; i++)
    {
        k.push(dondur([(i & 4) ? hx : -hx, (i & 2) ? hy : -hy, (i & 1) ? hz : -hz], yaw, pitch, roll));
    }

    for (i = 0; i < KENAR.length; i++)
    {
        var a = k[KENAR[i][0]], b = k[KENAR[i][1]];
        var dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
        var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var n = Math.max(1, Math.round(L / adim));

        for (var j = 0; j <= n; j++)
        {
            var f = j / n;

            toz(w, cx + a[0] + dx * f, cy + a[1] + dy * f, cz + a[2] + dz * f, (j + i) % 5 === 0 ? PEMBE : KIRMIZI);
        }
    }

    // i\u00e7 dolgu (koyu k\u0131rm\u0131z\u0131 enerji)
    for (i = 0; i < dolgu; i++)
    {
        var p = dondur([rnd(-hx, hx), rnd(-hy, hy), rnd(-hz, hz)], yaw, pitch, roll);

        toz(w, cx + p[0], cy + p[1], cz + p[2], KOYU);
    }
}

// ---------------------------------------------------------------------
//  PAR\u00c7A DURUMU: faza g\u00f6re her par\u00e7an\u0131n merkezi ve d\u00f6nmesi
//  ph: 0 kavrama, 1 kopma, 2 \u00e7arpma, 3 yerde ; k: faz i\u00e7i ilerleme 0..1
// ---------------------------------------------------------------------
function yerelDunya(rec, yawRad, l, ox, oy, oz)
{
    var r = dondur([l[0], l[1], l[2]], yawRad, 0, 0);

    return [rec.x + r[0] + ox, oy + r[1], rec.z + r[2] + oz];
}

function parcaDurum(rec, i, ph, k, tt)
{
    var P = PARCA[i];
    var yaw = rec.yaw * Math.PI / 180;
    var yy = rec.yTut;                                  // havada tutulan taban y
    var d = P.d, sd = rec.seed;
    var boy = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || 1;
    var ayr = 2.7 * (0.7 + 0.3 * hr(sd, i, 1));
    var sp = [(hr(sd, i, 2) - 0.5) * 3.2, (hr(sd, i, 5) - 0.5) * 2.6, (hr(sd, i, 6) - 0.5) * 3.0];
    var yer = hedefYer(rec, i);
    var c0, c1, r0;

    if (ph === 0)
    {
        // kavrama: par\u00e7alar yerinde, hafif titrer
        var t = Math.sin(tt * 0.9 + i) * 0.015 * k;

        c0 = yerelDunya(rec, yaw, P.c, t, yy, t);

        return { c: c0, r: [yaw, 0, 0] };
    }

    // ayr\u0131lm\u0131\u015f konum (kopma sonu)
    var sepK = (ph === 1) ? ease(k) : 1;
    var off = [d[0] / boy * ayr * sepK, d[1] / boy * ayr * sepK + Math.sin(tt * 0.12 + i * 1.3) * 0.1 * sepK, d[2] / boy * ayr * sepK];
    var spinK = sepK;

    c1 = yerelDunya(rec, yaw, P.c, off[0], yy + off[1], off[2]);
    r0 = [yaw + sp[1] * spinK, sp[0] * spinK, sp[2] * spinK];

    if (ph === 1) return { c: c1, r: r0 };

    // yerdeki hedef
    var lyingYaw = hr(sd, i, 9) * Math.PI * 2;

    if (ph === 2)
    {
        var f = k * k;      // yer\u00e7ekimi h\u0131zlanmas\u0131

        return {
            c: [lerp(c1[0], yer[0], f), lerp(c1[1], yer[1], f), lerp(c1[2], yer[2], f)],
            r: [lerp(r0[0], lyingYaw, f), lerp(r0[1], Math.PI / 2, f), lerp(r0[2], 0, f)]
        };
    }

    // yerde: hafif nabız
    return { c: yer, r: [lyingYaw, Math.PI / 2, 0] };
}

// par\u00e7an\u0131n yere d\u00fc\u015ft\u00fc\u011f\u00fc nokta (merkez etraf\u0131nda sa\u00e7\u0131lm\u0131\u015f)
function hedefYer(rec, i)
{
    var a = hr(rec.seed, i, 3) * Math.PI * 2;
    var r = 0.7 + hr(rec.seed, i, 4) * 1.15;

    return [rec.x + Math.cos(a) * r, rec.gy + 0.14, rec.z + Math.sin(a) * r];
}

// ---------------------------------------------------------------------
//  BA\u015eLATMA / KULLANMA
// ---------------------------------------------------------------------
function zemin(w, x, y, z)
{
    for (var dy = 0; dy <= 10; dy++)
    {
        var yy = Math.floor(y) - dy;

        try
        {
            if (String(w.getBlock(Math.floor(x), yy, Math.floor(z)).getBlockId()) !== "minecraft:air") return yy + 1;
        }
        catch (err) { return y; }
    }

    return y;
}

function hedefAl(p, menzil)
{
    var r;

    try { r = p.rayTrace(menzil); } catch (err) { return { h: null, err: "Hedef al\u0131namad\u0131." }; }

    if (!r.isEntity()) return { h: null, err: "Bir canl\u0131ya bak (menzil " + menzil + " blok)." };

    var h = r.getEntity();

    if (h === null || h === undefined || h.isSame(p)) return { h: null, err: "Ge\u00e7erli bir hedef yok." };

    try { if (!h.isLivingBase()) return { h: null, err: "Bu hedef par\u00e7alanamaz." }; } catch (e2) { return { h: null, err: "Ge\u00e7ersiz hedef." }; }

    if (h.isPlayer())
    {
        if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) return { h: h, err: "Bu oyuncu korunuyor." };
        if (num(h.getStates(), "zk_on", 0) === 1) return { h: h, err: "Hedef zaten kaos b\u00fcy\u00fcs\u00fcnde." };

        if (!AYAR.yaratici)
        {
            try { var gm = h.getGameMode(); if (gm === 1 || gm === 3) return { h: h, err: "Bu oyuncu etkilenemez (creative/spectator)." }; } catch (e3) { }
        }
    }

    return { h: h, err: "" };
}

function kullan(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        baslat(c, p);
    }
    catch (err) { hataGoster(c, "kullan", err); }
}

// true = ba\u015flad\u0131 ya da h\u0131zland\u0131r\u0131ld\u0131
function baslat(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }

    var l = kayitOku(p);
    var now = simdi();
    var i;

    // kopma s\u0131ras\u0131nda tekrar kullan\u0131m: h\u0131zland\u0131r
    for (i = 0; i < l.length; i++)
    {
        if (l[i].rf0 === 0 && now - l[i].t0 < (AYAR.kavramaSn + l[i].dur) * 1000)
        {
            l[i].t0 = now - (AYAR.kavramaSn + l[i].dur) * 1000;
            kayitYaz(p, l);
            mesaj(p, "Kaos h\u0131zland\u0131! Par\u00e7alar yere f\u0131rlat\u0131l\u0131yor...");

            return true;
        }
    }

    if (now < num(st, "zk_cd", 0)) { mesaj(p, "Kaos enerjisi toparlan\u0131yor: " + Math.ceil((num(st, "zk_cd", 0) - now) / 1000) + " sn"); return false; }
    if (l.length >= AYAR.maxEs) { mesaj(p, "En fazla " + AYAR.maxEs + " ki\u015fi ayn\u0131 anda par\u00e7alanabilir."); return false; }

    var ayar = ayarOku(st);
    var hd = hedefAl(p, AYAR.menzil);

    if (hd.err !== "") { mesaj(p, hd.err); return false; }

    var h = hd.h;
    var w = h.getWorld();
    var pos = h.getPosition();
    var yaw = 0;

    try { yaw = Number(h.getRotations().y); } catch (err) { }

    var rec = {
        u: String(h.getUniqueId()), n: String(h.getName()), t0: now, rf0: 0, dur: ayar.sure, zirh: ayar.zirh, son: ayar.son, tut: ayar.tut,
        fx: ayar.fx, gizle: ayar.gizle ? 1 : 0, aci: ayar.aci ? 1 : 0, poz: ayar.poz ? 1 : 0, notify: ayar.notify ? 1 : 0,
        x: pos.x, z: pos.z, y0: pos.y, gy: zemin(w, pos.x, pos.y + 0.5, pos.z), yaw: yaw, yTut: pos.y, seed: Math.floor(Math.random() * 100000),
        ab: 0, slam: 0, fr: null, olu: 0, sdmg: 0, ph: 0, pt: now
    };

    // geri d\u00f6n\u00fc\u015f i\u00e7in yedek
    try
    {
        h.getStates().setNumber("zk_on", 1);

        var om = h.getMorph();

        h.getStates().setString("zk_m0", om !== null && om !== undefined ? String(om.toNBT()) : "");
    }
    catch (e2) { }

    try { h.lockPosition(pos.x, pos.y, pos.z); } catch (e3) { }

    l.push(rec);
    kayitYaz(p, l);
    st.setNumber("zk_cd", now + AYAR.beklemeMs);
    st.setNumber("zk_st_adet", num(st, "zk_st_adet", 0) + 1);

    ses(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.6, 1.6);
    ses(w, "minecraft:entity.evocation_illager.cast_spell", pos.x, pos.y, pos.z, 1.0, 0.6);
    par(w, "explode", pos.x, pos.y + 1, pos.z, 1, 0, 0, 0, 0.0);

    if (rec.notify && h.isPlayer())
    {
        try { h.sendTitleDurations(5, 50, 20); h.sendTitle(SS + "4" + SS + "lKAOS B\u00dcY\u00dcS\u00dc"); h.sendSubtitle(SS + "7Bedenin par\u00e7alan\u0131yor..."); } catch (e4) { }
    }

    mesaj(p, h.getName() + " kaos enerjisine yakaland\u0131.");
    loopBaslat(c, p);

    return true;
}

function birak(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var n = toparlaHepsi(p, simdi());

        mesaj(p, n > 0 ? n + " ki\u015finin par\u00e7alar\u0131 toparlan\u0131yor..." : "B\u0131rak\u0131lacak kimse yok.");
    }
    catch (err) { hataGoster(c, "birak", err); }
}

// bulundu\u011fu fazdan toparlanmaya ge\u00e7er
function toparla(rec, now)
{
    if (rec.rf0 > 0) return false;

    var f = faz(rec, now);

    rec.fr = { ph: f.ph, k: f.k };
    rec.rf0 = now;

    return true;
}

function toparlaHepsi(p, now)
{
    var l = kayitOku(p), n = 0;

    for (var i = 0; i < l.length; i++) if (toparla(l[i], now)) n++;

    kayitYaz(p, l);

    return n;
}

// ---------------------------------------------------------------------
//  FAZLAR
// ---------------------------------------------------------------------
function faz(rec, now)
{
    var A = AYAR.kavramaSn * 1000, B = rec.dur * 1000, Cd = AYAR.carpmaSn * 1000, T = AYAR.toparlaSn * 1000;
    var tB = rec.t0 + A, tC = tB + B, tD = tC + Cd;

    if (rec.rf0 > 0) return { ph: 4, k: clamp((now - rec.rf0) / T, 0, 1) };
    if (now < tB) return { ph: 0, k: (now - rec.t0) / A };
    if (now < tC) return { ph: 1, k: (now - tB) / B };
    if (now < tD) return { ph: 2, k: (now - tC) / Cd };

    return { ph: 3, k: 0 };
}

var FAZ_ADI = ["KAVRAMA", "KOPMA", "\u00c7ARPMA", "YERDE", "TOPARLANMA"];

// ---------------------------------------------------------------------
//  D\u00d6NG\u00dc
// ---------------------------------------------------------------------
function loopBaslat(c, p)
{
    var st = p.getStates();

    if (simdi() - num(st, "zk_hb", 0) < 3000) return;

    st.setNumber("zk_hb", simdi());

    try { c.scheduleScript("kaosTick", 1); } catch (err) { }
}

function kaosTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("kaosTick", sonraki); } catch (e2) { }
    }
}

function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var l = kayitOku(p);

    if (l.length === 0)
    {
        st.setNumber("zk_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var tut = [];

    st.setNumber("zk_hb", now);

    elGorseli(p, w, tt);

    for (var i = 0; i < l.length; i++)
    {
        var rec = l[i];
        var h = null;

        try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

        var devam = false;

        if (h !== null && h !== undefined) devam = kurbanAdim(c, p, h, w, rec, now, tt);

        if (devam) tut.push(rec);
        else if (h !== null && h !== undefined) temizle(h, rec, true);
    }

    kayitYaz(p, tut);

    return tut.length > 0 ? AYAR.dongu : 0;
}

// bir kurban\u0131n bir ad\u0131m\u0131; false = bitti
function kurbanAdim(c, p, h, w, rec, now, tt)
{
    var f = faz(rec, now);
    var ph = f.ph, k = f.k;
    var hp = 1;

    try { hp = Number(h.getHp()); } catch (err) { }

    // \u00f6len hedef: par\u00e7alar bir s\u00fcre kal\u0131p solar
    if (hp <= 0 && !rec.olu) { rec.olu = now; }

    if (rec.olu)
    {
        if (now - rec.olu > 4000) return false;

        parcalariCiz(w, rec, 3, 0, tt, 1.0 - (now - rec.olu) / 4000);
        kanSis(w, rec, tt);

        return true;
    }

    // faz de\u011fi\u015fimi / tek seferlik olaylar
    if (ph !== rec.ph)
    {
        rec.ph = ph;
        rec.pt = now;
        fazGirisi(c, p, h, w, rec, ph, now);
    }

    var x = rec.x, z = rec.z, y;

    if (ph === 0)
    {
        y = rec.y0 + AYAR.kaldirma * ease(k);
        rec.yTut = y;
        titre(h, rec, 5 * k);
        konumKilit(h, x, y, z);
    }
    else if (ph === 1)
    {
        y = rec.y0 + AYAR.kaldirma + Math.sin(tt * 0.1) * 0.06;
        rec.yTut = y;
        titre(h, rec, 7);
        konumKilit(h, x, y, z);
        kopmaAdimi(p, h, w, rec, now, tt, k);
    }
    else if (ph === 2)
    {
        y = lerp(rec.y0 + AYAR.kaldirma, rec.gy, k * k);
        konumKilit(h, x, y, z);
    }
    else if (ph === 3)
    {
        konumKilit(h, x, rec.gy, z);
        yerdeAdimi(c, p, h, w, rec, now, tt);
    }
    else
    {
        // toparlanma: par\u00e7alar geri u\u00e7ar
        var yy = lerp(rec.gy, rec.y0, 0);

        konumKilit(h, x, rec.gy, z);

        if (k >= 1)
        {
            toparlandi(w, rec, h);

            return false;
        }
    }

    // g\u00f6rsel
    var ayrikK = ph === 1 ? k : (ph === 4 && rec.fr ? rec.fr.k : 1);
    var cizPh = ph === 4 ? rec.fr.ph : ph;

    if (ph !== 4) parcalariCiz(w, rec, ph, k, tt, 1.0);
    else toparlanmaCiz(w, rec, k, tt);

    if (ph <= 2 || ph === 4) iplikler(p, h, w, rec, ph, tt);

    if (ph >= 2 && ph !== 4) kanSis(w, rec, tt);

    return true;
}

function konumKilit(h, x, y, z)
{
    try { h.lockPosition(x, y, z); if (!h.isPlayer()) h.setPosition(x, y, z); } catch (err) { }
}

// kavrama/kopmada hedef titrer
function titre(h, rec, g)
{
    try { h.lockRotation(rec.yaw + rnd(-g, g), rnd(-g, g) * 0.5, rec.yaw + rnd(-g, g)); } catch (err) { }
}

// ---------------------------------------------------------------------
//  FAZ G\u0130R\u0130\u015eLER\u0130
// ---------------------------------------------------------------------
function fazGirisi(c, p, h, w, rec, ph, now)
{
    var pos = h.getPosition();

    if (ph === 1)
    {
        if (rec.gizle) efektVer(h, "invisibility", 400, 0);

        ses(w, "minecraft:entity.wither.ambient", pos.x, pos.y, pos.z, 0.9, 0.5);
        ses(w, "minecraft:block.portal.trigger", pos.x, pos.y, pos.z, 0.5, 1.8);
    }
    else if (ph === 2)
    {
        ses(w, "minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 0.5, 0.6);
        ses(w, "minecraft:entity.lightning.thunder", pos.x, pos.y, pos.z, 0.6, 0.6);
    }
    else if (ph === 3)
    {
        carpma(w, rec, h);

        if (rec.son === 1)
        {
            try { h.damage(1000000); } catch (e1) { try { h.setHp(0); } catch (e2) { } }
        }
        else if (rec.son === 2) toparla(rec, now);
    }
    else if (ph === 4)
    {
        ses(w, "minecraft:entity.evocation_illager.prepare_summon", pos.x, pos.y, pos.z, 0.8, 1.5);
        ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.7, 1.6);
    }
}

// yere \u00e7arpma: k\u0131z\u0131l \u015fok dalgas\u0131, yere yap\u0131\u015fma
function carpma(w, rec, h)
{
    var i;

    ses(w, "minecraft:entity.generic.explode", rec.x, rec.gy, rec.z, 1.0, 0.5);
    ses(w, "minecraft:entity.iron_golem.death", rec.x, rec.gy, rec.z, 1.0, 0.6);
    par(w, "explode", rec.x, rec.gy + 0.3, rec.z, 4, 1.2, 0.2, 1.2, 0.0);

    for (var r = 1; r <= 6; r++)
    {
        for (i = 0; i < 36; i++)
        {
            var a = i * Math.PI / 18;

            toz(w, rec.x + Math.cos(a) * r * 0.9, rec.gy + 0.1, rec.z + Math.sin(a) * r * 0.9, r % 2 ? KIRMIZI : PEMBE);
        }
    }

    // yere yap\u0131\u015f: yatma pozu + kilit
    try
    {
        h.lockPosition(rec.x, rec.gy, rec.z);
        h.lockRotation(rec.yaw, 0, rec.yaw);

        if (!h.isPlayer()) h.setPosition(rec.x, rec.gy, rec.z);
    }
    catch (e2) { }

    if (rec.poz) yatisPozu(h);

    if (rec.notify && h.isPlayer())
    {
        try { h.sendTitleDurations(5, 60, 20); h.sendTitle(SS + "4" + SS + "lPAR\u00c7ALANDIN"); h.sendSubtitle(SS + "8Yere yap\u0131\u015ft\u0131n..."); } catch (e3) { }
    }
}

// Blockbuster: yatma pozu (olmazsa sessizce atlan\u0131r)
function yatisPozu(h)
{
    var m = null;

    try { m = h.getMorph(); } catch (err) { }

    var nbt = null;

    try
    {
        if (m !== null && m !== undefined) nbt = mappet.createCompound(String(m.toNBT()));
        else if (h.isPlayer()) nbt = mappet.createCompound('{Name:"blockbuster.fred",Skin:"' + h.getSkin() + '"}');
    }
    catch (e2) { nbt = null; }

    if (nbt === null) return;

    try
    {
        nbt.setString("Pose", "sleeping");
        h.setMorph(mappet.createMorph(String(nbt.stringify())));
    }
    catch (e3) { }
}

// ---------------------------------------------------------------------
//  KOPMA ADIMI: z\u0131rh k\u0131r\u0131lmas\u0131, ac\u0131, sesler
// ---------------------------------------------------------------------
function kopmaAdimi(p, h, w, rec, now, tt, k)
{
    var pos = h.getPosition();
    var i;

    // z\u0131rh par\u00e7alar\u0131 teker teker kopar
    for (i = 0; i < ZIRH.length; i++)
    {
        if (!(rec.ab & (1 << i)) && k >= ZIRH[i][3])
        {
            rec.ab |= (1 << i);
            zirhKir(w, h, rec, ZIRH[i]);
        }
    }

    // ac\u0131 hasar\u0131 (\u00f6ld\u00fcrmez)
    if (rec.aci && now - rec.sdmg >= 1000)
    {
        rec.sdmg = now;

        var hp = 0;

        try { hp = Number(h.getHp()); } catch (e1) { }

        var d = Math.min(AYAR.aciHasar, Math.max(0, hp - 1));

        if (d > 0) { try { h.damage(d); } catch (e2) { } }
    }

    if (tt % 14 === 0)
    {
        ses(w, "minecraft:entity.player.hurt", pos.x, pos.y, pos.z, 0.9, rnd(0.5, 0.8));

        if (Math.random() < 0.4) ses(w, "minecraft:entity.wither.hurt", pos.x, pos.y, pos.z, 0.6, rnd(0.5, 0.9));
    }

    if (tt % 20 === 0) ses(w, "minecraft:block.portal.ambient", pos.x, pos.y, pos.z, 0.5, 0.6 + k * 0.6);
}

function zirhKir(w, h, rec, z)
{
    if (rec.zirh === 2) return;

    var s = null;

    try { s = h[z[1]](); } catch (err) { s = null; }

    if (s === null || s === undefined) return;

    try { if (s.isEmpty()) return; } catch (e2) { return; }

    var pos = h.getPosition();
    var y = rec.yTut + z[4];

    // k\u0131z\u0131l k\u0131r\u0131lma patlamas\u0131
    par(w, "explode", rec.x, y, rec.z, 2, 0.3, 0.3, 0.3, 0.0);
    par(w, "crit", rec.x, y, rec.z, 24, 0.5, 0.4, 0.5, 0.6);

    for (var i = 0; i < 46; i++) toz(w, rec.x + rnd(-0.6, 0.6), y + rnd(-0.5, 0.5), rec.z + rnd(-0.6, 0.6), i % 3 === 0 ? PEMBE : KIRMIZI);

    ses(w, "minecraft:entity.item.break", rec.x, y, rec.z, 1.0, 0.7);
    ses(w, "minecraft:block.anvil.break", rec.x, y, rec.z, 0.8, 1.2);
    ses(w, "minecraft:block.glass.break", rec.x, y, rec.z, 0.7, 0.6);

    try
    {
        // par\u00e7ay\u0131 \u00fczerinden al
        h[z[2]](mappet.createItem("minecraft:air"));

        // d\u00fc\u015f\u00fcr modu: ger\u00e7ek e\u015fya yere d\u00fc\u015fer
        if (rec.zirh === 1) w.dropItemStack(s, rec.x + rnd(-0.6, 0.6), rec.gy + 0.4, rec.z + rnd(-0.6, 0.6));
    }
    catch (e3) { }
}

// ---------------------------------------------------------------------
//  YERDE ADIMI
// ---------------------------------------------------------------------
function yerdeAdimi(c, p, h, w, rec, now, tt)
{
    // etkileri s\u00fcrd\u00fcr (yap\u0131\u015f\u0131k kal)
    if (tt % 10 === 0)
    {
        efektVer(h, "slowness", 40, 10);
        efektVer(h, "weakness", 40, 10);
        efektVer(h, "mining_fatigue", 40, 10);

        if (h.isPlayer()) efektVer(h, "jump_boost", 40, 128);
        if (rec.gizle) efektVer(h, "invisibility", 40, 0);
    }

    // s\u00fcre doldu mu?
    if (rec.son === 0 && rec.tut > 0 && now - rec.pt > rec.tut * 1000) toparla(rec, now);
}

// ---------------------------------------------------------------------
//  G\u00d6RSEL: par\u00e7alar, ip\u00e7ikler, eller, kan sisi
// ---------------------------------------------------------------------
function parcalariCiz(w, rec, ph, k, tt, guc)
{
    var adim = [0, 0.34, 0.24, 0.17][rec.fx];
    var dolgu = Math.round([0, 3, 6, 10][rec.fx] * guc);
    var olcek = ph >= 3 ? 1.0 + Math.sin(tt * 0.2) * 0.04 : 1.0;

    for (var i = 0; i < PARCA.length; i++)
    {
        var d = parcaDurum(rec, i, ph, k, tt);

        kutuCiz(w, d.c[0], d.c[1], d.c[2], PARCA[i].s, d.r[0], d.r[1], d.r[2], adim, dolgu, olcek);
    }
}

// toparlanma: par\u00e7alar g\u00f6vdeye geri u\u00e7ar
function toparlanmaCiz(w, rec, k, tt)
{
    var adim = [0, 0.34, 0.24, 0.17][rec.fx];
    var dolgu = [0, 3, 6, 10][rec.fx];
    var f = ease(k);

    for (var i = 0; i < PARCA.length; i++)
    {
        var d = parcaDurum(rec, i, rec.fr.ph, rec.fr.k, tt);
        var yaw = rec.yaw * Math.PI / 180;
        var hedef = yerelDunya(rec, yaw, PARCA[i].c, 0, rec.gy + 0.05, 0);

        kutuCiz(w, lerp(d.c[0], hedef[0], f), lerp(d.c[1], hedef[1] + 0.15, f), lerp(d.c[2], hedef[2], f), PARCA[i].s,
            lerp(d.r[0], yaw, f), lerp(d.r[1], Math.PI / 2, f), lerp(d.r[2], 0, f), adim, dolgu, 1.0);
    }

    // birle\u015fme parlamas\u0131
    if (k > 0.85) par(w, "endRod", rec.x, rec.gy + 0.4, rec.z, 8, 0.5, 0.3, 0.5, 0.1);
}

// sahibin elinden bedene dola\u015fan k\u0131z\u0131l ip\u00e7ikler ve par\u00e7alar\u0131 g\u00f6vdeye ba\u011flayan iplikler
function iplikler(p, h, w, rec, ph, tt)
{
    var op = p.getPosition();
    var look = p.getLook();
    var yawO = Number(p.getRotations().y) * Math.PI / 180;
    var sag = [-Math.cos(yawO), 0, -Math.sin(yawO)];
    var elY = op.y + 1.3;
    var hedefX = rec.x, hedefY = (ph >= 2 ? rec.gy + 0.6 : rec.yTut + 1.1), hedefZ = rec.z;
    var yog = [0, 14, 20, 28][rec.fx];
    var el, i;

    for (el = -1; el <= 1; el += 2)
    {
        var ox = op.x + sag[0] * 0.4 * el + look.x * 0.5, oy = elY, oz = op.z + sag[2] * 0.4 * el + look.z * 0.5;

        for (i = 0; i <= yog; i++)
        {
            var f = i / yog;
            var sal = Math.sin(f * Math.PI) * 0.5;
            var dx = Math.cos(tt * 0.35 + f * 9 + el) * sal, dy = Math.sin(tt * 0.35 + f * 9) * sal * 0.8;

            toz(w, lerp(ox, hedefX, f) + dx, lerp(oy, hedefY, f) + dy, lerp(oz, hedefZ, f) + dx * 0.5, i % 3 === 0 ? PEMBE : KIRMIZI);
        }
    }

    // par\u00e7alardan g\u00f6vdeye k\u0131z\u0131l "dokular"
    if (ph === 1 && tt % 4 === 0)
    {
        var f2 = faz(rec, simdi());
        var gv = parcaDurum(rec, 1, 1, f2.k, tt);

        for (var j = 0; j < PARCA.length; j++)
        {
            if (j === 1) continue;

            var pd = parcaDurum(rec, j, 1, f2.k, tt);

            for (var q = 1; q < 8; q++)
            {
                var fq = q / 8;

                toz(w, lerp(pd.c[0], gv.c[0], fq) + rnd(-0.05, 0.05), lerp(pd.c[1], gv.c[1], fq) + rnd(-0.05, 0.05), lerp(pd.c[2], gv.c[2], fq) + rnd(-0.05, 0.05), KOYU);
            }
        }
    }
}

// sahibin eller ve g\u00f6zleri k\u0131z\u0131l parlar (Wanda)
function elGorseli(p, w, tt)
{
    var pos = p.getPosition();
    var yaw = Number(p.getRotations().y) * Math.PI / 180;
    var look = p.getLook();
    var sag = [-Math.cos(yaw), -Math.sin(yaw)];
    var eh = Number(p.getEyeHeight());

    for (var el = -1; el <= 1; el += 2)
    {
        var hx = pos.x + sag[0] * 0.42 * el + look.x * 0.5, hz = pos.z + sag[1] * 0.42 * el + look.z * 0.5, hy = pos.y + 1.25;

        for (var k = 0; k < 5; k++) toz(w, hx + rnd(-0.18, 0.18), hy + rnd(-0.18, 0.18), hz + rnd(-0.18, 0.18), k % 2 ? PEMBE : KIRMIZI);

        // kaos sarmal\u0131
        var a = tt * 0.4 + el;

        toz(w, hx + Math.cos(a) * 0.28, hy + Math.sin(a) * 0.28, hz, KIRMIZI);
    }

    // g\u00f6zler
    toz(w, pos.x + look.x * 0.28 + sag[0] * 0.13, pos.y + eh, pos.z + look.z * 0.28 + sag[1] * 0.13, KIRMIZI);
    toz(w, pos.x + look.x * 0.28 - sag[0] * 0.13, pos.y + eh, pos.z + look.z * 0.28 - sag[1] * 0.13, KIRMIZI);
}

// yerde yat\u0131rken sızan k\u0131z\u0131l sis ve damlalar
function kanSis(w, rec, tt)
{
    for (var i = 0; i < 4; i++) toz(w, rec.x + rnd(-1.6, 1.6), rec.gy + rnd(0.05, 0.5), rec.z + rnd(-1.6, 1.6), i % 2 ? KOYU : KIRMIZI);

    if (tt % 6 === 0) par(w, "smoke", rec.x + rnd(-1, 1), rec.gy + 0.3, rec.z + rnd(-1, 1), 2, 0.3, 0.2, 0.3, 0.01);
}

// ---------------------------------------------------------------------
//  TEM\u0130ZLEME
// ---------------------------------------------------------------------
function morphGeri(h)
{
    var hs = h.getStates();
    var m = str(hs, "zk_m0");

    try
    {
        if (num(hs, "zk_on", 0) === 1)
        {
            if (m !== "") h.setMorph(mappet.createMorph(m));
            else h.setMorph(null);
        }
    }
    catch (err) { }

    hs.setString("zk_m0", "");
}

function temizle(h, rec, bildir)
{
    try { h.unlockPosition(); h.unlockRotation(); } catch (e1) { }

    morphGeri(h);
    h.getStates().setNumber("zk_on", 0);

    efektAl(h, "invisibility");
    efektAl(h, "slowness");
    efektAl(h, "weakness");
    efektAl(h, "mining_fatigue");
    efektAl(h, "jump_boost");

    if (bildir && h.isPlayer() && rec && rec.notify)
    {
        try { h.sendTitleDurations(5, 40, 15); h.sendTitle(SS + "a" + SS + "lTOPARLANDIN"); h.sendSubtitle(SS + "7Par\u00e7alar\u0131n bir araya geldi"); } catch (e2) { }
    }
}

function toparlandi(w, rec, h)
{
    par(w, "endRod", rec.x, rec.gy + 0.8, rec.z, 50, 0.5, 0.8, 0.5, 0.2);
    par(w, "explode", rec.x, rec.gy + 0.8, rec.z, 1, 0, 0, 0, 0.0);

    for (var i = 0; i < 40; i++) toz(w, rec.x + rnd(-0.5, 0.5), rec.gy + rnd(0, 1.9), rec.z + rnd(-0.5, 0.5), i % 2 ? PEMBE : KIRMIZI);

    ses(w, "minecraft:entity.player.levelup", rec.x, rec.gy, rec.z, 0.8, 0.6);
}

function kaosGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var hs = p.getStates();

        if (num(hs, "zk_on", 0) === 1) temizle(p, null, false);

        hs.setNumber("zk_hb", 0);

        if (kayitOku(p).length > 0) loopBaslat(c, p);
    }
    catch (err) { hataGoster(c, "giris", err); }
}

function kaosAcil(c)
{
    try
    {
        var ps = liste(c.getServer().getAllPlayers());
        var n = 0;

        for (var i = 0; i < ps.length; i++)
        {
            var l = kayitOku(ps[i]);

            for (var j = 0; j < l.length; j++)
            {
                var h = null;

                try { h = c.getServer().getEntity(l[j].u); } catch (err) { h = null; }

                if (h !== null && h !== undefined) { temizle(h, l[j], false); n++; }
            }

            kayitYaz(ps[i], []);
            ps[i].getStates().setNumber("zk_hb", 0);

            if (num(ps[i].getStates(), "zk_on", 0) === 1) temizle(ps[i], null, false);
        }

        c.getSubject().send(SS + "a[Kaos] " + n + " ki\u015fi serbest b\u0131rak\u0131ld\u0131.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}

// ---------------------------------------------------------------------
//  ARAY\u00dcZ
// ---------------------------------------------------------------------
var W = 480, H = 330;

var TH = {
    bg: 0x090305, panel: 0x12060a, card: 0x1c0a10, card2: 0x2a0e18, border: 0x5a1426,
    red: 0xff2640, crimson: 0xc0143c, pink: 0xff8aa0, dark: 0x6a0818, gold: 0xf5c451, green: 0x69f0ae, cyan: 0x7df9ff,
    text: 0xffeef2, dim: 0xc09aa4, faint: 0x7a5560
};

var BTN = {
    primary: { top: 0xff4a62, bot: 0x9c0e2c, fg: 0xffffff },
    danger: { top: 0xe0314b, bot: 0x7a0c20, fg: 0xffffff },
    success: { top: 0x69f0ae, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x5a1a30, bot: 0x3a0f20, fg: 0xffeef2 },
    ghost: { top: 0x2a0e18, bot: 0x1c0a10, fg: 0xd6aab4 },
    disabled: { top: 0x20080f, bot: 0x180609, fg: 0x7a5560 }
};

function tw(s) { return Math.round(String(s).length * 5.5); }

function mixc(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

function Pen(g) { this.g = g; }

Pen.prototype.rect = function (x, y, w, h, rgb, a) { this.g.rect(x, y, w, h, C(a === undefined ? 0xff : a, rgb)); };

Pen.prototype.grad = function (x, y, w, h, top, bot, a)
{
    var al = a === undefined ? 0xff : a;

    this.g.gradient(x, y, w, h, C(al, top), C(al, bot));
};

Pen.prototype.text = function (s, x, y, rgb, ax) { this.g.text(String(s), x, y, rgb === undefined ? TH.text : rgb, ax === undefined ? 0 : ax, 0); };

Pen.prototype.card = function (x, y, w, h, accent)
{
    this.rect(x - 1, y - 1, w + 2, h + 2, TH.border);
    this.grad(x, y, w, h, TH.card2, TH.card);

    if (accent !== undefined) this.rect(x, y, 3, h, accent);
};

Pen.prototype.pill = function (x, y, label, rgb, ax)
{
    var w = tw(label) + 12;
    var px = ax === 1 ? x - w : x;

    this.rect(px, y, w, 12, rgb, 0x44);
    this.rect(px, y, w, 1, rgb, 0xaa);
    this.text(label, px + w / 2, y + 2, rgb, 0.5);

    return w;
};

Pen.prototype.bar = function (x, y, w, h, frac, top, bot)
{
    this.rect(x, y, w, h, 0x050203);

    var fw = Math.max(0, Math.round((w - 2) * clamp(frac, 0, 1)));

    if (fw > 0) this.grad(x + 1, y + 1, fw, h - 2, top, bot === undefined ? top : bot);
};

Pen.prototype.face = function (label, x, y, w, h, style, disabled)
{
    var st = disabled ? BTN.disabled : BTN[style || "secondary"];

    this.rect(x, y + h, w, 1, 0x000000, 0x90);
    this.grad(x, y, w, h, st.top, st.bot);
    this.rect(x, y, w, 1, 0xffffff, 0x50);
    this.text(label, x + w / 2, y + Math.floor((h - 8) / 2), st.fg, 0.5);
};

Pen.prototype.circle = function (cx, cy, r, rgb, a)
{
    for (var dy = -r; dy <= r; dy++)
    {
        var w = Math.floor(Math.sqrt(r * r - dy * dy));

        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
    }
};

// iki nokta aras\u0131 noktal\u0131 \u00e7izgi
Pen.prototype.hat = function (x1, y1, x2, y2, rgb, a, adim)
{
    var dx = x2 - x1, dy = y2 - y1;
    var n = Math.max(1, Math.round(Math.sqrt(dx * dx + dy * dy) / (adim || 3)));

    for (var i = 0; i <= n; i++) this.rect(Math.round(x1 + dx * i / n), Math.round(y1 + dy * i / n), 1, 1, rgb, a);
};

// Wanda'n\u0131n kaos sembol\u00fc: halka + alt\u0131gen y\u0131ld\u0131z
Pen.prototype.muhur = function (cx, cy, r, rgb, a)
{
    var i, k;

    for (i = 0; i < 120; i++)
    {
        var an = i * Math.PI / 60;

        this.rect(cx + Math.round(Math.cos(an) * r), cy + Math.round(Math.sin(an) * r), 1, 1, rgb, a);
    }

    for (k = 0; k < 2; k++)
    {
        var v = [];

        for (i = 0; i < 3; i++)
        {
            var an2 = k * Math.PI / 3 - Math.PI / 2 + i * Math.PI * 2 / 3;

            v.push([cx + Math.cos(an2) * r * 0.92, cy + Math.sin(an2) * r * 0.92]);
        }

        for (i = 0; i < 3; i++) this.hat(v[i][0], v[i][1], v[(i + 1) % 3][0], v[(i + 1) % 3][1], rgb, a, 2);
    }
};

function Shell(c, p, nav)
{
    this.c = c;
    this.p = p;
    this.nav = nav;
    this.ui = mappet.createUI(c, "handler").background();
    this.ui.paused(false);
    this.bg = new Pen(this.ui.graphics().id("bg").rxy(0.5, 0.5).wh(W, H).anchor(0.5));
    this.g = this.ui.graphics().id("ct").rxy(0.5, 0.5).wh(W, H).anchor(0.5);
}

Shell.prototype = Object.create(Pen.prototype);
Shell.prototype.constructor = Shell;

Shell.prototype.click = function (id, x, y, w, h, tip)
{
    var k = this.ui.click().id(id);

    k.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);

    if (tip) k.tooltip(tip);
};

Shell.prototype.button = function (id, label, x, y, w, h, style, tip, disabled)
{
    this.face(label, x, y, w, h, style, disabled);

    if (!disabled && id) this.click(id, x, y, w, h, tip);
};

Shell.prototype.chips = function (prefix, opts, x, y, w, gap, cur)
{
    var n = opts.length;
    var cw = Math.floor((w - gap * (n - 1)) / n);

    for (var i = 0; i < n; i++)
    {
        var cx = x + i * (cw + gap);
        var on = (String(cur) === String(opts[i].v));

        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.red : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x8a1228 : TH.card2, on ? 0x560a18 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};

Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x2f7a58 : TH.card2, on ? 0x1f5a40 : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};

var TABLAR = [{ id: "buyu", label: "B\u00fcy\u00fc" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];

function getNav(p)
{
    var raw = mappet.get("zk.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "buyu" };

    return nav;
}

function saveNav(p, nav) { mappet.set("zk.nav." + lc(p.getName()), JSON.stringify(nav)); }

function toast(nav, t, c) { nav.toast = { t: t, c: c === undefined ? TH.green : c, ts: simdi() }; }

// ---- GUI sahnesi: bloklu insan figürü; fazla birlikte par\u00e7alanma
function figur(S, cx, gy, ph, k, seed)
{
    // gy: zemin \u00e7izgisi y; figür 64 piksel boyunda
    var kaos = (ph === 1) ? ease(k) : (ph === 4 ? 1 - ease(k) : (ph >= 2 ? 1 : 0));
    var yer = ph >= 2 && ph !== 4;
    var topar = (ph === 4);
    var kal = ph <= 1 ? 22 * (ph === 0 ? ease(k) : 1) : 0;
    var parca = [
        { x: -8, y: 0, w: 16, h: 16, col: 0xe0a882, d: [0, -1.0], t: "ba\u015f" },
        { x: -8, y: 16, w: 16, h: 24, col: 0x1e90a8, d: [0, -0.2], t: "g\u00f6vde" },
        { x: -16, y: 16, w: 8, h: 24, col: 0xe0a882, d: [-1, -0.2], t: "sol kol" },
        { x: 8, y: 16, w: 8, h: 24, col: 0xe0a882, d: [1, -0.2], t: "sa\u011f kol" },
        { x: -8, y: 40, w: 8, h: 24, col: 0x3a4a8a, d: [-0.6, 0.5], t: "sol bacak" },
        { x: 0, y: 40, w: 8, h: 24, col: 0x3a4a8a, d: [0.6, 0.5], t: "sa\u011f bacak" }
    ];
    var i, merkez = [cx, gy - 64 - kal + 20];

    // k\u0131z\u0131l hare
    S.circle(cx, gy - 32 - kal, 56, TH.red, kaos > 0 || ph === 4 ? 0x14 : 0x08);
    S.circle(cx, gy - 32 - kal, 40, TH.red, kaos > 0 ? 0x1a : 0x0c);

    // zemin
    S.rect(cx - 90, gy, 180, 2, TH.dark);

    // g\u00f6lge
    S.rect(cx - 14, gy, 28, 2, 0x000000, 0x90);

    var konum = [];

    for (i = 0; i < parca.length; i++)
    {
        var P = parca[i];
        var px = cx + P.x, py = gy - 64 + P.y - kal;
        var w = P.w, h = P.h;

        if (yer)
        {
            // yatan par\u00e7alar yere saç\u0131l\u0131r
            var a = (hr(seed, i, 3) - 0.5) * 150, b = 4 + hr(seed, i, 4) * 6;

            px = cx + a - w / 2;
            py = gy - Math.min(w, h) - b * 0 - 2;

            // yatay: boyutlar yer de\u011fi\u015ftirir
            w = Math.max(P.w, P.h);
            h = Math.min(P.w, P.h);
            py = gy - h - 1;
        }
        else if (kaos > 0)
        {
            px += P.d[0] * 42 * kaos;
            py += P.d[1] * 30 * kaos;
        }

        // ip\u00e7ik: g\u00f6vdeye
        konum.push([px + w / 2, py + h / 2]);

        S.rect(px - 1, py - 1, w + 2, h + 2, TH.red, kaos > 0 || topar ? 0xff : 0x60);
        S.grad(px, py, w, h, mixc(P.col, 0xffffff, 0.18), mixc(P.col, 0x000000, 0.25));

        if (kaos > 0) S.rect(px, py, w, h, TH.red, 0x30);
    }

    if (kaos > 0 && !yer)
    {
        for (i = 0; i < parca.length; i++) if (i !== 1) S.hat(konum[1][0], konum[1][1], konum[i][0], konum[i][1], TH.red, 0xb0, 3);
    }
}

function show(c, p, nav)
{
    var st = p.getStates();
    var ayar = ayarOku(st);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var l = kayitOku(p);
    var i;

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x5a0a1c, 0x14060a);
    g.grad(0, 36, W / 2, 2, TH.dark, TH.red);
    g.grad(W / 2, 36, W / 2, 2, TH.red, TH.pink);

    g.muhur(20, 18, 11, TH.red, 0xff);
    g.circle(20, 18, 2, TH.pink, 0xff);
    g.text("KAOS B\u00dcY\u00dcS\u00dc", 42, 9, TH.red, 0);
    g.text("Telekinetik Par\u00e7alama \u2022 Scarlet Witch", 42, 22, TH.dim, 0);

    var aktif = l.length > 0;
    var bek = num(st, "zk_cd", 0) - now;
    var dur = aktif ? l.length + " KURBAN" : (bek > 0 ? "\u015eARJ " + Math.ceil(bek / 1000) + " sn" : "HAZIR");
    var dr = aktif ? TH.red : (bek > 0 ? TH.gold : TH.green);

    g.pill(W - 14, 13, dur, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0a0306);
        g.rect(x, 40, w, 1, on ? TH.red : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.red);

        g.text(t.label, x + w / 2, 45, on ? TH.red : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x070204);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranBuyu(S, c, p, st, ayar, l, now);

    p.openUI(S.ui);
}

function ekranBuyu(S, c, p, st, ayar, l, now)
{
    var i;
    var rec = l.length > 0 ? l[0] : null;
    var f = rec ? faz(rec, now) : { ph: -1, k: 0 };

    // ---- sol: sahne
    S.card(10, 64, 226, 252, TH.red);
    S.muhur(123, 150, 78, TH.dark, 0x80);
    S.muhur(123, 150, 60, TH.red, 0x50);

    figur(S, 123, 222, f.ph < 0 ? -1 : f.ph, f.k, rec ? rec.seed : 7);

    var aD = ["KAVRAMA", "KOPMA", "\u00c7ARPMA", "YERDE"];

    for (i = 0; i < 4; i++)
    {
        var xx = 18 + i * 54;
        var on = f.ph === i || (f.ph === 4 && i === 3);

        S.rect(xx, 240, 50, 14, on ? TH.red : TH.card, on ? 0x66 : 0xff);
        S.rect(xx, 240, 50, 1, on ? TH.red : TH.border);
        S.text(aD[i], xx + 25, 244, on ? 0xffffff : TH.faint, 0.5);
    }

    if (rec)
    {
        var tam = AYAR.kavramaSn + rec.dur + AYAR.carpmaSn;
        var gecen = (now - rec.t0) / 1000;

        S.text(SS + "l" + trunc(rec.n, 14) + SS + "r" + SS + "7  \u2022  " + (f.ph === 4 ? "TOPARLANMA" : FAZ_ADI[f.ph]), 123, 260, TH.text, 0.5);
        S.bar(18, 274, 210, 8, f.ph >= 3 ? 1 : clamp(gecen / tam, 0, 1), 0xff6a80, 0xc0143c);
        S.text("Z\u0131rh: " + ["K\u0131r", "D\u00fc\u015f\u00fcr", "Dokunma"][rec.zirh] + "  \u2022  Son: " + ["Yerde tut", "\u00d6ld\u00fcr", "Toparla"][rec.son], 123, 288, TH.dim, 0.5);
    }
    else
    {
        S.text("Kaos enerjisi haz\u0131r", 123, 262, TH.dim, 0.5);
        S.text("Toplam par\u00e7alama: " + SS + "c" + num(st, "zk_st_adet", 0), 123, 276, TH.faint, 0.5);
        S.text("Bir canl\u0131ya bakarak men\u00fcy\u00fc a\u00e7.", 123, 292, TH.faint, 0.5);
    }

    // ---- sa\u011f \u00fcst: hedef kart\u0131
    var hd = hedefAl(p, AYAR.menzil);

    S.card(246, 64, 224, 76, hd.h && hd.err === "" ? TH.red : TH.border);
    S.text("HEDEF", 258, 70, TH.dim, 0);

    if (hd.h)
    {
        var hp = 20, mhp = 20;

        try { hp = Number(hd.h.getHp()); mhp = Math.max(1, Number(hd.h.getMaxHp())); } catch (e1) { }

        S.text(SS + "l" + trunc(String(hd.h.getName()), 18), 258, 84, TH.text, 0);
        S.pill(462, 83, hd.h.isPlayer() ? "Oyuncu" : (hd.h.isNpc() ? "NPC" : "Canl\u0131"), TH.pink, 1);
        S.bar(258, 100, 192, 8, hp / mhp, 0xff8a9a, 0xc0143c);
        S.text(Math.ceil(hp) + "/" + Math.ceil(mhp), 456, 99, TH.dim, 1);

        if (hd.err !== "") S.text(trunc(hd.err, 36), 258, 114, TH.gold, 0);
        else S.text("Par\u00e7alanabilir \u2714", 258, 114, TH.green, 0);
    }
    else
    {
        S.text("\u2726", 358, 92, TH.faint, 0.5);
        S.text(trunc(hd.err, 36), 358, 108, TH.faint, 0.5);
    }

    // ---- ayar \u00f6zeti
    S.card(246, 146, 224, 58, TH.crimson);
    S.text(SS + "lAYAR \u00d6ZET\u0130", 258, 152, TH.text);

    var px = 258;

    px += S.pill(px, 166, "Kopma " + ayar.sure + " sn", TH.pink) + 3;
    px += S.pill(px, 166, "Z\u0131rh: " + ["K\u0131r", "D\u00fc\u015f\u00fcr", "Dokunma"][ayar.zirh], TH.red) + 3;
    S.pill(258, 183, "Son: " + ["Yerde tut", "\u00d6ld\u00fcr", "Toparla"][ayar.son], TH.gold);
    S.pill(346, 183, ayar.gizle ? "G\u00f6vde gizli" : "G\u00f6vde g\u00f6r\u00fcn\u00fcr", TH.dim);

    // ---- eylemler
    var izin = kullanabilirMi(p);
    var kopmada = rec && f.ph <= 1;

    S.button("go:use", kopmada ? "\u26a1 H\u0130ZLANDIR (\u00e7arp)" : "\u2620 PAR\u00c7ALA (bakt\u0131\u011f\u0131n hedef)", 246, 214, 224, 32, "primary", "K\u0131z\u0131l kaos enerjisiyle yava\u015f yava\u015f par\u00e7ala", !izin);
    S.button("go:rel", "\u21ba B\u0131rak / Toparla", 246, 252, 224, 24, "secondary", "Par\u00e7alar geri birle\u015fir, hedef serbest kal\u0131r", l.length === 0);
    S.text("Kopma s\u0131ras\u0131nda tekrar \u201cPar\u00e7ala\u201d = h\u0131zland\u0131r", 358, 286, TH.faint, 0.5);
    S.text("Bildirimler: ekran ba\u015fl\u0131\u011f\u0131 " + (ayar.notify ? "a\u00e7\u0131k" : "kapal\u0131"), 358, 300, TH.faint, 0.5);
}

function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 252, TH.red);

    S.text(SS + "lKopma s\u00fcresi  " + SS + "7(par\u00e7alar\u0131n ayr\u0131lma h\u0131z\u0131)", 24, 74, TH.text);
    S.chips("set:sure", [{ v: 6, label: "H\u0131zl\u0131 (6 sn)" }, { v: 10, label: "Normal (10 sn)" }, { v: 16, label: "Yava\u015f (16 sn)" }], 24, 88, 432, 4, ayar.sure);

    S.text(SS + "lZ\u0131rh", 24, 116, TH.text);
    S.chips("set:zirh", [{ v: 0, label: "K\u0131r (yok olur)" }, { v: 1, label: "D\u00fc\u015f\u00fcr (par\u00e7al\u0131 d\u00fc\u015fer)" }, { v: 2, label: "Dokunma" }], 24, 130, 432, 4, ayar.zirh);

    S.text(SS + "lSon", 24, 158, TH.text);
    S.chips("set:son", [{ v: 0, label: "Yerde tut" }, { v: 1, label: "\u00d6ld\u00fcr" }, { v: 2, label: "Hemen toparla" }], 24, 172, 432, 4, ayar.son);

    S.text(SS + "lYerde en fazla  " + SS + "7(son = yerde tut)", 24, 200, TH.text);
    S.chips("set:tut", [{ v: 15, label: "15 sn" }, { v: 30, label: "30 sn" }, { v: 60, label: "60 sn" }, { v: 0, label: "S\u0131n\u0131rs\u0131z" }], 24, 214, 432, 4, ayar.tut);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 24, 242, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 24, 256, 210, 4, ayar.fx);

    S.toggle("tg:gizle", "Ger\u00e7ek g\u00f6vdeyi gizle", 246, 256, 210, ayar.gizle, "Sadece k\u0131z\u0131l par\u00e7alar g\u00f6r\u00fcn\u00fcr");
    S.toggle("tg:aci", "Ac\u0131 hasar\u0131 (\u00f6ld\u00fcrmez)", 24, 284, 210, ayar.aci, "Kopma s\u0131ras\u0131nda saniyede 1 HP");
    S.toggle("tg:poz", "Yat\u0131\u015f pozu (Blockbuster)", 246, 284, 210, ayar.poz, "Yerde yatarak yap\u0131\u015f\u0131r; model desteklemezse atlan\u0131r");
}

function ekranRehber(S)
{
    S.card(10, 64, 460, 252, TH.red);

    var satir = [
        [TH.red, "1  KAVRAMA", "Hedef havaya kalkar, k\u0131z\u0131l ip\u00e7ikler elinden bedenine dola\u015f\u0131r."],
        [TH.pink, "2  KOPMA", "Ba\u015f, g\u00f6vde, kollar ve bacaklar YAVA\u015e YAVA\u015e ayr\u0131l\u0131r; z\u0131rh par\u00e7alar\u0131 teker teker k\u0131r\u0131l\u0131r."],
        [TH.red, "3  \u00c7ARPMA", "Par\u00e7alar yere f\u0131rlat\u0131l\u0131r, hedef yere yap\u0131\u015f\u0131r, k\u0131z\u0131l \u015fok dalgas\u0131 yay\u0131l\u0131r."],
        [TH.pink, "4  YERDE", "Hedef PAR\u00c7ALI halde yerde yap\u0131\u015f\u0131k kal\u0131r; hareket edemez."],
        [TH.green, "5  TOPARLANMA", "B\u0131rakt\u0131\u011f\u0131nda par\u00e7alar geri u\u00e7ar, birle\u015fir, hedef serbest kal\u0131r."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 28, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 28, TH.dim, 0);
    }

    S.rect(24, 218, 432, 1, TH.border);
    S.text(SS + "lE\u015fya / tu\u015f ba\u011flant\u0131lar\u0131", 24, 226, TH.text);
    S.text("kullan \u2192 sa\u011f t\u0131k (ba\u015flat / h\u0131zland\u0131r)     birak \u2192 shift + sa\u011f t\u0131k     main \u2192 panel", 24, 240, TH.red, 0);
    S.text("T\u00fcm g\u00f6rseller par\u00e7ac\u0131kt\u0131r; hedefin ger\u00e7ek v\u00fccuduna kal\u0131c\u0131 zarar verilmez.", 24, 256, TH.faint, 0);
    S.text("Z\u0131rh modu \u201cK\u0131r\u201d e\u015fyay\u0131 KAL\u0130CI yok eder; g\u00fcvenli mod \u201cD\u00fc\u015f\u00fcr\u201ddir.", 24, 270, TH.faint, 0);
}

function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (kayitOku(p).length > 0) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "buyu";
        nav.toast = null;
        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}

function handler(c)
{
    try
    {
        var p = c.getSubject();

        if (!p) return;

        var ctx = p.getUIContext();

        if (!ctx || ctx.isClosed()) return;

        var id = String(ctx.getLast());

        if (id === "" || id === "null" || id === "undefined") return;

        var st = p.getStates();
        var nav = getNav(p);
        var parts = id.split(":");
        var kapat = false;

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "set") st.setNumber("zk_s_" + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "zk_s_" + parts[1];

            st.setNumber(key, num(st, key, parts[1] === "gizle" ? 0 : 1) === 1 ? 0 : 1);
        }
        else if (parts[0] === "go")
        {
            if (parts[1] === "use")
            {
                var ok = baslat(c, p);

                if (ok) kapat = true;
                else toast(nav, "Ba\u015flat\u0131lamad\u0131 (eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
            else if (parts[1] === "rel")
            {
                var n = toparlaHepsi(p, simdi());

                toast(nav, n > 0 ? "Par\u00e7alar toparlan\u0131yor..." : "B\u0131rak\u0131lacak kimse yok.");
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}