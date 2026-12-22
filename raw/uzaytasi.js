// =====================================================================
//   UZAY TAŞI  -  TESSERACT   (Mappet Script)  v1.0
//
//   Sonsuzluk Taşlarından Uzay Taşı: ışınlan, uzayı bük, portal aç,
//   düşmanları çek, boyutlar arasında geç, uzayı hapset.
//
//   YETENEKLER
//   ----------
//   * Işınlanma      : baktığın noktaya atla
//   * Uzay Çek       : baktığın varlığı önüne çek
//   * Yer Değiştir   : baktığın varlıkla yer değiştir
//   * Portal         : iki nokta arası geçit (boyutlar arası da olur, süreli)
//   * Çekim Kuyusu   : dönen bir uzay girdabı; yakındakileri merkeze çeker
//   * Uzay Kafesi    : bir kürenin içine hapseder (veya dışarıda tutar)
//   * Boyut Kapısı   : Ana Dünya / Nether / End arasında geçiş
//   * Konum Defteri  : yerleri kaydet, geri dön, son konuma dön
//   * Enerji + bekleme süreleri (Ayarlar'dan sınırsız yapılabilir)
//
//   KURULUM
//   -------
//   main      -> Paneli açar                          (eşya / komut / tuş)   [ZORUNLU]
//   handler   -> Panel işleyicisi (otomatik)
//   Hızlı tuşlar (isteğe bağlı): uzBlink, uzCek, uzYer, uzPortal, uzKuyu, uzKafes, uzGeri
//   uzAcil    -> Tüm portal / kuyu / kafesleri kapatır
//
//   Kimlerin kullanabileceği AYAR.yetkililer listesinden ayarlanır (boş = herkes).
// =====================================================================

var AYAR = {
    yetkililer: ["oyuncuadi"],       // küçük harf nick; boş liste = paneli açan herkes kullanır
    enerjiMax: 100,
    enerjiYenilenme: 3,             // saniyede dolan enerji
    maxPortal: 3,                   // oyuncu başına en fazla açık portal
    portalIzinSn: 1.5,              // aynı varlığın portaldan tekrar geçme bekleme süresi
    kafesMaxKisi: 12                // kafes başına en fazla hapsedilen varlık
};

var YETENEKLER = {
    blink: { ad: "Işınlanma", maliyet: 8, bekleme: 600 },
    cek: { ad: "Uzay Çek", maliyet: 15, bekleme: 1500 },
    yer: { ad: "Yer Değiştir", maliyet: 15, bekleme: 1500 },
    portal: { ad: "Portal", maliyet: 30, bekleme: 2000 },
    kuyu: { ad: "Çekim Kuyusu", maliyet: 35, bekleme: 3000 },
    kafes: { ad: "Uzay Kafesi", maliyet: 40, bekleme: 3000 },
    boyut: { ad: "Boyut Kapısı", maliyet: 25, bekleme: 2000 },
    konum: { ad: "Konuma Işınlan", maliyet: 10, bekleme: 1000 },
    geri: { ad: "Geri Dön", maliyet: 5, bekleme: 800 }
};

var PORTAL_BOYUTLARI = [["Küçük", 1.3], ["Orta", 1.8], ["Büyük", 2.5]];
var PORTAL_SURELERI = [["15 sn", 15], ["30 sn", 30], ["60 sn", 60], ["2 dk", 120], ["Sınırsız", 0]];
var EFEKT_STILLERI = [
    { ad: "Tesseract", p: ["endRod", "portal"] },
    { ad: "Mor Boşluk", p: ["portal", "witchMagic"] },
    { ad: "Kıvılcım", p: ["fireworksSpark", "crit"] },
    { ad: "Efektsiz", p: [] }
];
var BOYUTLAR = [["Ana Dünya", 0], ["Nether", -1], ["End", 1]];

var MAKS_KONUM = 20;
var MAKS_GECMIS = 6;

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() { return new Date().getTime(); }
function lc(s) { return String(s).toLowerCase(); }
function p2(n) { return (n < 10 ? "0" : "") + n; }

function metin(v)
{
    var s = (v === null || v === undefined) ? "" : String(v);

    return (s === "null" || s === "undefined") ? "" : s;
}

function kisalt(s, n)
{
    s = String(s).replace(/[\r\n]+/g, " ");

    return s.length > n ? s.substring(0, n - 1) + "…" : s;
}

function temiz(s, n)
{
    s = metin(s).replace(/\u00a7./g, "").replace(/\[/g, "(").replace(/\]/g, ")").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");

    return n ? s.substring(0, n) : s;
}

function sayi(v, n)
{
    var k = Math.pow(10, n || 0);

    return Math.round(Number(v) * k) / k;
}

function liste(l)
{
    var a = [];

    try { for (var i = 0; i < l.size(); i++) a.push(l.get(i)); } catch (err) {}

    return a;
}

function bildir(p, m)
{
    try { p.send("§b[Uzay Taşı] §f" + m); p.sendActionBar("§b" + m); } catch (err) {}
}

function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Uzay Taşı hatası @" + yer + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}

function sureYaz(ms)
{
    var s = Math.max(0, Math.ceil(ms / 1000));

    return s >= 60 ? Math.floor(s / 60) + " dk " + (s % 60) + " sn" : s + " sn";
}

function yetkiliMi(p)
{
    return AYAR.yetkililer.length === 0 || AYAR.yetkililer.indexOf(lc(p.getName())) >= 0;
}

// ---- oyuncu ayarları (kalıcı) ----
function ayarSayi(p, k, varsayilan)
{
    var d = p.getStates();

    return d.has(k) ? Number(d.getNumber(k)) : varsayilan;
}

function ayarYaz(p, k, v) { p.getStates().setNumber(k, v); }
function ayarMetin(p, k) { return metin(p.getStates().getString(k)); }
function ayarMetinYaz(p, k, v) { p.getStates().setString(k, String(v)); }

function jOku(p, k, varsayilan)
{
    try
    {
        var s = ayarMetin(p, k);

        return s === "" ? varsayilan : JSON.parse(s);
    }
    catch (err) { return varsayilan; }
}

function jYaz(p, k, v) { ayarMetinYaz(p, k, JSON.stringify(v)); }

function logEkle(p, satir)
{
    var l = jOku(p, "uz_log", []);

    l.push(p2(new Date().getHours()) + ":" + p2(new Date().getMinutes()) + " " + satir);

    while (l.length > 5) l.shift();

    jYaz(p, "uz_log", l);
}

// ---------------------------------------------------------------------
//  BELLEK DEPOSU (portal / kuyu / kafes: geçici etkiler)
// ---------------------------------------------------------------------
function depo()
{
    var d = mappet.get("uz_depo_v1");

    if (d === null || d === undefined)
    {
        var HM = Java.type("java.util.HashMap");

        d = new HM();
        d.put("p", new HM());      // id -> double[] portal
        d.put("po", new HM());     // id -> sahip adı
        d.put("ku", new HM());     // id -> double[] kuyu
        d.put("kuo", new HM());
        d.put("kf", new HM());     // id -> double[] kafes
        d.put("kfo", new HM());
        d.put("kfu", new HM());    // "id:uuid" -> Boolean (kafes üyeleri)
        d.put("pcd", new HM());    // uuid -> son geçiş ms
        d.put("ctl", new HM());
        mappet.set("uz_depo_v1", d);
    }

    return d;
}

function ctlGet(k, varsayilan)
{
    var v = depo().get("ctl").get(k);

    return (v === null || v === undefined) ? varsayilan : v;
}

function ctlSet(k, v) { depo().get("ctl").put(k, v); }
function anahtarlar(harita) { return Java.from(harita.keySet().toArray()); }

function yeniId()
{
    var n = ctlGet("seq", 0) + 1;

    ctlSet("seq", n);

    return n;
}

function dunyaAl(c, dim)
{
    try
    {
        var w = c.getServer().getWorld(Number(dim));

        if (w !== null && w !== undefined) return w;
    }
    catch (err) {}

    return c.getWorld();
}

function varlikBul(c, uuid)
{
    try
    {
        var e = c.getServer().getEntity(String(uuid));

        return (e === undefined) ? null : e;
    }
    catch (err) { return null; }
}

// ---------------------------------------------------------------------
//  ENERJİ + BEKLEME
// ---------------------------------------------------------------------
function sinirsizMi(p) { return ayarSayi(p, "uz_sinirsiz", 0) === 1; }

function enerjiOku(p)
{
    if (sinirsizMi(p)) return AYAR.enerjiMax;

    var d = p.getStates();

    if (!d.has("uz_e")) return AYAR.enerjiMax;

    var gecen = (simdi() - Number(d.getNumber("uz_et"))) / 1000;

    return Math.min(AYAR.enerjiMax, Number(d.getNumber("uz_e")) + Math.max(0, gecen) * AYAR.enerjiYenilenme);
}

function enerjiHarca(p, miktar)
{
    if (sinirsizMi(p)) return true;

    var e = enerjiOku(p);

    if (e < miktar) return false;

    ayarYaz(p, "uz_e", e - miktar);
    ayarYaz(p, "uz_et", simdi());

    return true;
}

function beklemeKalan(p, ab)
{
    var son = ayarSayi(p, "uz_cd_" + ab, 0);

    return Math.max(0, son - simdi());
}

function beklemeKoy(p, ab, ms) { ayarYaz(p, "uz_cd_" + ab, simdi() + ms); }

// ---------------------------------------------------------------------
//  EFEKTLER
// ---------------------------------------------------------------------
function efektStili(p)
{
    var i = ayarSayi(p, "uz_efekt", 0);

    return EFEKT_STILLERI[(i >= 0 && i < EFEKT_STILLERI.length) ? i : 0];
}

function parcacik(w, tip, x, y, z, n, dx, dy, dz, hiz)
{
    try { w.spawnParticles(mappet.getParticleType(tip), true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}

function sahneEfekti(c, w, p, x, y, z, siddet)
{
    var s = efektStili(p);

    for (var i = 0; i < s.p.length; i++) parcacik(w, s.p[i], x, y + 1, z, Math.round(18 * siddet), 0.35, 0.7, 0.35, 0.5);
}

function sesCal(w, p, olay, x, y, z, ses, ton)
{
    if (ayarSayi(p, "uz_ses_kapali", 0) === 1) return;

    try { w.playSound(olay, x, y, z, ses, ton); } catch (err) {}
}

function potion(ad)
{
    try { return mappet.getPotion(ad); } catch (err) { return null; }
}

function efektVer(e, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) e.applyPotion(po, sure, seviye, false);
    }
    catch (err) {}
}

// ---------------------------------------------------------------------
//  GEOMETRİ
// ---------------------------------------------------------------------
function yonVek(yaw)
{
    var r = yaw * Math.PI / 180;

    return { fx: -Math.sin(r), fz: Math.cos(r), rx: Math.cos(r), rz: Math.sin(r) };
}

function engelli(w, x, y, z)
{
    try { return w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z)).isOpaque(); } catch (err) { return false; }
}

// Ayak (x,y,z) güvenli mi: ayak ve kafa bloğu boş
function guvenliMi(w, x, y, z) { return !engelli(w, x, y, z) && !engelli(w, x, y + 1, z); }

// Verilen ayak konumundan yukarı doğru güvenli bir yer arar; bulunamazsa null
function guvenliYer(w, x, y, z)
{
    for (var k = 0; k <= 8; k++) if (guvenliMi(w, x, y + k, z)) return { x: x, y: y + k, z: z };

    return null;
}

