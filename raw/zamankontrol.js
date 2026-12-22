// =====================================================================
//   ZAMAN KONTROL MERKEZİ  v3.1   (Mappet Script)  -  SADE ARAYÜZ
//
//   Zamanı durdur / aç / geri sar / ileri at / yavaşlat / hızlandır.
//   Zamangaç: yakındaki oyuncu ve NPC'lerin hareket geçmişini kaydeder.
//
//   v3.1: Arayüz sadeleştirildi. Artık sadece 2 ekran var:
//     ANA EKRAN : Durdur / Aç, Geri Sar, İleri At, Zaman Hızı (hepsi tek ekranda)
//     AYARLAR   : yarıçap, kısa anahtarlar, etkilenmeyenler, acil sıfırla
//
//   KURULUM
//   -------
//   main      -> Paneli açar (eşya / komut / tuş)         [ZORUNLU]
//   handler   -> Panel işleyicisi (otomatik kullanılır)
//   zsGiris   -> (isteğe bağlı) Oyuncu girişi tetikleyicisi: takılı kalmış hız/kilidi temizler
//
//   Hızlı tuşlar (isteğe bağlı): zsDurdur, zsAc, zsGeriHizli, zsAcil
//
//   NOT: İlk açılışta şifre sorulur (tek seferlik, kalıcı yetki).
// =====================================================================

var YARICAP_VARSAYILAN = 30;          // etki yarıçapı (panelden değiştirilebilir)
var KAYIT_ARALIGI_TICK = 2;           // zamangaç kayıt aralığı (1 kare = 2 tick)
var MAKS_KAYIT = 1200;                // kare sayısı: 1200 kare = 2 dakikalık geçmiş
var KARE = 9;                         // bir karedeki sayı adedi
var MORPH_YOK = "__yok__";
var MORPH_KONTROL_ARALIGI = 5;        // morph her 5 karede bir kontrol edilir

// kare alanları
var F_X = 0, F_Y = 1, F_Z = 2, F_PITCH = 3, F_YAW = 4, F_YAWHEAD = 5, F_HP = 6, F_DIM = 7, F_T = 8;

var DONMA_SURESI_TICK = 72000;        // felç efekti süresi (zaman açılınca kaldırılır)
var PARALIZ = "ebwizardry:paralysis";
var DONDU_DONGU_TICK = 4;             // zaman durmuşken kontrol aralığı

// Hız kademeleri
var HIZ_KADEMELERI = [
    { ad: "Normal", walk: 0, fly: 0, motion: 1, pot: 0, kazma: 0, zaman: 0, rts: 0, ac: "Her şey normal akar" },
    { ad: "Çok Yavaş", walk: 0.012, fly: 0.006, motion: 0.1, pot: 6, kazma: 4, zaman: -8, rts: 1, ac: "Zaman neredeyse durmuş gibi sürünür" },
    { ad: "Yavaş", walk: 0.035, fly: 0.018, motion: 0.25, pot: 4, kazma: 2, zaman: -4, rts: 1, ac: "Her şey ağır çekimde" },
    { ad: "Hızlı", walk: 0.22, fly: 0.11, motion: 1.8, pot: 3, kazma: 1, zaman: 15, rts: 30, ac: "Her şey seri ve çevik" },
    { ad: "Çok Hızlı", walk: 0.35, fly: 0.18, motion: 2.6, pot: 5, kazma: 3, zaman: 40, rts: 60, ac: "Dünya sizin etrafınızda uçar" }
];
var MAKS_DIKEY_YAVAS = 0.3, MAKS_DIKEY_HIZLI = 3.2, MAKS_YATAY_YAVAS = 0.5, MAKS_YATAY_HIZLI = 3.0;

var DURDUR_SURELERI = [["Süresiz", 0], ["5 sn", 5], ["10 sn", 10], ["30 sn", 30], ["60 sn", 60], ["5 dk", 300]];
var GERI_HIZLAR = [1, 2, 4, 8];
var ILERI_HIZLAR = [0.5, 1, 2, 4];

// ---------------------------------------------------------------------
//  ŞİFRE KORUMASI (tuzlanmış SHA-256 özeti; düz şifre scriptte yoktur)
//  Doğru şifre bir kez girilince oyuncu kalıcı olarak yetkilenir.
// ---------------------------------------------------------------------
var SIFRE_TUZ = "BURAYA_KENDI_TUZUNU_YAZ";
var SIFRE_HASH = "BURAYA_KENDI_SIFRE_OZETINI_YAZ";

function sagaDondur(x, n)
{
    return (x >>> n) | (x << (32 - n));
}

// Saf JS SHA-256 (hex özet döndürür)
function sha256Hex(metin)
{
    var K = [
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
        0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
        0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
        0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
        0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
        0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
        0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
        0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];

    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var bayt = [];

    for (var i = 0; i < metin.length; i++)
    {
        var k = metin.charCodeAt(i);

        if (k < 0x80) bayt.push(k);
        else if (k < 0x800) bayt.push(0xc0 | (k >> 6), 0x80 | (k & 63));
        else bayt.push(0xe0 | (k >> 12), 0x80 | ((k >> 6) & 63), 0x80 | (k & 63));
    }

    var bitUzunluk = bayt.length * 8;

    bayt.push(0x80);

    while (bayt.length % 64 !== 56) bayt.push(0);

    bayt.push(0, 0, 0, 0, (bitUzunluk >>> 24) & 255, (bitUzunluk >>> 16) & 255, (bitUzunluk >>> 8) & 255, bitUzunluk & 255);

    for (var blok = 0; blok < bayt.length; blok += 64)
    {
        var w = [];
        var t;

        for (t = 0; t < 16; t++) w[t] = (bayt[blok + 4 * t] << 24) | (bayt[blok + 4 * t + 1] << 16) | (bayt[blok + 4 * t + 2] << 8) | bayt[blok + 4 * t + 3];

        for (t = 16; t < 64; t++)
        {
            var s0 = sagaDondur(w[t - 15], 7) ^ sagaDondur(w[t - 15], 18) ^ (w[t - 15] >>> 3);
            var s1 = sagaDondur(w[t - 2], 17) ^ sagaDondur(w[t - 2], 19) ^ (w[t - 2] >>> 10);

            w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
        }

        var va = H[0], vb = H[1], vc = H[2], vd = H[3], ve = H[4], vf = H[5], vg = H[6], vh = H[7];

        for (t = 0; t < 64; t++)
        {
            var S1 = sagaDondur(ve, 6) ^ sagaDondur(ve, 11) ^ sagaDondur(ve, 25);
            var ch = (ve & vf) ^ (~ve & vg);
            var t1 = (vh + S1 + ch + K[t] + w[t]) | 0;
            var S0 = sagaDondur(va, 2) ^ sagaDondur(va, 13) ^ sagaDondur(va, 22);
            var maj = (va & vb) ^ (va & vc) ^ (vb & vc);
            var t2 = (S0 + maj) | 0;

            vh = vg; vg = vf; vf = ve; ve = (vd + t1) | 0; vd = vc; vc = vb; vb = va; va = (t1 + t2) | 0;
        }

        H[0] = (H[0] + va) | 0; H[1] = (H[1] + vb) | 0; H[2] = (H[2] + vc) | 0; H[3] = (H[3] + vd) | 0;
        H[4] = (H[4] + ve) | 0; H[5] = (H[5] + vf) | 0; H[6] = (H[6] + vg) | 0; H[7] = (H[7] + vh) | 0;
    }

    var hex = "";

    for (var j = 0; j < 8; j++) hex += ("00000000" + (H[j] >>> 0).toString(16)).slice(-8);

    return hex;
}

function yetkiAnahtari(oyuncu) { return "zs_yetkili_" + oyuncu.getUniqueId(); }
function yetkiliMi(c, oyuncu) { return c.getServer().getStates().getNumber(yetkiAnahtari(oyuncu)) === 1; }
function yetkiVer(c, oyuncu) { c.getServer().getStates().setNumber(yetkiAnahtari(oyuncu), 1); }
function sifreDogruMu(girilen) { return sha256Hex(SIFRE_TUZ + String(girilen).replace(/^\s+|\s+$/g, "")) === SIFRE_HASH; }

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() { return new Date().getTime(); }
function lc(s) { return String(s).toLowerCase(); }
function tam(x) { return Math.round(x) | 0; }

function sinirla(deger, maxDeger)
{
    if (deger > maxDeger) return maxDeger;
    if (deger < -maxDeger) return -maxDeger;

    return deger;
}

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

function liste(l)
{
    var a = [];

    try { for (var i = 0; i < l.size(); i++) a.push(l.get(i)); } catch (err) {}

    return a;
}

function saatYaz(ms)
{
    var s = Math.max(0, Math.ceil(ms / 1000));

    return s >= 60 ? Math.floor(s / 60) + " dk " + (s % 60) + " sn" : s + " sn";
}

function bildir(p, m)
{
    try { p.send("§b[Zaman] §f" + m); p.sendActionBar("§b" + m); } catch (err) {}
}

function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Zaman Kontrol hatası @" + yer + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}

// ---- oyuncu ayarları (kalıcı, oyuncu state'inde) ----
function ayarSayi(p, k, varsayilan)
{
    var d = p.getStates();

    return d.has(k) ? Number(d.getNumber(k)) : varsayilan;
}

function ayarYaz(p, k, v) { p.getStates().setNumber(k, v); }
function ayarMetin(p, k) { return metin(p.getStates().getString(k)); }
function ayarMetinYaz(p, k, v) { p.getStates().setString(k, String(v)); }

function yaricapOku(p) { return Math.max(5, Math.min(150, ayarSayi(p, "zs_yaricap", YARICAP_VARSAYILAN))); }
function kendimiEtkile(p) { return ayarSayi(p, "zs_kendim", 0) === 1; }

