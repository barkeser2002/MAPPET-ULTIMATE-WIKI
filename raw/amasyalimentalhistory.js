// =====================================================================
//   MENTAL HISTORY  -  Hafıza Makinesi  (Mappet Script)  v2.0
//
//   Askerlerin yaptığı makineye bağlanan kişinin o ana kadarki TÜM hayatı
//   ekrandan film gibi izlenir ve tüm geçmişi öğrenilir.
//
//   v2.0 YENİLİKLER: sadece OyuncuAdi kullanır • anahtar kelime ARAMA • tarama DERİNLİĞİ •
//   denek DİRENCİ • SİNEMATİK mod • kimlik dosyası ARŞİVİ • HAFIZA MÜDAHALESİ (bastır / yerleştir) •
//   ANALİZ (aktivite grafiği, en çok gidilen yerler, en çok söylenen kelimeler).
//
//   NASIL ÇALIŞIR?
//   --------------
//   * Sistem, oyuncuların hayatını sürekli KAYDEDER: ilk adım, girişler/çıkışlar,
//     gittiği yerler, ölümler, öldürdükleri, söyledikleri, aldığı cezalar...
//     (Athena RP sistemi kuruluysa sicil / RP kayıtları ve Mappet görevleri de filme eklenir.)
//   * Oyuncular ayrıca KARAKTER ANI DEFTERİ'ne çocukluk, geçmiş, sırlar gibi anılarını
//     yazar. Her anının gizlilik seviyesi vardır (1 Sıradan, 2 Gizli, 3 Çok Gizli).
//   * Operatör (makineyi kullanan yetkili) bir DENEĞİ makineye bağlar. Tarama bitene kadar
//     denek hareketsiz kalır. Sonra operatör ekranda hayatı sahne sahne izler.
//   * Makine SEVİYESİ ne kadar yüksekse o kadar gizli anıya ulaşır. Güçlü efsanelerin
//     ZİHİN KALKANI vardır: kalkan kadar seviye şifreli kalır.
//
//   KURULUM (Mappet > Ayarlar > Tetikleyiciler / eşya-tuş bağlantıları)
//   -------------------------------------------------------------------
//   main      -> Hafıza Makinesi panelini açar (operatörler)  (eşya / komut / tuş)
//   mhAni     -> Karakter Anı Defteri (herkes kendi anılarını yazar)
//   mhGiris   -> Oyuncu girişi tetikleyicisi   (KAYIT için şart)
//   mhCikis   -> Oyuncu çıkışı tetikleyicisi
//   mhOlum    -> Oyuncu ölümü tetikleyicisi
//   mhChat    -> Chat tetikleyicisi
//   mhBagla   -> (isteğe bağlı) Hızlı: baktığın kişiyi makineye bağla
//   mhKes     -> (isteğe bağlı) Hızlı: bağlantıyı kes
//   mhSinemaDur -> (isteğe bağlı) Sinematik modu durdurur
//   mhAcil    -> Yönetici acil durum: tüm bağlantıları keser
//
//   Dosyanın başındaki AYAR bölümünden süreler, kalkanlar ve bölgeler düzenlenir.
// =====================================================================

var SAHIPLER = ["oyuncuadi"];          // SADECE bu nick makineyi kullanabilir (küçük harf yaz)

var AYAR = {
    operatorYonetimi: false,          // false: SADECE SAHIPLER kullanır. true: panelden başkalarına da yetki verilebilir
    operatorler: [],                  // (operatorYonetimi açıksa) makineyi kullanabilen ek isimler (küçük harf)
    anilarHerkes: true,               // herkes kendi Karakter Anı Defterini kullanabilsin mi (makine yine sadece sahibin)
    makineSeviye: 2,                  // varsayılan makine gücü (1-3); panelden yöneticiler değiştirir
    taramaSn: 12,                     // tarama süresi (seviye yükseldikçe kısalır)
    bagKurmaMenzil: 6,                // "Baktığım kişi" ile bağlama menzili
    bagMenzil: 10,                    // bağlantı sürerken denek en fazla kaç blok uzaklaşabilir
    maxBagSn: 300,                    // bir bağlantı en fazla bu kadar sürer
    kalkan: { "oyuncuadi": 3 },        // ZİHİN KALKANI: oyuncu -> 0..3 (kalkan kadar anı seviyesi şifreli kalır)
    korumali: ["oyuncuadi"],           // makineye hiç bağlanamayacaklar
    sohbetKaydi: true,                // sohbet satırları kaydedilsin mi
    sohbetMin: 4,                     // bundan kısa mesajlar kaydedilmez
    konumAralikSn: 30,                // konum örnekleme aralığı
    mekanMesafe: 80,                  // bu kadar uzağa gidince "mekan" kaydı
    rutinKap: 320, onemliKap: 120,    // oyuncu başına saklanan olay sayısı
    maxAni: 30,                       // oyuncu başına en fazla anı
    oynatSn: 3,                       // otomatik oynatmada sahne süresi (saniye)
    sinemaSn: 4,                      // sinematik modda sahne süresi (saniye)
    sarsinti: true,                   // bağlantı bitince denek kısa süre sersemlesin
    direnc: true,                     // denek sohbetten direnebilsin (tarama yavaşlar / geri gider)
    direncGuc: 5,                     // her direnişte kaybedilen tarama yüzdesi (kalkan başına +3)
    direncBeklemeMs: 2500,            // iki direniş arası
    direncIfadeleri: ["direniyorum", "hayir", "dur", "birakin beni", "cikarin beni", "yeter", "cekil", "girme"],
    arsivMax: 20,                     // saklanabilen kimlik dosyası sayısı
    // Tarama derinlikleri: [ad, okunabilen en yüksek gizlilik, süre çarpanı]
    derinlikler: [["Yüzeysel", 1, 0.6], ["Derin", 2, 1.0], ["Mutlak", 3, 1.9]],
    athena: true,                     // Athena RP sistemi varsa sicil / RP kayıtlarını filme ekle
    // Bölge adları: konumlar bu kutulara göre isimlendirilir. d: boyut (0 Ana Dünya, -1 Nether, 1 End)
    bolgeler: [
        // { ad: "Başkent", x1: -200, z1: -200, x2: 200, z2: 200, d: 0 }
    ]
};

// Olay kategorileri: ad, renk, akış (o: önemli | r: rutin)
var KAT = {
    dogum: { ad: "İLK ADIM", renk: 0xe8b84a, a: "o" },
    ani: { ad: "ANI", renk: 0xc77dff, a: "o" },
    olum: { ad: "ÖLÜM", renk: 0xe5484d, a: "o" },
    oldurme: { ad: "SAVAŞ", renk: 0xf5793a, a: "o" },
    ceza: { ad: "SİCİL", renk: 0xff6b9a, a: "o" },
    rp: { ad: "RP", renk: 0x4fd1c5, a: "o" },
    gorev: { ad: "GÖREV", renk: 0x7be07b, a: "o" },
    giris: { ad: "GİRİŞ", renk: 0x5b8def, a: "r" },
    cikis: { ad: "ÇIKIŞ", renk: 0x4a6bb8, a: "r" },
    sohbet: { ad: "SÖZ", renk: 0xd9d9d9, a: "r" },
    mekan: { ad: "MEKÂN", renk: 0x2fb89a, a: "r" },
    sifreli: { ad: "ŞİFRELİ", renk: 0x555b6e, a: "o" }
};

// Film filtreleri: [anahtar, ad, kategoriler]
var FILTRELER = [
    ["hepsi", "Hepsi", null],
    ["ani", "Anılar", ["ani", "sifreli", "dogum"]],
    ["savas", "Savaş", ["olum", "oldurme", "ceza"]],
    ["yasam", "Yaşam", ["giris", "cikis", "mekan", "rp", "gorev"]],
    ["soz", "Söz", ["sohbet"]]
];

var GIZLILIK = ["", "Sıradan", "Gizli", "Çok Gizli"];

// ---- ekran ----
var W = 470, H = 272, SB = 92, CX = 100, CW = 362;
var C_MOR = 0xb057ff, C_CYAN = 0x4fd1c5, C_ARKA = 0x0a0814, C_YAN = 0x07050f, C_KART = 0x15112a, C_CIZGI = 0x2d2650;
var C_YAZI = 0xe9e6f5, C_SOLUK = 0x8d86ad, C_YESIL = 0x3fae6a, C_KIRMIZI = 0xd9534f, C_TURUNCU = 0xe08a3c, C_SECILI = 0x241b4d;
var C_DUGME = 0x2a2250, C_ALTIN = 0xe8b84a;

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() { return new Date().getTime(); }
function lc(s) { return String(s).toLowerCase(); }
function p2(n) { return (n < 10 ? "0" : "") + n; }
function argb(rgb, a) { return (a << 24) | rgb; }
function sayi(v, n) { var k = Math.pow(10, n || 0); return Math.round(Number(v) * k) / k; }

function metin(v)
{
    var s = (v === null || v === undefined) ? "" : String(v);

    return (s === "null" || s === "undefined") ? "" : s;
}

function trKucuk(s) { return String(s).replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase(); }