// Dikey güvenli zemin: ayak boş, kafa boş, altı dolu. yBas'tan yukarı sonra aşağı tarar; yoksa null
function dikeyGuvenli(w, x, z, yBas, enUst)
{
    var y;

    for (y = Math.max(6, Math.floor(yBas)); y <= enUst; y++)
    {
        if (!engelli(w, x, y, z) && !engelli(w, x, y + 1, z) && engelli(w, x, y - 1, z)) return y;
    }

    for (y = Math.floor(yBas) - 1; y >= 6; y--)
    {
        if (!engelli(w, x, y, z) && !engelli(w, x, y + 1, z) && engelli(w, x, y - 1, z)) return y;
    }

    return null;
}

// (x,z) çevresinde halkalar halinde güvenli bir yer arar
function guvenliAra(w, x, z, yBas, enUst)
{
    var ofsetler = [[0, 0]];
    var r, k;

    for (r = 4; r <= 24; r += 4) for (k = 0; k < 8; k++) ofsetler.push([Math.round(Math.cos(k * Math.PI / 4) * r), Math.round(Math.sin(k * Math.PI / 4) * r)]);

    for (var i = 0; i < ofsetler.length; i++)
    {
        var y = dikeyGuvenli(w, x + ofsetler[i][0], z + ofsetler[i][1], yBas, enUst);

        if (y !== null) return { x: x + ofsetler[i][0] + 0.5, y: y, z: z + ofsetler[i][1] + 0.5 };
    }

    return null;
}

function mesafe3(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// ---------------------------------------------------------------------
//  İSTİSNA LİSTESİ (kuyu / kafes / çek / yer değiştirmeden etkilenmeyenler)
// ---------------------------------------------------------------------
function istisnaOku(c)
{
    var st = c.getServer().getStates();

    if (!st.has("uz_istisna")) return [];

    var p = String(st.getString("uz_istisna")).split(",");
    var s = [];

    for (var i = 0; i < p.length; i++)
    {
        var t = String(p[i]).replace(/^\s+|\s+$/g, "");

        if (t !== "") s.push(t);
    }

    return s;
}

function istisnaYaz(c, adlar)
{
    var t = [];

    for (var i = 0; i < adlar.length; i++)
    {
        var a = temiz(adlar[i], 32);

        if (a !== "" && t.indexOf(a) < 0) t.push(a);
    }

    c.getServer().getStates().setString("uz_istisna", t.join(", "));

    return t;
}

function korumaliMi(c, e)
{
    var ad = lc(e.getName());
    var l = istisnaOku(c);

    for (var i = 0; i < l.length; i++) if (lc(l[i]) === ad) return true;

    return false;
}

// =====================================================================
//   KONUM DEFTERİ + GEÇMİŞ
// =====================================================================
function konumAl(p)
{
    var pos = p.getPosition();

    return { x: Number(pos.x), y: Number(pos.y), z: Number(pos.z), d: Number(p.getDimension()), yaw: Number(p.getYaw()), pitch: Number(p.getPitch()) };
}

function konumlar(p) { return jOku(p, "uz_konum", []); }

function konumYazi(k) { return sayi(k.x, 0) + ", " + sayi(k.y, 0) + ", " + sayi(k.z, 0); }

function dimAdi(d)
{
    d = Number(d);

    if (d === 0) return "Ana Dünya";
    if (d === -1) return "Nether";
    if (d === 1) return "End";

    return "Boyut " + d;
}

function konumKaydet(p, ad)
{
    ad = temiz(ad, 20);

    if (!/^[A-Za-z0-9ÇĞİÖŞÜçğıöşü _\-]{2,20}$/.test(ad)) return "Ad 2-20 harf/rakam olmalı.";

    var l = konumlar(p);
    var k = konumAl(p);

    for (var i = 0; i < l.length; i++)
    {
        if (lc(l[i].ad) === lc(ad))
        {
            l[i].x = k.x; l[i].y = k.y; l[i].z = k.z; l[i].d = k.d; l[i].yaw = k.yaw; l[i].t = simdi();
            jYaz(p, "uz_konum", l);

            return "";
        }
    }

    if (l.length >= MAKS_KONUM) return "En fazla " + MAKS_KONUM + " konum kaydedebilirsin.";

    var id = ayarSayi(p, "uz_kseq", 0) + 1;

    ayarYaz(p, "uz_kseq", id);
    l.push({ id: id, ad: ad, x: k.x, y: k.y, z: k.z, d: k.d, yaw: k.yaw, t: simdi() });
    jYaz(p, "uz_konum", l);

    return "";
}

function konumSil(p, id)
{
    var l = konumlar(p);
    var y = [];

    for (var i = 0; i < l.length; i++) if (l[i].id !== id) y.push(l[i]);

    jYaz(p, "uz_konum", y);

    return y.length !== l.length;
}

function konumBul(p, id)
{
    var l = konumlar(p);

    for (var i = 0; i < l.length; i++) if (l[i].id === Number(id)) return l[i];

    return null;
}

function gecmisEkle(p)
{
    var l = jOku(p, "uz_gecmis", []);
    var k = konumAl(p);

    l.push({ x: k.x, y: k.y, z: k.z, d: k.d, yaw: k.yaw, t: simdi() });

    while (l.length > MAKS_GECMIS) l.shift();

    jYaz(p, "uz_gecmis", l);
}

// Kalıcı (kayıtlı) bir konuma ışınlar; boyut farkında önce boyut değiştirir
function isinlaKonuma(c, p, k)
{
    var w = p.getWorld();
    var pos = p.getPosition();

    sahneEfekti(c, w, p, pos.x, pos.y, pos.z, 1);
    sesCal(w, p, "minecraft:entity.endermen.teleport", pos.x, pos.y, pos.z, 0.8, 0.8);

    if (Number(p.getDimension()) !== Number(k.d)) p.setDimension(Number(k.d));

    p.setPosition(Number(k.x), Number(k.y), Number(k.z));

    if (k.yaw !== undefined) { try { p.setRotations(Number(p.getPitch()), Number(k.yaw), Number(k.yaw)); } catch (err) {} }

    efektVer(p, "resistance", 60, 4);

    var w2 = p.getWorld();

    sahneEfekti(c, w2, p, k.x, k.y, k.z, 1);
    sesCal(w2, p, "minecraft:entity.endermen.teleport", k.x, k.y, k.z, 0.8, 1.2);
}

// =====================================================================
//   YETENEKLER
// =====================================================================
function bakisBlok(p, menzil)
{
    var w = p.getWorld();
    var look = p.getLook();
    var pos = p.getPosition();
    var eh = Number(p.getEyeHeight());
    var sx = pos.x, sy = pos.y + eh, sz = pos.z;
    var ex = sx + look.x * menzil, ey = sy + look.y * menzil, ez = sz + look.z * menzil;
    var sonuc = { vurdu: false, x: ex, y: ey, z: ez, look: look, sx: sx, sy: sy, sz: sz, eh: eh };

    try
    {
        var r = w.rayTraceBlock(sx, sy, sz, ex, ey, ez);

        if (r.isBlock())
        {
            var h = r.getHitPosition();

            sonuc.vurdu = true;
            sonuc.x = h.x; sonuc.y = h.y; sonuc.z = h.z;
        }
    }
    catch (err) {}

    return sonuc;
}

function bakisVarlik(c, p, menzil)
{
    try
    {
        var r = p.rayTrace(menzil);

        if (!r.isEntity()) return null;

        var e = r.getEntity();

        if (e === null || e === undefined || !e.isLivingBase()) return null;
        if (e.isPlayer() && lc(e.getName()) === lc(p.getName())) return null;

        return e;
    }
    catch (err) { return null; }
}

function yapBlink(c, p)
{
    var menzil = Math.max(5, Math.min(120, ayarSayi(p, "uz_blink_menzil", 40)));
    var w = p.getWorld();
    var b = bakisBlok(p, menzil);
    var pos = p.getPosition();
    var hx = b.x, hy = b.y, hz = b.z;

    if (b.vurdu) { hx -= b.look.x * 0.8; hy -= b.look.y * 0.8; hz -= b.look.z * 0.8; }

    var g = guvenliYer(w, hx, hy - b.eh, hz);

    if (g === null) return { ok: false, mesaj: "Güvenli bir iniş noktası bulunamadı." };

    var uzak = mesafe3(pos, g);

    if (uzak < 1.5) return { ok: false, mesaj: "Hedef çok yakın." };

    gecmisEkle(p);
    sahneEfekti(c, w, p, pos.x, pos.y, pos.z, 1);
    sesCal(w, p, "minecraft:entity.endermen.teleport", pos.x, pos.y, pos.z, 0.8, 0.9);
    p.setPosition(g.x, g.y, g.z);
    efektVer(p, "resistance", 40, 4);
    sahneEfekti(c, w, p, g.x, g.y, g.z, 1);
    sesCal(w, p, "minecraft:entity.endermen.teleport", g.x, g.y, g.z, 0.8, 1.3);

    return { ok: true, mesaj: "Işınlandın (" + Math.round(uzak) + " blok)" };
}

function yapCek(c, p)
{
    var e = bakisVarlik(c, p, 40);

    if (e === null) return { ok: false, mesaj: "Çekmek için bir canlıya bak." };
    if (korumaliMi(c, e)) return { ok: false, mesaj: e.getName() + " korumalı." };
    if (Number(e.getDimension()) !== Number(p.getDimension())) return { ok: false, mesaj: "Hedef başka boyutta." };

    var w = p.getWorld();
    var pos = p.getPosition();
    var look = p.getLook();
    var hx = pos.x + look.x * 2.2, hz = pos.z + look.z * 2.2;
    var g = guvenliYer(w, hx, pos.y, hz);

    if (g === null) g = { x: pos.x, y: pos.y, z: pos.z };

    var ep = e.getPosition();

    sahneEfekti(c, w, p, ep.x, ep.y, ep.z, 1);

    for (var i = 1; i <= 8; i++)
    {
        var f = i / 9;

        parcacik(w, efektStili(p).p.length > 0 ? efektStili(p).p[0] : "portal", ep.x + (g.x - ep.x) * f, ep.y + 1 + (g.y - ep.y) * f, ep.z + (g.z - ep.z) * f, 1, 0.05, 0.05, 0.05, 0);
    }

    e.setPosition(g.x, g.y, g.z);
    efektVer(e, "slowness", 30, 3);
    sahneEfekti(c, w, p, g.x, g.y, g.z, 1);
    sesCal(w, p, "minecraft:entity.shulker.teleport", g.x, g.y, g.z, 1.0, 0.7);

    return { ok: true, mesaj: e.getName() + " önüne çekildi" };
}

function yapYer(c, p)
{
    var e = bakisVarlik(c, p, 40);

    if (e === null) return { ok: false, mesaj: "Yer değiştirmek için bir canlıya bak." };
    if (korumaliMi(c, e)) return { ok: false, mesaj: e.getName() + " korumalı." };
    if (Number(e.getDimension()) !== Number(p.getDimension())) return { ok: false, mesaj: "Hedef başka boyutta." };

    var w = p.getWorld();
    var a = p.getPosition();
    var b = e.getPosition();
    var ax = a.x, ay = a.y, az = a.z, bx = b.x, by = b.y, bz = b.z;

    gecmisEkle(p);
    sahneEfekti(c, w, p, ax, ay, az, 1);
    sahneEfekti(c, w, p, bx, by, bz, 1);
    p.setPosition(bx, by, bz);
    e.setPosition(ax, ay, az);
    efektVer(p, "resistance", 40, 4);
    efektVer(e, "resistance", 40, 4);
    sesCal(w, p, "minecraft:entity.shulker.teleport", bx, by, bz, 1.0, 1.2);

    return { ok: true, mesaj: e.getName() + " ile yer değiştirdin" };
}

function yapBoyut(c, p, hedefDim)
{
    hedefDim = Number(hedefDim);

    var mevcut = Number(p.getDimension());

    if (mevcut === hedefDim) return { ok: false, mesaj: "Zaten " + dimAdi(hedefDim) + " boyutundasın." };

    var pos = p.getPosition();
    var x = pos.x, z = pos.z, y = pos.y;

    if (mevcut === 0 && hedefDim === -1) { x = pos.x / 8; z = pos.z / 8; }
    else if (mevcut === -1 && hedefDim === 0) { x = pos.x * 8; z = pos.z * 8; }
    else if (hedefDim === 1) { x = 0; z = 0; y = 70; }

    var w = p.getWorld();

    gecmisEkle(p);
    sahneEfekti(c, w, p, pos.x, pos.y, pos.z, 1.3);
    sesCal(w, p, "minecraft:block.portal.travel", pos.x, pos.y, pos.z, 0.4, 1.4);
    p.setDimension(hedefDim);
    p.setPosition(x, Math.max(70, y), z);
    efektVer(p, "resistance", 200, 4);

    // hedef chunk yüklenince güvenli bir yer ara
    ayarMetinYaz(p, "uz_bd", JSON.stringify({ x: x, z: z, y: y, d: hedefDim }));
    c.scheduleScript("uzBoyutDuzelt", 20);

    return { ok: true, mesaj: dimAdi(hedefDim) + " boyutuna geçtin" };
}

function uzBoyutDuzelt(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var d = jOku(p, "uz_bd", null);

        if (d === null || Number(p.getDimension()) !== Number(d.d)) return;

        var w = p.getWorld();
        var enUst = Number(d.d) === -1 ? 120 : 250;
        var g = guvenliAra(w, Math.floor(d.x), Math.floor(d.z), d.d === 1 ? 70 : Math.max(10, d.y), enUst);

        if (g !== null) p.setPosition(g.x, g.y, g.z);

        ayarMetinYaz(p, "uz_bd", "");
    }
    catch (err) { hataGoster(c, "boyutduzelt", err); }
}