function logEkle(p, satir)
{
    var d = new Date();
    var s = (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes() + " " + satir;
    var l = [];

    try { l = JSON.parse(ayarMetin(p, "zs_log") || "[]"); } catch (err) { l = []; }

    l.push(s);

    while (l.length > 5) l.shift();

    ayarMetinYaz(p, "zs_log", JSON.stringify(l));
}

// ---------------------------------------------------------------------
//  BELLEK DEPOSU (sunucu açıkken yaşar; disk state'i şişirmez)
//  JS nesnesi değil, sadece Java koleksiyon/dizileri saklanır.
// ---------------------------------------------------------------------
function depo()
{
    var d = mappet.get("zs_depo_v3");

    if (d === null || d === undefined)
    {
        var HM = Java.type("java.util.HashMap");

        d = new HM();
        d.put("d", new HM());       // uuid -> double[] kare verisi
        d.put("m", new HM());       // uuid -> String[] kare başına morph
        d.put("h", new HM());       // uuid -> double[] meta [head, count, sonGörülme, kareNo]
        d.put("geri", new HM());    // uuid -> double[] geri sarma işi
        d.put("ileri", new HM());   // uuid -> double[] ileri atma işi
        d.put("ctl", new HM());     // genel kontrol değerleri
        d.put("dondu", new HM());   // uuid -> Boolean (bizim dondurduklarımız)
        d.put("ai", new HM());      // uuid -> Boolean (önceki AI durumu)
        d.put("hiz", new HM());     // uuid -> Double (hız kademesinden etkilenenler; son görülme tick'i)
        mappet.set("zs_depo_v3", d);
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
//  İSTİSNA LİSTESİ (etkilenmeyecek kişiler) - sunucu state'inde
// ---------------------------------------------------------------------
function istisnaListesi(c)
{
    var st = c.getServer().getStates();

    if (!st.has("etkilenmeyenler")) return [];

    var parcalar = String(st.getString("etkilenmeyenler")).split(",");
    var sonuc = [];

    for (var i = 0; i < parcalar.length; i++)
    {
        var t = lc(String(parcalar[i]).replace(/^\s+|\s+$/g, ""));

        if (t !== "") sonuc.push(t);
    }

    return sonuc;
}

function istisnaMi(hedef, lst)
{
    var isim = lc(hedef.getName());

    for (var i = 0; i < lst.length; i++) if (lst[i] === isim) return true;

    return false;
}

function istisnaYaz(c, adlar)
{
    var temiz = [];
    var goruldu = {};

    for (var i = 0; i < adlar.length; i++)
    {
        var t = String(adlar[i]).replace(/^\s+|\s+$/g, "");

        if (t !== "" && !goruldu[lc(t)]) { temiz.push(t); goruldu[lc(t)] = true; }
    }

    c.getServer().getStates().setString("etkilenmeyenler", temiz.join(", "));

    return temiz;
}

function istisnaOku(c)
{
    var st = c.getServer().getStates();

    if (!st.has("etkilenmeyenler")) return [];

    var p = String(st.getString("etkilenmeyenler")).split(",");
    var s = [];

    for (var i = 0; i < p.length; i++)
    {
        var t = String(p[i]).replace(/^\s+|\s+$/g, "");

        if (t !== "") s.push(t);
    }

    return s;
}

// Etkilenecek varlıkları döndürür. sahipAd ve kendim: operatör kendini etkileyip etkilemeyeceği
function etraftakiler(c, dunya, merkez, yaricap, sahipAd, kendim, sadeceYasayan)
{
    var lst = istisnaListesi(c);
    var ham = liste(dunya.getEntities(merkez.x, merkez.y, merkez.z, yaricap));
    var sonuc = [];
    var sahipKucuk = sahipAd ? lc(sahipAd) : "";

    for (var i = 0; i < ham.length; i++)
    {
        var e = ham[i];

        if (!e) continue;
        if (sadeceYasayan && !e.isLivingBase()) continue;

        if (e.isPlayer())
        {
            if (istisnaMi(e, lst)) continue;
            if (!kendim && lc(e.getName()) === sahipKucuk) continue;
        }
        else if (e.isNpc() || e.isLivingBase())
        {
            if (istisnaMi(e, lst)) continue;
        }

        sonuc.push(e);
    }

    return sonuc;
}

// ---------------------------------------------------------------------
//  EKRAN BAŞLIKLARI (varsayılanlar; eskiden kaydedilmiş özel yazılar varsa onlar kullanılır)
// ---------------------------------------------------------------------
var RENK_KOD = { yellow: "§e", gold: "§6", aqua: "§b", green: "§a", white: "§f", red: "§c", light_purple: "§d", blue: "§9", dark_aqua: "§3", dark_green: "§2", dark_red: "§4", dark_purple: "§5", dark_blue: "§1", gray: "§7", dark_gray: "§8", black: "§0" };

var MESAJLAR = [
    { key: "m_durdur", ad: "Zamanı Durdurma", text: "Zaman Durdu!", renk: "yellow" },
    { key: "m_ac", ad: "Zamanı Açma", text: "Zaman Açıldı!", renk: "yellow" },
    { key: "m_geri", ad: "Zamanı Geriye Alma", text: "Zaman geriye alındı", renk: "yellow" },
    { key: "m_ileri", ad: "Zamanı İleriye Alma", text: "Zaman ileriye alındı", renk: "yellow" },
    { key: "m_yavaslat", ad: "Zamanı Yavaşlatma", text: "Zaman yavaşlatıldı", renk: "aqua" },
    { key: "m_hizlandir", ad: "Zamanı Hızlandırma", text: "Zaman hızlandırıldı", renk: "gold" },
    { key: "m_normal", ad: "Normale Dönme", text: "Zaman normale döndü", renk: "white" }
];

function mesajBul(key)
{
    for (var i = 0; i < MESAJLAR.length; i++) if (MESAJLAR[i].key === key) return MESAJLAR[i];
    return null;
}

function mesajAyar(durumlar, m)
{
    var tk = "ui_" + m.key + "_text";
    var rk = "ui_" + m.key + "_renk";

    return { text: durumlar.has(tk) ? String(durumlar.getString(tk)) : m.text, renk: durumlar.has(rk) ? String(durumlar.getString(rk)) : m.renk };
}

// Çevredeki oyunculara büyük başlık gösterir
function baslikGoster(c, sahip, dunya, merkez, yaricap, key)
{
    var m = mesajBul(key);

    if (!m) return;

    var a = mesajAyar(sahip.getStates(), m);
    var kod = RENK_KOD[a.renk] || "§e";
    var ps = liste(c.getServer().getAllPlayers());

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var q = ps[i].getPosition();
            var dx = q.x - merkez.x, dy = q.y - merkez.y, dz = q.z - merkez.z;

            if (Number(ps[i].getDimension()) !== Number(sahip.getDimension())) continue;
            if (Math.sqrt(dx * dx + dy * dy + dz * dz) > yaricap + 1) continue;

            ps[i].sendTitle(kod + "§l" + a.text);
        }
        catch (err) {}
    }
}

// =====================================================================
//   ZAMANGAÇ: kayıt motoru (bellek içi halka tampon)
// =====================================================================
function morphMetni(e)
{
    var m = null;

    try { m = e.getMorph(); } catch (err) { return null; }

    if (m === null || m === undefined) return MORPH_YOK;

    try
    {
        var n = mappet.toNBT(m);

        if (n !== null && n !== undefined) return String(n.stringify());
    }
    catch (e1) {}

    try { return String(m.toNBT()); } catch (e2) {}

    return null;     // okunamadı: bu kare için morph yönetilmez
}

function kareYaz(e, simdiMs)
{
    var D = depo();
    var uuid = String(e.getUniqueId());
    var dm = D.get("d"), mm = D.get("m"), hm = D.get("h");
    var arr = dm.get(uuid);

    if (arr === null || arr === undefined)
    {
        var DA = Java.type("double[]");
        var SA = Java.type("java.lang.String[]");

        arr = new DA(MAKS_KAYIT * KARE);
        dm.put(uuid, arr);
        mm.put(uuid, new SA(MAKS_KAYIT));
        hm.put(uuid, new DA(4));
    }

    var mor = mm.get(uuid);
    var meta = hm.get(uuid);

    meta[2] = simdiMs;

    if (D.get("geri").containsKey(uuid)) return;         // geri sarılırken kayıt yok

    var head = meta[0] | 0;
    var count = meta[1] | 0;
    var no = meta[3] | 0;
    var pos = e.getPosition();
    var i = head * KARE;

    arr[i + F_X] = pos.x;
    arr[i + F_Y] = pos.y;
    arr[i + F_Z] = pos.z;
    arr[i + F_PITCH] = e.getPitch();
    arr[i + F_YAW] = e.getYaw();
    arr[i + F_YAWHEAD] = e.getYawHead();
    arr[i + F_HP] = e.getHp();
    arr[i + F_DIM] = e.getDimension();
    arr[i + F_T] = simdiMs;

    var m = count > 0 ? mor[(head - 1 + MAKS_KAYIT) % MAKS_KAYIT] : null;

    if (count === 0 || no % MORPH_KONTROL_ARALIGI === 0)
    {
        var ms = morphMetni(e);

        if (ms !== null) m = ms;
    }

    mor[head] = m;
    meta[0] = (head + 1) % MAKS_KAYIT;
    meta[1] = Math.min(MAKS_KAYIT, count + 1);
    meta[3] = no + 1;
}

function gecmisKare(uuid)
{
    var meta = depo().get("h").get(uuid);

    return (meta === null || meta === undefined) ? 0 : (meta[1] | 0);
}

function gecmisSaniye(uuid) { return gecmisKare(uuid) * KAYIT_ARALIGI_TICK / 20; }

function kayitAktifMi() { return ctlGet("kayit_aktif", false) === true; }

function kayitBaslat(c, sahip)
{
    ctlSet("kayit_aktif", true);
    ctlSet("kayit_sahip", String(sahip.getName()));
    ctlSet("kayit_off", 0);

    if (ctlGet("kayit_dongu", false) !== true || simdi() - ctlGet("kayit_son", 0) > 3000)
    {
        ctlSet("kayit_dongu", true);
        ctlSet("kayit_son", simdi());
        c.scheduleScript("zsKayit", KAYIT_ARALIGI_TICK);
    }
}

function kayitDurdur()
{
    var D = depo();

    ctlSet("kayit_aktif", false);
    D.get("d").clear();
    D.get("m").clear();
    D.get("h").clear();
    D.get("geri").clear();
}

function zsKayit(c)
{
    try { kayitAdimi(c); } catch (err) { ctlSet("kayit_dongu", false); hataGoster(c, "kayit", err); }
}

function kayitAdimi(c)
{
    if (!kayitAktifMi()) { ctlSet("kayit_dongu", false); return; }

    var simdiMs = simdi();
    var sahip = c.getServer().getPlayer(String(ctlGet("kayit_sahip", "")));

    ctlSet("kayit_son", simdiMs);

    if (sahip === null || sahip === undefined)
    {
        // operatör çevrimdışı: bir süre bekle, dönmezse kaydı bırak
        var off = ctlGet("kayit_off", 0) + 1;

        ctlSet("kayit_off", off);

        if (off > 60) { ctlSet("kayit_aktif", false); ctlSet("kayit_dongu", false); return; }

        c.scheduleScript("zsKayit", 20);

        return;
    }

    ctlSet("kayit_off", 0);

    var dunya = sahip.getWorld();
    var pos = sahip.getPosition();
    var l = liste(dunya.getEntities(pos.x, pos.y, pos.z, yaricapOku(sahip)));

    for (var i = 0; i < l.length; i++)
    {
        var e = l[i];

        if (e && (e.isPlayer() || e.isNpc())) kareYaz(e, simdiMs);
    }

    // uzun süredir görülmeyenlerin geçmişini temizle
    var temizleSayac = ctlGet("kayit_temizle", 0) + 1;

    ctlSet("kayit_temizle", temizleSayac);

    if (temizleSayac % 200 === 0)
    {
        var D = depo();
        var ks = anahtarlar(D.get("h"));

        for (var k = 0; k < ks.length; k++)
        {
            var meta = D.get("h").get(ks[k]);

            if (meta !== null && simdiMs - meta[2] > 120000 && !D.get("geri").containsKey(ks[k]))
            {
                D.get("h").remove(ks[k]);
                D.get("d").remove(ks[k]);
                D.get("m").remove(ks[k]);
            }
        }
    }

    c.scheduleScript("zsKayit", KAYIT_ARALIGI_TICK);
}

// =====================================================================
//   ORTAK: kilit duyarlı taşıma, felç efekti
// =====================================================================
function konumaTasi(e, x, y, z, pitch, yaw, yawHead)
{
    var kilitli = false;

    try { kilitli = e.isPositionLocked(); } catch (err) {}

    if (kilitli) { try { e.unlockPosition(); e.unlockRotation(); } catch (e1) {} }

    e.setPosition(x, y, z);
    e.setRotations(pitch, yaw, yawHead);

    if (kilitli) { try { e.lockPosition(x, y, z); e.lockRotation(yaw, pitch, yawHead); } catch (e2) {} }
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

function efektAl(e, ad)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) e.removePotion(po);
    }
    catch (err) {}
}