function sadelestir(s)
{
    s = trKucuk(s).replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u");

    return s.replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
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

function jparse(s, def)
{
    try
    {
        s = metin(s);

        if (s === "") return def;

        var o = JSON.parse(s);

        return (o === null || o === undefined) ? def : o;
    }
    catch (err) { return def; }
}

function tarih(t)
{
    var d = new Date(t);

    return p2(d.getDate()) + "." + p2(d.getMonth() + 1) + "." + d.getFullYear() + " " + p2(d.getHours()) + ":" + p2(d.getMinutes());
}

function once(ms)
{
    var s = Math.floor((simdi() - ms) / 1000);

    if (s < 60) return s + " sn önce";
    if (s < 3600) return Math.floor(s / 60) + " dk önce";
    if (s < 86400) return Math.floor(s / 3600) + " sa önce";

    return Math.floor(s / 86400) + " gün önce";
}

function sureYaz(ms)
{
    var dk = Math.floor(Math.max(0, ms) / 60000);

    if (dk < 60) return dk + " dk";

    return Math.floor(dk / 60) + " sa " + (dk % 60) + " dk";
}

function dimAdi(d)
{
    d = Number(d);

    if (d === 0) return "Ana Dünya";
    if (d === -1) return "Nether";
    if (d === 1) return "End";

    return "Boyut " + d;
}

function liste(l)
{
    var a = [];

    try { for (var i = 0; i < l.size(); i++) a.push(l.get(i)); } catch (err) {}

    return a;
}

function SS(c) { return c.getServer().getStates(); }
function PS(p) { return p.getStates(); }
function oyuncular(c) { return liste(c.getServer().getAllPlayers()); }

function oyuncuBul(c, ad)
{
    var l = oyuncular(c);

    for (var i = 0; i < l.length; i++) if (lc(l[i].getName()) === lc(ad)) return l[i];

    return null;
}

function bilgi(p, m)
{
    try { p.send("§5[Hafıza] §f" + m); p.sendActionBar("§d" + m); } catch (err) {}
}

function hataGoster(c, yer2, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Mental History hatası @" + yer2 + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}

function sahipMi(p) { return SAHIPLER.indexOf(lc(p.getName())) >= 0; }

function operatorler(c) { return jparse(SS(c).getString("mh_op"), []); }

function operatorMu(c, p)
{
    var ad = lc(p.getName());

    if (sahipMi(p)) return true;

    return AYAR.operatorYonetimi && (AYAR.operatorler.indexOf(ad) >= 0 || operatorler(c).indexOf(ad) >= 0);
}

function makineSeviyesi(c)
{
    var s = Number(SS(c).getNumber("mh_seviye"));

    return (s >= 1 && s <= 3) ? s : AYAR.makineSeviye;
}

function kalkanSeviyesi(ad) { return Number(AYAR.kalkan[lc(ad)]) || 0; }

// Makine seviyesi - zihin kalkanı = denekte okunabilen en yüksek gizlilik (en az 1)
function etkinSeviye(c, hedefAd, cap) { return Math.max(1, Math.min(cap || 3, 3, makineSeviyesi(c) - kalkanSeviyesi(hedefAd))); }

// ---------------------------------------------------------------------
//  OLAY KAYDI  (iki akış: önemli "o" ve rutin "r"; 40'lık parçalarda saklanır)
// ---------------------------------------------------------------------
var PARCA = 40;

function metaOku(c, ad)
{
    var m = jparse(SS(c).getString("mh_meta_" + lc(ad)), null);

    if (m === null || typeof m !== "object") m = {};

    var v = { r: 0, o: 0, ilk: 0, son: 0, sure: 0, ani: 0, say: {} };

    for (var k in v) if (m[k] === undefined) m[k] = v[k];

    return m;
}

function metaYaz(c, ad, m) { SS(c).setString("mh_meta_" + lc(ad), JSON.stringify(m)); }

function parcaAnahtar(ad, akis, n) { return "mh_e" + akis + "_" + lc(ad) + "_" + n; }

function olayEkle(c, ad, kat, yazi, konum)
{
    var k = KAT[kat];

    if (!k) return;

    var m = metaOku(c, ad);
    var akis = k.a;
    var ev = { t: simdi(), k: kat, m: temiz(yazi, 140) };

    if (konum) { ev.x = sayi(konum.x, 0); ev.y = sayi(konum.y, 0); ev.z = sayi(konum.z, 0); ev.d = Number(konum.d) || 0; }

    var st = SS(c);
    var n = m[akis];
    var anahtar = parcaAnahtar(ad, akis, n);
    var arr = jparse(st.getString(anahtar), []);

    arr.push(ev);
    st.setString(anahtar, JSON.stringify(arr));

    if (arr.length >= PARCA)
    {
        m[akis] = n + 1;

        var tutulan = Math.ceil((akis === "o" ? AYAR.onemliKap : AYAR.rutinKap) / PARCA);
        var eski = m[akis] - tutulan - 1;

        if (eski >= 0) st.reset(parcaAnahtar(ad, akis, eski));
    }

    m.son = ev.t;
    m.say[kat] = (Number(m.say[kat]) || 0) + 1;
    metaYaz(c, ad, m);

    return ev;
}

function olaylariOku(c, ad)
{
    var m = metaOku(c, ad);
    var st = SS(c);
    var hepsi = [];
    var akislar = ["o", "r"];

    for (var a = 0; a < akislar.length; a++)
    {
        var akis = akislar[a];
        var tut = Math.ceil((akis === "o" ? AYAR.onemliKap : AYAR.rutinKap) / PARCA);

        for (var n = Math.max(0, m[akis] - tut); n <= m[akis]; n++)
        {
            var arr = jparse(st.getString(parcaAnahtar(ad, akis, n)), []);

            for (var i = 0; i < arr.length; i++) hepsi.push(arr[i]);
        }
    }

    hepsi.sort(function (x, y) { return x.t - y.t; });

    return hepsi;
}

// ---------------------------------------------------------------------
//  ANILAR (karakterin yazdığı geçmiş)
// ---------------------------------------------------------------------
function anilar(c, ad) { return jparse(SS(c).getString("mh_ani_" + lc(ad)), []); }

function aniYaz(c, ad, l) { SS(c).setString("mh_ani_" + lc(ad), JSON.stringify(l)); }

function aniEkle(c, ad, yil, baslik, yazi, gizli, yazan, sahte)
{
    baslik = temiz(baslik, 40);
    yazi = temiz(yazi, 240);

    if (baslik.length < 3) return "Anıya en az 3 karakterlik bir başlık ver.";
    if (yazi.length < 10) return "Anıyı en az 10 karakterle anlat.";

    yil = Math.max(0, Math.min(500, Math.floor(Number(yil))));

    if (isNaN(yil)) yil = 0;

    var l = anilar(c, ad);

    if (l.length >= AYAR.maxAni) return "En fazla " + AYAR.maxAni + " anı yazılabilir.";

    var m = metaOku(c, ad);

    m.ani += 1;
    metaYaz(c, ad, m);
    l.push({ id: m.ani, yil: yil, baslik: baslik, yazi: yazi, gizli: Math.max(1, Math.min(3, Number(gizli) || 1)), yazan: String(yazan), t: simdi(), sahte: !!sahte, bast: false });
    aniYaz(c, ad, l);

    return "";
}

function aniSil(c, ad, id)
{
    var l = anilar(c, ad);
    var y = [];

    for (var i = 0; i < l.length; i++) if (l[i].id !== id) y.push(l[i]);

    aniYaz(c, ad, y);

    return y.length !== l.length;
}

// ---------------------------------------------------------------------
//  KONUM / BÖLGE ADLANDIRMA
// ---------------------------------------------------------------------
function bolgeAdi(c, x, z, d)
{
    for (var i = 0; i < AYAR.bolgeler.length; i++)
    {
        var b = AYAR.bolgeler[i];

        if (Number(b.d) === Number(d) && x >= Math.min(b.x1, b.x2) && x <= Math.max(b.x1, b.x2) && z >= Math.min(b.z1, b.z2) && z <= Math.max(b.z1, b.z2)) return b.ad;
    }

    // Gölge Geçidi'nin ortak noktaları varsa en yakınını kullan
    try
    {
        var og = jparse(SS(c).getString("gg_ortak"), []);
        var en = null, enMesafe = 120;

        for (var j = 0; j < og.length; j++)
        {
            if (Number(og[j].d) !== Number(d)) continue;

            var dx = og[j].x - x, dz = og[j].z - z;
            var u = Math.sqrt(dx * dx + dz * dz);

            if (u < enMesafe) { enMesafe = u; en = og[j]; }
        }

        if (en !== null) return en.ad + " yakınları";
    }
    catch (err) {}

    return dimAdi(d) + " (" + sayi(x, 0) + ", " + sayi(z, 0) + ")";
}

function konumAl(p)
{
    var pos = p.getPosition();

    return { x: Number(pos.x), y: Number(pos.y), z: Number(pos.z), d: Number(p.getDimension()) };
}

// ---------------------------------------------------------------------
//  KAYIT TETİKLEYİCİLERİ
// ---------------------------------------------------------------------
function mhGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var ad = String(p.getName());
        var m = metaOku(c, ad);

        if (m.ilk === 0)
        {
            m.ilk = simdi();
            metaYaz(c, ad, m);
            olayEkle(c, ad, "dogum", "Hikâyesi burada başladı: sunucuya ilk kez adım attı.", konumAl(p));
        }

        olayEkle(c, ad, "giris", "Sunucuya katıldı.", konumAl(p));
        PS(p).setNumber("mh_oturum", simdi());
        PS(p).setNumber("mh_son_x", Number(p.getPosition().x));
        PS(p).setNumber("mh_son_z", Number(p.getPosition().z));
        PS(p).setNumber("mh_son_d", Number(p.getDimension()));

        // Girişte yarım kalmış bağlantılar temizlenir
        PS(p).setString("mh_bagli_op", "");

        if (metin(PS(p).getString("mh_hedef")) !== "") kes(c, p, "");

        c.scheduleScript("mhKonumDongusu", AYAR.konumAralikSn * 20);
    }
    catch (err) { hataGoster(c, "giris", err); }
}

function mhCikis(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var ad = String(p.getName());
        var m = metaOku(c, ad);
        var bas = Number(PS(p).getNumber("mh_oturum"));

        if (bas > 0) m.sure += simdi() - bas;

        metaYaz(c, ad, m);
        PS(p).setNumber("mh_oturum", 0);
        olayEkle(c, ad, "cikis", "Sunucudan ayrıldı.", konumAl(p));

        if (metin(PS(p).getString("mh_hedef")) !== "") kes(c, p, "");
    }
    catch (err) { hataGoster(c, "cikis", err); }
}

function mhOlum(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var ad = String(p.getName());
        var kon = konumAl(p);
        var katil = null;

        try { katil = c.getObject(); } catch (e1) { katil = null; }

        var katilAd = (katil !== null && katil !== undefined) ? String(katil.getName()) : "";

        olayEkle(c, ad, "olum", "Hayatını kaybetti" + (katilAd !== "" ? " (" + katilAd + " tarafından)" : "") + " - " + bolgeAdi(c, kon.x, kon.z, kon.d) + ".", kon);

        if (katilAd !== "" && katil.isPlayer())
        {
            olayEkle(c, katilAd, "oldurme", ad + " adlı kişiyi öldürdü - " + bolgeAdi(c, kon.x, kon.z, kon.d) + ".", kon);
        }
    }
    catch (err) { hataGoster(c, "olum", err); }
}

function mhChat(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var msg = temiz(c.getValue("message"), 110);

        direncDene(c, p, msg);

        if (!AYAR.sohbetKaydi || Number(SS(c).getNumber("mh_sohbet_kapali")) === 1) return;

        if (msg.length < AYAR.sohbetMin || msg.charAt(0) === "/") return;

        olayEkle(c, String(p.getName()), "sohbet", "\"" + msg + "\"", null);
    }
    catch (err) {}
}

// Konum örnekleme döngüsü (oyuncu çevrimdışı olunca durur, girişte yeniden başlar)
function mhKonumDongusu(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var st = PS(p);
        var k = konumAl(p);
        var dx = k.x - Number(st.getNumber("mh_son_x"));
        var dz = k.z - Number(st.getNumber("mh_son_z"));
        var uzak = Math.sqrt(dx * dx + dz * dz);
        var dimDegisti = Number(st.getNumber("mh_son_d")) !== k.d;

        if (uzak >= AYAR.mekanMesafe || dimDegisti)
        {
            olayEkle(c, String(p.getName()), "mekan", (dimDegisti ? dimAdi(k.d) + " boyutuna geçti: " : "Şuraya gitti: ") + bolgeAdi(c, k.x, k.z, k.d) + ".", k);
            st.setNumber("mh_son_x", k.x);
            st.setNumber("mh_son_z", k.z);
            st.setNumber("mh_son_d", k.d);
        }

        c.scheduleScript("mhKonumDongusu", AYAR.konumAralikSn * 20);
    }
    catch (err) { hataGoster(c, "konum", err); }
}

// ---------------------------------------------------------------------
//  ENTEGRASYONLAR: Athena RP + Mappet görevleri
// ---------------------------------------------------------------------
function athenaProfil(c, ad)
{
    if (!AYAR.athena) return null;

    return jparse(SS(c).getString("ar_pro_" + lc(ad)), null);
}

function athenaOlaylari(c, ad)
{
    var cikti = [];

    if (!AYAR.athena) return cikti;

    try
    {
        var ks = Java.from(SS(c).keys());
        var st = SS(c);

        for (var i = 0; i < ks.length; i++)
        {
            var k = String(ks[i]);

            if (k.indexOf("ar_log_") === 0)
            {
                var o = jparse(st.getString(k), null);

                if (o !== null && lc(o.kim) === lc(ad) && o.t) cikti.push({ t: o.t, k: "rp", m: temiz(o.m, 120) });
            }
            else if (k.indexOf("ar_ihlal_") === 0)
            {
                var ih = jparse(st.getString(k), null);

                if (ih !== null && lc(ih.hedef) === lc(ad) && ih.t) cikti.push({ t: ih.t, k: "ceza", m: "Sicile işlendi: " + ih.ceza + (ih.kural ? " (" + ih.kural + ")" : "") + (ih.not ? " - " + temiz(ih.not, 60) : "") });
            }
            else if (k.indexOf("ar_rapor_") === 0)
            {
                var r = jparse(st.getString(k), null);

                if (r !== null && lc(r.hedef) === lc(ad) && r.t) cikti.push({ t: r.t, k: "ceza", m: "Hakkında RP ihlali raporu verildi." });
            }
        }
    }
    catch (err) {}

    return cikti;
}

function gorevOlaylari(p)
{
    var l = [];

    try
    {
        var ids = Java.from(p.getQuests().getIds());

        for (var i = 0; i < ids.length; i++)
        {
            var id = String(ids[i]);

            l.push({ id: id, bitti: p.getQuests().isComplete(id) });
        }
    }
    catch (err) {}

    return l;
}

// ---------------------------------------------------------------------
//  FİLM: sahneleri derler (anılar -> görevler -> zaman çizelgesi)
// ---------------------------------------------------------------------
function filmKareleri(c, hedefAd, hedefP, cap)
{
    var sev = etkinSeviye(c, hedefAd, cap);
    var kareler = [];
    var gizlenen = 0;
    var an = anilar(c, hedefAd);

    an.sort(function (a, b) { return b.yil - a.yil; });

    for (var i = 0; i < an.length; i++)
    {
        var zaman = an[i].yil > 0 ? an[i].yil + " yıl önce" : "yakın geçmiş";

        if (an[i].gizli > sev)
        {
            gizlenen++;
            kareler.push({ k: "sifreli", baslik: "██████████", yazi: "Bu anı Zihin Kalkanı tarafından korunuyor.\nGizlilik: " + GIZLILIK[an[i].gizli] + " (okumak için daha güçlü bir makine / daha derin tarama gerekir).", zaman: zaman, gizli: an[i].gizli });
        }
        else
        {
            var etiketi = (an[i].bast ? "(Bastırılmış) " : "") + (an[i].sahte ? "(Yerleştirilmiş) " : "");

            kareler.push({ k: "ani", baslik: etiketi + an[i].baslik, yazi: an[i].yazi, zaman: zaman, gizli: an[i].gizli });
        }
    }

    if (hedefP !== null)
    {
        var gl = gorevOlaylari(hedefP);

        for (var g = 0; g < gl.length; g++)
        {
            kareler.push({ k: "gorev", baslik: gl[g].bitti ? "Görevi tamamladı" : "Bir göreve girişti", yazi: "Görev kaydı: " + gl[g].id, zaman: "" });
        }
    }

    var ev = olaylariOku(c, hedefAd).concat(athenaOlaylari(c, hedefAd));

    ev.sort(function (x, y) { return x.t - y.t; });

    for (var j = 0; j < ev.length; j++)
    {
        var kk = KAT[ev[j].k] || KAT.rp;

        kareler.push({ k: ev[j].k, baslik: kk.ad === "SÖZ" ? "Bir şey söyledi" : kisalt(ev[j].m, 40), yazi: ev[j].m, zaman: tarih(ev[j].t), konum: ev[j].x !== undefined ? ev[j] : null });
    }

    return { kareler: kareler, gizlenen: gizlenen, seviye: sev };
}

function filtreliKareler(kareler, filtre, ara)
{
    if (filtre === "ara")
    {
        var kelime = sadelestir(ara || "");

        if (kelime === "") return kareler;

        var sonuc = [];

        for (var q = 0; q < kareler.length; q++)
        {
            if (kareler[q].k === "sifreli") continue;

            if (sadelestir(kareler[q].baslik + " " + kareler[q].yazi).indexOf(kelime) >= 0) sonuc.push(kareler[q]);
        }

        return sonuc;
    }

    var f = null;

    for (var i = 0; i < FILTRELER.length; i++) if (FILTRELER[i][0] === filtre) f = FILTRELER[i][2];

    if (f === null) return kareler;

    var y = [];

    for (var j = 0; j < kareler.length; j++) if (f.indexOf(kareler[j].k) >= 0) y.push(kareler[j]);

    return y;
}