function yapKonum(c, p, id)
{
    var k = konumBul(p, id);

    if (k === null) return { ok: false, mesaj: "Önce listeden bir konum seç." };

    gecmisEkle(p);
    isinlaKonuma(c, p, k);

    return { ok: true, mesaj: "'" + k.ad + "' konumuna ışınlandın" };
}

function yapGeri(c, p)
{
    var l = jOku(p, "uz_gecmis", []);

    if (l.length === 0) return { ok: false, mesaj: "Geri dönülecek bir konum yok." };

    var k = l.pop();

    jYaz(p, "uz_gecmis", l);
    isinlaKonuma(c, p, k);

    return { ok: true, mesaj: "Önceki konuma döndün" };
}

// =====================================================================
//   PORTALLAR
// =====================================================================
// d: [0 id, 1 aDim, 2 ax, 3 ay, 4 az, 5 ayaw, 6 bDim, 7 bx, 8 by, 9 bz, 10 byaw, 11 bitis, 12 r, 13 ikiYon, 14 erisim, 15 stil]
function portalSayisi(sahipAd)
{
    var D = depo();
    var ks = anahtarlar(D.get("po"));
    var n = 0;

    for (var i = 0; i < ks.length; i++) if (lc(D.get("po").get(ks[i])) === lc(sahipAd)) n++;

    return n;
}

function portalAyar(p)
{
    return {
        boyut: Math.min(PORTAL_BOYUTLARI.length - 1, ayarSayi(p, "uz_p_boyut", 1)),
        sure: Math.min(PORTAL_SURELERI.length - 1, ayarSayi(p, "uz_p_sure", 1)),
        yon: ayarSayi(p, "uz_p_yon", 0),
        erisim: ayarSayi(p, "uz_p_erisim", 0),
        a: ayarSayi(p, "uz_p_a", 0),
        b: ayarMetin(p, "uz_p_b") || "bekle"
    };
}

function portalKaydet(c, p, a, b)
{
    var D = depo();
    var ay = portalAyar(p);
    var DA = Java.type("double[]");
    var d = new DA(16);
    var id = yeniId();

    d[0] = id;
    d[1] = a.d; d[2] = a.x; d[3] = a.y; d[4] = a.z; d[5] = a.yaw;
    d[6] = b.d; d[7] = b.x; d[8] = b.y; d[9] = b.z; d[10] = b.yaw;
    d[11] = PORTAL_SURELERI[ay.sure][1] > 0 ? simdi() + PORTAL_SURELERI[ay.sure][1] * 1000 : 0;
    d[12] = PORTAL_BOYUTLARI[ay.boyut][1];
    d[13] = ay.yon === 0 ? 1 : 0;
    d[14] = ay.erisim;
    d[15] = ayarSayi(p, "uz_efekt", 0);

    D.get("p").put(String(id), d);
    D.get("po").put(String(id), String(p.getName()));
    donguBaslat(c);

    return id;
}

// Verilen noktadan aşağı inip zemine oturtur (en fazla 12 blok)
function zemineIndir(w, x, y, z)
{
    var y0 = Math.floor(y);

    for (var k = 0; k < 12; k++)
    {
        if (engelli(w, x, y0 - 1, z)) return y0;

        y0--;
    }

    return Math.floor(y);
}

function yapPortal(c, p)
{
    var ay = portalAyar(p);

    if (portalSayisi(p.getName()) >= AYAR.maxPortal) return { ok: false, mesaj: "En fazla " + AYAR.maxPortal + " açık portalın olabilir." };

    var w = p.getWorld();
    var bekleyen = jOku(p, "uz_bekleyen", null);

    // 2. nokta modunda: bekleyen A varsa bulunduğun yer B olur
    if (bekleyen !== null && ay.b === "bekle")
    {
        var k = konumAl(p);
        var look = p.getLook();
        var b = { d: k.d, x: k.x + look.x * 2.5, y: k.y, z: k.z + look.z * 2.5, yaw: k.yaw + 180 };
        var g = guvenliYer(w, b.x, b.y, b.z);

        if (g !== null) { b.x = g.x; b.y = g.y; b.z = g.z; }

        var id0 = portalKaydet(c, p, bekleyen, b);

        ayarMetinYaz(p, "uz_bekleyen", "");
        portalAcilisEfekti(c, w, p, bekleyen);
        portalAcilisEfekti(c, w, p, b);

        return { ok: true, mesaj: "Portal #" + id0 + " açıldı (iki nokta bağlandı)" };
    }

    // A noktası
    var pos = p.getPosition();
    var a;

    if (ay.a === 0)
    {
        var bb = bakisBlok(p, 30);

        if (!bb.vurdu) return { ok: false, mesaj: "Portal için bir yere bak (30 blok içinde)." };

        a = { d: Number(p.getDimension()), x: bb.x, y: zemineIndir(w, bb.x, bb.y, bb.z), z: bb.z, yaw: Number(p.getYaw()) + 180 };
    }
    else
    {
        var lk = p.getLook();

        a = { d: Number(p.getDimension()), x: pos.x + lk.x * 2.5, y: pos.y, z: pos.z + lk.z * 2.5, yaw: Number(p.getYaw()) + 180 };
    }

    var ga = guvenliYer(w, a.x, a.y, a.z);

    if (ga === null) return { ok: false, mesaj: "Portal için güvenli yer bulunamadı." };

    a.x = ga.x; a.y = ga.y; a.z = ga.z;

    // B noktası
    var B;

    if (ay.b === "bekle")
    {
        jYaz(p, "uz_bekleyen", a);

        return { ok: true, mesaj: "1. nokta kaydedildi. İkinci noktaya git ve 'Portalı Tamamla'ya bas.", enerjisiz: true };
    }

    if (ay.b.indexOf("konum:") === 0)
    {
        var kk = konumBul(p, ay.b.substring(6));

        if (kk === null) return { ok: false, mesaj: "Seçili konum bulunamadı." };

        B = { d: kk.d, x: kk.x, y: kk.y, z: kk.z, yaw: kk.yaw !== undefined ? kk.yaw : 0 };
    }
    else if (ay.b.indexOf("boyut:") === 0)
    {
        var hd = Number(ay.b.substring(6));

        if (hd === a.d) return { ok: false, mesaj: "Zaten bu boyuttasın; farklı bir boyut seç." };

        var bx = a.x, bz = a.z;

        if (a.d === 0 && hd === -1) { bx = a.x / 8; bz = a.z / 8; }
        else if (a.d === -1 && hd === 0) { bx = a.x * 8; bz = a.z * 8; }
        else if (hd === 1) { bx = 0; bz = 0; }

        B = { d: hd, x: bx, y: Math.max(70, a.y), z: bz, yaw: a.yaw };
    }
    else return { ok: false, mesaj: "Geçersiz hedef noktası." };

    var id = portalKaydet(c, p, a, B);

    portalAcilisEfekti(c, w, p, a);

    return { ok: true, mesaj: "Portal #" + id + " açıldı: " + dimAdi(a.d) + " → " + dimAdi(B.d) };
}

function portalAcilisEfekti(c, w, p, n)
{
    sahneEfekti(c, w, p, n.x, n.y, n.z, 1.5);
    sesCal(w, p, "minecraft:block.end_portal.spawn", n.x, n.y, n.z, 0.5, 1.5);
}

function portalKapat(c, id)
{
    var D = depo();
    var d = D.get("p").get(String(id));

    if (d === null || d === undefined) return false;

    try
    {
        var w = dunyaAl(c, d[1]);

        parcacik(w, "explode", d[2], d[3] + d[12], d[4], 6, 0.4, 0.4, 0.4, 0.05);
    }
    catch (err) {}

    D.get("p").remove(String(id));
    D.get("po").remove(String(id));

    return true;
}

function portalListesi(sahipAd)
{
    var D = depo();
    var ks = anahtarlar(D.get("p"));
    var l = [];

    for (var i = 0; i < ks.length; i++)
    {
        var d = D.get("p").get(ks[i]);
        var o = D.get("po").get(ks[i]);

        if (d !== null && o !== null && (sahipAd === null || lc(o) === lc(sahipAd))) l.push({ id: d[0] | 0, d: d, sahip: String(o) });
    }

    l.sort(function (a, b) { return a.id - b.id; });

    return l;
}

// =====================================================================
//   ÇEKİM KUYUSU + UZAY KAFESİ
// =====================================================================
function yapKuyu(c, p)
{
    var r = Math.max(3, Math.min(15, ayarSayi(p, "uz_kuyu_r", 7)));
    var sn = Math.max(3, Math.min(30, ayarSayi(p, "uz_kuyu_sn", 8)));
    var guc = Math.max(1, Math.min(10, ayarSayi(p, "uz_kuyu_guc", 5)));
    var b = bakisBlok(p, 40);
    var DA = Java.type("double[]");
    var d = new DA(9);
    var id = yeniId();
    var D = depo();

    d[0] = id; d[1] = Number(p.getDimension()); d[2] = b.x; d[3] = b.y + 1.2; d[4] = b.z; d[5] = r; d[6] = simdi() + sn * 1000; d[7] = guc; d[8] = 0;
    D.get("ku").put(String(id), d);
    D.get("kuo").put(String(id), String(p.getName()));
    donguBaslat(c);

    var w = p.getWorld();

    sahneEfekti(c, w, p, b.x, b.y, b.z, 1.5);
    sesCal(w, p, "minecraft:entity.endermen.stare", b.x, b.y, b.z, 1.0, 0.5);

    return { ok: true, mesaj: "Çekim kuyusu açıldı (" + sn + " sn, yarıçap " + r + ")" };
}