function paralizVer(c, e)
{
    var tamamdi = false;

    try
    {
        var po = potion(PARALIZ);

        if (po !== null && po !== undefined) { e.applyPotion(po, DONMA_SURESI_TICK, 255, true); tamamdi = true; }
    }
    catch (err) {}

    if (!tamamdi)
    {
        try { c.getServer().executeCommand("effect " + e.getUniqueId() + " " + PARALIZ + " " + DONMA_SURESI_TICK + " 255 true"); } catch (e2) {}
    }
}

function paralizAl(c, e)
{
    var tamamdi = false;

    try
    {
        var po = potion(PARALIZ);

        if (po !== null && po !== undefined) { e.removePotion(po); tamamdi = true; }
    }
    catch (err) {}

    if (!tamamdi)
    {
        try { c.getServer().executeCommand("effect " + e.getUniqueId() + " " + PARALIZ + " 0"); } catch (e2) {}
    }
}

function hareketli(e)
{
    try
    {
        var m = e.getMotion();

        return (m.x * m.x + m.y * m.y + m.z * m.z) > 0.0004;
    }
    catch (err) { return false; }
}

function sureliSesCal(c, dunya, olay, x, y, z, ses, ton)
{
    try { dunya.playSound(olay, x, y, z, ses, ton); } catch (err) {}
}

// =====================================================================
//   ZAMANI DURDUR / AÇ
// =====================================================================
function entityDondur(c, e)
{
    var D = depo();
    var uuid = String(e.getUniqueId());

    if (D.get("dondu").containsKey(uuid)) return false;

    var pos = e.getPosition();

    D.get("dondu").put(uuid, true);

    if (e.isLivingBase())
    {
        if (!e.isPlayer()) D.get("ai").put(uuid, e.isAIEnabled());

        paralizVer(c, e);
        e.lockPosition(pos.x, pos.y, pos.z);
        e.lockRotation(e.getYaw(), e.getPitch(), e.getYawHead());

        if (e.isPlayer())
        {
            efektVer(e, "mining_fatigue", DONMA_SURESI_TICK, 255);
            efektVer(e, "weakness", DONMA_SURESI_TICK, 255);
        }
        else
        {
            e.setAIEnabled(false);
        }
    }
    else
    {
        e.lockPosition(pos.x, pos.y, pos.z);
        e.setMotion(0, 0, 0);
    }

    return true;
}

function entityCoz(c, e, uuid)
{
    var D = depo();

    try { e.unlockPosition(); e.unlockRotation(); } catch (err) {}

    if (e.isLivingBase())
    {
        paralizAl(c, e);

        if (e.isPlayer())
        {
            efektAl(e, "mining_fatigue");
            efektAl(e, "weakness");
        }
        else
        {
            var ai = D.get("ai").get(uuid);

            e.setAIEnabled(ai === null || ai === undefined ? true : (ai === true));
        }
    }
}

function donduMu() { return ctlGet("dondu_aktif", false) === true; }

// sureSn = 0: süresiz. Dondurulan varlık sayısını döndürür.
function zamaniDurdur(c, sahip, sureSn)
{
    var dunya = sahip.getWorld();
    var pos = sahip.getPosition();
    var yar = yaricapOku(sahip);
    var hedefler = etraftakiler(c, dunya, pos, yar, String(sahip.getName()), kendimiEtkile(sahip), false);
    var n = 0;

    ctlSet("dondu_aktif", true);
    ctlSet("dondu_sahip", String(sahip.getName()));
    ctlSet("dondu_x", pos.x);
    ctlSet("dondu_y", pos.y);
    ctlSet("dondu_z", pos.z);
    ctlSet("dondu_yar", yar);
    ctlSet("dondu_bitis", sureSn > 0 ? simdi() + sureSn * 1000 : 0);
    ctlSet("dondu_son_sn", -1);
    ctlSet("dondu_dim", Number(sahip.getDimension()));

    for (var i = 0; i < hedefler.length; i++)
    {
        var e = hedefler[i];

        if (!e.isLivingBase() && !hareketli(e)) continue;

        if (entityDondur(c, e)) n++;
    }

    sureliSesCal(c, dunya, "minecraft:block.portal.trigger", pos.x, pos.y, pos.z, 0.8, 0.5);
    baslikGoster(c, sahip, dunya, pos, yar, "m_durdur");

    if (ctlGet("dondu_dongu", false) !== true || simdi() - ctlGet("dondu_dongu_son", 0) > 3000)
    {
        ctlSet("dondu_dongu", true);
        ctlSet("dondu_dongu_son", simdi());
        c.scheduleScript("zsDonduDongu", DONDU_DONGU_TICK);
    }

    return n;
}

function zamaniAc(c, sahip, sessiz)
{
    var D = depo();
    var n = 0;
    var ks = anahtarlar(D.get("dondu"));

    for (var i = 0; i < ks.length; i++)
    {
        var e = varlikBul(c, ks[i]);

        if (e) { try { entityCoz(c, e, ks[i]); n++; } catch (err) {} }
    }

    D.get("dondu").clear();
    D.get("ai").clear();

    // bellek boşsa (sunucu yeniden başlamış olabilir) çevreyi tarayıp kilitleri kaldır
    if (ks.length === 0 && sahip)
    {
        var yakin = etraftakiler(c, sahip.getWorld(), sahip.getPosition(), yaricapOku(sahip), String(sahip.getName()), kendimiEtkile(sahip), true);

        for (var j = 0; j < yakin.length; j++)
        {
            try
            {
                var e2 = yakin[j];

                e2.unlockPosition();
                e2.unlockRotation();
                paralizAl(c, e2);

                if (e2.isPlayer()) { efektAl(e2, "mining_fatigue"); efektAl(e2, "weakness"); }
                else e2.setAIEnabled(true);

                n++;
            }
            catch (e3) {}
        }
    }

    ctlSet("dondu_aktif", false);

    if (sahip && !sessiz)
    {
        var dunya = sahip.getWorld();
        var pos = sahip.getPosition();

        sureliSesCal(c, dunya, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.8, 1.2);
        baslikGoster(c, sahip, dunya, pos, yaricapOku(sahip), "m_ac");
    }

    return n;
}

function zsDonduDongu(c)
{
    try { donduAdimi(c); } catch (err) { ctlSet("dondu_dongu", false); hataGoster(c, "dondu", err); }
}