// ---------------------------------------------------------------------
//  ANALİZ: aktivite grafiği, en çok gidilen yerler, en çok söylenen kelimeler
// ---------------------------------------------------------------------
var DURAK = ["için", "daha", "değil", "gibi", "kadar", "çok", "ama", "ben", "sen", "biz", "siz", "bir", "bu", "şu", "ile", "var", "yok", "evet", "nasıl", "neden", "tamam", "merhaba", "selam"];

function analizVerisi(c, ad)
{
    var ev = olaylariOku(c, ad);
    var gunler = [];
    var yerler = {};
    var kelimeler = {};
    var simdiMs = simdi();

    for (var g = 0; g < 14; g++) gunler.push(0);

    for (var i = 0; i < ev.length; i++)
    {
        var gun = Math.floor((simdiMs - ev[i].t) / 86400000);

        if (gun >= 0 && gun < 14) gunler[13 - gun]++;

        if (ev[i].k === "mekan")
        {
            var y = String(ev[i].m).replace(/^.*: /, "").replace(/\.$/, "");

            yerler[y] = (yerler[y] || 0) + 1;
        }
        else if (ev[i].k === "sohbet")
        {
            var ks = trKucuk(String(ev[i].m).replace(/["']/g, "")).split(/[^a-zçğıöşü0-9]+/);

            for (var j = 0; j < ks.length; j++)
            {
                if (ks[j].length >= 4 && DURAK.indexOf(ks[j]) < 0) kelimeler[ks[j]] = (kelimeler[ks[j]] || 0) + 1;
            }
        }
    }

    function sirala(o, n)
    {
        var a = [];

        for (var k in o) a.push([k, o[k]]);

        a.sort(function (x, y) { return y[1] - x[1]; });

        return a.slice(0, n);
    }

    return { gunler: gunler, yerler: sirala(yerler, 5), kelimeler: sirala(kelimeler, 6), toplam: ev.length };
}

// ---------------------------------------------------------------------
//  BAĞLANTI (makine <-> denek)
// ---------------------------------------------------------------------
function denetimEkle(c, op, hedef, olay)
{
    try
    {
        var l = jparse(SS(c).getString("mh_denetim"), []);

        l.push({ t: simdi(), op: String(op), h: String(hedef), o: temiz(olay, 60) });

        while (l.length > 40) l.shift();

        SS(c).setString("mh_denetim", JSON.stringify(l));
    }
    catch (err) {}
}

function denetimOku(c) { return jparse(SS(c).getString("mh_denetim"), []); }

function potion(ad)
{
    try { return mappet.getPotion(ad); } catch (err) { return null; }
}

function efektVer(h, ad, sure, seviye)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) h.applyPotion(po, sure, seviye, false);
    }
    catch (err) {}
}

function efektAl(h, ad)
{
    try
    {
        var po = potion(ad);

        if (po !== null && po !== undefined) h.removePotion(po);
    }
    catch (err) {}
}

function denekEfektleri(h, taraniyor)
{
    efektVer(h, "slowness", 60, 10);
    efektVer(h, "jump_boost", 60, 130);
    efektVer(h, "weakness", 60, 10);

    if (taraniyor) efektVer(h, "nausea", 80, 0);
}

function efektleriKaldir(h)
{
    var l = ["slowness", "jump_boost", "weakness", "nausea", "blindness"];

    for (var i = 0; i < l.length; i++) efektAl(h, l[i]);
}

function opCap(op) { var v = Number(PS(op).getNumber("mh_cap")); return (v >= 1 && v <= 3) ? v : 3; }

// mh_derin: 0 = hiç seçilmedi (varsayılan "Derin"), 1..N = seçilen derinlik + 1
function derinSecimi(op)
{
    var d = Number(PS(op).getNumber("mh_derin"));

    return (d >= 1 && d <= AYAR.derinlikler.length) ? d - 1 : Math.min(1, AYAR.derinlikler.length - 1);
}

// Denek sohbetten direnirse taramayı geri iter
function direncDene(c, p, msg)
{
    if (!AYAR.direnc) return;

    var st = PS(p);
    var opAd = metin(st.getString("mh_bagli_op"));

    if (opAd === "" || Number(st.getNumber("mh_bagli_bitis")) <= simdi()) return;

    var m = sadelestir(msg);
    var uyum = false;

    for (var i = 0; i < AYAR.direncIfadeleri.length; i++)
    {
        var f = sadelestir(AYAR.direncIfadeleri[i]);

        if (m === f || (" " + m + " ").indexOf(" " + f + " ") >= 0) uyum = true;
    }

    if (!uyum) return;
    if (simdi() - Number(st.getNumber("mh_direnc_t")) < AYAR.direncBeklemeMs) return;

    st.setNumber("mh_direnc_t", simdi());

    var op = c.getServer().getPlayer(opAd);

    if (op === null || op === undefined) return;

    var os = PS(op);

    if (Number(os.getNumber("mh_tamam")) === 1) { bilgi(p, "Tarama tamamlandı; direnmenin artık bir faydası yok..."); return; }

    var guc = AYAR.direncGuc + kalkanSeviyesi(p.getName()) * 3;

    os.setNumber("mh_tarama", Math.max(0, Number(os.getNumber("mh_tarama")) - guc));
    os.setNumber("mh_direnc_son", simdi());
    bilgi(p, "Zihnini zorluyorsun! Tarama %" + guc + " geriledi.");
    bilgi(op, "Denek direniyor! Tarama %" + guc + " geriledi.");

    try { c.getWorld().playSound("minecraft:entity.wither.hurt", p.getPosition().x, p.getPosition().y, p.getPosition().z, 0.5, 1.6); } catch (e1) {}
}

function ilerlemeHizi(sev) { return sev >= 3 ? 2.2 : (sev === 2 ? 1.5 : 1.0); }

function bagliMi(p) { return metin(PS(p).getString("mh_hedef")) !== ""; }

function denekMorph(h)
{
    try
    {
        var m = h.getMorph();

        if (m !== null && m !== undefined) return m;

        if (h.isPlayer()) return mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + h.getSkin() + '"}');
    }
    catch (err) {}

    return null;
}

function mesafe(a, b)
{
    var pa = a.getPosition(), pb = b.getPosition();
    var dx = pa.x - pb.x, dy = pa.y - pb.y, dz = pa.z - pb.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Başarıda "", hatada hata metni
function bagla(c, op, h, menzil)
{
    var st = PS(op);

    if (!operatorMu(c, op)) return "Makineyi kullanma yetkin yok.";
    if (bagliMi(op)) return "Makineye zaten bir denek bağlı.";
    if (h === null || h === undefined || !h.isPlayer()) return "Geçerli bir denek seç.";

    var ad = String(h.getName());

    if (lc(ad) === lc(op.getName())) return "Kendini makineye bağlayamazsın.";
    if (AYAR.korumali.indexOf(lc(ad)) >= 0) return ad + " makineye bağlanamaz (korumalı).";

    var hs = PS(h);

    if (metin(hs.getString("mh_bagli_op")) !== "" && Number(hs.getNumber("mh_bagli_bitis")) > simdi()) return ad + " zaten bir makineye bağlı.";
    if (Number(h.getDimension()) !== Number(op.getDimension()) || mesafe(op, h) > menzil) return ad + " çok uzakta (en fazla " + menzil + " blok).";

    var di = derinSecimi(op);

    st.setNumber("mh_cap", AYAR.derinlikler[di][1]);
    st.setNumber("mh_hizf", AYAR.derinlikler[di][2]);
    st.setString("mh_derin_ad", AYAR.derinlikler[di][0]);
    st.setString("mh_ara", "");
    st.setNumber("mh_sin", 0);
    st.setString("mh_hedef", ad);
    st.setNumber("mh_bas", simdi());
    st.setNumber("mh_tarama", 0);
    st.setNumber("mh_tamam", 0);
    st.setNumber("mh_idx", 0);
    st.setNumber("mh_oyna", 0);
    st.setString("mh_filtre", "hepsi");
    st.setNumber("mh_son", simdi());
    hs.setString("mh_bagli_op", String(op.getName()));
    hs.setNumber("mh_bagli_bitis", simdi() + 4000);

    denekEfektleri(h, true);

    try
    {
        h.sendTitle("§5§lZİHNİN OKUNUYOR");
        h.sendSubtitle("§7Bir makineye bağlandın...");
        h.send("§5[Hafıza Makinesi] §7Zihnine bir şey giriyor. Hareket edemiyorsun...");
    }
    catch (e1) {}

    var po = op.getPosition();

    try
    {
        c.getWorld().playSound("minecraft:block.portal.trigger", po.x, po.y, po.z, 0.5, 1.6);
    }
    catch (e2) {}

    denetimEkle(c, op.getName(), ad, "Bağlandı (" + AYAR.derinlikler[di][0] + " tarama)");
    olayEkle(c, ad, "rp", "Bir hafıza makinesine bağlandı, zihni okundu.", konumAl(h));
    c.scheduleScript("mhBagTick", 10);

    return "";
}

function kes(c, op, neden)
{
    var st = PS(op);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "") return;

    var h = oyuncuBul(c, ad);
    var sure = simdi() - Number(st.getNumber("mh_bas"));

    var tamam = Number(st.getNumber("mh_tamam")) === 1;

    if (h !== null)
    {
        efektleriKaldir(h);
        PS(h).setString("mh_bagli_op", "");
        PS(h).setNumber("mh_bagli_bitis", 0);

        try { h.sendTitle("§aZihnin serbest"); h.sendSubtitle("§7Bağlantı koptu"); } catch (e1) {}

        if (AYAR.sarsinti && (tamam || Number(st.getNumber("mh_tarama")) > 25))
        {
            efektVer(h, "nausea", 140, 0);
            efektVer(h, "slowness", 100, 1);
            efektAl(h, "blindness");
            bilgi(h, "Başın ağrıyor... Zihnine biri girmiş gibi hissediyorsun.");
        }
        else efektAl(h, "blindness");
    }

    st.setString("mh_hedef", "");
    st.setNumber("mh_tarama", 0);
    st.setNumber("mh_tamam", 0);
    st.setNumber("mh_oyna", 0);
    st.setNumber("mh_sin", 0);

    denetimEkle(c, op.getName(), ad, (tamam ? "Tarama tamamlandı" : "Tarama yarıda kesildi") + " (" + sureYaz(sure) + ")" + (neden !== "" ? " - " + neden : ""));

    if (neden !== "") bilgi(op, neden);
}

function mhBagTick(c)
{
    try
    {
        var op0 = c.getSubject();

        if (op0 === null || op0 === undefined) return;

        var op = c.getServer().getPlayer(String(op0.getName()));

        if (op === null || op === undefined) return;

        var st = PS(op);
        var ad = metin(st.getString("mh_hedef"));

        if (ad === "") return;

        var h = c.getServer().getPlayer(ad);

        if (h === null || h === undefined) { kes(c, op, "Denek bağlantıyı kaybetti (çıkış yaptı)."); return; }
        if (Number(h.getHp()) <= 0) { kes(c, op, "Denek hayatını kaybetti, bağlantı koptu."); return; }
        if (Number(h.getDimension()) !== Number(op.getDimension()) || mesafe(op, h) > AYAR.bagMenzil) { kes(c, op, "Denek menzil dışına çıktı, bağlantı koptu."); return; }
        if (simdi() - Number(st.getNumber("mh_bas")) > AYAR.maxBagSn * 1000) { kes(c, op, "Maksimum bağlantı süresi doldu."); return; }

        st.setNumber("mh_son", simdi());
        PS(h).setNumber("mh_bagli_bitis", simdi() + 4000);

        var tamam = Number(st.getNumber("mh_tamam")) === 1;
        var sev = etkinSeviye(c, ad, opCap(op));

        denekEfektleri(h, !tamam);

        if (!tamam && opCap(op) >= 3) efektVer(h, "blindness", 60, 0);

        var hp = h.getPosition();

        try
        {
            var op2 = op.getPosition();
            var w = c.getWorld();

            for (var i = 1; i <= 6; i++)
            {
                var f = i / 7;

                w.spawnParticles(mappet.getParticleType("witchMagic"), true, op2.x + (hp.x - op2.x) * f, op2.y + 1.3 + (hp.y - op2.y) * f, op2.z + (hp.z - op2.z) * f, 1, 0.08, 0.08, 0.08, 0.0);
            }

            w.spawnParticles(mappet.getParticleType("portal"), true, hp.x, hp.y + 2, hp.z, 8, 0.3, 0.2, 0.3, 0.6);
            w.spawnParticles(mappet.getParticleType("enchantmenttable"), true, hp.x, hp.y + 1.5, hp.z, 6, 0.4, 0.5, 0.4, 0.5);
        }
        catch (e3) {}

        var tk = Number(st.getNumber("mh_tk")) + 1;

        st.setNumber("mh_tk", tk);

        if (tk % 4 === 0)
        {
            try { c.getWorld().playSound("minecraft:block.portal.ambient", hp.x, hp.y, hp.z, 0.35, 1.3); } catch (e6) {}
        }

        if (!tamam)
        {
            var hizf = Number(st.getNumber("mh_hizf")) || 1;
            var ilerle = 100 * 500 / (AYAR.taramaSn * 1000) * ilerlemeHizi(makineSeviyesi(c)) / hizf;
            var yeni = Math.min(100, Number(st.getNumber("mh_tarama")) + ilerle);

            st.setNumber("mh_tarama", yeni);

            try { op.sendActionBar("§dZihin taranıyor... §f%" + Math.floor(yeni)); h.sendActionBar("§5Zihnin taranıyor... §f%" + Math.floor(yeni)); } catch (e4) {}

            if (yeni >= 100)
            {
                st.setNumber("mh_tamam", 1);
                st.setString("mh_tab", "film");
                st.setNumber("mh_idx", 0);
                bilgi(op, "Tarama tamamlandı! Ekran hazır (okunabilen gizlilik: " + GIZLILIK[sev] + ", " + metin(st.getString("mh_derin_ad")) + " tarama).");

                try { c.getWorld().playSound("minecraft:entity.player.levelup", op.getPosition().x, op.getPosition().y, op.getPosition().z, 0.8, 0.6); } catch (e5) {}

                arayuzAc(c);
            }
        }

        c.scheduleScript("mhBagTick", 10);
    }
    catch (err) { hataGoster(c, "bagtick", err); }
}