function yapKafes(c, p)
{
    var r = Math.max(3, Math.min(20, ayarSayi(p, "uz_kafes_r", 8)));
    var sn = Math.max(3, Math.min(60, ayarSayi(p, "uz_kafes_sn", 15)));
    var mod = ayarSayi(p, "uz_kafes_mod", 0);
    var b = bakisBlok(p, 40);
    var w = p.getWorld();
    var DA = Java.type("double[]");
    var d = new DA(8);
    var id = yeniId();
    var D = depo();

    d[0] = id; d[1] = Number(p.getDimension()); d[2] = b.x; d[3] = b.y + 1; d[4] = b.z; d[5] = r; d[6] = simdi() + sn * 1000; d[7] = mod;
    D.get("kf").put(String(id), d);
    D.get("kfo").put(String(id), String(p.getName()));

    var uye = 0;

    if (mod === 0)
    {
        var l = liste(w.getEntities(b.x, b.y + 1, b.z, r));

        for (var i = 0; i < l.length && uye < AYAR.kafesMaxKisi; i++)
        {
            var e = l[i];

            if (!e || !e.isLivingBase()) continue;
            if (e.isPlayer() && lc(e.getName()) === lc(p.getName())) continue;
            if (korumaliMi(c, e)) continue;

            D.get("kfu").put(id + ":" + e.getUniqueId(), true);
            uye++;
        }
    }

    donguBaslat(c);
    sahneEfekti(c, w, p, b.x, b.y, b.z, 2);
    sesCal(w, p, "minecraft:block.end_portal.spawn", b.x, b.y, b.z, 0.7, 0.6);

    return { ok: true, mesaj: "Uzay kafesi kuruldu (" + (mod === 0 ? uye + " kişi hapsedildi" : "kalkan modu") + ", " + sn + " sn)" };
}

function etkilerKapat(c, sahipAd)
{
    var D = depo();
    var n = 0;
    var i, ks;

    ks = anahtarlar(D.get("p"));

    for (i = 0; i < ks.length; i++)
    {
        if (sahipAd === null || lc(D.get("po").get(ks[i])) === lc(sahipAd)) { portalKapat(c, ks[i]); n++; }
    }

    ks = anahtarlar(D.get("ku"));

    for (i = 0; i < ks.length; i++)
    {
        if (sahipAd === null || lc(D.get("kuo").get(ks[i])) === lc(sahipAd)) { kuyuBitir(c, ks[i]); n++; }
    }

    ks = anahtarlar(D.get("kf"));

    for (i = 0; i < ks.length; i++)
    {
        if (sahipAd === null || lc(D.get("kfo").get(ks[i])) === lc(sahipAd)) { kafesBitir(c, ks[i]); n++; }
    }

    return n;
}

function kuyuBitir(c, id)
{
    var D = depo();
    var d = D.get("ku").get(String(id));

    if (d === null || d === undefined) return;

    try
    {
        var w = dunyaAl(c, d[1]);

        parcacik(w, "largeexplode", d[2], d[3], d[4], 3, 0.8, 0.5, 0.8, 0);
        parcacik(w, "portal", d[2], d[3], d[4], 40, 1.2, 0.8, 1.2, 1.5);
    }
    catch (err) {}

    D.get("ku").remove(String(id));
    D.get("kuo").remove(String(id));
}

function kafesBitir(c, id)
{
    var D = depo();
    var d = D.get("kf").get(String(id));

    if (d === null || d === undefined) return;

    try
    {
        var w = dunyaAl(c, d[1]);

        parcacik(w, "explode", d[2], d[3], d[4], 4, d[5] * 0.4, d[5] * 0.3, d[5] * 0.4, 0.05);
    }
    catch (err) {}

    var ks = anahtarlar(D.get("kfu"));

    for (var i = 0; i < ks.length; i++) if (String(ks[i]).indexOf(id + ":") === 0) D.get("kfu").remove(ks[i]);

    D.get("kf").remove(String(id));
    D.get("kfo").remove(String(id));
}

// =====================================================================
//   ETKİ DÖNGÜSÜ (portal + kuyu + kafes, 2 tick'te bir)
// =====================================================================
function donguBaslat(c)
{
    if (ctlGet("dongu", false) !== true || simdi() - ctlGet("dongu_son", 0) > 3000)
    {
        ctlSet("dongu", true);
        ctlSet("dongu_son", simdi());
        c.scheduleScript("uzDongu", 2);
    }
}

function uzDongu(c)
{
    try { donguAdimi(c); } catch (err) { ctlSet("dongu", false); hataGoster(c, "dongu", err); }
}

function donguAdimi(c)
{
    var D = depo();
    var simdiMs = simdi();
    var t = ctlGet("tk", 0) + 1;

    ctlSet("tk", t);
    ctlSet("dongu_son", simdiMs);

    portalAdimi(c, D, simdiMs, t);
    kuyuAdimi(c, D, simdiMs, t);
    kafesAdimi(c, D, simdiMs, t);

    if (D.get("p").size() === 0 && D.get("ku").size() === 0 && D.get("kf").size() === 0) { ctlSet("dongu", false); return; }

    c.scheduleScript("uzDongu", 2);
}

function sahipStil(c, ad, idx)
{
    var i = Number(idx);

    return EFEKT_STILLERI[(i >= 0 && i < EFEKT_STILLERI.length) ? i : 0];
}

function portalCiz(w, d, taraf, stil, t)
{
    if (stil.p.length === 0) return;

    var x = taraf === 0 ? d[2] : d[7], y = taraf === 0 ? d[3] : d[8], z = taraf === 0 ? d[4] : d[9];
    var yaw = taraf === 0 ? d[5] : d[10];
    var v = yonVek(yaw);
    var r = d[12];
    var cy = y + r;
    var N = 16;
    var i, a;

    for (i = 0; i < N; i++)
    {
        a = i * 2 * Math.PI / N;
        parcacik(w, stil.p[0], x + v.rx * Math.cos(a) * r, cy + Math.sin(a) * r, z + v.rz * Math.cos(a) * r, 1, 0, 0, 0, 0);
    }

    var tip2 = stil.p.length > 1 ? stil.p[1] : stil.p[0];

    for (i = 0; i < 3; i++)
    {
        a = t * 0.45 + i * 2.09;
        parcacik(w, tip2, x + v.rx * Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6, z + v.rz * Math.cos(a) * r * 0.6, 1, 0, 0, 0, 0);
    }
}

function portalIcinde(e, x, y, z, v, r, cy)
{
    var q = e.getPosition();
    var dx = q.x - x, dz = q.z - z, dy = (q.y + 0.9) - cy;
    var dn = dx * v.fx + dz * v.fz;
    var dr = dx * v.rx + dz * v.rz;

    return Math.abs(dn) <= 0.9 && Math.sqrt(dr * dr + dy * dy) <= r;
}

function portalGecir(c, e, d, kaynak, simdiMs)
{
    var D = depo();
    var hedefDim = kaynak === 0 ? d[6] : d[1];
    var hx = kaynak === 0 ? d[7] : d[2], hy = kaynak === 0 ? d[8] : d[3], hz = kaynak === 0 ? d[9] : d[4];
    var hyaw = kaynak === 0 ? d[10] : d[5];
    var vb = yonVek(hyaw);
    var wb = dunyaAl(c, hedefDim);
    var ex = hx + vb.fx * 1.6, ey = hy, ez = hz + vb.fz * 1.6;
    var g = guvenliYer(wb, ex, ey, ez);

    if (g !== null) { ex = g.x; ey = g.y; ez = g.z; }

    var kx = e.getPosition();

    parcacik(dunyaAl(c, kaynak === 0 ? d[1] : d[6]), "portal", kx.x, kx.y + 1, kx.z, 12, 0.3, 0.6, 0.3, 0.6);

    if (Number(e.getDimension()) !== Number(hedefDim)) e.setDimension(Number(hedefDim));

    e.setPosition(ex, ey, ez);

    try { e.setRotations(e.getPitch(), hyaw, hyaw); } catch (err) {}

    D.get("pcd").put(String(e.getUniqueId()), simdiMs + AYAR.portalIzinSn * 1000);
    parcacik(wb, "portal", ex, ey + 1, ez, 14, 0.3, 0.6, 0.3, 0.6);

    try { wb.playSound("minecraft:entity.endermen.teleport", ex, ey, ez, 0.6, 1.4); } catch (err2) {}
}

function portalAdimi(c, D, simdiMs, t)
{
    var ks = anahtarlar(D.get("p"));

    for (var i = 0; i < ks.length; i++)
    {
        var d = D.get("p").get(ks[i]);
        var sahip = D.get("po").get(ks[i]);

        if (d === null || d === undefined) continue;

        if (d[11] > 0 && simdiMs >= d[11]) { portalKapat(c, ks[i]); continue; }

        var stil = sahipStil(c, sahip, d[15]);
        var uclar = d[13] === 1 ? 2 : 1;

        for (var taraf = 0; taraf < uclar; taraf++)
        {
            var dim = taraf === 0 ? d[1] : d[6];
            var w = dunyaAl(c, dim);
            var x = taraf === 0 ? d[2] : d[7], y = taraf === 0 ? d[3] : d[8], z = taraf === 0 ? d[4] : d[9];
            var yaw = taraf === 0 ? d[5] : d[10];
            var v = yonVek(yaw);
            var cy = y + d[12];

            if (t % 2 === 0) portalCiz(w, d, taraf, stil, t);

            var yakin = liste(w.getEntities(x, cy, z, d[12] + 1.5));

            for (var k = 0; k < yakin.length; k++)
            {
                var e = yakin[k];

                if (!e) continue;
                if (d[14] === 1 && !(e.isPlayer() && lc(e.getName()) === lc(sahip))) continue;

                var cd = D.get("pcd").get(String(e.getUniqueId()));

                if (cd !== null && cd !== undefined && cd > simdiMs) continue;
                if (!portalIcinde(e, x, y, z, v, d[12], cy)) continue;

                portalGecir(c, e, d, taraf, simdiMs);
            }
        }
    }

    // eski bekleme kayıtlarını temizle
    if (t % 100 === 0)
    {
        var cs = anahtarlar(D.get("pcd"));

        for (var j = 0; j < cs.length; j++)
        {
            var v2 = D.get("pcd").get(cs[j]);

            if (v2 !== null && v2 < simdiMs) D.get("pcd").remove(cs[j]);
        }
    }
}

function kuyuAdimi(c, D, simdiMs, t)
{
    var ks = anahtarlar(D.get("ku"));

    for (var i = 0; i < ks.length; i++)
    {
        var d = D.get("ku").get(ks[i]);
        var sahip = D.get("kuo").get(ks[i]);

        if (d === null || d === undefined) continue;

        if (simdiMs >= d[6]) { kuyuPatlat(c, d); kuyuBitir(c, ks[i]); continue; }

        var w = dunyaAl(c, d[1]);
        var cx = d[2], cy = d[3], cz = d[4], r = d[5];
        var guc = d[7];
        var yakin = liste(w.getEntities(cx, cy, cz, r));
        var f = 1 - 0.015 * guc;

        for (var k = 0; k < yakin.length; k++)
        {
            var e = yakin[k];

            if (!e || !e.isLivingBase()) continue;
            if (e.isPlayer() && lc(e.getName()) === lc(sahip)) continue;
            if (korumaliMi(c, e)) continue;

            var q = e.getPosition();
            var dx = q.x - cx, dz = q.z - cz;
            var rad = Math.sqrt(dx * dx + dz * dz);
            var ac = Math.atan2(dz, dx) + 0.22;
            var yeniR = Math.max(1.2, rad * f);
            var nx = cx + Math.cos(ac) * yeniR, nz = cz + Math.sin(ac) * yeniR;
            var ny = q.y + (cy - q.y) * 0.15;

            e.setPosition(nx, ny, nz);
        }

        // spiral kollar
        var stil = EFEKT_STILLERI[0];

        for (var arm = 0; arm < 3; arm++)
        {
            for (var j = 0; j < 6; j++)
            {
                var a = t * 0.35 + arm * 2.09 + j * 0.5;
                var rr = r * (1 - j / 6);

                parcacik(w, stil.p[arm % 2], cx + Math.cos(a) * rr, cy + j * 0.15 - 0.4, cz + Math.sin(a) * rr, 1, 0, 0, 0, 0);
            }
        }

        if (t % 10 === 0) { try { w.playSound("minecraft:block.portal.ambient", cx, cy, cz, 0.5, 1.6); } catch (err) {} }
    }
}