function donduAdimi(c)
{
    if (!donduMu()) { ctlSet("dondu_dongu", false); return; }

    var simdiMs = simdi();
    var sahipAd = String(ctlGet("dondu_sahip", ""));
    var sahip = c.getServer().getPlayer(sahipAd);
    var bitis = ctlGet("dondu_bitis", 0);

    ctlSet("dondu_dongu_son", simdiMs);

    if (bitis > 0 && simdiMs >= bitis)
    {
        zamaniAc(c, sahip, false);
        ctlSet("dondu_dongu", false);

        return;
    }

    var dunya = c.getWorld();
    var merkez = { x: ctlGet("dondu_x", 0), y: ctlGet("dondu_y", 0), z: ctlGet("dondu_z", 0) };
    var yar = ctlGet("dondu_yar", YARICAP_VARSAYILAN);
    var kendim = sahip ? kendimiEtkile(sahip) : false;
    var yeniler = etraftakiler(c, dunya, merkez, yar, sahipAd, kendim, false);

    for (var i = 0; i < yeniler.length; i++)
    {
        var e = yeniler[i];

        if (!e.isLivingBase() && !hareketli(e)) continue;

        entityDondur(c, e);
    }

    if (bitis > 0)
    {
        var kalan = Math.ceil((bitis - simdiMs) / 1000);

        if (kalan !== ctlGet("dondu_son_sn", -1))
        {
            ctlSet("dondu_son_sn", kalan);

            var ps = liste(c.getServer().getAllPlayers());

            for (var p = 0; p < ps.length; p++)
            {
                try
                {
                    var q = ps[p].getPosition();
                    var dx = q.x - merkez.x, dy = q.y - merkez.y, dz = q.z - merkez.z;

                    if (Number(ps[p].getDimension()) === Number(ctlGet("dondu_dim", 0)) && Math.sqrt(dx * dx + dy * dy + dz * dz) <= yar + 1)
                    {
                        ps[p].sendActionBar("§6Zaman durdu §7- §e" + kalan + " sn");
                    }
                }
                catch (err2) {}
            }
        }
    }

    c.scheduleScript("zsDonduDongu", DONDU_DONGU_TICK);
}

// =====================================================================
//   ZAMANI GERİ SARMA (iş tabanlı motor: operatör konumundan bağımsız)
// =====================================================================
function slotAl(head, yas) { return (((head - 1 - yas) % MAKS_KAYIT) + MAKS_KAYIT) % MAKS_KAYIT; }

// mod 0: saniye, mod 1: blok. Kaç kare geriye gidileceğini döndürür.
function hedefYasHesapla(meta, arr, e, mod, miktar)
{
    var count = meta[1] | 0;
    var head = meta[0] | 0;
    var maksYas = count - 1;

    if (maksYas < 1) return 0;

    if (mod === 0) return Math.min(maksYas, Math.ceil(miktar * 20 / KAYIT_ARALIGI_TICK));

    var pos = e.getPosition();
    var dim = Number(e.getDimension());

    for (var a = 1; a <= maksYas; a++)
    {
        var i = slotAl(head, a) * KARE;

        if (arr[i + F_DIM] !== dim) return a - 1;       // boyut değişen yerden öteye geçilmez

        var dx = pos.x - arr[i + F_X], dy = pos.y - arr[i + F_Y], dz = pos.z - arr[i + F_Z];

        if (Math.sqrt(dx * dx + dy * dy + dz * dz) >= miktar) return a;
    }

    return maksYas;
}

function motorBaslat(c)
{
    if (ctlGet("motor", false) === true && simdi() - ctlGet("motor_son", 0) < 2000) return;

    ctlSet("motor", true);
    ctlSet("motor_son", simdi());
    c.scheduleScript("zsMotor", 1);
}

// o: { mod, miktar, hiz (GERI_HIZLAR değeri), hp (bool), efekt (bool), hedef: 0 herkes | 1 sadece ben }
// Başlatılan iş sayısını döndürür.
function geriSarBaslat(c, sahip, o)
{
    var D = depo();
    var dunya = sahip.getWorld();
    var pos = sahip.getPosition();
    var aday = o.hedef === 1 ? [sahip] : etraftakiler(c, dunya, pos, yaricapOku(sahip), String(sahip.getName()), kendimiEtkile(sahip), true);
    var DA = Java.type("double[]");
    var sayac = 0;

    ctlSet("geri_sahip", String(sahip.getName()));

    for (var i = 0; i < aday.length; i++)
    {
        var e = aday[i];

        if (!e.isPlayer() && !e.isNpc()) continue;

        var uuid = String(e.getUniqueId());
        var meta = D.get("h").get(uuid);
        var arr = D.get("d").get(uuid);

        if (meta === null || meta === undefined || arr === null || arr === undefined) continue;
        if (D.get("geri").containsKey(uuid)) continue;

        var yas = hedefYasHesapla(meta, arr, e, o.mod, o.miktar);

        if (yas < 1) continue;

        var job = new DA(8);

        job[0] = 0;                        // şu ana kadar geri sarılan kare
        job[1] = yas;                      // hedef kare yaşı
        job[2] = 0;                        // birikim
        job[3] = o.hiz;                    // hız çarpanı
        job[4] = o.hp ? 1 : 0;
        job[5] = o.efekt ? 1 : 0;
        job[6] = 0;                        // son uygulanan kare yaşı (morph karşılaştırması için)

        D.get("geri").put(uuid, job);
        sayac++;
    }

    if (sayac > 0)
    {
        sureliSesCal(c, dunya, "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 1.0, 0.6);
        baslikGoster(c, sahip, dunya, pos, yaricapOku(sahip), "m_geri");
        motorBaslat(c);
    }

    return sayac;
}

function morphUygula(e, ms)
{
    try
    {
        if (String(ms) === MORPH_YOK) e.setMorph(null);
        else e.setMorph(mappet.createMorph(String(ms)));
    }
    catch (err) {}
}

// true: iş bitti
function geriAdim(c, e, uuid, job)
{
    var D = depo();
    var arr = D.get("d").get(uuid);
    var mor = D.get("m").get(uuid);
    var meta = D.get("h").get(uuid);

    if (arr === null || arr === undefined || meta === null || meta === undefined) return true;

    var head = meta[0] | 0;

    job[2] += job[3] * 0.5;                // 1x = gerçek zamanlı (kare başına 2 tick)

    var adim = Math.floor(job[2]);

    if (adim < 1) return false;

    job[2] -= adim;

    var hedefYas = job[1] | 0;
    var yeni = Math.min(hedefYas, (job[0] | 0) + adim);
    var slot = slotAl(head, yeni);
    var i = slot * KARE;
    var bitti = false;

    if (arr[i + F_DIM] !== Number(e.getDimension()))
    {
        bitti = true;                       // boyut değişti: burada bırak
    }
    else
    {
        konumaTasi(e, arr[i + F_X], arr[i + F_Y], arr[i + F_Z], arr[i + F_PITCH], arr[i + F_YAW], arr[i + F_YAWHEAD]);

        if (e.isPlayer() || e.isNpc())
        {
            var ms = mor[slot];
            var oncekiMs = mor[slotAl(head, job[6] | 0)];

            if (ms !== null && ms !== undefined && ms !== oncekiMs) morphUygula(e, ms);
        }

        job[6] = yeni;
        job[0] = yeni;

        if (job[5] === 1)
        {
            try
            {
                e.getWorld().spawnParticles(mappet.getParticleType("portal"), false, arr[i + F_X], arr[i + F_Y] + 1, arr[i + F_Z], 5, 0.25, 0.4, 0.25, 0.3);
            }
            catch (err) {}
        }

        if (yeni >= hedefYas) bitti = true;
    }

    if (bitti) geriBitir(c, e, uuid, job);

    return bitti;
}

function geriBitir(c, e, uuid, job)
{
    var D = depo();
    var arr = D.get("d").get(uuid);
    var meta = D.get("h").get(uuid);
    var ulasilan = job[0] | 0;

    if (meta !== null && meta !== undefined && arr !== null && arr !== undefined)
    {
        var head = meta[0] | 0;
        var count = meta[1] | 0;

        if (ulasilan > 0)
        {
            // sarılan bölümden sonrasını geçmişten sil: yeni en güncel kare ulaşılan kare olur
            meta[0] = (((head - ulasilan) % MAKS_KAYIT) + MAKS_KAYIT) % MAKS_KAYIT;
            meta[1] = Math.max(1, count - ulasilan);
        }

        if (job[4] === 1)
        {
            var hp = arr[slotAl(meta[0] | 0, 0) * KARE + F_HP];

            if (hp > 0) { try { e.setHp(hp); } catch (err) {} }
        }
    }

    efektVer(e, "resistance", 60, 4);       // sarma sonrası düşme hasarına karşı kısa koruma

    try
    {
        var pos = e.getPosition();

        e.getWorld().spawnParticles(mappet.getParticleType("explode"), false, pos.x, pos.y + 1, pos.z, 8, 0.3, 0.5, 0.3, 0.05);
    }
    catch (err2) {}

    D.get("geri").remove(uuid);

    if (D.get("geri").size() === 0)
    {
        var sahip = c.getServer().getPlayer(String(ctlGet("geri_sahip", "")));

        if (sahip) bildir(sahip, "Geri sarma tamamlandı.");
    }
}

function geriIptal(c)
{
    var D = depo();
    var ks = anahtarlar(D.get("geri"));

    for (var i = 0; i < ks.length; i++)
    {
        var e = varlikBul(c, ks[i]);
        var job = D.get("geri").get(ks[i]);

        if (e && job) geriBitir(c, e, ks[i], job);
        else D.get("geri").remove(ks[i]);
    }

    return ks.length;
}

// =====================================================================
//   ZAMANI İLERİ ALMA (çarpışma duyarlı atılım)
// =====================================================================
function gecilebilir(dunya, x, y, z)
{
    try
    {
        var fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z);

        return !dunya.getBlock(fx, fy, fz).isOpaque() && !dunya.getBlock(fx, fy + 1, fz).isOpaque();
    }
    catch (err) { return true; }
}