// Panelden "Baktığım Kişi": panel kapanır, 3 sn sonra bağlanır
function mhBakSonuc(c)
{
    try
    {
        var op0 = c.getSubject();

        if (op0 === null || op0 === undefined) return;

        var op = c.getServer().getPlayer(String(op0.getName()));

        if (op === null || op === undefined) return;

        var h = null;

        try
        {
            var r = op.rayTrace(AYAR.bagKurmaMenzil);

            if (r.isEntity() && r.getEntity().isPlayer()) h = r.getEntity();
        }
        catch (e1) {}

        var e = h === null ? "Yakında bakılan bir oyuncu bulunamadı." : bagla(c, op, h, AYAR.bagKurmaMenzil + 2);

        PS(op).setString("mh_msg", e === "" ? "§aBağlantı kuruldu: " + h.getName() : "§c" + e);
        PS(op).setString("mh_tab", "bag");
        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "baksonuc", err); }
}

function mhBagla(c)
{
    try
    {
        var op = c.getSubject();

        if (op === null || op === undefined || !op.isPlayer()) return;

        var h = null;

        try
        {
            var r = op.rayTrace(AYAR.bagKurmaMenzil);

            if (r.isEntity() && r.getEntity().isPlayer()) h = r.getEntity();
        }
        catch (e1) {}

        var e = h === null ? "Yakında bakılan bir oyuncu bulunamadı." : bagla(c, op, h, AYAR.bagKurmaMenzil + 2);

        bilgi(op, e === "" ? "Bağlantı kuruldu: " + h.getName() : e);
    }
    catch (err) { hataGoster(c, "bagla", err); }
}

function mhKes(c)
{
    try
    {
        var op = c.getSubject();

        if (op !== null && op !== undefined && op.isPlayer()) kes(c, op, "Bağlantı kesildi.");
    }
    catch (err) { hataGoster(c, "kes", err); }
}