// Kuyu kapanırken yakındakileri dışarı fırlat
function kuyuPatlat(c, d)
{
    var w = dunyaAl(c, d[1]);
    var yakin = liste(w.getEntities(d[2], d[3], d[4], d[5] + 1));

    for (var i = 0; i < yakin.length; i++)
    {
        var e = yakin[i];

        if (!e || !e.isLivingBase()) continue;

        var q = e.getPosition();
        var dx = q.x - d[2], dz = q.z - d[4];
        var u = Math.max(0.5, Math.sqrt(dx * dx + dz * dz));

        try { e.addMotion(dx / u * 0.9, 0.5, dz / u * 0.9); } catch (err) {}
    }
}

function kafesAdimi(c, D, simdiMs, t)
{
    var ks = anahtarlar(D.get("kf"));

    for (var i = 0; i < ks.length; i++)
    {
        var d = D.get("kf").get(ks[i]);
        var sahip = D.get("kfo").get(ks[i]);

        if (d === null || d === undefined) continue;

        if (simdiMs >= d[6]) { kafesBitir(c, ks[i]); continue; }

        var w = dunyaAl(c, d[1]);
        var cx = d[2], cy = d[3], cz = d[4], r = d[5];
        var k;

        // küre parçacıkları
        for (k = 0; k < 14; k++)
        {
            var th = Math.random() * 2 * Math.PI;
            var ph = Math.acos(2 * Math.random() - 1);

            parcacik(w, "endRod", cx + r * Math.sin(ph) * Math.cos(th), cy + r * Math.cos(ph), cz + r * Math.sin(ph) * Math.sin(th), 1, 0, 0, 0, 0);
        }

        if (d[7] === 0)
        {
            // HAPSET: üyeler dışarı çıkamaz
            var us = anahtarlar(D.get("kfu"));

            for (var m = 0; m < us.length; m++)
            {
                var anahtar = String(us[m]);

                if (anahtar.indexOf(ks[i] + ":") !== 0) continue;

                var e = varlikBul(c, anahtar.substring(ks[i].length + 1));

                if (e === null || Number(e.getDimension()) !== Number(d[1])) continue;

                var q = e.getPosition();
                var dx = q.x - cx, dy = (q.y + 0.9) - cy, dz = q.z - cz;
                var uz = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (uz > r - 0.8)
                {
                    var f = (r - 1.6) / uz;

                    e.setPosition(cx + dx * f, cy + dy * f - 0.9, cz + dz * f);
                    parcacik(w, "portal", q.x, q.y + 1, q.z, 8, 0.2, 0.4, 0.2, 0.4);
                }
            }
        }
        else
        {
            // KALKAN: sahibi dışındaki herkes dışarı itilir
            var yakin = liste(w.getEntities(cx, cy, cz, r));

            for (k = 0; k < yakin.length; k++)
            {
                var e2 = yakin[k];

                if (!e2 || !e2.isLivingBase()) continue;
                if (e2.isPlayer() && lc(e2.getName()) === lc(sahip)) continue;
                if (korumaliMi(c, e2)) continue;

                var q2 = e2.getPosition();
                var ex = q2.x - cx, ez = q2.z - cz;
                var eu = Math.max(0.5, Math.sqrt(ex * ex + ez * ez));
                var disR = r + 1.2;

                e2.setPosition(cx + ex / eu * disR, q2.y, cz + ez / eu * disR);
                parcacik(w, "portal", q2.x, q2.y + 1, q2.z, 8, 0.2, 0.4, 0.2, 0.4);
            }
        }
    }
}

// =====================================================================
//   YETENEK ÇALIŞTIRICI (yetki + bekleme + enerji)
// =====================================================================
function yetenekKullan(c, p, ab, arg)
{
    if (!yetkiliMi(p)) return { ok: false, mesaj: "Uzay Taşı'nı sadece " + AYAR.yetkililer.join(", ") + " kullanabilir." };

    var y = YETENEKLER[ab];

    if (!y) return { ok: false, mesaj: "Bilinmeyen yetenek." };

    var bk = beklemeKalan(p, ab);

    if (bk > 0) return { ok: false, mesaj: y.ad + " bekleme: " + sureYaz(bk) };

    var en = enerjiOku(p);

    if (en < y.maliyet) return { ok: false, mesaj: "Yetersiz enerji (" + Math.floor(en) + "/" + y.maliyet + ")" };

    var s;

    if (ab === "blink") s = yapBlink(c, p);
    else if (ab === "cek") s = yapCek(c, p);
    else if (ab === "yer") s = yapYer(c, p);
    else if (ab === "portal") s = yapPortal(c, p);
    else if (ab === "kuyu") s = yapKuyu(c, p);
    else if (ab === "kafes") s = yapKafes(c, p);
    else if (ab === "boyut") s = yapBoyut(c, p, arg);
    else if (ab === "konum") s = yapKonum(c, p, arg);
    else s = yapGeri(c, p);

    if (!s.ok) return s;

    if (!s.enerjisiz)
    {
        enerjiHarca(p, y.maliyet);
        beklemeKoy(p, ab, y.bekleme);
    }

    logEkle(p, s.mesaj);

    return s;
}

// =====================================================================
//   ARAYÜZ ÇATISI
// =====================================================================
var W = 470, H = 272, SB = 96, CX = 104, CW = 358;
var C_ARKA = 0x050a1a, C_YAN = 0x030712, C_KART = 0x0d1832, C_CIZGI = 0x1d3a6b, C_MAVI = 0x2ec4ff, C_MOR = 0x7b5cff, C_ALTIN = 0xf2c14e;
var C_YESIL = 0x2fbf80, C_KIRMIZI = 0xe5484d, C_YAZI = 0xe6f3ff, C_SOLUK = 0x7f9bc7, C_DUGME = 0x14284f, C_SECILI = 0x12306a, C_TURUNCU = 0xf5a524;

function argb(rgb, a) { return (a << 24) | rgb; }
function sg(B, k) { return ayarMetin(B.p, k); }
function ss(B, k, v) { ayarMetinYaz(B.p, k, v); }

// Sol-üst koordinatla verilir; ekran merkezine göre yerleştirilir (çalışan scriptlerdeki kalıp)
function yer(k, x, y, w, h)
{
    k.rxy(0.5, 0.5).rx(0.5, x + w / 2 - W / 2).ry(0.5, y + h / 2 - H / 2).wh(w, h).anchor(0.5, 0.5);

    return k;
}

function etiket(B, t, x, y, w, renk)
{
    var l = B.ui.label(t);

    yer(l, x, y, w, 12);
    l.color(renk === undefined ? C_SOLUK : renk).labelAnchor(0, 0.5);

    return l;
}

function yazi(B, t, x, y, w, h)
{
    var l = B.ui.text(t);

    yer(l, x, y, w, h);
    l.color(C_YAZI);

    return l;
}

function dugme(B, t, id, x, y, w, h, rgb, ipucu)
{
    var b = B.ui.button(t).id(id);

    yer(b, x, y, w, h);

    if (rgb !== undefined && rgb !== null) b.background(rgb);
    if (ipucu) b.tooltip(ipucu, 1);

    return b;
}

function kutu(B, id, x, y, w, maks, ilk)
{
    var d = sg(B, "uzd_" + id);
    var t = B.ui.textbox(d !== "" ? d : (ilk || ""), maks || 40).id(id);

    yer(t, x, y, w, 16);
    t.updateDelay(150);

    return t;
}

function kart(B, x, y, w, h, baslik, vurgu)
{
    var v = vurgu === undefined ? C_MAVI : vurgu;

    B.g.rect(x, y, w, h, argb(C_KART, 255));
    B.g.rect(x, y, 2, h, argb(v, 255));

    if (baslik) B.g.text(baslik, x + 8, y + 4, argb(v, 255));
}

function ilkKelime(s) { return String(s).split(" ")[0]; }

// "#id ..." gibi ilk kelimesiyle seçilen liste
function secimListe(B, id, vals, x, y, w, h)
{
    var sec = ilkKelime(sg(B, "uzs_" + id));
    var idx = 0;

    for (var i = 0; i < vals.length; i++) if (ilkKelime(vals[i]) === sec) idx = i;

    var l = B.ui.stringList(vals.length > 0 ? vals : ["(boş)"], idx).id(id);

    yer(l, x, y, w, h);
    l.background();

    return vals.length > 0 ? idx : -1;
}

function altSekmeler(B, tanim, y)
{
    var sub = sg(B, "uz_sub");
    var var1 = false;

    for (var i = 0; i < tanim.length; i++) if (tanim[i][0] === sub) var1 = true;

    if (!var1) { sub = tanim[0][0]; ss(B, "uz_sub", sub); }

    var x = CX;

    for (var j = 0; j < tanim.length; j++)
    {
        var w = 18 + tanim[j][1].length * 5;

        dugme(B, tanim[j][1], "sub_" + tanim[j][0], x, y, w, 16, sub === tanim[j][0] ? C_MAVI : C_DUGME);

        x += w + 4;
    }

    return sub;
}

// ---------------------------------------------------------------------
//  Çizim yardımcıları: çizgi, enerji çubuğu, dönen Tesseract
// ---------------------------------------------------------------------
function cizgi(g, x1, y1, x2, y2, rgb, a)
{
    var dx = x2 - x1, dy = y2 - y1;
    var n = Math.max(Math.abs(dx), Math.abs(dy));
    var adim = Math.max(1, Math.ceil(n / 2));

    for (var i = 0; i <= adim; i++)
    {
        var f = i / adim;

        g.rect(Math.round(x1 + dx * f), Math.round(y1 + dy * f), 1, 1, argb(rgb, a));
    }
}

function tesseractCiz(B, cx, cy, boy)
{
    var g = B.g;
    var t = (simdi() / 1000) % 360;
    var ay = t * 0.9, ax = t * 0.55;
    var sy = Math.sin(ay), cy2 = Math.cos(ay), sx = Math.sin(ax), cx2 = Math.cos(ax);
    var noktalar = [];
    var i, j, k;

    // parıltı
    for (i = 3; i >= 1; i--) g.rect(cx - boy - i * 3, cy - boy - i * 3, (boy + i * 3) * 2, (boy + i * 3) * 2, argb(C_MAVI, 10));

    function donusum(x, y, z, olcek)
    {
        var x1 = x * cy2 + z * sy, z1 = -x * sy + z * cy2;
        var y1 = y * cx2 - z1 * sx, z2 = y * sx + z1 * cx2;
        var p = 1 / (1 - z2 * 0.0035 * boy);

        return { x: cx + x1 * olcek * p, y: cy + y1 * olcek * p };
    }

    // 0-7 dış küp, 8-15 iç küp
    for (k = 0; k < 2; k++)
    {
        var o = k === 0 ? boy : boy * 0.5;

        for (i = 0; i < 8; i++) noktalar.push(donusum((i & 1) ? 1 : -1, (i & 2) ? 1 : -1, (i & 4) ? 1 : -1, o));
    }

    for (k = 0; k < 2; k++)
    {
        for (i = 0; i < 8; i++)
        {
            for (j = i + 1; j < 8; j++)
            {
                var fark = i ^ j;

                if (fark === 1 || fark === 2 || fark === 4)
                {
                    cizgi(g, noktalar[k * 8 + i].x, noktalar[k * 8 + i].y, noktalar[k * 8 + j].x, noktalar[k * 8 + j].y, k === 0 ? C_MAVI : C_MOR, k === 0 ? 255 : 210);
                }
            }
        }
    }

    for (i = 0; i < 8; i++) cizgi(g, noktalar[i].x, noktalar[i].y, noktalar[8 + i].x, noktalar[8 + i].y, C_MAVI, 110);

    g.rect(cx - 1, cy - 1, 3, 3, argb(0xffffff, 255));
}