// o: { mesafe (blok), hiz (blok/tick), carp (bool), hedef: 0 herkes | 1 sadece ben }
function ileriAtBaslat(c, sahip, o)
{
    var D = depo();
    var dunya = sahip.getWorld();
    var pos = sahip.getPosition();
    var aday = o.hedef === 1 ? [sahip] : etraftakiler(c, dunya, pos, yaricapOku(sahip), String(sahip.getName()), kendimiEtkile(sahip), true);
    var DA = Java.type("double[]");
    var sayac = 0;

    ctlSet("ileri_sahip", String(sahip.getName()));

    for (var i = 0; i < aday.length; i++)
    {
        var e = aday[i];

        if (!e.isPlayer() && !e.isNpc()) continue;

        var uuid = String(e.getUniqueId());

        if (D.get("ileri").containsKey(uuid) || D.get("geri").containsKey(uuid)) continue;

        var rad = e.getYaw() * (Math.PI / 180);
        var job = new DA(7);

        job[0] = -Math.sin(rad);
        job[1] = Math.cos(rad);
        job[2] = o.mesafe;
        job[3] = 0;
        job[4] = o.hiz;
        job[5] = 0;
        job[6] = o.carp ? 1 : 0;

        D.get("ileri").put(uuid, job);
        sayac++;
    }

    if (sayac > 0)
    {
        sureliSesCal(c, dunya, "minecraft:entity.enderdragon.flap", pos.x, pos.y, pos.z, 1.0, 1.4);
        baslikGoster(c, sahip, dunya, pos, yaricapOku(sahip), "m_ileri");
        motorBaslat(c);
    }

    return sayac;
}

// true: iş bitti
function ileriAdim(c, e, uuid, job)
{
    var D = depo();
    var dunya = e.getWorld();

    job[5] += job[4];

    var adim = Math.floor(job[5]);

    if (adim < 1) return false;

    job[5] -= adim;

    for (var s = 0; s < adim; s++)
    {
        if (job[3] >= job[2]) { D.get("ileri").remove(uuid); return true; }

        var pos = e.getPosition();
        var nx = pos.x + job[0];
        var nz = pos.z + job[1];
        var ny = pos.y;

        if (job[6] === 1 && !gecilebilir(dunya, nx, ny, nz))
        {
            if (gecilebilir(dunya, nx, ny + 1, nz)) ny += 1;         // bir blok basamak çık
            else { D.get("ileri").remove(uuid); return true; }       // duvar: dur
        }

        konumaTasi(e, nx, ny, nz, e.getPitch(), e.getYaw(), e.getYawHead());
        job[3] += 1;

        try { dunya.spawnParticles(mappet.getParticleType("cloud"), false, nx, ny + 1, nz, 4, 0.2, 0.3, 0.2, 0.02); } catch (err) {}
    }

    if (job[3] >= job[2]) { D.get("ileri").remove(uuid); return true; }

    return false;
}

// =====================================================================
//   İŞ MOTORU: geri sarma + ileri atma (her tick)
// =====================================================================
function zsMotor(c)
{
    try { motorAdimi(c); } catch (err) { ctlSet("motor", false); hataGoster(c, "motor", err); }
}

function motorAdimi(c)
{
    var D = depo();
    var geri = D.get("geri");
    var ileri = D.get("ileri");
    var ks = anahtarlar(geri);
    var i, e, job;

    ctlSet("motor_son", simdi());

    for (i = 0; i < ks.length; i++)
    {
        job = geri.get(ks[i]);
        e = varlikBul(c, ks[i]);

        if (job === null || job === undefined) continue;

        if (!e || e.getHp() <= 0) { geri.remove(ks[i]); continue; }

        try { geriAdim(c, e, ks[i], job); }
        catch (err) { geri.remove(ks[i]); hataGoster(c, "geri", err); }
    }

    ks = anahtarlar(ileri);

    for (i = 0; i < ks.length; i++)
    {
        job = ileri.get(ks[i]);
        e = varlikBul(c, ks[i]);

        if (job === null || job === undefined) continue;

        if (!e || e.getHp() <= 0) { ileri.remove(ks[i]); continue; }

        try { ileriAdim(c, e, ks[i], job); }
        catch (err2) { ileri.remove(ks[i]); hataGoster(c, "ileri", err2); }
    }

    if (geri.size() === 0 && ileri.size() === 0) { ctlSet("motor", false); return; }

    c.scheduleScript("zsMotor", 1);
}

// =====================================================================
//   ZAMAN HIZI (yavaşlat / hızlandır)
// =====================================================================
function hizKademesi() { return ctlGet("hiz_mod", 0) | 0; }

function hizSifirlaVarlik(e)
{
    try
    {
        if (e.isPlayer()) { e.resetWalkSpeed(); e.resetFlySpeed(); }

        if (e.isLivingBase())
        {
            efektAl(e, "slowness");
            efektAl(e, "speed");
            efektAl(e, "mining_fatigue");
            efektAl(e, "haste");
        }
    }
    catch (err) {}
}

function hizDurdur(c, sahip)
{
    var D = depo();
    var ks = anahtarlar(D.get("hiz"));

    for (var i = 0; i < ks.length; i++)
    {
        var e = varlikBul(c, ks[i]);

        if (e) hizSifirlaVarlik(e);
    }

    D.get("hiz").clear();

    if (ctlGet("hiz_mod", 0) !== 0)
    {
        try
        {
            var w = sahip ? sahip.getWorld() : c.getWorld();
            var orj = ctlGet("rts_orj", 3);

            w.setGameRule("randomTickSpeed", orj);
        }
        catch (err) {}
    }

    ctlSet("hiz_mod", 0);
    ctlSet("hiz_aktif", false);
}

function hizBaslat(c, sahip, kademe)
{
    if (kademe <= 0) { hizDurdur(c, sahip); return; }

    var w = sahip.getWorld();
    var tier = HIZ_KADEMELERI[kademe];

    if (ctlGet("hiz_mod", 0) === 0)
    {
        var orj = 3;

        try { orj = parseInt(String(w.getGameRule("randomTickSpeed")), 10); } catch (err) {}

        if (isNaN(orj)) orj = 3;

        ctlSet("rts_orj", orj);
    }

    ctlSet("hiz_mod", kademe);
    ctlSet("hiz_sahip", String(sahip.getName()));
    ctlSet("hiz_aktif", true);
    ctlSet("hiz_say", 0);

    try { w.setGameRule("randomTickSpeed", tier.rts); } catch (e1) {}

    var pos = sahip.getPosition();

    sureliSesCal(c, w, "minecraft:block.note.bass", pos.x, pos.y, pos.z, 1.0, kademe < 3 ? 0.5 : 1.8);
    baslikGoster(c, sahip, w, pos, yaricapOku(sahip), kademe < 3 ? "m_yavaslat" : "m_hizlandir");

    if (ctlGet("hiz_dongu", false) !== true || simdi() - ctlGet("hiz_dongu_son", 0) > 3000)
    {
        ctlSet("hiz_dongu", true);
        ctlSet("hiz_dongu_son", simdi());
        c.scheduleScript("zsHiz", 1);
    }
}

function zsHiz(c)
{
    try { hizAdimi(c); } catch (err) { ctlSet("hiz_dongu", false); hataGoster(c, "hiz", err); }
}

function hizAdimi(c)
{
    var kademe = hizKademesi();

    if (kademe <= 0 || ctlGet("hiz_aktif", false) !== true) { ctlSet("hiz_dongu", false); return; }

    var D = depo();
    var tier = HIZ_KADEMELERI[kademe];
    var yavas = kademe < 3;
    var sahipAd = String(ctlGet("hiz_sahip", ""));
    var sahip = c.getServer().getPlayer(sahipAd);

    ctlSet("hiz_dongu_son", simdi());

    if (sahip === null || sahip === undefined)
    {
        hizDurdur(c, null);
        ctlSet("hiz_dongu", false);

        return;
    }

    var w = sahip.getWorld();
    var merkez = sahip.getPosition();
    var yar = yaricapOku(sahip);
    var sayac = ctlGet("hiz_say", 0) + 1;
    var hedefler = etraftakiler(c, w, merkez, yar, sahipAd, kendimiEtkile(sahip), false);
    var maksDikey = yavas ? MAKS_DIKEY_YAVAS : MAKS_DIKEY_HIZLI;
    var maksYatay = yavas ? MAKS_YATAY_YAVAS : MAKS_YATAY_HIZLI;

    ctlSet("hiz_say", sayac);

    for (var i = 0; i < hedefler.length; i++)
    {
        var e = hedefler[i];
        var uuid = String(e.getUniqueId());

        D.get("hiz").put(uuid, sayac);

        if (e.isPlayer())
        {
            e.setWalkSpeed(tier.walk);
            e.setFlySpeed(tier.fly);

            var m = e.getMotion();
            var hedefY = sinirla(m.y * tier.motion, maksDikey);

            e.addMotion(0, hedefY - m.y, 0);

            if (yavas) efektVer(e, "mining_fatigue", 11, tier.kazma);
            else efektVer(e, "haste", 11, tier.kazma);
        }
        else if (e.isLivingBase())
        {
            if (yavas) efektVer(e, "slowness", 11, tier.pot);
            else efektVer(e, "speed", 11, tier.pot);
        }
        else
        {
            var mo = e.getMotion();
            var hx = sinirla(mo.x * tier.motion, maksYatay);
            var hy = sinirla(mo.y * tier.motion, maksDikey);
            var hz = sinirla(mo.z * tier.motion, maksYatay);

            e.addMotion(hx - mo.x, hy - mo.y, hz - mo.z);
        }
    }

    // yarıçap dışına çıkanları eski hızına döndür
    var ks = anahtarlar(D.get("hiz"));

    for (var k = 0; k < ks.length; k++)
    {
        var son = D.get("hiz").get(ks[k]);

        if (son !== sayac)
        {
            var dis = varlikBul(c, ks[k]);

            if (dis) hizSifirlaVarlik(dis);

            D.get("hiz").remove(ks[k]);
        }
    }

    // dünya saati
    if (tier.zaman < 0)
    {
        if (sayac % (-tier.zaman) !== 0) w.setTime(w.getTime() - 1);
    }
    else
    {
        w.setTime(w.getTime() + tier.zaman);
    }

    c.scheduleScript("zsHiz", 1);
}