function mhAcil(c)
{
    try
    {
        var ps = oyuncular(c);
        var n = 0;

        for (var i = 0; i < ps.length; i++)
        {
            if (bagliMi(ps[i])) { kes(c, ps[i], "Yönetici bağlantıyı sonlandırdı."); n++; }

            if (metin(PS(ps[i]).getString("mh_bagli_op")) !== "")
            {
                PS(ps[i]).setString("mh_bagli_op", "");
                PS(ps[i]).setNumber("mh_bagli_bitis", 0);
                efektleriKaldir(ps[i]);
                n++;
            }
        }

        c.getSubject().send("§a[Hafıza] " + n + " bağlantı sonlandırıldı / temizlendi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}

// =====================================================================
//   ARAYÜZ ÇATISI
// =====================================================================
function sg(B, k) { return metin(PS(B.p).getString(k)); }
function ss(B, k, v) { PS(B.p).setString(k, String(v)); }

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

function taslak(B, id) { return sg(B, "mhd_" + id); }

function kutu(B, id, x, y, w, maks)
{
    var t = B.ui.textbox(taslak(B, id), maks || 40).id(id);

    yer(t, x, y, w, 16);
    t.updateDelay(150);

    return t;
}

function alan(B, id, x, y, w, h)
{
    var t = B.ui.textarea(taslak(B, id)).id(id);

    yer(t, x, y, w, h);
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

function ilkKelime(s) { return String(s).split(" ")[0]; }

function secimListe(B, id, vals, x, y, w, h)
{
    var sec = ilkKelime(sg(B, "mhs_" + id));
    var idx = 0;

    for (var i = 0; i < vals.length; i++) if (ilkKelime(vals[i]) === sec) idx = i;

    var l = B.ui.stringList(vals.length > 0 ? vals : ["(boş)"], idx).id(id);

    yer(l, x, y, w, h);
    l.background();

    return vals.length > 0 ? idx : -1;
}

function cubuk(B, x, y, w, h, yuzde, renk)
{
    B.g.rect(x, y, w, h, argb(0x0a0714, 255));
    B.g.rect(x, y, Math.max(0, Math.floor(w * Math.min(100, yuzde) / 100)), h, argb(renk, 255));
    B.g.rect(x, y, w, 1, argb(C_CIZGI, 255));
}

function altSekmeler(B, tanim, y)
{
    var sub = sg(B, "mh_sub");
    var var1 = false;

    for (var i = 0; i < tanim.length; i++) if (tanim[i][0] === sub) var1 = true;

    if (!var1) { sub = tanim[0][0]; ss(B, "mh_sub", sub); }

    var x = CX;

    for (var j = 0; j < tanim.length; j++)
    {
        var w = 18 + tanim[j][1].length * 5;

        dugme(B, tanim[j][1], "sub_" + tanim[j][0], x, y, w, 16, sub === tanim[j][0] ? C_MOR : C_DUGME);

        x += w + 4;
    }

    return sub;
}

// ---------------------------------------------------------------------
//  Çerçeve
// ---------------------------------------------------------------------
var NAV = [["bag", "Bağlantı"], ["film", "Film Ekranı"], ["dosya", "Kimlik Dosyası"], ["ani", "Anılar"], ["mud", "Müdahale"], ["arsiv", "Arşiv"], ["ayar", "Makine"]];

function cerceve(B)
{
    var g = B.ui.graphics();

    yer(g, 0, 0, W, H);
    B.g = g;

    g.shadow(8, 8, W - 16, H - 16, argb(0, 175), argb(0, 0), 12);
    g.rect(0, 0, W, H, argb(C_ARKA, 248));
    g.gradient(0, 0, W, 28, argb(0x2a1055, 255), argb(0x0d0a22, 255));
    g.rect(0, 28, W, 1, argb(C_MOR, 255));
    g.rect(0, H - 22, W, 22, argb(0x06040c, 255));
    g.rect(0, H - 22, W, 1, argb(C_CIZGI, 255));

    if (B.mod === "m")
    {
        g.rect(0, 29, SB, H - 51, argb(C_YAN, 255));
        g.rect(SB, 29, 1, H - 51, argb(C_CIZGI, 255));
        g.text("HAFIZA MAKİNESİ", 12, 10, argb(C_MOR, 255));
        g.text("Mental History", 118, 10, argb(C_SOLUK, 255));
    }
    else
    {
        g.text("KARAKTER ANI DEFTERİ", 12, 10, argb(C_MOR, 255));
        g.text("Mental History", 150, 10, argb(C_SOLUK, 255));
    }
}

function navCiz(B)
{
    var y = 34;
    var bagli = bagliMi(B.p);
    var tamam = Number(PS(B.p).getNumber("mh_tamam")) === 1;

    for (var i = 0; i < NAV.length; i++)
    {
        var aktif = B.tab === NAV[i][0];

        if (aktif)
        {
            B.g.rect(4, y, SB - 8, 18, argb(C_SECILI, 255));
            B.g.rect(4, y, 2, 18, argb(C_MOR, 255));
        }

        var ad = NAV[i][1];

        if (NAV[i][0] === "film" && tamam) ad += " ●";

        var b = dugme(B, ad, "nav_" + NAV[i][0], 8, y, SB - 14, 18);

        b.noBackground();
        b.color(aktif ? C_MOR : C_YAZI);

        y += 20;
    }

    // alt köşe: makine durumu
    var st = PS(B.p);

    B.g.rect(4, H - 74, SB - 8, 46, argb(C_KART, 255));
    yazi(B, (bagli ? "§aBAĞLI" : "§7boşta") + " §8• §dSev " + makineSeviyesi(B.c) + "\n§8Denek: §f" + kisalt(metin(st.getString("mh_hedef")) || "-", 9) + "\n§8Derinlik: §f" + kisalt(metin(st.getString("mh_derin_ad")) || AYAR.derinlikler[derinSecimi(B.p)][0], 9), 10, H - 72, SB - 16, 42);
}

function ustAltCiz(B)
{
    var k = B.ui.icon("close").id("kapat");

    yer(k, W - 25, 4, 20, 20);
    k.tooltip("Kapat", 0);

    var msg = sg(B, "mh_msg");

    ss(B, "mh_msg", "");

    etiket(B, msg === "" ? "§8Hazır." : msg, 8, H - 17, W - 16, C_YAZI);
}

// =====================================================================
//   EKRAN: BAĞLANTI
// =====================================================================
function ekranBag(B)
{
    var c = B.c, p = B.p, st = PS(p);
    var ad = metin(st.getString("mh_hedef"));
    var h = ad !== "" ? oyuncuBul(c, ad) : null;
    var tarama = Number(st.getNumber("mh_tarama"));
    var tamam = Number(st.getNumber("mh_tamam")) === 1;
    var direniyor = simdi() - Number(st.getNumber("mh_direnc_son")) < 4000 && !tamam;

    // durum kartı
    kart(B, CX, 36, 176, 124, "MAKİNE DURUMU", ad !== "" ? C_YESIL : C_SOLUK);

    if (ad !== "")
    {
        var sure = simdi() - Number(st.getNumber("mh_bas"));
        var sev = etkinSeviye(c, ad, opCap(p));

        yazi(B, "§a● BAĞLI §8(" + metin(st.getString("mh_derin_ad")) + ")\n§7Denek: §f" + ad + "\n§7Mesafe: §f" + (h !== null ? sayi(mesafe(p, h), 1) + " blok" : "?") + "\n§7Süre: §f" + sureYaz(sure) +
            "\n§7Okunan seviye: §d" + GIZLILIK[sev] + (kalkanSeviyesi(ad) > 0 ? " §8(kalkan " + kalkanSeviyesi(ad) + ")" : ""), CX + 10, 50, 162, 52);
        etiket(B, direniyor ? "§c! DENEK DİRENİYOR !" : (tamam ? "§aTARAMA TAMAM" : "§dTarama: %" + Math.floor(tarama)), CX + 10, 104, 160, C_YAZI);
        cubuk(B, CX + 10, 118, 158, 7, tamam ? 100 : tarama, direniyor ? C_KIRMIZI : (tamam ? C_YESIL : C_MOR));
        dugme(B, tamam ? "Film Ekranını Aç" : "Bağlantıyı Kes", tamam ? "a_filme" : "a_kes", CX + 8, 130, tamam ? 76 : 160, 16, tamam ? C_MOR : C_KIRMIZI);

        if (tamam) dugme(B, "Bağlantıyı Kes", "a_kes", CX + 88, 130, 80, 16, C_KIRMIZI);
    }
    else
    {
        yazi(B, "§7● BOŞTA\n§8Makineye bağlı denek yok.\n\n§7Derinliği seç, bir denek belirle ve bağla. Tarama bitene kadar denek hareket edemez; sohbetten direnebilir.", CX + 10, 50, 162, 74);
    }

    // bağla
    kart(B, CX, 164, 176, 80, "BAĞLA", C_MOR);

    if (ad === "")
    {
        var di = derinSecimi(p);
        var dd = AYAR.derinlikler[di];

        dugme(B, "Derinlik: " + dd[0] + " (sev " + dd[1] + ")", "a_derin", CX + 8, 178, 160, 16, C_DUGME, "Derin tarama gizli anılara ulaşır ama daha uzun sürer");
        dugme(B, "Seçili Deneği Bağla", "a_bagla_sec", CX + 8, 197, 160, 16, C_MOR);
        dugme(B, "Baktığım Kişiyi Bağla", "a_bagla_bak", CX + 8, 216, 160, 16, C_DUGME, "Panel kapanır; 3 sn içinde birine bak");
    }
    else
    {
        yazi(B, "§8Yeni bağlantı için önce mevcut bağlantıyı kes.\n§8Tarama: §f" + Math.floor(tamam ? 100 : tarama) + "%", CX + 10, 182, 160, 40);
    }

    // yakındaki denekler
    kart(B, CX + 182, 36, 180, 124, "YAKINDAKİ DENEKLER", C_CYAN);

    var ps = oyuncular(c);
    var vals = [];

    for (var i = 0; i < ps.length; i++)
    {
        if (lc(ps[i].getName()) === lc(p.getName())) continue;
        if (Number(ps[i].getDimension()) !== Number(p.getDimension())) continue;

        var u = mesafe(p, ps[i]);

        if (u <= AYAR.bagKurmaMenzil + 2) vals.push(String(ps[i].getName()) + " " + Math.floor(u) + "m");
    }

    secimListe(B, "q_denek", vals, CX + 188, 52, 168, 104);

    // portre
    kart(B, CX + 182, 164, 180, 80, ad !== "" ? "DENEK" : "MAKİNE", ad !== "" ? C_YESIL : C_MOR);

    var m = h !== null ? denekMorph(h) : null;

    if (m !== null)
    {
        try
        {
            var mc = B.ui.morph(m);

            yer(mc, CX + 190, 178, 54, 64);
            mc.position(0, 1.0, 0).rotation(-6, 22).distance(2.0).fov(40).enabled(false);
        }
        catch (e1) {}

        yazi(B, "§f" + ad + "\n§7Can: §c" + sayi(h.getHp(), 0) + "\n§7Kalkan: §d" + kalkanSeviyesi(ad) + "\n§7Anı: §f" + anilar(c, ad).length, CX + 250, 180, 108, 50);
    }
    else
    {
        yazi(B, "§8Makine hazır. Denek bağlanınca portresi burada görünür.", CX + 190, 182, 164, 40);
    }
}

// =====================================================================
//   EKRAN: FİLM
// =====================================================================
function sinyalYok(B, ad, tarama)
{
    B.g.rect(CX, 36, CW, 208, argb(0x05030b, 255));

    for (var i = 0; i < 140; i++)
    {
        var rx = CX + Math.floor(Math.random() * (CW - 4));
        var ry = 36 + Math.floor(Math.random() * 206);

        B.g.rect(rx, ry, 1 + Math.floor(Math.random() * 6), 1, argb(0xb8a8ff, 30 + Math.floor(Math.random() * 70)));
    }

    B.g.rect(CX, 36, CW, 1, argb(C_MOR, 255));
    B.g.rect(CX, 243, CW, 1, argb(C_MOR, 255));

    var t = ad === "" ? "§l§7SİNYAL YOK\n\n§8Önce Bağlantı sekmesinden bir denek bağla." : "§l§dTARAMA SÜRÜYOR... §f%" + Math.floor(tarama) + "\n\n§8Ekran, tarama bitince otomatik açılır.";

    yazi(B, t, CX + 70, 120, 230, 60);
}

function seritCiz(B, kareler, idx, x, y, w, h)
{
    var n = kareler.length;

    if (n === 0) return;

    var seg = Math.min(n, 180);
    var gen = w / seg;

    for (var i = 0; i < seg; i++)
    {
        var k = kareler[Math.floor(i * n / seg)];
        var rk = (KAT[k.k] || KAT.rp).renk;

        B.g.rect(Math.floor(x + i * gen), y, Math.max(1, Math.floor(gen) - (gen > 3 ? 1 : 0)), h, argb(rk, 170));
    }

    var cx = Math.floor(x + (idx + 0.5) * w / n);

    B.g.rect(cx - 1, y - 3, 3, h + 6, argb(0xffffff, 255));
}

var HIZLAR = [["1x", 1.0], ["2x", 0.5], ["4x", 0.25]];

function ekranFilm(B)
{
    var c = B.c, p = B.p, st = PS(p);
    var ad = metin(st.getString("mh_hedef"));
    var tamam = Number(st.getNumber("mh_tamam")) === 1;

    if (ad === "" || !tamam) { sinyalYok(B, ad, Number(st.getNumber("mh_tarama"))); return; }

    var h = oyuncuBul(c, ad);
    var film = filmKareleri(c, ad, h, opCap(p));
    var filtre = metin(st.getString("mh_filtre")) || "hepsi";
    var ara = metin(st.getString("mh_ara"));
    var kareler = filtreliKareler(film.kareler, filtre, ara);
    var n = kareler.length;
    var idx = Math.max(0, Math.min(n - 1, Number(st.getNumber("mh_idx")) || 0));

    st.setNumber("mh_idx", idx);

    // ekran çerçevesi
    B.g.rect(CX, 36, CW, 150, argb(0x05030b, 255));
    B.g.rect(CX, 36, CW, 1, argb(C_MOR, 255));
    B.g.rect(CX, 185, CW, 1, argb(C_MOR, 255));
    B.g.rect(CX, 36, 1, 150, argb(C_MOR, 255));
    B.g.rect(CX + CW - 1, 36, 1, 150, argb(C_MOR, 255));

    // portre
    B.g.rect(CX + 6, 42, 88, 138, argb(0x120d26, 255));

    var m = h !== null ? denekMorph(h) : null;

    if (m !== null)
    {
        try
        {
            var mc = B.ui.morph(m);

            yer(mc, CX + 8, 44, 84, 104);
            mc.position(0, 1.0, 0).rotation(-6, 22).distance(2.1).fov(40).enabled(false);
        }
        catch (e1) {}
    }

    etiket(B, "§d" + kisalt(ad, 14), CX + 10, 151, 82, C_YAZI);
    etiket(B, "§8Sev " + film.seviye + " • " + (film.gizlenen > 0 ? film.gizlenen + " şifreli" : "tümü açık"), CX + 10, 162, 84, C_YAZI);
    etiket(B, filtre === "ara" && ara !== "" ? "§eAra: " + kisalt(ara, 10) : "§8" + metin(st.getString("mh_derin_ad")), CX + 10, 172, 84, C_YAZI);

    if (n === 0)
    {
        yazi(B, filtre === "ara" ? "§7'" + ara + "' için sonuç yok." : "§7Bu filtrede gösterilecek kare yok.", CX + 104, 60, 250, 30);
    }
    else
    {
        var s = kareler[idx];
        var kk = KAT[s.k] || KAT.rp;
        var flas = (Math.floor(simdi() / 1000) % 2 === 0) ? "§c● " : "§4● ";

        B.g.rect(CX + 102, 44, 58, 12, argb(kk.renk, 255));
        B.g.text(kk.ad, CX + 107, 46, argb(0x0a0814, 255));

        etiket(B, "§7KARE §f" + (idx + 1) + "§7/§f" + n + "  §8" + kisalt(s.zaman, 22), CX + 166, 44, 190, C_YAZI);
        etiket(B, flas + "§7REC", CX + 318, 44, 40, C_YAZI);

        yazi(B, "§6" + kisalt(s.baslik, 44), CX + 102, 62, 254, 12);
        yazi(B, "§f" + kisalt(s.yazi, 330) + (s.konum ? "\n\n§8Konum: " + sayi(s.konum.x, 0) + ", " + sayi(s.konum.y, 0) + ", " + sayi(s.konum.z, 0) + " (" + dimAdi(s.konum.d) + ")" : ""), CX + 102, 78, 254, 100);
    }

    // tarama çizgileri (yazının üstüne)
    var ust = B.ui.graphics();

    yer(ust, CX, 36, CW, 150);

    for (var yy = 0; yy < 150; yy += 3) ust.rect(0, yy, CW, 1, argb(0, 38));

    // zaman şeridi
    B.g.rect(CX, 188, CW, 12, argb(0x0a0714, 255));
    seritCiz(B, kareler, idx, CX + 2, 191, CW - 4, 6);

    // kontroller - satır 1
    var oyn = Number(st.getNumber("mh_oyna")) === 1;
    var hiz = Number(st.getNumber("mh_hiz")) || 0;

    dugme(B, "|<", "a_f_ilk", CX, 204, 28, 16, C_DUGME, "Başa sar");
    dugme(B, "<", "a_f_geri", CX + 30, 204, 28, 16, C_DUGME, "Önceki kare");
    dugme(B, oyn ? "Dur" : "Oynat", "a_f_oynat", CX + 60, 204, 50, 16, oyn ? C_TURUNCU : C_YESIL);
    dugme(B, ">", "a_f_ileri", CX + 112, 204, 28, 16, C_DUGME, "Sonraki kare");
    dugme(B, ">|", "a_f_son", CX + 142, 204, 28, 16, C_DUGME, "Sona git");
    dugme(B, HIZLAR[hiz % HIZLAR.length][0], "a_f_hiz", CX + 172, 204, 44, 16, C_DUGME, "Oynatma hızı");

    var fAd = "Hepsi";

    for (var f = 0; f < FILTRELER.length; f++) if (FILTRELER[f][0] === filtre) fAd = FILTRELER[f][1];

    if (filtre === "ara") fAd = "Arama";

    dugme(B, "Filtre: " + fAd, "a_f_filtre", CX + 218, 204, 84, 16, C_MOR, "Kare türünü değiştir");
    dugme(B, "Sinema", "a_f_sinema", CX + 304, 204, 58, 16, C_CYAN, "Sahneleri ekranda başlık olarak oynatır (eğil = durdur)");

    // satır 2
    var tp = B.ui.trackpad(idx + 1).id("t_sahne").limit(1, Math.max(1, n), true);

    yer(tp, CX, 224, 64, 16);
    dugme(B, "Git", "a_f_git", CX + 66, 224, 28, 16, C_DUGME);
    kutu(B, "f_ara", CX + 96, 224, 84, 24);
    dugme(B, "Bul", "a_f_bul", CX + 182, 224, 26, 16, C_TURUNCU, "Anahtar kelimeyi tüm hayatta ara (boş bırakırsan aramayı kaldırır)");
    dugme(B, "Özet", "a_f_ozet", CX + 210, 224, 50, 16, C_DUGME, "Özeti sohbetine yazar");
    dugme(B, "Arşivle", "a_f_arsiv", CX + 262, 224, 52, 16, C_YESIL, "Kimlik dosyasını Arşiv sekmesine kaydeder");
    dugme(B, "Kes", "a_kes", CX + 316, 224, 46, 16, C_KIRMIZI, "Bağlantıyı kes");
}

// =====================================================================
//   EKRAN: KİMLİK DOSYASI
// =====================================================================
function ekranDosya(B)
{
    var c = B.c, st = PS(B.p);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "" || Number(st.getNumber("mh_tamam")) !== 1)
    {
        kart(B, CX, 36, CW, 60, "KİMLİK DOSYASI", C_SOLUK);
        yazi(B, "§7Dosya, tarama tamamlanınca açılır.", CX + 10, 52, CW - 16, 30);

        return;
    }

    var sub = altSekmeler(B, [["genel", "Genel"], ["analiz", "Analiz"]], 34);

    if (sub === "analiz") { dosyaAnaliz(B, ad); return; }

    var h = oyuncuBul(c, ad);
    var m = metaOku(c, ad);
    var pr = athenaProfil(c, ad);
    var oturum = h !== null && Number(PS(h).getNumber("mh_oturum")) > 0 ? simdi() - Number(PS(h).getNumber("mh_oturum")) : 0;
    var an = anilar(c, ad);
    var sev = etkinSeviye(c, ad, opCap(B.p));
    var acik = 0;

    for (var i = 0; i < an.length; i++) if (an[i].gizli <= sev) acik++;

    var say = m.say || {};
    var gorev = h !== null ? gorevOlaylari(h) : [];

    kart(B, CX, 56, 176, 188, "KİMLİK DOSYASI", C_MOR);
    yazi(B, "§6" + ad + (h !== null ? " §a(çevrimiçi)" : " §8(çevrimdışı)") +
        "\n§7İlk adım: §f" + (m.ilk > 0 ? tarih(m.ilk) : "bilinmiyor") + "\n§7Son görülme: §f" + (m.son > 0 ? once(m.son) : "-") +
        "\n§7Toplam süre: §f" + sureYaz(m.sure + oturum) + "\n§7Ölüm: §c" + (say.olum || 0) + " §7Öldürme: §6" + (say.oldurme || 0) +
        "\n§7Anılar: §d" + acik + "§7/§f" + an.length + " §8açık" + "\n§7Görev kaydı: §f" + gorev.length +
        "\n§7Zihin kalkanı: §d" + kalkanSeviyesi(ad) +
        (pr !== null ? "\n\n§6Athena RP\n§7Efsane: §f" + (pr.efsane || "-") + "\n§7Sülale: §f" + (pr.sulale || "-") + "\n§7RP puanı: §f" + (pr.rp || 0) : "\n\n§8Athena RP kaydı yok."),
        CX + 10, 70, 162, 170);

    kart(B, CX + 182, 56, 180, 108, "HAYAT İSTATİSTİĞİ", C_CYAN);

    var anahtarlar = ["giris", "sohbet", "mekan", "olum", "oldurme", "ceza", "rp", "ani"];
    var enCok = 1;

    for (var a = 0; a < anahtarlar.length; a++) enCok = Math.max(enCok, Number(say[anahtarlar[a]]) || 0, anahtarlar[a] === "ani" ? an.length : 0);

    for (var b = 0; b < anahtarlar.length; b++)
    {
        var k = anahtarlar[b];
        var deger = k === "ani" ? an.length : (Number(say[k]) || 0);

        B.g.text(KAT[k].ad, CX + 190, 70 + b * 11, argb(C_SOLUK, 255));
        cubuk(B, CX + 236, 71 + b * 11, 100, 6, enCok > 0 ? deger * 100 / enCok : 0, KAT[k].renk);
        B.g.text(String(deger), CX + 342, 70 + b * 11, argb(C_YAZI, 255));
    }

    var dn = denetimOku(c);
    var tm = "";

    for (var d = dn.length - 1; d >= 0 && d >= dn.length - 3; d--) tm += "§8" + tarih(dn[d].t) + " §f" + kisalt(dn[d].op, 9) + "§7>§f" + kisalt(dn[d].h, 9) + "\n";

    kart(B, CX + 182, 168, 180, 76, "MAKİNE KAYITLARI", C_TURUNCU);
    yazi(B, tm === "" ? "§8Kayıt yok." : tm, CX + 190, 182, 168, 58);
}

function dosyaAnaliz(B, ad)
{
    var c = B.c;
    var a = analizVerisi(c, ad);
    var enCok = 1;

    for (var i = 0; i < a.gunler.length; i++) enCok = Math.max(enCok, a.gunler[i]);

    kart(B, CX, 56, 176, 188, "AKTİVİTE (SON 14 GÜN)", C_CYAN);

    for (var g = 0; g < a.gunler.length; g++)
    {
        var yuk = Math.floor(a.gunler[g] * 100 / enCok);
        var x = CX + 10 + g * 11;

        B.g.rect(x, 78 + 100 - yuk, 9, Math.max(1, yuk), argb(g === a.gunler.length - 1 ? C_ALTIN : C_CYAN, 255));
    }

    B.g.rect(CX + 8, 178, 160, 1, argb(C_CIZGI, 255));
    etiket(B, "§814 gün önce", CX + 8, 182, 80, C_YAZI);
    etiket(B, "§8bugün", CX + 130, 182, 40, C_YAZI);
    yazi(B, "§7Toplam kayıtlı olay: §f" + a.toplam + "\n§7En yoğun gün: §f" + enCok + " olay", CX + 10, 198, 162, 40);

    var ym = "";

    for (var y = 0; y < a.yerler.length; y++) ym += "§6" + (y + 1) + ". §f" + kisalt(a.yerler[y][0], 28) + " §8x" + a.yerler[y][1] + "\n";

    kart(B, CX + 182, 56, 180, 90, "EN ÇOK GİDİLEN YERLER", C_YESIL);
    yazi(B, ym === "" ? "§8Yeterli mekân kaydı yok." : ym, CX + 190, 70, 168, 72);

    var km = "";

    for (var k = 0; k < a.kelimeler.length; k++) km += "§d" + a.kelimeler[k][0] + " §8x" + a.kelimeler[k][1] + "   ";

    kart(B, CX + 182, 150, 180, 94, "EN ÇOK SÖYLEDİĞİ KELİMELER", C_MOR);
    yazi(B, km === "" ? "§8Yeterli sohbet kaydı yok." : km, CX + 190, 164, 168, 76);
}

// =====================================================================
//   EKRAN: ANILAR (denek)
// =====================================================================
function aniListesi(B, ad, sev)
{
    var l = anilar(B.c, ad);

    l.sort(function (a, b) { return b.yil - a.yil; });

    return l;
}

function ekranAni(B)
{
    var c = B.c, st = PS(B.p);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "" || Number(st.getNumber("mh_tamam")) !== 1)
    {
        kart(B, CX, 36, CW, 60, "ANILAR", C_SOLUK);
        yazi(B, "§7Anılar, tarama tamamlanınca okunabilir.", CX + 10, 52, CW - 16, 30);

        return;
    }

    var sev = etkinSeviye(c, ad, opCap(B.p));
    var l = aniListesi(B, ad, sev);
    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + (l[i].gizli > sev ? "██████" : l[i].baslik));

    var idx = secimListe(B, "q_ani", vals, CX, 36, 150, 208);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, CX + 156, 36, 206, 208, s !== null ? (s.gizli > sev ? "ŞİFRELİ ANI" : "ANI") : "ANILAR", s !== null && s.gizli > sev ? C_SOLUK : C_MOR);

    if (s === null) { yazi(B, "§7Bu deneğin yazılı bir anısı yok.", CX + 166, 54, 190, 30); return; }

    if (s.gizli > sev)
    {
        yazi(B, "§8██████████\n\n§7Bu anı Zihin Kalkanı tarafından korunuyor.\n§7Gizlilik: §d" + GIZLILIK[s.gizli] + "\n§7Makinenin okuyabildiği: §f" + GIZLILIK[sev] + "\n\n§8Daha güçlü bir makine gerekir.", CX + 166, 54, 190, 120);
    }
    else
    {
        yazi(B, "§6" + (s.bast ? "(Bastırılmış) " : "") + (s.sahte ? "(Yerleştirilmiş) " : "") + s.baslik + "\n§8" + (s.yil > 0 ? s.yil + " yıl önce" : "yakın geçmiş") + " • " + GIZLILIK[s.gizli] + "\n\n§f" + s.yazi, CX + 166, 54, 190, 180);
    }
}