function enerjiCubugu(B, x, y, w, h, oran)
{
    var seg = 40;
    var segW = w / seg;

    B.g.rect(x - 1, y - 1, w + 2, h + 2, argb(C_CIZGI, 255));
    B.g.rect(x, y, w, h, argb(0x030712, 255));

    for (var i = 0; i < seg; i++)
    {
        if (i / seg >= oran) break;

        var f = i / seg;
        var r = Math.round(0x2e + (0x7b - 0x2e) * f), gg = Math.round(0xc4 + (0x5c - 0xc4) * f), b = Math.round(0xff + (0xff - 0xff) * f);

        B.g.rect(Math.round(x + i * segW), y, Math.max(1, Math.ceil(segW) - 1), h, argb((r << 16) | (gg << 8) | b, 255));
    }
}

// ---------------------------------------------------------------------
//  Çerçeve
// ---------------------------------------------------------------------
var NAV = [["ana", "Merkez"], ["yet", "Yetenekler"], ["portal", "Portallar"], ["konum", "Konumlar"], ["ayar", "Ayarlar"]];

function cerceve(B)
{
    var g = B.ui.graphics();

    yer(g, 0, 0, W, H);
    B.g = g;

    g.shadow(8, 8, W - 16, H - 16, argb(0, 175), argb(0, 0), 12);
    g.rect(0, 0, W, H, argb(C_ARKA, 248));
    g.gradient(0, 0, W, 28, argb(0x0a2a66, 255), argb(0x050d26, 255));
    g.rect(0, 28, W, 1, argb(C_MAVI, 255));
    g.rect(0, 29, SB, H - 51, argb(C_YAN, 255));
    g.rect(SB, 29, 1, H - 51, argb(C_CIZGI, 255));
    g.rect(0, H - 22, W, 22, argb(0x02050f, 255));
    g.rect(0, H - 22, W, 1, argb(C_CIZGI, 255));
    g.text("UZAY TAŞI", 12, 10, argb(C_MAVI, 255));
    g.text("Tesseract", 80, 10, argb(C_SOLUK, 255));
}

function navCiz(B)
{
    var y = 36;

    for (var i = 0; i < NAV.length; i++)
    {
        var aktif = B.tab === NAV[i][0];

        if (aktif)
        {
            B.g.rect(4, y, SB - 8, 20, argb(C_SECILI, 255));
            B.g.rect(4, y, 2, 20, argb(C_MAVI, 255));
        }

        var b = dugme(B, NAV[i][1], "nav_" + NAV[i][0], 8, y, SB - 14, 20);

        b.noBackground();
        b.color(aktif ? C_MAVI : C_YAZI);

        y += 24;
    }

    tesseractCiz(B, SB / 2, H - 76, 15);
    etiket(B, "§b" + Math.floor(enerjiOku(B.p)) + "§8%", 30, H - 44, 40, C_YAZI).labelAnchor(0.5, 0.5);
}

function ustAltCiz(B)
{
    var k = B.ui.icon("close").id("kapat");

    yer(k, W - 25, 4, 20, 20);
    k.tooltip("Kapat", 0);

    var msg = sg(B, "uz_msg");

    ss(B, "uz_msg", "");

    etiket(B, msg === "" ? "§8Hazır." : msg, 8, H - 17, W - 16, C_YAZI);
}

function bekleKalanYazi(p, ab)
{
    var k = beklemeKalan(p, ab);

    return k > 0 ? " §8" + (Math.ceil(k / 100) / 10) + "s" : "";
}

// =====================================================================
//   EKRAN: MERKEZ
// =====================================================================
var HIZLI = [["blink", "Işınlan"], ["cek", "Uzay Çek"], ["yer", "Yer Değiştir"], ["portal", "Portal Aç"], ["kuyu", "Çekim Kuyusu"], ["kafes", "Uzay Kafesi"]];

function ekranAna(B)
{
    var p = B.p;
    var en = enerjiOku(p);
    var sinirsiz = sinirsizMi(p);
    var sahip = String(p.getName());
    var pS = portalListesi(sahip).length;
    var D = depo();

    kart(B, CX, 36, CW, 62, "TESSERACT ENERJİSİ", C_MAVI);
    enerjiCubugu(B, CX + 10, 52, CW - 20, 12, en / AYAR.enerjiMax);
    yazi(B, (sinirsiz ? "§b§lSINIRSIZ ENERJİ" : "§b§l" + Math.floor(en) + " §7/ " + AYAR.enerjiMax + "  §8+" + AYAR.enerjiYenilenme + "/sn") + "   §7Portal: §f" + pS + "  §7Kuyu: §f" + D.get("ku").size() + "  §7Kafes: §f" + D.get("kf").size(), CX + 10, 70, CW - 20, 24);

    var portalAim = portalAyar(p).a === 0 && !(jOku(p, "uz_bekleyen", null) !== null && portalAyar(p).b === "bekle");

    for (var i = 0; i < HIZLI.length; i++)
    {
        var ab = HIZLI[i][0];
        var y = 104 + Math.floor(i / 3) * 34;
        var x = CX + (i % 3) * 122;
        var maliyet = YETENEKLER[ab].maliyet;
        var yeter = sinirsiz || en >= maliyet;

        dugme(B, HIZLI[i][1] + " (" + maliyet + ")" + bekleKalanYazi(p, ab), "a_h_" + ab, x, y, 114, 30, yeter ? 0x1a5fb5 : C_DUGME,
            ab === "portal" && !portalAim ? "Ayarlara göre portal açar" : "Paneli kapatır; 2 sn içinde nişan al ve uygular");
    }

    kart(B, CX, 174, CW, 36, "BOYUT KAPISI (" + YETENEKLER.boyut.maliyet + ")", C_MOR);

    var mevcut = Number(p.getDimension());

    for (var j = 0; j < BOYUTLAR.length; j++)
    {
        dugme(B, BOYUTLAR[j][0], "a_bd_" + BOYUTLAR[j][1], CX + 8 + j * 116, 188, 112, 16, mevcut === BOYUTLAR[j][1] ? C_DUGME : C_MOR, "Aynı koordinatlarla boyut değiştirir");
    }

    dugme(B, "Son Konuma Dön (" + YETENEKLER.geri.maliyet + ")", "a_geri", CX, 214, 174, 18, C_DUGME);
    dugme(B, "Açık Etkileri Kapat", "a_kapat_hepsi", CX + 184, 214, 174, 18, 0x7a2a30, "Senin portal / kuyu / kafeslerin kapanır");

    var l = jOku(p, "uz_log", []);

    etiket(B, l.length > 0 ? "§8Son: §7" + kisalt(l[l.length - 1], 60) : "§8Henüz bir işlem yok.", CX, 236, CW, C_YAZI);
}

// =====================================================================
//   EKRAN: YETENEKLER (ayarlar)
// =====================================================================
function ekranYet(B)
{
    var p = B.p;

    function trackpad(id, deger, mn, mx, x, y, w)
    {
        var tp = B.ui.trackpad(deger).id(id).limit(mn, mx, true);

        yer(tp, x, y, w, 14);
    }

    kart(B, CX, 36, 114, 112, "IŞINLANMA", C_MAVI);
    etiket(B, "Menzil (blok)", CX + 10, 52, 100, C_SOLUK);
    trackpad("t_blink", Math.max(5, Math.min(120, ayarSayi(p, "uz_blink_menzil", 40))), 5, 120, CX + 8, 64, 98);
    yazi(B, "§8Baktığın noktaya atlar. Duvarın önünde durur, yere gömülmez.", CX + 10, 84, 100, 56);

    kart(B, CX + 122, 36, 114, 112, "ÇEKİM KUYUSU", C_MOR);
    etiket(B, "Yarıçap", CX + 132, 50, 100, C_SOLUK);
    trackpad("t_kuyu_r", Math.max(3, Math.min(15, ayarSayi(p, "uz_kuyu_r", 7))), 3, 15, CX + 130, 61, 98);
    etiket(B, "Süre (sn)", CX + 132, 78, 100, C_SOLUK);
    trackpad("t_kuyu_sn", Math.max(3, Math.min(30, ayarSayi(p, "uz_kuyu_sn", 8))), 3, 30, CX + 130, 89, 98);
    etiket(B, "Çekim gücü", CX + 132, 106, 100, C_SOLUK);
    trackpad("t_kuyu_g", Math.max(1, Math.min(10, ayarSayi(p, "uz_kuyu_guc", 5))), 1, 10, CX + 130, 117, 98);

    var mod = ayarSayi(p, "uz_kafes_mod", 0);

    kart(B, CX + 244, 36, 114, 112, "UZAY KAFESİ", C_TURUNCU);
    etiket(B, "Yarıçap", CX + 254, 50, 100, C_SOLUK);
    trackpad("t_kafes_r", Math.max(3, Math.min(20, ayarSayi(p, "uz_kafes_r", 8))), 3, 20, CX + 252, 61, 98);
    etiket(B, "Süre (sn)", CX + 254, 78, 100, C_SOLUK);
    trackpad("t_kafes_sn", Math.max(3, Math.min(60, ayarSayi(p, "uz_kafes_sn", 15))), 3, 60, CX + 252, 89, 98);
    dugme(B, "Mod: " + (mod === 0 ? "HAPSET" : "KALKAN"), "a_kafes_mod", CX + 252, 110, 98, 16, mod === 0 ? 0xa8323a : 0x1f8c5e, "Hapset: içeridekiler çıkamaz. Kalkan: kimse giremez");

    kart(B, CX, 154, CW, 60, "YETENEKLER", C_ALTIN);
    yazi(B, "§bIşınlan §8(8) §7baktığın yere atlar  §bUzay Çek §8(15) §7bakılanı önüne çeker\n§bYer Değiştir §8(15) §7bakılanla yer değiştirir  §bPortal §8(30) §7iki noktayı bağlar\n§bKuyu §8(35) §7girdap: yakındakileri döndürüp çeker  §bKafes §8(40) §7küre içine hapseder", CX + 10, 168, CW - 16, 44);

    dugme(B, "Ayarları Kaydet", "a_yet_kaydet", CX, 220, CW, 20, 0x1a5fb5);
}

// =====================================================================
//   EKRAN: PORTALLAR
// =====================================================================
function portalBListesi(p)
{
    var l = [{ label: "2. noktayı sonra koyacağım", key: "bekle" }];

    for (var i = 0; i < BOYUTLAR.length; i++) l.push({ label: "Boyut: " + BOYUTLAR[i][0], key: "boyut:" + BOYUTLAR[i][1] });

    var k = konumlar(p);

    for (var j = 0; j < k.length; j++) l.push({ label: "Konum: " + k[j].ad, key: "konum:" + k[j].id });

    return l;
}

function ekranPortal(B)
{
    var sub = altSekmeler(B, [["olustur", "Oluştur"], ["aktif", "Aktif Portallar"]], 34);

    if (sub === "olustur") portalOlustur(B);
    else portalAktif(B);
}