// =====================================================================
//   ACİL SIFIRLAMA
// =====================================================================
function acilSifirla(c, sahip)
{
    var D = depo();

    hizDurdur(c, sahip);
    zamaniAc(c, sahip, true);
    D.get("geri").clear();
    D.get("ileri").clear();

    var ps = liste(c.getServer().getAllPlayers());

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            ps[i].resetWalkSpeed();
            ps[i].resetFlySpeed();
            ps[i].unlockPosition();
            ps[i].unlockRotation();
            paralizAl(c, ps[i]);
            efektAl(ps[i], "slowness");
            efektAl(ps[i], "speed");
            efektAl(ps[i], "mining_fatigue");
            efektAl(ps[i], "haste");
            efektAl(ps[i], "weakness");
        }
        catch (err) {}
    }

    return ps.length;
}

// =====================================================================
//   ARAYÜZ (SADE): 2 ekran -> ANA EKRAN ve AYARLAR
// =====================================================================
var W = 460, H = 254;
var C_ARKA = 0x070b1c, C_KART = 0x101831, C_CIZGI = 0x25305a, C_ALTIN = 0xf2c14e, C_MOR = 0x7c5cff, C_CYAN = 0x35d0ff;
var C_YESIL = 0x2fbf80, C_KIRMIZI = 0xe5484d, C_TURUNCU = 0xf5a524, C_YAZI = 0xe9edff, C_SOLUK = 0x8a94c2, C_DUGME = 0x1d2850;

function argb(rgb, a) { return (a << 24) | rgb; }

function sg(B, k) { return ayarMetin(B.p, k); }
function ss(B, k, v) { ayarMetinYaz(B.p, k, v); }

// Sol-üst koordinatla verilir; ekran merkezine göre yerleştirilir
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
    var d = sg(B, "zsd_" + id);
    var t = B.ui.textbox(d !== "" ? d : (ilk || ""), maks || 40).id(id);

    yer(t, x, y, w, 16);
    t.updateDelay(150);

    return t;
}

function kart(B, x, y, w, h, baslik, vurgu)
{
    var v = vurgu === undefined ? C_MOR : vurgu;

    B.g.rect(x, y, w, h, argb(C_KART, 255));
    B.g.rect(x, y, 2, h, argb(v, 255));

    if (baslik) B.g.text(baslik, x + 8, y + 4, argb(v, 255));
}

function acKapat(durum, acikAd, kapaliAd) { return durum ? acikAd : kapaliAd; }

// ---------------------------------------------------------------------
//  Saat kadranı (sadece şifre ekranındaki süs)
// ---------------------------------------------------------------------
function saatCiz(B, cx, cy, r)
{
    var durdu = donduMu();
    var hizli = hizKademesi() > 0;
    var halka = durdu ? C_KIRMIZI : (hizli ? C_TURUNCU : C_CYAN);
    var t = 0;

    try { t = Number(B.dunya.getTime()) % 24000; } catch (err) {}

    for (var i = 0; i < 60; i++)
    {
        var a = i * Math.PI / 30;
        var x = Math.round(cx + Math.sin(a) * r);
        var y = Math.round(cy - Math.cos(a) * r);
        var buyuk = i % 5 === 0;

        B.g.rect(x - (buyuk ? 1 : 0), y - (buyuk ? 1 : 0), buyuk ? 2 : 1, buyuk ? 2 : 1, argb(buyuk ? C_ALTIN : halka, buyuk ? 255 : 150));
    }

    var saat = (t / 1000 + 6) % 24;
    var aSaat = (saat % 12) / 12 * 2 * Math.PI;
    var aDakika = (t % 1000) / 1000 * 2 * Math.PI;
    var k;

    for (k = 0; k <= r * 0.5; k++) B.g.rect(Math.round(cx + Math.sin(aSaat) * k), Math.round(cy - Math.cos(aSaat) * k), 2, 2, argb(C_ALTIN, 255));
    for (k = 0; k <= r * 0.8; k++) B.g.rect(Math.round(cx + Math.sin(aDakika) * k), Math.round(cy - Math.cos(aDakika) * k), 1, 1, argb(halka, 255));

    B.g.rect(cx - 1, cy - 1, 3, 3, argb(0xffffff, 255));

    if (durdu) B.g.text("II", cx - 3, cy + r + 4, argb(C_KIRMIZI, 255));
}

// ---------------------------------------------------------------------
//  Çerçeve: üst şerit + alt durum çubuğu
// ---------------------------------------------------------------------
function cerceve(B)
{
    var g = B.ui.graphics();

    yer(g, 0, 0, W, H);
    B.g = g;

    g.shadow(8, 8, W - 16, H - 16, argb(0, 175), argb(0, 0), 12);
    g.rect(0, 0, W, H, argb(C_ARKA, 248));
    g.gradient(0, 0, W, 28, argb(0x1b1250, 255), argb(0x0a1030, 255));
    g.rect(0, 28, W, 1, argb(C_ALTIN, 255));
    g.rect(0, H - 22, W, 22, argb(0x04060f, 255));
    g.rect(0, H - 22, W, 1, argb(C_CIZGI, 255));
    g.text(B.tab === "ayar" ? "ZAMAN KONTROL  -  AYARLAR" : "ZAMAN KONTROL", 12, 10, argb(C_ALTIN, 255));
}

function ustAltCiz(B)
{
    var k = B.ui.icon("close").id("kapat");

    yer(k, W - 25, 4, 20, 20);
    k.tooltip("Kapat", 0);

    var ayarda = B.tab === "ayar";

    dugme(B, ayarda ? "« Geri" : "Ayarlar", ayarda ? "a_git_ana" : "a_git_ayar", W - 96, 5, 66, 18, C_DUGME);

    var msg = sg(B, "zs_msg");

    ss(B, "zs_msg", "");

    etiket(B, msg === "" ? "§8Hazır." : kisalt(msg, 34), 8, H - 17, 190, C_YAZI);
    etiket(B, "Script Polat Tarafindan Yapildi Iyi Rpler!", W - 236, H - 17, 230, 0xff4444).labelAnchor(1, 0.5);
}

// =====================================================================
//   EKRAN 1: ANA EKRAN (her şey tek bakışta)
// =====================================================================
function geriAyarlari(p)
{
    return {
        mod: ayarSayi(p, "zs_g_mod", 0),
        hizIdx: Math.min(GERI_HIZLAR.length - 1, ayarSayi(p, "zs_g_hiz", 1)),
        hp: ayarSayi(p, "zs_g_hp", 1) === 1,
        efekt: ayarSayi(p, "zs_g_efekt", 1) === 1,
        hedef: ayarSayi(p, "zs_g_hedef", 0)
    };
}

function ileriAyarlari(p)
{
    return {
        hizIdx: Math.min(ILERI_HIZLAR.length - 1, ayarSayi(p, "zs_i_hiz", 1)),
        carp: ayarSayi(p, "zs_i_carp", 1) === 1,
        hedef: ayarSayi(p, "zs_i_hedef", 0)
    };
}

function ekranAna(B)
{
    var p = B.p;
    var durdu = donduMu();
    var bitis = ctlGet("dondu_bitis", 0);
    var kayit = kayitAktifMi();
    var kademe = hizKademesi();
    var g = geriAyarlari(p);
    var calisan = depo().get("geri").size();
    var gec = Math.floor(gecmisSaniye(String(p.getUniqueId())));
    var sure = DURDUR_SURELERI[Math.min(ayarSayi(p, "zs_sure", 0), DURDUR_SURELERI.length - 1)];

    // --- durum satırı ---
    var zamanYazi = durdu ? "§c§lDURDU" + (bitis > 0 ? " §7(" + saatYaz(bitis - simdi()) + ")" : "") : "§a§lAKIŞTA";

    etiket(B, "§7Zaman: " + zamanYazi + "   §7Hız: §f§l" + HIZ_KADEMELERI[kademe].ad + (kayit ? "   §7Geçmiş: §b" + gec + " sn" : ""), 10, 37, 310, C_YAZI);
    dugme(B, kayit ? "Zamangaç: AÇIK" : "Zamangaç: KAPALI", "a_kayit", W - 130, 33, 120, 16, kayit ? 0x1f6f8c : 0x7a2a30, "Geri sarmak için Zamangaç açık olmalı (hareket geçmişini kaydeder)");

    // --- durdur / aç ---
    dugme(B, "ZAMANI DURDUR", "a_durdur", 10, 54, 215, 36, 0xa8323a, "Yarıçaptaki herkesi dondurur. Süre: " + sure[0] + " (Ayarlar'dan değişir)");
    dugme(B, "ZAMANI AÇ", "a_ac", 235, 54, 215, 36, 0x1f8c5e, "Dondurulanları serbest bırakır");

    // --- geri sar ---
    kart(B, 10, 98, 215, 66, "GERİ SAR", C_MOR);
    kutu(B, "f_miktar", 20, 118, 70, 8, "10");
    etiket(B, g.mod === 0 ? "saniye geriye" : "blok geriye", 96, 120, 125, C_SOLUK);
    dugme(B, calisan > 0 ? "SARILIYOR... (durdur)" : "GERİ SAR", "a_geri_sar", 20, 140, 195, 20, calisan > 0 ? 0xa8323a : 0x5a3fd1, calisan > 0 ? "Sarma sürüyor: tekrar tıklarsan durdurur" : "Yarıçaptaki herkesi geri sarar");

    // --- ileri at ---
    kart(B, 235, 98, 215, 66, "İLERİ AT", C_CYAN);
    kutu(B, "f_imesafe", 245, 118, 70, 8, "10");
    etiket(B, "blok (baktığı yöne)", 321, 120, 125, C_SOLUK);
    dugme(B, "İLERİ AT", "a_ileri_at", 245, 140, 195, 20, 0x1f6f8c, "Yarıçaptaki herkesi baktığı yöne fırlatır");

    // --- zaman hızı ---
    kart(B, 10, 170, 440, 58, "ZAMAN HIZI", C_TURUNCU);

    var sira = [1, 2, 0, 3, 4];

    for (var i = 0; i < sira.length; i++)
    {
        var k = sira[i];
        var secili = kademe === k;
        var renk = k === 0 ? C_MOR : (k < 3 ? C_CYAN : C_TURUNCU);

        dugme(B, (secili ? "» " : "") + HIZ_KADEMELERI[k].ad, "a_hiz_" + k, 18 + i * 84, 190, 80, 30, secili ? renk : C_DUGME, HIZ_KADEMELERI[k].ac);
    }
}