// =====================================================================
//   EKRAN: HAFIZA MÜDAHALESİ
// =====================================================================
function ekranMud(B)
{
    var c = B.c, st = PS(B.p);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "" || Number(st.getNumber("mh_tamam")) !== 1)
    {
        kart(B, CX, 36, CW, 60, "HAFIZA MÜDAHALESİ", C_SOLUK);
        yazi(B, "§7Müdahale için önce bir denek bağlayıp taramayı tamamla.", CX + 10, 52, CW - 16, 30);

        return;
    }

    var sev = etkinSeviye(c, ad, opCap(B.p));
    var l = aniListesi(B, ad, sev);
    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + (l[i].gizli > sev ? "██████" : l[i].baslik));

    var idx = secimListe(B, "q_mud", vals, CX, 36, 150, 208);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, CX + 156, 36, 206, 70, "SEÇİLİ ANI", C_MOR);

    if (s === null)
    {
        yazi(B, "§7Deneğin anısı yok. Aşağıdan yeni bir anı yerleştirebilirsin.", CX + 164, 52, 192, 50);
    }
    else if (s.gizli > sev)
    {
        yazi(B, "§8██████████\n§7Bu anıya erişemiyorsun (gizlilik: " + GIZLILIK[s.gizli] + "). Daha derin tarama / güçlü makine gerekir.", CX + 164, 52, 192, 50);
    }
    else
    {
        yazi(B, "§6" + kisalt(s.baslik, 28) + (s.bast ? " §c(bastırılmış)" : "") + (s.sahte ? " §e(yerleştirilmiş)" : "") + "\n§8" + GIZLILIK[s.gizli] + " • " + (s.yil > 0 ? s.yil + " yıl önce" : "yakın geçmiş") + "\n§f" + kisalt(s.yazi, 90), CX + 164, 52, 192, 52);
    }

    var erisim = s !== null && s.gizli <= sev;

    dugme(B, s !== null && s.bast ? "Geri Getir" : "Bastır", "a_m_bast", CX + 156, 110, 100, 16, erisim ? C_TURUNCU : C_DUGME, "Bastırılan anıyı denek hatırlayamaz; makine yine okur");

    var onay = Number(st.getNumber("mh_onay2")) > simdi();

    dugme(B, onay ? "Emin misin?" : "Kalıcı Sil", "a_m_sil", CX + 262, 110, 100, 16, onay ? C_KIRMIZI : 0x5a2a2a, "Anıyı tamamen yok eder (2 adım)");

    kart(B, CX + 156, 132, 206, 112, "ANI YERLEŞTİR", C_CYAN);
    etiket(B, "Yıl", CX + 164, 148, 40, C_SOLUK);
    etiket(B, "Başlık", CX + 206, 148, 150, C_SOLUK);
    kutu(B, "f_myil", CX + 164, 158, 36, 4);
    kutu(B, "f_mbas", CX + 204, 158, 152, 40);
    alan(B, "f_myazi", CX + 164, 178, 192, 36);

    var gz = Number(st.getNumber("mh_mgiz")) || 1;

    dugme(B, "Gizlilik: " + GIZLILIK[gz], "a_mgiz", CX + 164, 220, 100, 16, gz === 1 ? C_DUGME : (gz === 2 ? C_TURUNCU : C_KIRMIZI));
    dugme(B, "Yerleştir", "a_m_ekle", CX + 268, 220, 88, 16, C_YESIL, "Deneğin defterine sahte bir anı ekler (işaretlenir)");
}

// =====================================================================
//   EKRAN: ARŞİV (kimlik dosyaları)
// =====================================================================
function ekranArsiv(B)
{
    var c = B.c;
    var l = arsivListe(c);
    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + l[i].hedef);

    var idx = secimListe(B, "q_ars", vals, CX, 36, 150, 208);
    var s = idx >= 0 ? arsivOku(c, l[idx].id) : null;

    kart(B, CX + 156, 36, 206, 208, s !== null ? "DOSYA: " + s.hedef.toUpperCase() : "ARŞİV", C_ALTIN);

    if (s === null)
    {
        yazi(B, "§7Arşivde dosya yok.\n§8Film ekranındaki 'Arşivle' butonu, o anki deneğin kimlik dosyasını buraya kaydeder; bağlantı bitse bile okuyabilirsin.", CX + 166, 54, 190, 100);

        return;
    }

    yazi(B, "§8" + tarih(s.t) + " • operatör: §f" + s.op + " §8• seviye " + s.sev + "\n\n" + s.ozet, CX + 166, 54, 190, 150);
    dugme(B, "Sohbete Yaz", "a_ars_yaz", CX + 164, 222, 90, 16, C_CYAN);
    dugme(B, "Sil", "a_ars_sil", CX + 258, 222, 98, 16, C_KIRMIZI);
}

// =====================================================================
//   EKRAN: MAKİNE AYARLARI
// =====================================================================
function ekranAyar(B)
{
    var c = B.c, p = B.p;
    var sahip = sahipMi(p);
    var st = PS(p);

    kart(B, CX, 36, 176, 208, "ERİŞİM", C_ALTIN);

    if (!AYAR.operatorYonetimi)
    {
        yazi(B, "§aMakineyi sadece §f" + SAHIPLER.join(", ") + " §akullanabilir.\n\n§8Başkalarına yetki vermek için dosyanın başındaki §fAYAR.operatorYonetimi §8değerini §ftrue §8yap.", CX + 10, 52, 162, 100);
    }
    else
    {
        var ops = operatorler(c);
        var om = "§f" + SAHIPLER.join(", ") + " §8(sahip)\n";

        for (var i = 0; i < AYAR.operatorler.length; i++) om += "§f" + AYAR.operatorler[i] + " §8(ayar)\n";
        for (var j = 0; j < ops.length; j++) om += "§f" + ops[j] + "\n";

        yazi(B, om, CX + 10, 52, 162, 70);

        if (sahip)
        {
            etiket(B, "Oyuncu adı", CX + 10, 124, 160, C_SOLUK);
            kutu(B, "f_op", CX + 10, 136, 156, 16);
            dugme(B, "Yetki Ver", "a_op_ver", CX + 8, 158, 78, 16, C_YESIL);
            dugme(B, "Yetki Al", "a_op_al", CX + 90, 158, 78, 16, C_KIRMIZI);
        }
    }

    var yansit = Number(st.getNumber("mh_yansit")) === 1;

    kart(B, CX, 160, 176, 84, "SİNEMATİK MOD", C_CYAN);
    yazi(B, "§7Film ekranındaki 'Sinema' butonu sahneleri ekranda başlık olarak oynatır.", CX + 10, 174, 162, 30);
    dugme(B, yansit ? "Çevreye Yansıt: AÇIK" : "Çevreye Yansıt: KAPALI", "a_yansit", CX + 8, 208, 160, 16, yansit ? C_YESIL : C_DUGME, "Açıkken yakındaki oyuncular da sahneleri sohbetten görür");

    kart(B, CX + 182, 36, 180, 100, "MAKİNE GÜCÜ", C_MOR);
    yazi(B, "§7Seviye: §d" + makineSeviyesi(c) + " §8/ 3\n§7Okuyabildiği gizlilik: §f" + GIZLILIK[makineSeviyesi(c)] + "\n§7Tarama hızı: §f" + ilerlemeHizi(makineSeviyesi(c)) + "x\n§8Zihin kalkanı bu seviyeden düşülür.", CX + 190, 50, 168, 50);

    if (sahip) dugme(B, "Seviyeyi Değiştir (" + makineSeviyesi(c) + ")", "a_seviye", CX + 190, 108, 164, 16, C_MOR);

    var sk = Number(SS(c).getNumber("mh_sohbet_kapali")) !== 1 && AYAR.sohbetKaydi;

    kart(B, CX + 182, 140, 180, 104, "KAYIT & GİZLİLİK", C_CYAN);
    yazi(B, "§7Sohbet kaydı: " + (sk ? "§aAçık" : "§cKapalı") + "\n§7Direnç: " + (AYAR.direnc ? "§aAçık" : "§cKapalı"), CX + 190, 154, 168, 26);

    if (sahip)
    {
        dugme(B, sk ? "Sohbet Kaydını Kapat" : "Sohbet Kaydını Aç", "a_sohbet", CX + 190, 184, 164, 16, sk ? C_DUGME : C_YESIL);

        var onay = Number(st.getNumber("mh_onay")) > simdi();

        kutu(B, "f_sil", CX + 190, 206, 100, 16);
        dugme(B, onay ? "Emin misin?" : "Kaydı Sil", "a_sil", CX + 294, 206, 62, 16, onay ? C_KIRMIZI : 0x5a2a2a, "Oyuncunun tüm hayat kaydını ve anılarını siler");
        etiket(B, "§8Oyuncu adı yaz → Kaydı Sil (2 adım)", CX + 190, 226, 168, C_YAZI);
    }
}

// =====================================================================
//   EKRAN: KARAKTER ANI DEFTERİ (oyuncu kendi anıları)
// =====================================================================
function ekranDefter(B)
{
    var c = B.c, p = B.p;
    var ad = String(p.getName());
    var l = anilar(c, ad);

    l.sort(function (a, b) { return b.yil - a.yil; });

    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + (l[i].bast ? "██████ (bulanık)" : l[i].baslik));

    var idx = secimListe(B, "q_mani", vals, 8, 36, 150, 208);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, 164, 36, 298, 68, s !== null ? "ANI" : "ANI DEFTERİ", C_MOR);

    if (s !== null)
    {
        if (s.bast) yazi(B, "§8██████████\n§7Bu anıyı hatırlamıyorsun... sanki biri zihninden silmiş gibi. Sadece bulanık bir his kalmış.", 174, 50, 284, 52);
        else yazi(B, "§6" + s.baslik + " §8(" + GIZLILIK[s.gizli] + ")\n§8" + (s.yil > 0 ? s.yil + " yıl önce" : "yakın geçmiş") + "\n§f" + kisalt(s.yazi, 150), 174, 50, 284, 52);
        dugme(B, "Sil", "a_ani_sil", 420, 40, 36, 14, C_KIRMIZI);
    }
    else
    {
        yazi(B, "§7Henüz anı yazmadın. Karakterinin geçmişini, sırlarını yaz; makineye bağlanırsan bunlar okunabilir.", 174, 50, 284, 52);
    }

    kart(B, 164, 108, 298, 136, "YENİ ANI", C_CYAN);
    etiket(B, "Kaç yıl önce", 174, 124, 80, C_SOLUK);
    etiket(B, "Başlık", 244, 124, 200, C_SOLUK);
    kutu(B, "f_ayil", 174, 135, 60, 4);
    kutu(B, "f_abas", 244, 135, 210, 40);
    etiket(B, "Anıyı anlat", 174, 156, 200, C_SOLUK);
    alan(B, "f_ayazi", 174, 167, 280, 44);

    var gz = Number(PS(p).getNumber("mh_agiz")) || 1;

    dugme(B, "Gizlilik: " + GIZLILIK[gz], "a_agiz", 174, 216, 120, 16, gz === 1 ? C_DUGME : (gz === 2 ? C_TURUNCU : C_KIRMIZI), "Makine seviyesi bunu okuyabiliyorsa anı ortaya çıkar");
    dugme(B, "Anıyı Ekle", "a_ani_ekle", 300, 216, 154, 16, C_YESIL);
    etiket(B, "§8" + l.length + "/" + AYAR.maxAni + " anı • Gizli anılar ancak güçlü makinelerle okunur.", 8, 232, 154, C_YAZI);
}