function portalOlustur(B)
{
    var p = B.p;
    var ay = portalAyar(p);
    var bekleyen = jOku(p, "uz_bekleyen", null);

    kart(B, CX, 56, 176, 62, "A NOKTASI (1. KAPI)", C_MAVI);
    dugme(B, "Baktığım Yer", "a_pa_0", CX + 8, 72, 78, 16, ay.a === 0 ? 0x1a5fb5 : C_DUGME, "Baktığın bloğun önüne kurulur (2 sn nişan)");
    dugme(B, "Bulunduğum Yer", "a_pa_1", CX + 90, 72, 80, 16, ay.a === 1 ? 0x1a5fb5 : C_DUGME, "Önüne kurulur");
    yazi(B, ay.a === 0 ? "§7Paneli kapatıp bir yere bakarak kurarsın." : "§7Hemen önünde açılır.", CX + 10, 94, 160, 20);

    kart(B, CX, 122, 176, 122, "B NOKTASI (2. KAPI)", C_MOR);

    var liste = portalBListesi(p);
    var vals = [];
    var secili = 0;

    for (var i = 0; i < liste.length; i++)
    {
        vals.push(liste[i].label);

        if (liste[i].key === ay.b) secili = i;
    }

    var l = B.ui.stringList(vals, secili).id("q_pb");

    yer(l, CX + 6, 138, 164, 100);
    l.background();

    kart(B, CX + 182, 56, 176, 188, "PORTAL AYARI", C_ALTIN);
    dugme(B, "Boyut: " + PORTAL_BOYUTLARI[ay.boyut][0], "a_pboyut", CX + 190, 74, 160, 16, C_DUGME);
    dugme(B, "Süre: " + PORTAL_SURELERI[ay.sure][0], "a_psure", CX + 190, 94, 160, 16, C_DUGME);
    dugme(B, "Yön: " + (ay.yon === 0 ? "İki yönlü" : "Tek yönlü"), "a_pyon", CX + 190, 114, 160, 16, C_DUGME);
    dugme(B, "Erişim: " + (ay.erisim === 0 ? "Herkes" : "Sadece ben"), "a_perisim", CX + 190, 134, 160, 16, C_DUGME);

    var tamamla = bekleyen !== null && ay.b === "bekle";

    dugme(B, tamamla ? "PORTALI TAMAMLA (buraya)" : "PORTALI AÇ (" + YETENEKLER.portal.maliyet + ")", "a_h_portal", CX + 190, 160, 160, 28, tamamla ? 0x1f8c5e : 0x1a5fb5);

    if (bekleyen !== null)
    {
        yazi(B, "§e1. nokta hazır: §7" + dimAdi(bekleyen.d) + " " + Math.round(bekleyen.x) + ", " + Math.round(bekleyen.z) + (ay.b === "bekle" ? "\n§7İkinci noktaya gidip 'Tamamla'ya bas." : "\n§8(B seçildi; bekleyen nokta yok sayılır)"), CX + 190, 194, 160, 30);
        dugme(B, "Bekleyeni İptal Et", "a_pbek_iptal", CX + 190, 224, 160, 16, 0x7a2a30);
    }
    else
    {
        yazi(B, "§8Bir portal en fazla " + AYAR.maxPortal + " tane açık kalabilir. Kapılara girenler karşıya geçer.", CX + 190, 194, 160, 40);
    }
}

function portalAktif(B)
{
    var p = B.p;
    var l = portalListesi(String(p.getName()));
    var vals = [];

    for (var i = 0; i < l.length; i++)
    {
        var d = l[i].d;

        vals.push("#" + l[i].id + " " + dimAdi(d[1]) + " > " + dimAdi(d[6]));
    }

    var idx = secimListe(B, "q_pakt", vals, CX, 56, 170, 188);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, CX + 176, 56, 182, 188, s !== null ? "PORTAL #" + s.id : "AKTİF PORTALLAR", C_MAVI);

    if (s === null)
    {
        yazi(B, "§7Açık portalın yok.\n§8'Oluştur' sekmesinden bir portal aç.", CX + 186, 74, 166, 40);

        return;
    }

    var d2 = s.d;
    var kalan = d2[11] > 0 ? sureYaz(d2[11] - simdi()) : "sınırsız";

    yazi(B, "§7A: §f" + dimAdi(d2[1]) + " §8" + Math.round(d2[2]) + ", " + Math.round(d2[3]) + ", " + Math.round(d2[4]) + "\n§7B: §f" + dimAdi(d2[6]) + " §8" + Math.round(d2[7]) + ", " + Math.round(d2[8]) + ", " + Math.round(d2[9]) +
        "\n§7Kalan: §e" + kalan + "\n§7Yön: §f" + (d2[13] === 1 ? "iki yönlü" : "tek yönlü") + "\n§7Erişim: §f" + (d2[14] === 0 ? "herkes" : "sadece sahip") + "\n§7Boyut: §f" + d2[12], CX + 186, 74, 166, 100);
    dugme(B, "Bu Portalı Kapat", "a_pk_kapat", CX + 186, 184, 166, 18, 0x7a2a30);
    dugme(B, "Hepsini Kapat", "a_pk_hepsi", CX + 186, 208, 166, 18, 0xa8323a);
}

// =====================================================================
//   EKRAN: KONUMLAR
// =====================================================================
function ekranKonum(B)
{
    var p = B.p;
    var l = konumlar(p);
    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + l[i].ad);

    var idx = secimListe(B, "q_konum", vals, CX, 36, 150, 208);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, CX + 156, 36, 202, 70, s !== null ? "KONUM: " + s.ad.toUpperCase() : "KONUM DEFTERİ", C_MAVI);

    if (s !== null)
    {
        yazi(B, "§7X §f" + sayi(s.x, 0) + " §7Y §f" + sayi(s.y, 0) + " §7Z §f" + sayi(s.z, 0) + "\n§7Boyut: §f" + dimAdi(s.d), CX + 166, 52, 186, 30);
        dugme(B, "Işınlan (" + YETENEKLER.konum.maliyet + ")", "a_k_git", CX + 164, 84, 92, 16, 0x1a5fb5);
        dugme(B, "Sil", "a_k_sil", CX + 260, 84, 92, 16, 0x7a2a30);
    }
    else
    {
        yazi(B, "§7Kayıtlı konum yok.\n§8Aşağıdan bulunduğun yeri kaydet.", CX + 166, 52, 186, 40);
    }

    kart(B, CX + 156, 110, 202, 62, "BURAYI KAYDET", C_MOR);
    etiket(B, "Konum adı", CX + 166, 124, 100, C_SOLUK);
    kutu(B, "f_kad", CX + 164, 136, 120, 20);
    dugme(B, "Kaydet", "a_k_kaydet", CX + 288, 136, 64, 16, 0x1f8c5e);

    var g = jOku(p, "uz_gecmis", []);
    var gm = g.length === 0 ? "§8Geçmiş boş." : "";

    for (var j = g.length - 1; j >= 0 && j >= g.length - 3; j--) gm += "§7" + dimAdi(g[j].d) + " §8" + Math.round(g[j].x) + ", " + Math.round(g[j].y) + ", " + Math.round(g[j].z) + "\n";

    kart(B, CX + 156, 176, 202, 68, "SON KONUMLAR", C_ALTIN);
    yazi(B, gm, CX + 166, 190, 120, 40);
    dugme(B, "Geri Dön (" + YETENEKLER.geri.maliyet + ")", "a_geri", CX + 270, 196, 82, 20, 0x1a5fb5);
}

// =====================================================================
//   EKRAN: AYARLAR
// =====================================================================
function ekranAyar(B)
{
    var p = B.p;
    var sinirsiz = sinirsizMi(p);
    var kapat = ayarSayi(p, "uz_kapat", 1) === 1;
    var ses = ayarSayi(p, "uz_ses_kapali", 0) !== 1;
    var stil = efektStili(p);

    kart(B, CX, 36, 176, 116, "GENEL", C_MAVI);
    dugme(B, "Sınırsız enerji: " + (sinirsiz ? "AÇIK" : "KAPALI"), "a_t_sinirsiz", CX + 8, 52, 160, 16, sinirsiz ? 0x1f8c5e : C_DUGME);
    dugme(B, "İşlemden sonra kapat: " + (kapat ? "EVET" : "HAYIR"), "a_t_kapat", CX + 8, 72, 160, 16, kapat ? 0x1f8c5e : C_DUGME);
    dugme(B, "Efekt: " + stil.ad, "a_t_efekt", CX + 8, 92, 160, 16, C_MOR, "Portal / ışınlanma parçacık stili");
    dugme(B, "Ses: " + (ses ? "AÇIK" : "KAPALI"), "a_t_ses", CX + 8, 112, 160, 16, ses ? 0x1f8c5e : C_DUGME);
    yazi(B, "§8Yetkili: §7" + (AYAR.yetkililer.length > 0 ? AYAR.yetkililer.join(", ") : "herkes"), CX + 10, 134, 160, 14);

    kart(B, CX + 182, 36, 176, 116, "KORUNAN KİŞİLER", C_ALTIN);
    yazi(B, "§7Çek, yer değiştir, kuyu ve kafes bunlara etki etmez.", CX + 190, 50, 160, 24);
    kutu(B, "f_istisna", CX + 190, 78, 160, 120, istisnaOku(B.c).join(", "));
    dugme(B, "Listeyi Kaydet", "a_t_istisna", CX + 190, 100, 160, 16, 0x1f8c5e);
    yazi(B, "§8İsimleri virgülle ayır: Ali, Veli", CX + 190, 122, 160, 24);

    kart(B, CX, 158, CW, 86, "GÜVENLİK & BAKIM", C_KIRMIZI);
    dugme(B, "ACİL: Tüm Portal / Kuyu / Kafesleri Kapat", "a_acil", CX + 8, 176, 342, 20, 0xa8323a, "Sunucudaki herkesin açık etkilerini kapatır");

    var onay = ayarSayi(p, "uz_onay", 0) > simdi();

    dugme(B, onay ? "EMİN MİSİN? Tekrar bas" : "Verilerimi Sıfırla (konumlar, ayarlar, enerji)", "a_sifirla", CX + 8, 202, 342, 18, onay ? 0xa8323a : C_DUGME);
    etiket(B, "§8Etkiler (portal/kuyu/kafes) sunucu yeniden başlayınca kendiliğinden kapanır.", CX + 8, 226, 342, C_YAZI);
}

// =====================================================================
//   PANELİ KUR
// =====================================================================
function arayuzAc(c)
{
    var p = c.getSubject();
    var B = { c: c, p: p, ui: null, g: null };
    var tab = ayarMetin(p, "uz_tab");
    var gecerli = false;

    for (var i = 0; i < NAV.length; i++) if (NAV[i][0] === tab) gecerli = true;

    if (!gecerli) { tab = "ana"; ayarMetinYaz(p, "uz_tab", tab); }

    B.tab = tab;
    B.ui = mappet.createUI(c, "handler").background();

    cerceve(B);
    navCiz(B);
    ustAltCiz(B);

    if (tab === "ana") ekranAna(B);
    else if (tab === "yet") ekranYet(B);
    else if (tab === "portal") ekranPortal(B);
    else if (tab === "konum") ekranKonum(B);
    else ekranAyar(B);

    p.openUI(B.ui, true);
}

// =====================================================================
//   İŞLEM YÖNLENDİRİCİ
// =====================================================================
var HEDEF_SN = 2;      // panelden başlatılan nişanlı yeteneklerde bekleme

function handler(c)
{
    try { handlerIc(c); } catch (err) { hataGoster(c, "handler", err); }
}