// =====================================================================
//   EKRAN 2: AYARLAR (kısa anahtarlar)
// =====================================================================
function anahtar(B, metni, id, acik, kol, sira, ipucu)
{
    return dugme(B, metni, id, kol === 0 ? 10 : 235, 74 + sira * 22, 215, 18, acik ? 0x1f8c5e : C_DUGME, ipucu);
}

function ekranAyar(B)
{
    var p = B.p;
    var g = geriAyarlari(p);
    var o = ileriAyarlari(p);
    var yar = yaricapOku(p);
    var kendim = kendimiEtkile(p);
    var kapat = ayarSayi(p, "zs_kapat", 1) === 1;
    var sure = DURDUR_SURELERI[Math.min(ayarSayi(p, "zs_sure", 0), DURDUR_SURELERI.length - 1)];

    // --- etki alanı ---
    etiket(B, "Etki yarıçapı: §f" + yar + " blok §7(zaman etkileri bu alandaki kişilere uygulanır)", 10, 35, 440, C_SOLUK);

    var tp = B.ui.trackpad(yar).id("t_yaricap").limit(5, 150, true);

    yer(tp, 10, 50, 340, 16);
    dugme(B, "Uygula", "a_yaricap", 358, 50, 92, 16, 0x1f6f8c);

    // --- anahtarlar ---
    anahtar(B, "Kendimi etkile: " + acKapat(kendim, "EVET", "HAYIR"), "a_t_kendim", kendim, 0, 0, "Hayırsa sen durmaz / yavaşlamaz / sarılmazsın");
    anahtar(B, "Durdurma süresi: " + sure[0], "a_t_sure", false, 0, 1, "Tıkla: süre değişir. Süreli durdurma kendiliğinden açılır");
    anahtar(B, "Geri sarma hızı: " + GERI_HIZLAR[g.hizIdx] + "x", "a_t_gerihiz", false, 0, 2, "Tıkla: hız değişir");
    anahtar(B, "Hedef: " + (g.hedef === 0 ? "Herkes" : "Sadece ben"), "a_t_hedef", false, 0, 3, "Geri sar ve ileri at kimi etkilesin");

    anahtar(B, "İşlemden sonra paneli kapat: " + acKapat(kapat, "EVET", "HAYIR"), "a_t_kapat", kapat, 1, 0);
    anahtar(B, "Geri sarma birimi: " + (g.mod === 0 ? "Saniye" : "Blok"), "a_t_birim", false, 1, 1, "Tıkla: saniye / blok arasında geçiş");
    anahtar(B, "Geri sarınca can geri gelsin: " + acKapat(g.hp, "AÇIK", "KAPALI"), "a_t_hp", g.hp, 1, 2, "Açıkken hasar da geri alınır");
    anahtar(B, "İleri atılırken çarpışma: " + acKapat(o.carp, "AÇIK", "KAPALI"), "a_t_carp", o.carp, 1, 3, "Açıkken duvarlara girmez, 1 blok basamak çıkar");

    // --- etkilenmeyenler ---
    var ist = istisnaOku(B.c);

    etiket(B, "Etkilenmeyenler: " + (ist.length === 0 ? "§8kimse yok" : "§f" + kisalt(ist.join(", "), 58)), 10, 166, 440, C_SOLUK);
    kutu(B, "f_istisna", 10, 182, 150, 32);
    dugme(B, "Ekle", "a_k_ekle", 166, 182, 82, 16, 0x1f8c5e, "Yazdığın isim zaman etkilerinden korunur");
    dugme(B, "Kaldır", "a_k_kaldir", 254, 182, 82, 16, C_DUGME, "Yazdığın ismi listeden çıkarır");
    dugme(B, "Temizle", "a_k_temizle", 342, 182, 108, 16, C_DUGME, "Listeyi tamamen boşaltır");

    // --- acil durum ---
    dugme(B, "ACİL SIFIRLA  (durdurma, hız, kilitler, işler - her şeyi çözer)", "a_acil", 10, 206, 440, 22, 0xa8323a, "Bir şey takılırsa buna bas");
}

// =====================================================================
//   ŞİFRE EKRANI
// =====================================================================
function sifreEkraniAc(c, oyuncu)
{
    var ui = mappet.createUI(c, "handler").background();
    var B = { c: c, p: oyuncu, ui: ui, g: null };
    var g = ui.graphics();
    var gw = 260, gh = 150;

    function yer2(k, x, y, w, h) { k.rxy(0.5, 0.5).rx(0.5, x + w / 2 - gw / 2).ry(0.5, y + h / 2 - gh / 2).wh(w, h).anchor(0.5, 0.5); return k; }

    yer2(g, 0, 0, gw, gh);
    g.shadow(8, 8, gw - 16, gh - 16, argb(0, 180), argb(0, 0), 12);
    g.rect(0, 0, gw, gh, argb(C_ARKA, 250));
    g.gradient(0, 0, gw, 30, argb(0x1b1250, 255), argb(0x0a1030, 255));
    g.rect(0, 30, gw, 1, argb(C_ALTIN, 255));
    g.text("ZAMAN KİLİTLİ", 12, 11, argb(C_ALTIN, 255));

    // süs: küçük saat kadranı
    B.dunya = oyuncu.getWorld();
    B.g = g;
    saatCiz({ g: g, dunya: oyuncu.getWorld() }, gw - 26, 15, 9);

    var ipucu = ui.label("Bu şifreyi sadece bir kez girmen yeterli.");

    yer2(ipucu, 12, 42, gw - 24, 12);
    ipucu.color(C_SOLUK).labelAnchor(0.5, 0.5);

    var kutu2 = ui.textbox("", 40).id("sifre_kutu").tooltip("Şifre", 1);

    yer2(kutu2, 40, 62, gw - 80, 20);
    kutu2.updateDelay(100);

    var hata = ui.label("").id("sifre_hata");

    yer2(hata, 12, 88, gw - 24, 12);
    hata.color(0xff5555).labelAnchor(0.5, 0.5);

    var giris = ui.button("Kilidi Aç").id("sifre_giris");

    yer2(giris, 70, 108, gw - 140, 22);
    giris.background(0x5a3fd1);

    oyuncu.openUI(ui, true);
}

// =====================================================================
//   PANELİ KUR
// =====================================================================
function arayuzAc(c)
{
    var p = c.getSubject();
    var B = { c: c, p: p, ui: null, g: null, dunya: p.getWorld() };
    var tab = ayarMetin(p, "zs_tab");

    if (tab !== "ayar") tab = "ana";

    B.tab = tab;
    B.ui = mappet.createUI(c, "handler").background();

    cerceve(B);
    ustAltCiz(B);

    if (tab === "ayar") ekranAyar(B);
    else ekranAna(B);

    p.openUI(B.ui, true);
}

// =====================================================================
//   İŞLEM YÖNLENDİRİCİ
// =====================================================================
function handler(c)
{
    try { handlerIc(c); } catch (err) { hataGoster(c, "handler", err); }
}

function handlerIc(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) return;

    var son = String(ctx.getLast());
    var data = ctx.getData();

    // ---- şifre ekranı ----
    if (son === "sifre_giris")
    {
        var girilen = data.has("sifre_kutu") ? String(data.getString("sifre_kutu")) : "";

        if (sifreDogruMu(girilen))
        {
            yetkiVer(c, p);
            bildir(p, "Şifre doğru. Artık her seferinde şifre sorulmayacak.");

            if (ayarSayi(p, "zs_oto", 1) === 1 && !kayitAktifMi()) kayitBaslat(c, p);

            arayuzAc(c);
        }
        else
        {
            ctx.get("sifre_hata").label("Yanlış şifre!");
        }

        return;
    }

    if (!yetkiliMi(c, p)) return;

    // yazı kutularını sakla (panel yeniden kurulunca kaybolmasın)
    var ks = [];

    try { ks = Java.from(data.keys()); } catch (err0) { ks = []; }

    for (var i = 0; i < ks.length; i++)
    {
        var k = String(ks[i]);

        if (k.indexOf("f_") === 0) ayarMetinYaz(p, "zsd_" + k, String(data.getString(k)).substring(0, 300));
    }

    if (son.indexOf("f_") === 0 || son.indexOf("t_") === 0) return;

    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("a_") !== 0) return;

    var sonuc = "";

    try { sonuc = aksiyon(c, p, son, data); }
    catch (err2) { sonuc = "§cİşlem hatası: " + kisalt(String(err2 && err2.message ? err2.message : err2), 70); }

    if (sonuc === "KAPAT") return;

    ayarMetinYaz(p, "zs_msg", sonuc);

    arayuzAc(c);
}

function hata(m) { return "§c" + m; }
function basari(m) { return "§a" + m; }

// Zamanı etkileyen işlemlerden sonra: log + (ayara göre) paneli kapat
function bitirIslem(c, p, mesaj)
{
    logEkle(p, mesaj);

    if (ayarSayi(p, "zs_kapat", 1) === 1)
    {
        p.closeUI();
        bildir(p, mesaj);

        return "KAPAT";
    }

    return basari(mesaj);
}

function sayiOku(deger, varsayilan)
{
    var s = String(deger).replace(",", ".").replace(/^\s+|\s+$/g, "");
    var n = parseFloat(s);

    return isNaN(n) ? varsayilan : n;
}