// =====================================================================
//   PANELİ KUR
// =====================================================================
function arayuzAc(c)
{
    var p = c.getSubject();
    var B = { c: c, p: p, ui: null, g: null, mod: metin(PS(p).getString("mh_mod")) === "a" ? "a" : "m" };

    if (B.mod === "m")
    {
        var tab = metin(PS(p).getString("mh_tab"));
        var ok = false;

        for (var i = 0; i < NAV.length; i++) if (NAV[i][0] === tab) ok = true;

        if (!ok) { tab = "bag"; PS(p).setString("mh_tab", tab); }

        B.tab = tab;
    }
    else B.tab = "defter";

    B.ui = mappet.createUI(c, "mhH").background();
    PS(p).setNumber("mh_ac_t", simdi());

    cerceve(B);

    if (B.mod === "m") navCiz(B);

    ustAltCiz(B);

    if (B.mod === "a") ekranDefter(B);
    else if (B.tab === "bag") ekranBag(B);
    else if (B.tab === "film") ekranFilm(B);
    else if (B.tab === "dosya") ekranDosya(B);
    else if (B.tab === "ani") ekranAni(B);
    else if (B.tab === "mud") ekranMud(B);
    else if (B.tab === "arsiv") ekranArsiv(B);
    else ekranAyar(B);

    p.openUI(B.ui, true);
}

// =====================================================================
//   İŞLEM YÖNLENDİRİCİ
// =====================================================================
function mhH(c)
{
    try { mhH_ic(c); } catch (err) { hataGoster(c, "handler", err); }
}

function mhH_ic(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined) return;

    var st = PS(p);

    if (ctx.isClosed())
    {
        // Otomatik oynatma paneli yeniden kurarken gelen "kapandı" sinyalini yok say
        if (simdi() - Number(st.getNumber("mh_ac_t")) > 700) st.setNumber("mh_oyna", 0);

        return;
    }

    var son = String(ctx.getLast());
    var data = ctx.getData();
    var ks = [];

    try { ks = Java.from(data.keys()); } catch (err) { ks = []; }

    for (var i = 0; i < ks.length; i++)
    {
        var k = String(ks[i]);

        if (k.indexOf("f_") === 0) st.setString("mhd_" + k, String(data.getString(k)).substring(0, 400));
        else if (k.indexOf("q_") === 0) st.setString("mhs_" + k, String(data.getString(k)));
    }

    if (son.indexOf("f_") === 0 || son.indexOf("l_") === 0 || son.indexOf("t_") === 0) return;

    if (son === "kapat")
    {
        st.setNumber("mh_oyna", 0);
        p.closeUI();

        return;
    }

    if (son.indexOf("nav_") === 0)
    {
        st.setString("mh_tab", son.substring(4));
        st.setString("mh_sub", "");
    }
    else if (son.indexOf("sub_") === 0)
    {
        st.setString("mh_sub", son.substring(4));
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

        st.setString("mh_msg", sonuc);
    }
    else
    {
        return;
    }

    arayuzAc(c);
}

function bas(e, ok) { return e === "" ? "§a" + ok : "§c" + e; }

function kayitSilAdlari(c, ad)
{
    var n = 0;
    var st = SS(c);
    var onekler = ["mh_eo_" + lc(ad) + "_", "mh_er_" + lc(ad) + "_", "mh_meta_" + lc(ad), "mh_ani_" + lc(ad)];
    var ks = Java.from(st.keys());

    for (var i = 0; i < ks.length; i++)
    {
        var k = String(ks[i]);

        for (var j = 0; j < onekler.length; j++)
        {
            if (k.indexOf(onekler[j]) === 0 && (j >= 2 ? k === onekler[j] : true)) { st.reset(k); n++; break; }
        }
    }

    return n;
}

function filmSnapshot(c, p)
{
    var st = PS(p);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "" || Number(st.getNumber("mh_tamam")) !== 1) return null;

    var film = filmKareleri(c, ad, oyuncuBul(c, ad), opCap(p));

    return { ad: ad, film: film, kareler: filtreliKareler(film.kareler, metin(st.getString("mh_filtre")) || "hepsi", metin(st.getString("mh_ara"))) };
}

function aksiyon(c, p, id, data)
{
    var st = PS(p);
    var self = String(p.getName());

    function v(k) { return data.has(k) ? String(data.getString(k)) : metin(st.getString("mhd_" + k)); }
    function temizTaslak(a) { for (var i = 0; i < a.length; i++) st.setString("mhd_" + a[i], ""); }

    // ---------- Karakter anı defteri (herkes) ----------
    if (id === "a_agiz")
    {
        st.setNumber("mh_agiz", ((Number(st.getNumber("mh_agiz")) || 1) % 3) + 1);

        return "";
    }

    if (id === "a_ani_ekle")
    {
        var gz = Number(st.getNumber("mh_agiz")) || 1;
        var yil = Number(temiz(v("f_ayil"), 4));
        var e = aniEkle(c, self, isNaN(yil) ? 0 : yil, v("f_abas"), v("f_ayazi"), gz, self);

        if (e === "") temizTaslak(["f_ayil", "f_abas", "f_ayazi"]);

        return bas(e, "Anı deftere işlendi.");
    }

    if (id === "a_ani_sil")
    {
        var sec = ilkKelime(metin(st.getString("mhs_q_mani")));
        var l = anilar(c, self);
        var hedefId = -1;

        for (var i = 0; i < l.length; i++) if (("#" + l[i].id) === sec) hedefId = l[i].id;

        if (hedefId < 0 && l.length > 0) hedefId = l[0].id;
        if (hedefId < 0) return "§cSilinecek anı yok.";

        aniSil(c, self, hedefId);
        st.setString("mhs_q_mani", "");

        return "§aAnı silindi.";
    }

    // ---------- Buradan sonrası operatör ----------
    if (!operatorMu(c, p)) return "§cMakineyi kullanma yetkin yok.";

    if (id === "a_bagla_sec")
    {
        var ad = ilkKelime(metin(st.getString("mhs_q_denek")));

        if (ad === "" || ad === "(boş)") return "§cÖnce listeden bir denek seç.";

        var h = oyuncuBul(c, ad);
        var e2 = bagla(c, p, h, AYAR.bagKurmaMenzil + 2);

        return bas(e2, "Bağlantı kuruldu: " + ad + ". Tarama başladı.");
    }

    if (id === "a_bagla_bak")
    {
        if (bagliMi(p)) return "§cMakineye zaten bir denek bağlı.";

        p.closeUI();
        bilgi(p, "3 saniye içinde makineye bağlayacağın kişiye bak...");
        c.scheduleScript("mhBakSonuc", 60);

        return "KAPAT";
    }

    if (id === "a_kes")
    {
        kes(c, p, "");

        return "§aBağlantı kesildi, denek serbest.";
    }

    if (id === "a_filme")
    {
        st.setString("mh_tab", "film");

        return "";
    }

    // ---------- Film kontrolleri ----------
    if (id.indexOf("a_f_") === 0)
    {
        var idx = Number(st.getNumber("mh_idx")) || 0;

        if (Number(st.getNumber("mh_tamam")) !== 1) return "§cTarama henüz tamamlanmadı.";

        if (id === "a_f_ilk") { st.setNumber("mh_idx", 0); return ""; }
        if (id === "a_f_geri") { st.setNumber("mh_idx", Math.max(0, idx - 1)); return ""; }
        if (id === "a_f_ileri") { st.setNumber("mh_idx", idx + 1); return ""; }
        if (id === "a_f_son") { st.setNumber("mh_idx", 99999); return ""; }

        if (id === "a_f_hiz")
        {
            st.setNumber("mh_hiz", ((Number(st.getNumber("mh_hiz")) || 0) + 1) % HIZLAR.length);

            return "";
        }

        if (id === "a_f_filtre")
        {
            var cur = metin(st.getString("mh_filtre")) || "hepsi";
            var anahtarlar = [];

            for (var q = 0; q < FILTRELER.length; q++) anahtarlar.push(FILTRELER[q][0]);

            if (metin(st.getString("mh_ara")) !== "") anahtarlar.push("ara");

            var fi = anahtarlar.indexOf(cur);

            st.setString("mh_filtre", anahtarlar[(fi + 1) % anahtarlar.length]);
            st.setNumber("mh_idx", 0);

            return "";
        }

        if (id === "a_f_bul")
        {
            var ara = temiz(v("f_ara"), 30);

            st.setString("mh_ara", ara);
            st.setString("mh_filtre", ara === "" ? "hepsi" : "ara");
            st.setNumber("mh_idx", 0);

            if (ara === "") return "§7Arama kaldırıldı.";

            var sa = filmSnapshot(c, p);

            return sa === null ? "" : "§a'" + ara + "' için " + sa.kareler.length + " sonuç bulundu.";
        }

        if (id === "a_f_sinema")
        {
            var sc = filmSnapshot(c, p);

            if (sc === null || sc.kareler.length === 0) return "§cOynatılacak kare yok.";

            st.setNumber("mh_sin", 1);
            st.setNumber("mh_sin_i", Math.max(0, Math.min(idx, sc.kareler.length - 1)));
            st.setNumber("mh_oyna", 0);
            p.closeUI();
            bilgi(p, "Sinema başlıyor... (eğilirsen durur)");
            c.scheduleScript("mhSinema", 20);

            return "KAPAT";
        }

        if (id === "a_f_arsiv")
        {
            var sr = filmSnapshot(c, p);

            if (sr === null) return "§cFilm hazır değil.";

            var aid = arsivEkle(c, p, sr);

            denetimEkle(c, self, sr.ad, "Kimlik dosyası arşivlendi (#" + aid + ")");

            return "§aKimlik dosyası arşive kaydedildi (#" + aid + ").";
        }

        if (id === "a_f_git")
        {
            if (data.has("t_sahne")) st.setNumber("mh_idx", Math.max(0, Number(data.getInt("t_sahne")) - 1));

            return "";
        }

        if (id === "a_f_oynat")
        {
            if (Number(st.getNumber("mh_oyna")) === 1) { st.setNumber("mh_oyna", 0); return "§7Oynatma duraklatıldı."; }

            var snap = filmSnapshot(c, p);

            if (snap === null) return "§cFilm hazır değil.";
            if (idx >= snap.kareler.length - 1) st.setNumber("mh_idx", 0);

            st.setNumber("mh_oyna", 1);
            c.scheduleScript("mhOynat", Math.max(10, Math.round(AYAR.oynatSn * HIZLAR[Number(st.getNumber("mh_hiz")) % HIZLAR.length][1] * 20)));

            return "§aOynatılıyor...";
        }

        if (id === "a_f_ozet")
        {
            var sn = filmSnapshot(c, p);

            if (sn === null) return "§cFilm hazır değil.";

            ozetGonder(c, p, sn);

            return "§aÖzet sohbetine yazıldı.";
        }
    }

    if (id === "a_derin")
    {
        if (bagliMi(p)) return "§cBağlantı sürerken derinlik değiştirilemez.";

        st.setNumber("mh_derin", ((derinSecimi(p) + 1) % AYAR.derinlikler.length) + 1);

        return "§7Derinlik: " + AYAR.derinlikler[derinSecimi(p)][0];
    }

    if (id === "a_yansit")
    {
        st.setNumber("mh_yansit", Number(st.getNumber("mh_yansit")) === 1 ? 0 : 1);

        return "§7Çevreye yansıtma " + (Number(st.getNumber("mh_yansit")) === 1 ? "açıldı." : "kapandı.");
    }

    // ---------- Arşiv ----------
    if (id === "a_ars_yaz" || id === "a_ars_sil")
    {
        var al = arsivListe(c);
        var asec = ilkKelime(metin(st.getString("mhs_q_ars")));
        var aid2 = -1;

        for (var ai = 0; ai < al.length; ai++) if (("#" + al[ai].id) === asec) aid2 = al[ai].id;

        if (aid2 < 0 && al.length > 0) aid2 = al[0].id;
        if (aid2 < 0) return "§cArşivde dosya yok.";

        var dosya = arsivOku(c, aid2);

        if (id === "a_ars_sil")
        {
            arsivSil(c, aid2);
            st.setString("mhs_q_ars", "");
            denetimEkle(c, self, dosya !== null ? dosya.hedef : "-", "Arşiv dosyası silindi");

            return "§aDosya silindi.";
        }

        if (dosya === null) return "§cDosya okunamadı.";

        var satirlar = String(dosya.ozet).split("\n");

        p.send("§8§m-----------§r §6ARŞİV: §d" + dosya.hedef + " §8(" + tarih(dosya.t) + ") §8§m-----------");

        for (var si = 0; si < satirlar.length; si++) p.send(satirlar[si]);

        return "§aDosya sohbetine yazıldı.";
    }

    // ---------- Hafıza müdahalesi ----------
    if (id === "a_mgiz")
    {
        st.setNumber("mh_mgiz", ((Number(st.getNumber("mh_mgiz")) || 1) % 3) + 1);

        return "";
    }

    if (id === "a_m_bast" || id === "a_m_sil" || id === "a_m_ekle")
    {
        var had = metin(st.getString("mh_hedef"));

        if (had === "" || Number(st.getNumber("mh_tamam")) !== 1) return "§cMüdahale için tarama tamamlanmış olmalı.";

        var sev = etkinSeviye(c, had, opCap(p));

        if (id === "a_m_ekle")
        {
            var gzm = Number(st.getNumber("mh_mgiz")) || 1;
            var ym = Number(temiz(v("f_myil"), 4));
            var e3 = aniEkle(c, had, isNaN(ym) ? 0 : ym, v("f_mbas"), v("f_myazi"), Math.min(gzm, sev), self, true);

            if (e3 === "")
            {
                temizTaslak(["f_myil", "f_mbas", "f_myazi"]);
                denetimEkle(c, self, had, "Anı yerleştirildi: " + temiz(v("f_mbas"), 30));
            }

            return bas(e3, "Sahte anı " + had + " deneğinin zihnine yerleştirildi.");
        }

        var lm = anilar(c, had);
        var msec = ilkKelime(metin(st.getString("mhs_q_mud")));
        var hedefAni = null;

        for (var mi = 0; mi < lm.length; mi++) if (("#" + lm[mi].id) === msec) hedefAni = lm[mi];

        if (hedefAni === null && lm.length > 0) hedefAni = lm[0];
        if (hedefAni === null) return "§cSeçili anı yok.";
        if (hedefAni.gizli > sev) return "§cBu anıya erişimin yok (şifreli).";

        if (id === "a_m_bast")
        {
            hedefAni.bast = !hedefAni.bast;
            aniYaz(c, had, lm);
            denetimEkle(c, self, had, (hedefAni.bast ? "Anı bastırıldı: " : "Anı geri getirildi: ") + kisalt(hedefAni.baslik, 30));

            return "§a" + (hedefAni.bast ? "Anı bastırıldı; denek artık hatırlamıyor." : "Anı geri getirildi.");
        }

        if (Number(st.getNumber("mh_onay2")) < simdi())
        {
            st.setNumber("mh_onay2", simdi() + 8000);

            return "§eAnı KALICI olarak silinecek. Onaylamak için 8 sn içinde tekrar bas.";
        }

        st.setNumber("mh_onay2", 0);
        aniSil(c, had, hedefAni.id);
        st.setString("mhs_q_mud", "");
        denetimEkle(c, self, had, "Anı silindi: " + kisalt(hedefAni.baslik, 30));

        return "§aAnı silindi.";
    }

    // ---------- Makine ayarları (sahipler) ----------
    if (id === "a_op_ver" || id === "a_op_al" || id === "a_seviye" || id === "a_sohbet" || id === "a_sil")
    {
        if (!sahipMi(p)) return "§cBu işlem sadece makine sahipleri içindir.";
        if ((id === "a_op_ver" || id === "a_op_al") && !AYAR.operatorYonetimi) return "§cOperatör yönetimi kapalı (AYAR.operatorYonetimi = false). Makineyi sadece sahipler kullanır.";

        if (id === "a_seviye")
        {
            var yeni = (makineSeviyesi(c) % 3) + 1;

            SS(c).setNumber("mh_seviye", yeni);
            denetimEkle(c, self, "-", "Makine seviyesi " + yeni);

            return "§aMakine seviyesi: " + yeni + " (" + GIZLILIK[yeni] + ")";
        }

        if (id === "a_sohbet")
        {
            var kapali = Number(SS(c).getNumber("mh_sohbet_kapali")) === 1;

            SS(c).setNumber("mh_sohbet_kapali", kapali ? 0 : 1);

            return "§aSohbet kaydı " + (kapali ? "açıldı." : "kapatıldı.");
        }

        if (id === "a_sil")
        {
            var sad = temiz(v("f_sil"), 16);

            if (!/^[A-Za-z0-9_]{1,16}$/.test(sad)) return "§cGeçerli bir oyuncu adı yaz.";

            if (Number(st.getNumber("mh_onay")) < simdi() || metin(st.getString("mh_onay_ad")) !== lc(sad))
            {
                st.setNumber("mh_onay", simdi() + 8000);
                st.setString("mh_onay_ad", lc(sad));

                return "§e" + sad + " için TÜM hayat kaydı ve anılar silinecek. Onaylamak için 8 sn içinde tekrar bas.";
            }

            var adet = kayitSilAdlari(c, sad);

            st.setNumber("mh_onay", 0);
            temizTaslak(["f_sil"]);
            denetimEkle(c, self, sad, "Hayat kaydı silindi (" + adet + " kayıt)");

            return "§a" + sad + " kayıtları silindi (" + adet + ").";
        }

        var kisi = temiz(v("f_op"), 16);

        if (!/^[A-Za-z0-9_]{1,16}$/.test(kisi)) return "§cGeçerli bir oyuncu adı yaz.";

        var ops = operatorler(c);
        var j = ops.indexOf(lc(kisi));

        if (id === "a_op_ver")
        {
            if (j >= 0 || SAHIPLER.indexOf(lc(kisi)) >= 0) return "§c" + kisi + " zaten operatör.";

            ops.push(lc(kisi));
            SS(c).setString("mh_op", JSON.stringify(ops));
            temizTaslak(["f_op"]);
            denetimEkle(c, self, kisi, "Operatör yetkisi verildi");
            bilgiAl(c, kisi, "Hafıza Makinesi operatörü oldun!");

            return "§a" + kisi + " artık operatör.";
        }

        if (j < 0) return "§c" + kisi + " operatör değil.";

        ops.splice(j, 1);
        SS(c).setString("mh_op", JSON.stringify(ops));
        temizTaslak(["f_op"]);
        denetimEkle(c, self, kisi, "Operatör yetkisi alındı");

        return "§a" + kisi + " yetkisi alındı.";
    }

    return "§cBilinmeyen işlem: " + id;
}