function handlerIc(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) return;
    if (!yetkiliMi(p)) return;

    var son = String(ctx.getLast());
    var data = ctx.getData();
    var ks = [];

    try { ks = Java.from(data.keys()); } catch (err0) { ks = []; }

    for (var i = 0; i < ks.length; i++)
    {
        var k = String(ks[i]);

        if (k.indexOf("f_") === 0) ayarMetinYaz(p, "uzd_" + k, String(data.getString(k)).substring(0, 200));
        else if (k.indexOf("q_") === 0) ayarMetinYaz(p, "uzs_" + k, String(data.getString(k)));
    }

    if (son.indexOf("f_") === 0 || son.indexOf("l_") === 0 || son.indexOf("t_") === 0) return;

    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("nav_") === 0)
    {
        ayarMetinYaz(p, "uz_tab", son.substring(4));
        ayarMetinYaz(p, "uz_sub", "");
    }
    else if (son.indexOf("sub_") === 0)
    {
        ayarMetinYaz(p, "uz_sub", son.substring(4));
    }
    else if (son === "q_pb")
    {
        var etiketi = String(data.getString("q_pb"));
        var liste2 = portalBListesi(p);

        for (var j = 0; j < liste2.length; j++) if (liste2[j].label === etiketi) ayarMetinYaz(p, "uz_p_b", liste2[j].key);
    }
    else if (son.indexOf("q_") === 0)
    {
        // seçim kaydedildi; yeniden çiz
    }
    else if (son.indexOf("a_") === 0)
    {
        var sonuc = "";

        try { sonuc = aksiyon(c, p, son, data); }
        catch (err2) { sonuc = "§cİşlem hatası: " + kisalt(String(err2 && err2.message ? err2.message : err2), 70); }

        if (sonuc === "KAPAT") return;

        ayarMetinYaz(p, "uz_msg", sonuc);
    }
    else
    {
        return;
    }

    arayuzAc(c);
}

function hata(m) { return "§c" + m; }
function basari(m) { return "§a" + m; }

// Yetenek sonucunu panele yansıtır; başarılıysa (ayara göre) paneli kapatır
function sonucIsle(c, p, s)
{
    if (!s.ok) return hata(s.mesaj);

    if (ayarSayi(p, "uz_kapat", 1) === 1)
    {
        p.closeUI();
        bildir(p, s.mesaj);

        return "KAPAT";
    }

    return basari(s.mesaj);
}

// Yeteneği kullanmadan önce yetki / bekleme / enerji kontrolü (hata metni ya da "")
function onKontrol(p, ab)
{
    if (!yetkiliMi(p)) return "Bu gücü kullanma yetkin yok.";

    var y = YETENEKLER[ab];
    var bk = beklemeKalan(p, ab);

    if (bk > 0) return y.ad + " bekleme: " + sureYaz(bk);

    var en = enerjiOku(p);

    if (en < y.maliyet) return "Yetersiz enerji (" + Math.floor(en) + "/" + y.maliyet + ")";

    return "";
}

// Panel kapanır, birkaç saniye sonra nişan alınan yere uygulanır
function hedefBaslat(c, p, ab, arg)
{
    var e = onKontrol(p, ab);

    if (e !== "") return hata(e);

    p.closeUI();
    jYaz(p, "uz_hedef", { ab: ab, arg: arg === undefined ? null : arg, kalan: HEDEF_SN - 1 });
    bildir(p, YETENEKLER[ab].ad + ": " + HEDEF_SN + " saniye içinde hedefe bak!");
    c.scheduleScript("uzGeriSayim", 20);

    return "KAPAT";
}

function uzGeriSayim(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var h = jOku(p, "uz_hedef", null);

        if (h === null) return;

        if (h.kalan > 0)
        {
            try { p.sendActionBar("§bNişan al... §f" + h.kalan); } catch (e1) {}

            h.kalan--;
            jYaz(p, "uz_hedef", h);
            c.scheduleScript("uzGeriSayim", 20);

            return;
        }

        ayarMetinYaz(p, "uz_hedef", "");

        var s = yetenekKullan(c, p, h.ab, h.arg === null ? undefined : h.arg);

        bildir(p, s.mesaj);
    }
    catch (err) { hataGoster(c, "gerisayim", err); }
}

function sayiOku(deger, varsayilan)
{
    var n = parseInt(deger, 10);

    return isNaN(n) ? varsayilan : n;
}

function tOku(data, k, mn, mx, varsayilan)
{
    return Math.max(mn, Math.min(mx, data.has(k) ? Number(data.getInt(k)) : varsayilan));
}

function aksiyon(c, p, id, data)
{
    var st = p.getStates();

    function v(k) { return data.has(k) ? String(data.getString(k)) : ayarMetin(p, "uzd_" + k); }
    function degistir(k, varsayilan) { ayarYaz(p, k, ayarSayi(p, k, varsayilan) === 1 ? 0 : 1); }

    // ---------- Merkez: yetenekler ----------
    if (id.indexOf("a_h_") === 0)
    {
        var ab = id.substring(4);

        if (!YETENEKLER[ab]) return hata("Bilinmeyen yetenek.");

        if (ab === "portal")
        {
            var ay = portalAyar(p);
            var bekliyor = jOku(p, "uz_bekleyen", null) !== null && ay.b === "bekle";

            if (ay.a === 1 || bekliyor) return sonucIsle(c, p, yetenekKullan(c, p, "portal"));
        }

        return hedefBaslat(c, p, ab);
    }

    if (id.indexOf("a_bd_") === 0) return sonucIsle(c, p, yetenekKullan(c, p, "boyut", Number(id.substring(5))));
    if (id === "a_geri") return sonucIsle(c, p, yetenekKullan(c, p, "geri"));

    if (id === "a_kapat_hepsi")
    {
        var n = etkilerKapat(c, String(p.getName()));

        return n > 0 ? basari(n + " etki kapatıldı.") : hata("Açık etkin yok.");
    }

    // ---------- Yetenek ayarları ----------
    if (id === "a_kafes_mod") { degistir("uz_kafes_mod", 0); return ""; }

    if (id === "a_yet_kaydet")
    {
        ayarYaz(p, "uz_blink_menzil", tOku(data, "t_blink", 5, 120, 40));
        ayarYaz(p, "uz_kuyu_r", tOku(data, "t_kuyu_r", 3, 15, 7));
        ayarYaz(p, "uz_kuyu_sn", tOku(data, "t_kuyu_sn", 3, 30, 8));
        ayarYaz(p, "uz_kuyu_guc", tOku(data, "t_kuyu_g", 1, 10, 5));
        ayarYaz(p, "uz_kafes_r", tOku(data, "t_kafes_r", 3, 20, 8));
        ayarYaz(p, "uz_kafes_sn", tOku(data, "t_kafes_sn", 3, 60, 15));

        return basari("Yetenek ayarları kaydedildi.");
    }

    // ---------- Portallar ----------
    if (id === "a_pa_0") { ayarYaz(p, "uz_p_a", 0); return ""; }
    if (id === "a_pa_1") { ayarYaz(p, "uz_p_a", 1); return ""; }
    if (id === "a_pboyut") { ayarYaz(p, "uz_p_boyut", (portalAyar(p).boyut + 1) % PORTAL_BOYUTLARI.length); return ""; }
    if (id === "a_psure") { ayarYaz(p, "uz_p_sure", (portalAyar(p).sure + 1) % PORTAL_SURELERI.length); return ""; }
    if (id === "a_pyon") { ayarYaz(p, "uz_p_yon", portalAyar(p).yon === 0 ? 1 : 0); return ""; }
    if (id === "a_perisim") { ayarYaz(p, "uz_p_erisim", portalAyar(p).erisim === 0 ? 1 : 0); return ""; }
    if (id === "a_pbek_iptal") { ayarMetinYaz(p, "uz_bekleyen", ""); return basari("Bekleyen nokta iptal edildi."); }

    if (id === "a_pk_kapat" || id === "a_pk_hepsi")
    {
        var sahip = String(p.getName());
        var l = portalListesi(sahip);

        if (l.length === 0) return hata("Açık portalın yok.");

        if (id === "a_pk_hepsi")
        {
            for (var i = 0; i < l.length; i++) portalKapat(c, l[i].id);

            return basari(l.length + " portal kapatıldı.");
        }

        var sec = ilkKelime(ayarMetin(p, "uzs_q_pakt"));
        var hedef = l[0];

        for (var j = 0; j < l.length; j++) if (("#" + l[j].id) === sec) hedef = l[j];

        portalKapat(c, hedef.id);
        ayarMetinYaz(p, "uzs_q_pakt", "");

        return basari("Portal #" + hedef.id + " kapatıldı.");
    }

    // ---------- Konumlar ----------
    if (id === "a_k_kaydet")
    {
        var ad = temiz(v("f_kad"), 20);
        var e = konumKaydet(p, ad);

        if (e === "") ayarMetinYaz(p, "uzd_f_kad", "");

        return e === "" ? basari("'" + ad + "' konumu kaydedildi.") : hata(e);
    }

    if (id === "a_k_git" || id === "a_k_sil")
    {
        var ks = konumlar(p);

        if (ks.length === 0) return hata("Kayıtlı konum yok.");

        var ksec = ilkKelime(ayarMetin(p, "uzs_q_konum"));
        var kayit = ks[0];

        for (var m = 0; m < ks.length; m++) if (("#" + ks[m].id) === ksec) kayit = ks[m];

        if (id === "a_k_sil")
        {
            konumSil(p, kayit.id);
            ayarMetinYaz(p, "uzs_q_konum", "");

            return basari("'" + kayit.ad + "' silindi.");
        }

        return sonucIsle(c, p, yetenekKullan(c, p, "konum", kayit.id));
    }

    // ---------- Ayarlar ----------
    if (id === "a_t_sinirsiz") { degistir("uz_sinirsiz", 0); return ""; }
    if (id === "a_t_kapat") { degistir("uz_kapat", 1); return ""; }
    if (id === "a_t_ses") { degistir("uz_ses_kapali", 0); return ""; }
    if (id === "a_t_efekt") { ayarYaz(p, "uz_efekt", (ayarSayi(p, "uz_efekt", 0) + 1) % EFEKT_STILLERI.length); return ""; }

    if (id === "a_t_istisna")
    {
        var adlar = String(v("f_istisna")).split(",");
        var kayitli = istisnaYaz(c, adlar);

        return basari(kayitli.length > 0 ? "Korunanlar: " + kayitli.join(", ") : "Korunan kişi listesi temizlendi.");
    }

    if (id === "a_acil")
    {
        return basari(etkilerKapat(c, null) + " etki kapatıldı.");
    }

    if (id === "a_sifirla")
    {
        if (ayarSayi(p, "uz_onay", 0) < simdi())
        {
            ayarYaz(p, "uz_onay", simdi() + 8000);

            return "§eKonumlar, ayarlar ve enerjin sıfırlanacak. Onaylamak için 8 sn içinde tekrar bas.";
        }

        var d = p.getStates();
        var anahtar = Java.from(d.keys());
        var adet = 0;

        for (var q = 0; q < anahtar.length; q++)
        {
            var kk = String(anahtar[q]);

            if (kk.indexOf("uz_") === 0 || kk.indexOf("uzd_") === 0 || kk.indexOf("uzs_") === 0) { d.reset(kk); adet++; }
        }

        return basari(adet + " kayıt silindi.");
    }

    return hata("Bilinmeyen işlem: " + id);
}

// =====================================================================
//   GİRİŞ NOKTALARI
// =====================================================================
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!yetkiliMi(p))
        {
            bildir(p, "Uzay Taşı'nı sadece " + AYAR.yetkililer.join(", ") + " kullanabilir.");

            return;
        }

        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "main", err); }
}

// ---- hızlı tuşlar ----
function hizliYetenek(c, ab)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var s = yetenekKullan(c, p, ab);

        bildir(p, s.mesaj);
    }
    catch (err) { hataGoster(c, "hizli_" + ab, err); }
}

function uzBlink(c) { hizliYetenek(c, "blink"); }
function uzCek(c) { hizliYetenek(c, "cek"); }
function uzYer(c) { hizliYetenek(c, "yer"); }
function uzPortal(c) { hizliYetenek(c, "portal"); }
function uzKuyu(c) { hizliYetenek(c, "kuyu"); }
function uzKafes(c) { hizliYetenek(c, "kafes"); }
function uzGeri(c) { hizliYetenek(c, "geri"); }

function uzAcil(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer() || !yetkiliMi(p)) return;

        bildir(p, etkilerKapat(c, null) + " etki kapatıldı.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}