function aksiyon(c, p, id, data)
{
    function v(k) { return data.has(k) ? String(data.getString(k)) : ayarMetin(p, "zsd_" + k); }
    function degistir(k, varsayilan) { ayarYaz(p, k, ayarSayi(p, k, varsayilan) === 1 ? 0 : 1); }

    // ---------- ekran geçişleri ----------
    if (id === "a_git_ayar") { ayarMetinYaz(p, "zs_tab", "ayar"); return ""; }
    if (id === "a_git_ana") { ayarMetinYaz(p, "zs_tab", "ana"); return ""; }

    // ---------- ana ekran ----------
    if (id === "a_durdur")
    {
        var sure = DURDUR_SURELERI[Math.min(ayarSayi(p, "zs_sure", 0), DURDUR_SURELERI.length - 1)];
        var n = zamaniDurdur(c, p, sure[1]);

        return bitirIslem(c, p, "Zaman durduruldu (" + n + " varlık, " + sure[0] + ")");
    }

    if (id === "a_ac")
    {
        if (!donduMu() && depo().get("dondu").size() === 0) return hata("Zaman zaten akıyor.");

        var n2 = zamaniAc(c, p, false);

        return bitirIslem(c, p, "Zaman açıldı (" + n2 + " varlık)");
    }

    if (id === "a_kayit")
    {
        if (kayitAktifMi())
        {
            kayitDurdur();
            logEkle(p, "Zamangaç durduruldu (kayıtlar silindi)");

            return basari("Zamangaç durduruldu; geçmiş kayıtları silindi.");
        }

        kayitBaslat(c, p);
        logEkle(p, "Zamangaç başlatıldı");

        return basari("Zamangaç başladı. Yakındakilerin hareketi kaydediliyor.");
    }

    if (id === "a_geri_sar")
    {
        var g = geriAyarlari(p);

        if (depo().get("geri").size() > 0)
        {
            var iptal = geriIptal(c);

            return basari(iptal + " kişinin sarması durduruldu.");
        }

        var miktar = sayiOku(v("f_miktar"), 10);
        var maks = g.mod === 0 ? Math.floor(MAKS_KAYIT * KAYIT_ARALIGI_TICK / 20) : 500;

        if (miktar <= 0) return hata("0'dan büyük bir miktar yaz.");
        if (miktar > maks) return hata("En fazla " + maks + (g.mod === 0 ? " saniye" : " blok") + " geri sarılabilir.");
        if (!kayitAktifMi()) return hata("Zamangaç kapalı! Sağ üstten Zamangaç'ı aç.");

        var sayac = geriSarBaslat(c, p, { mod: g.mod, miktar: miktar, hiz: GERI_HIZLAR[g.hizIdx], hp: g.hp, efekt: g.efekt, hedef: g.hedef });

        if (sayac === 0) return hata("Geri sarılacak kayıt yok (kayıt henüz kısa ya da çevrede kimse yok).");

        return bitirIslem(c, p, "Geri sarıldı: " + sayac + " kişi, " + miktar + (g.mod === 0 ? " sn" : " blok"));
    }

    if (id === "a_ileri_at")
    {
        var o = ileriAyarlari(p);
        var mesafe = sayiOku(v("f_imesafe"), 10);

        if (mesafe <= 0 || mesafe > 100) return hata("Mesafe 1 ile 100 blok arasında olmalı.");

        var ik = ileriAtBaslat(c, p, { mesafe: mesafe, hiz: ILERI_HIZLAR[o.hizIdx], carp: o.carp, hedef: o.hedef });

        if (ik === 0) return hata("İleri atılacak kimse yok.");

        return bitirIslem(c, p, "İleri atıldı: " + ik + " kişi, " + mesafe + " blok");
    }

    if (id.indexOf("a_hiz_") === 0)
    {
        var kademe = Number(id.substring(6));

        if (!(kademe >= 0 && kademe < HIZ_KADEMELERI.length)) return hata("Bilinmeyen hız.");

        if (kademe === 0)
        {
            hizDurdur(c, p);
            baslikGoster(c, p, p.getWorld(), p.getPosition(), yaricapOku(p), "m_normal");
        }
        else
        {
            hizBaslat(c, p, kademe);
        }

        return bitirIslem(c, p, "Zaman hızı: " + HIZ_KADEMELERI[kademe].ad);
    }

    // ---------- ayarlar ----------
    if (id === "a_yaricap")
    {
        var yar = data.has("t_yaricap") ? Number(data.getInt("t_yaricap")) : yaricapOku(p);

        yar = Math.max(5, Math.min(150, yar));
        ayarYaz(p, "zs_yaricap", yar);

        return basari("Etki yarıçapı " + yar + " blok olarak ayarlandı.");
    }

    if (id === "a_t_kendim") { degistir("zs_kendim", 0); return ""; }
    if (id === "a_t_kapat") { degistir("zs_kapat", 1); return ""; }
    if (id === "a_t_hp") { degistir("zs_g_hp", 1); return ""; }
    if (id === "a_t_carp") { degistir("zs_i_carp", 1); return ""; }
    if (id === "a_t_birim") { ayarYaz(p, "zs_g_mod", ayarSayi(p, "zs_g_mod", 0) === 0 ? 1 : 0); return ""; }
    if (id === "a_t_sure") { ayarYaz(p, "zs_sure", (ayarSayi(p, "zs_sure", 0) + 1) % DURDUR_SURELERI.length); return ""; }
    if (id === "a_t_gerihiz") { ayarYaz(p, "zs_g_hiz", (ayarSayi(p, "zs_g_hiz", 1) + 1) % GERI_HIZLAR.length); return ""; }

    if (id === "a_t_hedef")
    {
        var yeniHedef = ayarSayi(p, "zs_g_hedef", 0) === 0 ? 1 : 0;

        ayarYaz(p, "zs_g_hedef", yeniHedef);
        ayarYaz(p, "zs_i_hedef", yeniHedef);

        return "";
    }

    // ---------- etkilenmeyenler ----------
    if (id === "a_k_ekle")
    {
        var ad = String(v("f_istisna")).replace(/^\s+|\s+$/g, "");

        if (!/^[A-Za-z0-9_ ]{2,32}$/.test(ad)) return hata("Geçerli bir isim yaz (2-32 harf/rakam).");

        var ist = istisnaOku(c);

        for (var i = 0; i < ist.length; i++) if (lc(ist[i]) === lc(ad)) return hata(ad + " zaten listede.");

        ist.push(ad);
        istisnaYaz(c, ist);
        ayarMetinYaz(p, "zsd_f_istisna", "");

        return basari(ad + " artık etkilenmeyecek.");
    }

    if (id === "a_k_kaldir")
    {
        var hedefAd = String(v("f_istisna")).replace(/^\s+|\s+$/g, "");

        if (hedefAd === "") return hata("Kaldırmak istediğin ismi kutuya yaz.");

        var liste2 = istisnaOku(c);
        var yeniL = [];
        var silindi = false;

        for (var q = 0; q < liste2.length; q++)
        {
            if (!silindi && lc(liste2[q]) === lc(hedefAd)) silindi = true;
            else yeniL.push(liste2[q]);
        }

        if (!silindi) return hata(hedefAd + " listede yok.");

        istisnaYaz(c, yeniL);
        ayarMetinYaz(p, "zsd_f_istisna", "");

        return basari(hedefAd + " listeden çıkarıldı.");
    }

    if (id === "a_k_temizle")
    {
        istisnaYaz(c, []);

        return basari("Liste temizlendi.");
    }

    // ---------- acil ----------
    if (id === "a_acil")
    {
        var kisi = acilSifirla(c, p);

        logEkle(p, "ACİL SIFIRLAMA");

        return basari("Her şey sıfırlandı (" + kisi + " oyuncu kontrol edildi).");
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
        var oyuncu = c.getSubject();

        if (!oyuncu || !oyuncu.isPlayer()) return;

        // Yetkisi yoksa önce şifre ekranı; doğru şifre bir kez girilince bir daha sorulmaz
        if (!yetkiliMi(c, oyuncu))
        {
            sifreEkraniAc(c, oyuncu);

            return;
        }

        if (ayarSayi(oyuncu, "zs_oto", 1) === 1 && !kayitAktifMi()) kayitBaslat(c, oyuncu);

        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "main", err); }
}

// ---- isteğe bağlı hızlı tuşlar ----
function yetkiliOyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer() && yetkiliMi(c, p)) ? p : null;
}

function zsDurdur(c)
{
    try
    {
        var p = yetkiliOyuncu(c);

        if (!p) return;

        var sure = DURDUR_SURELERI[Math.min(ayarSayi(p, "zs_sure", 0), DURDUR_SURELERI.length - 1)];

        bildir(p, "Zaman durduruldu (" + zamaniDurdur(c, p, sure[1]) + " varlık)");
    }
    catch (err) { hataGoster(c, "zsDurdur", err); }
}

function zsAc(c)
{
    try
    {
        var p = yetkiliOyuncu(c);

        if (!p) return;

        bildir(p, "Zaman açıldı (" + zamaniAc(c, p, false) + " varlık)");
    }
    catch (err) { hataGoster(c, "zsAc", err); }
}

function zsGeriHizli(c)
{
    try
    {
        var p = yetkiliOyuncu(c);

        if (!p) return;
        if (!kayitAktifMi()) { bildir(p, "Zamangaç kapalı. Önce panelden başlat."); return; }

        var g = geriAyarlari(p);
        var miktar = sayiOku(ayarMetin(p, "zsd_f_miktar"), 10);
        var n = geriSarBaslat(c, p, { mod: g.mod, miktar: miktar, hiz: GERI_HIZLAR[g.hizIdx], hp: g.hp, efekt: g.efekt, hedef: g.hedef });

        bildir(p, n > 0 ? "Geri sarıldı: " + n + " kişi" : "Geri sarılacak kayıt yok.");
    }
    catch (err) { hataGoster(c, "zsGeriHizli", err); }
}

function zsAcil(c)
{
    try
    {
        var p = yetkiliOyuncu(c);

        if (!p) return;

        bildir(p, "Acil sıfırlama: " + acilSifirla(c, p) + " oyuncu kontrol edildi.");
    }
    catch (err) { hataGoster(c, "zsAcil", err); }
}

// Oyuncu girişi: sunucu yeniden başlamışsa takılı kalmış hız / kilidi temizler
function zsGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (!p || !p.isPlayer()) return;

        if (hizKademesi() === 0) { p.resetWalkSpeed(); p.resetFlySpeed(); }

        if (!donduMu())
        {
            try { if (p.isPositionLocked()) { p.unlockPosition(); p.unlockRotation(); } } catch (err0) {}
        }
    }
    catch (err) { hataGoster(c, "zsGiris", err); }
}