function bilgiAl(c, ad, m)
{
    var p = oyuncuBul(c, ad);

    if (p !== null) bilgi(p, m);
}

function ozetSatirlari(c, sn)
{
    var ad = sn.ad;
    var m = metaOku(c, ad);
    var say = m.say || {};
    var an = anilar(c, ad);
    var sev = sn.film.seviye;
    var pr = athenaProfil(c, ad);
    var s = [];

    s.push("§7İlk adım: §f" + (m.ilk > 0 ? tarih(m.ilk) : "bilinmiyor") + " §7| Ölüm: §c" + (say.olum || 0) + " §7| Öldürme: §6" + (say.oldurme || 0) + " §7| Sicil: §f" + (say.ceza || 0));

    if (pr !== null) s.push("§7Efsane: §f" + (pr.efsane || "-") + " §7| Sülale: §f" + (pr.sulale || "-"));

    var okunan = 0;

    for (var i = 0; i < an.length; i++)
    {
        if (an[i].gizli <= sev)
        {
            okunan++;

            if (okunan <= 5) s.push("§d• " + (an[i].yil > 0 ? an[i].yil + " yıl önce" : "yakın geçmiş") + ": §f" + kisalt((an[i].bast ? "(bastırılmış) " : "") + an[i].baslik + " - " + an[i].yazi, 100));
        }
    }

    if (an.length - okunan > 0) s.push("§8" + (an.length - okunan) + " anı Zihin Kalkanı tarafından korunuyor.");

    var onemli = [];

    for (var j = 0; j < sn.film.kareler.length; j++) if (["olum", "oldurme", "ceza", "rp"].indexOf(sn.film.kareler[j].k) >= 0) onemli.push(sn.film.kareler[j]);

    for (var k = Math.max(0, onemli.length - 4); k < onemli.length; k++) s.push("§6• " + kisalt(onemli[k].zaman + " §f" + onemli[k].yazi, 110));

    return s;
}

function ozetGonder(c, p, sn)
{
    var l = ozetSatirlari(c, sn);

    p.send("§8§m-----------§r §5HAFIZA DOSYASI: §d" + sn.ad + " §8§m-----------");

    for (var i = 0; i < l.length; i++) p.send(l[i]);
}

// ---- kimlik dosyası arşivi (her dosya ayrı state) ----
function arsivListe(c)
{
    var l = jparse(SS(c).getString("mh_arsiv"), []);

    l.sort(function (a, b) { return b.id - a.id; });

    return l;
}

function arsivOku(c, id) { return jparse(SS(c).getString("mh_ars_" + id), null); }

function arsivEkle(c, op, sn)
{
    var st = SS(c);
    var l = jparse(st.getString("mh_arsiv"), []);
    var id = Number(st.getNumber("mh_ars_seq")) + 1;

    st.setNumber("mh_ars_seq", id);

    var ozet = ozetSatirlari(c, sn).join("\n");

    st.setString("mh_ars_" + id, JSON.stringify({ id: id, t: simdi(), op: String(op.getName()), hedef: sn.ad, sev: sn.film.seviye, ozet: ozet.substring(0, 1400) }));
    l.push({ id: id, hedef: sn.ad, t: simdi() });

    while (l.length > AYAR.arsivMax)
    {
        var eski = l.shift();

        st.reset("mh_ars_" + eski.id);
    }

    st.setString("mh_arsiv", JSON.stringify(l));

    return id;
}

function arsivSil(c, id)
{
    var st = SS(c);
    var l = jparse(st.getString("mh_arsiv"), []);
    var y = [];

    for (var i = 0; i < l.length; i++) if (l[i].id !== id) y.push(l[i]);

    st.reset("mh_ars_" + id);
    st.setString("mh_arsiv", JSON.stringify(y));
}

// ---- Sinematik mod: sahneler ekranda başlık olarak oynar ----
var KATKOD = { dogum: "§6", ani: "§d", olum: "§c", oldurme: "§6", ceza: "§c", rp: "§b", gorev: "§a", giris: "§9", cikis: "§9", sohbet: "§f", mekan: "§3", sifreli: "§8" };

function mhSinema(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var st = PS(p);

        if (Number(st.getNumber("mh_sin")) !== 1) return;

        var sn = filmSnapshot(c, p);
        var i = Number(st.getNumber("mh_sin_i"));
        var dur = p.isSneaking();

        if (sn === null || i >= sn.kareler.length || dur)
        {
            st.setNumber("mh_sin", 0);
            st.setNumber("mh_idx", Math.max(0, Math.min(i, sn !== null ? sn.kareler.length - 1 : 0)));
            st.setString("mh_msg", dur ? "§7Sinema durduruldu." : "§7Sinema bitti.");
            arayuzAc(c);

            return;
        }

        var s = sn.kareler[i];
        var kk = KAT[s.k] || KAT.rp;
        var kod = KATKOD[s.k] || "§f";
        var satir = kod + kk.ad + " §8| §7" + (s.zaman !== "" ? s.zaman : "");
        var yazi2 = kisalt(s.baslik !== s.yazi ? s.baslik + ": " + s.yazi : s.yazi, 110);

        try { p.sendTitle(kod + "§l" + kk.ad); p.sendSubtitle("§f" + kisalt(yazi2, 70)); p.sendActionBar("§8(" + (i + 1) + "/" + sn.kareler.length + ") §7eğilirsen durur"); } catch (e1) {}

        try { c.getWorld().playSound("minecraft:block.note.harp", p.getPosition().x, p.getPosition().y, p.getPosition().z, 0.5, 0.6 + (i % 5) * 0.12); } catch (e2) {}

        if (Number(st.getNumber("mh_yansit")) === 1)
        {
            var ps = oyuncular(c);

            for (var q = 0; q < ps.length; q++)
            {
                if (lc(ps[q].getName()) === lc(p.getName())) continue;
                if (Number(ps[q].getDimension()) !== Number(p.getDimension()) || mesafe(p, ps[q]) > 12) continue;

                try { ps[q].send("§5[Hafıza Ekranı] " + satir + " §f" + kisalt(yazi2, 100)); } catch (e3) {}
            }
        }

        st.setNumber("mh_sin_i", i + 1);
        c.scheduleScript("mhSinema", Math.max(20, Math.round(AYAR.sinemaSn * 20)));
    }
    catch (err) { hataGoster(c, "sinema", err); }
}

function mhSinemaDur(c)
{
    try
    {
        var p = c.getSubject();

        if (p !== null && p !== undefined) PS(p).setNumber("mh_sin", 0);
    }
    catch (err) {}
}

// Otomatik oynatma
function mhOynat(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var st = PS(p);

        if (Number(st.getNumber("mh_oyna")) !== 1) return;

        var sn = filmSnapshot(c, p);

        if (sn === null) { st.setNumber("mh_oyna", 0); return; }

        var idx = (Number(st.getNumber("mh_idx")) || 0) + 1;

        if (idx >= sn.kareler.length - 1)
        {
            st.setNumber("mh_idx", Math.max(0, sn.kareler.length - 1));
            st.setNumber("mh_oyna", 0);
            st.setString("mh_msg", "§7Film sona erdi.");
            arayuzAc(c);

            return;
        }

        st.setNumber("mh_idx", idx);
        arayuzAc(c);
        c.scheduleScript("mhOynat", Math.max(10, Math.round(AYAR.oynatSn * HIZLAR[Number(st.getNumber("mh_hiz")) % HIZLAR.length][1] * 20)));
    }
    catch (err) { hataGoster(c, "oynat", err); }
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

        if (!operatorMu(c, p))
        {
            bilgi(p, "Hafıza Makinesi'ni sadece " + SAHIPLER.join(", ") + " kullanabilir.");

            return;
        }

        PS(p).setString("mh_mod", "m");
        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "main", err); }
}

function mhAni(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!AYAR.anilarHerkes && !operatorMu(c, p)) { bilgi(p, "Anı defteri şu an kapalı."); return; }

        PS(p).setString("mh_mod", "a");
        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "ani", err); }
}