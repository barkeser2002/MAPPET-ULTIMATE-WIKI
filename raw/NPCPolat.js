var SAHIPLER = ["oyuncuadi"]; // Script sahipleri (küçük harfle). Yönetim butonları sadece bu kişilerde görünür
var NPC_ID = "npcpolat";          // Mappet NPC panelindeki NPC ID
var MAX_BOT = 100;                // Tek seferde max bot sayısı
var VARSAYILAN_HASAR = 10;        // NPC'nin hasarı okunamazsa kullanılacak hasar (2 = 1 kalp)

var SIRA_BOT = 4;                 // Bir sırada kaç bot olsun (4'lü sıralar)
var SPAWN_ONU = 3;                // Doğarken ilk sıra senden kaç blok ilerde olsun
var TICK_ARALIK = 2;              // Döngü hızı (tick). 20 tick = 1 sn. Küçük = gecikme az
var YURUME_HIZ = 1.6;             // Yol bulma hızı çarpanı (1.0 normal)
var ARKA_MESAFE = 1.8;            // İlk sıranın arkanda duracağı mesafe (blok). Küçük = daha yakın
var ARALIK = 1.1;                 // Botlar arası boşluk (blok). 1.0'ın altına düşürme, üst üste biner
var BOT_DURMA = 0.5;              // Yerine bu kadar yaklaşan bot durur
var SEP_MESAFE = 0.9;             // Bundan yakın botlar birbirini iter
var SEP_KUVVET = 0.1;             // İtme gücü (büyütürsen daha sert ayrılırlar)
var VURUS_MESAFE = 3.0;           // Saldırıda bu mesafeye gelince vur
var VURUS_ARALIK = 5;             // Her kaç döngüde bir vuruş (5 x 2 tick = 0.5 sn)
var HEDEF_SURE = 150;             // Vuran/vurulan hedef en fazla kaç döngü kovalanır (150 x 2 tick = 15 sn)
var UZAK_ADIM = 14;               // Hedef bundan uzaksa bot kısa adımlarla (14 blok) ilerler (yol bulma uzakta çalışmaz)
var ASKER_MESAFE = 30;            // asker! cevaplarını bu mesafedeki (blok) tüm oyuncular görür
var ISINLAN_MESAFE = 0;           // 0 = ASLA ışınlanma. Örn. 60 yaparsan 60 bloktan uzak bot yanına ışınlanır

var KEY_BOTS = "polat_botlar";    // Oyuncu state: bot UUID listesi
var KEY_MODE = "polat_mod";       // Oyuncu state: takip / saldir / koruma / dur
var KEY_LOOP = "polat_loop";      // Oyuncu state: döngü kimliği
var KEY_HEDEF = "polat_hedef";    // Oyuncu state: hedef UUID
var KEY_LASTHP = "polat_lasthp";  // Oyuncu state: son bilinen can
var KEY_BEYAZ = "polat_beyaz";    // Oyuncu state: saldırılmayacak isimler (küçük harf, ; ile ayrılmış)
var KEY_HEDEFAD = "polat_hedefad"; // Oyuncu state: saldırılan oyuncunun adı (UUID bulunamazsa yedek)
var KEY_KUVVET = "polat_kuvvet";  // Oyuncu state: botların vuruş hasarı (2 = 1 kalp)
var KEY_HIZ = "polat_hiz";        // Oyuncu state: botların yürüme hızı
var KEY_MORPH = "polat_morph";    // Oyuncu state: yeni botlara uygulanacak morph (SNBT)
var KEY_SKIN = "polat_skin";      // Oyuncu state: yeni botlara uygulanacak skin (URL / texture yolu)
var KEY_ESYA = "polat_esya";      // Oyuncu state: botların eline verilecek eşya (SNBT metni)
var KEY_KASK = "polat_kask";      // Oyuncu state: bot kaskı (SNBT)
var KEY_GOGUS = "polat_gogus";    // Oyuncu state: bot göğüslüğü (SNBT)
var KEY_BACAK = "polat_bacak";    // Oyuncu state: bot pantolonu (SNBT)
var KEY_BOT = "polat_botayak";    // Oyuncu state: bot botları/ayakkabısı (SNBT)
var MAX_KUVVET = 200;             // Girilebilecek en yüksek kuvvet
var MIN_HIZ = 0.5;                // Girilebilecek en düşük / en yüksek hız
var MAX_HIZ = 4;
var HIZ_ORAN = 1;                 // (otomatik) botTick her döngüde ayarlar
var KUVVET_DEGER = 0;             // (otomatik) 0 = NPC'nin kendi hasarı
var KEY_TAMYETKI = "npc_tamyetki"; // SUNUCU state: TAM YETKİLİ isimler (küçük harf, ; ile ayrılmış)
var KEY_YETKI = "npc_yetkili";   // SUNUCU state: scripti kullanabilen isimler (küçük harf, ; ile ayrılmış)

var HATA_YETKI = "§c[HATA] Bu scripti kullanma yetkin yok! Sadece script sahibi ve onun yetki verdiği kişiler kullanabilir.";

// Chat'te tanınan komutlar (sonuna ! konur)
var KOMUTLAR = ["botspawn", "takip", "takib", "dur", "koruma", "saldir", "saldır", "imha", "morphuygula", "asker", "rahat", "yardim", "yardım"];

// ---------------------------------------------------
//  YETKİ SİSTEMİ
// ---------------------------------------------------
function sahipIsmiMi(isim)
{
    return SAHIPLER.indexOf(String(isim).toLowerCase()) >= 0;
}

function sahipMi(player)
{
    return sahipIsmiMi(player.getName());
}

function yetkiListe(c)
{
    var raw = String(c.getServer().getStates().getString(KEY_YETKI));
    var out = [];

    if (raw.length > 0)
    {
        var p = raw.split(";");

        for (var i = 0; i < p.length; i++)
        {
            if (p[i].length > 0) out.push(p[i]);
        }
    }

    return out;
}

function yetkiKaydet(c, liste)
{
    c.getServer().getStates().setString(KEY_YETKI, liste.join(";"));
}

function yetkiMetni(c)
{
    var l = yetkiListe(c);

    return l.length === 0 ? "(Henüz kimse eklenmedi)" : l.join(", ");
}

// ---- TAM YETKİ (v18): sahip tarafından verilir ----
function tamYetkiListe(c)
{
    var raw = String(c.getServer().getStates().getString(KEY_TAMYETKI));
    var out = [];

    if (raw.length > 0 && raw !== "null" && raw !== "undefined")
    {
        var p = raw.split(";");

        for (var i = 0; i < p.length; i++)
        {
            if (p[i].length > 0) out.push(p[i]);
        }
    }

    return out;
}

function tamYetkiKaydet(c, liste)
{
    c.getServer().getStates().setString(KEY_TAMYETKI, liste.join(";"));
}

function tamYetkiMetni(c)
{
    var l = tamYetkiListe(c);

    return l.length === 0 ? "(Henüz kimseye tam yetki verilmedi)" : l.join(", ");
}

function tamYetkiliMi(c, player)
{
    return tamYetkiListe(c).indexOf(String(player.getName()).toLowerCase()) >= 0;
}

// Yönetim ekranını (NPC Yönetim Ekleme) kullanabilir mi? = (sahip ya da tam yetkili) VE şifreyi girmiş
function yonetimYetkisi(c, player)
{
    return (sahipMi(player) || tamYetkiliMi(c, player)) && sifreOnayli(c, player);
}

// Sahip ya da yetki verilen kişi mi? (şifre HENÜZ kontrol edilmez)
function yetkiTemel(c, player)
{
    if (sahipMi(player)) return true;
    if (tamYetkiliMi(c, player)) return true;

    var ad = String(player.getName()).toLowerCase();
    var l = yetkiListe(c);

    for (var i = 0; i < l.length; i++)
    {
        if (l[i] === ad) return true;
    }

    return false;
}

// Scripti kullanabilir mi? = (sahip ya da yetkili) VE şifreyi bir kez girmiş
// (script boyunca yetki kontrolleri bunu kullanır, bu yüzden şifresiz hiçbir şey çalışmaz)
function yetkiVar(c, player)
{
    return yetkiTemel(c, player) && sifreOnayli(c, player);
}

// Yetkisizse hata mesajı gönderir ve false döndürür
function yetkiKontrol(c)
{
    var player = c.getSubject();

    if (yetkiVar(c, player)) return true;

    if (yetkiTemel(c, player))
    {
        player.send("§c[HATA] Önce şifreyi girmen gerekiyor. §7Scripti menüden aç ve şifreyi yaz.");
    }
    else
    {
        player.send(HATA_YETKI);
    }

    try { player.closeUI(); } catch (err) {}

    return false;
}

// =====================================================================
//  SIFRE KORUMASI (v17)
//
//  Sifre bu dosyada DUZ YAZI olarak YOKTUR. Sadece tuzlanmis ve binlerce kez
//  tekrar karistirilmis SHA-256 ozeti (hash) saklanir; bu ozetten sifreye geri
//  donulemez, dosyayi okuyan sifreyi goremez.
//  Dogru sifre bir kez girilince oyuncu UUID'siyle SUNUCUYA kaydedilir ve bir
//  daha sorulmaz. Sifreyi ileride degistirirsen herkesin onayi otomatik sifirlanir.
//  Yanlis denemeler sinirlidir: SIFRE_MAKS_DENEME kez yanlis girenler
//  SIFRE_KILIT_MS sure kilitlenir.
// =====================================================================

var SIFRE_TUZ = "BURAYA_KENDI_TUZUNU_YAZ";
var SIFRE_TUR = 5000;
var SIFRE_HASH = "BURAYA_KENDI_SIFRE_OZETINI_YAZ";
var SIFRE_MAKS_DENEME = 10;        // Bu kadar yanlis denemeden sonra kilitlenir
var SIFRE_KILIT_MS = 300000;      // Kilit suresi (milisaniye): 300000 = 5 dakika

function sagaDondur(x, n)
{
    return (x >>> n) | (x << (32 - n));
}

// Saf JS SHA-256 (hex ozet dondurur)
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

    // UTF-8 bayt dizisi
    var bayt = [];

    for (var i = 0; i < metin.length; i++)
    {
        var k = metin.charCodeAt(i);

        if (k < 0x80)
        {
            bayt.push(k);
        }
        else if (k < 0x800)
        {
            bayt.push(0xc0 | (k >> 6), 0x80 | (k & 63));
        }
        else
        {
            bayt.push(0xe0 | (k >> 12), 0x80 | ((k >> 6) & 63), 0x80 | (k & 63));
        }
    }

    var bitUzunluk = bayt.length * 8;

    bayt.push(0x80);

    while (bayt.length % 64 !== 56)
    {
        bayt.push(0);
    }

    bayt.push(0, 0, 0, 0, (bitUzunluk >>> 24) & 255, (bitUzunluk >>> 16) & 255, (bitUzunluk >>> 8) & 255, bitUzunluk & 255);

    for (var blok = 0; blok < bayt.length; blok += 64)
    {
        var w = [];
        var t;

        for (t = 0; t < 16; t++)
        {
            w[t] = (bayt[blok + 4 * t] << 24) | (bayt[blok + 4 * t + 1] << 16) | (bayt[blok + 4 * t + 2] << 8) | bayt[blok + 4 * t + 3];
        }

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

            vh = vg;
            vg = vf;
            vf = ve;
            ve = (vd + t1) | 0;
            vd = vc;
            vc = vb;
            vb = va;
            va = (t1 + t2) | 0;
        }

        H[0] = (H[0] + va) | 0;
        H[1] = (H[1] + vb) | 0;
        H[2] = (H[2] + vc) | 0;
        H[3] = (H[3] + vd) | 0;
        H[4] = (H[4] + ve) | 0;
        H[5] = (H[5] + vf) | 0;
        H[6] = (H[6] + vg) | 0;
        H[7] = (H[7] + vh) | 0;
    }

    var hex = "";

    for (var j = 0; j < 8; j++)
    {
        hex += ("00000000" + (H[j] >>> 0).toString(16)).slice(-8);
    }

    return hex;
}

// Sifreyi tuzlar ve SIFRE_TUR kez tekrar karistirir (tahmin etmeyi yavaslatir)
function sifreOzeti(girilen)
{
    var h = sha256Hex(SIFRE_TUZ + String(girilen));

    for (var i = 0; i < SIFRE_TUR; i++)
    {
        h = sha256Hex(h + SIFRE_TUZ);
    }

    return h;
}

function sifreDogruMu(girilen)
{
    return sifreOzeti(String(girilen).trim()) === SIFRE_HASH;
}

// Onay kaydi: sunucu state'inde oyuncunun UUID'sine bagli bir "onay jetonu".
// Jeton sifre ozetine de bagli oldugu icin sifre degisirse eski onaylar gecersiz olur.
function sifreAnahtar(player)
{
    return "bot_onay_" + player.getUniqueId();
}

function sifreJeton(player)
{
    return sha256Hex(SIFRE_HASH + "|" + player.getUniqueId());
}

function sifreOnayli(c, player)
{
    var st = c.getServer().getStates();
    var k = sifreAnahtar(player);

    if (!st.has(k)) return false;

    return String(st.getString(k)) === sifreJeton(player);
}

function sifreOnayVer(c, player)
{
    c.getServer().getStates().setString(sifreAnahtar(player), sifreJeton(player));
}

// Kilit bitene kadar kalan saniye (0 = kilitli degil)
function sifreKilitKalan(c, player)
{
    var st = c.getServer().getStates();
    var t = Number(st.getNumber("bot_kilit_" + player.getUniqueId()));
    var simdi = new Date().getTime();

    return (t > simdi) ? Math.ceil((t - simdi) / 1000) : 0;
}

// Yanlis denemeyi sayar; kalan hakki dondurur (0 = kilitlendi)
function sifreYanlis(c, player)
{
    var st = c.getServer().getStates();
    var id = String(player.getUniqueId());
    var n = Number(st.getNumber("bot_deneme_" + id)) + 1;

    if (n >= SIFRE_MAKS_DENEME)
    {
        st.setNumber("bot_kilit_" + id, new Date().getTime() + SIFRE_KILIT_MS);
        st.setNumber("bot_deneme_" + id, 0);

        return 0;
    }

    st.setNumber("bot_deneme_" + id, n);

    return SIFRE_MAKS_DENEME - n;
}

function sifreDenemeSifirla(c, player)
{
    c.getServer().getStates().setNumber("bot_deneme_" + String(player.getUniqueId()), 0);
}

function sifreEkraniAc(c)
{
    var player = c.getSubject();
    var ui = mappet.createUI(c, "sifreHandler").background();

    var baslik = ui.label("Sifre Girin");
    baslik.rxy(0.5, 0.5).ry(0.5, -45).wh(240, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var ipucu = ui.label("Bu sifreyi sadece bir kez girmen yeterli.");
    ipucu.rxy(0.5, 0.5).ry(0.5, -27).wh(260, 12).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ipucu.color(0xaaaaaa);

    var kutu = ui.textbox("", 64).id("sifre_kutu");
    kutu.rxy(0.5, 0.5).ry(0.5, -8).wh(200, 20).anchor(0.5, 0.5);
    kutu.tooltip("Sifre", 0);
    kutu.updateDelay(100);

    var hata = ui.label("").id("sifre_hata");
    hata.rxy(0.5, 0.5).ry(0.5, 16).wh(260, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var giris = ui.button("Giris").id("sifre_giris");
    giris.rxy(0.5, 0.5).ry(0.5, 38).wh(100, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}

function sifreHandler(c)
{
    var player = c.getSubject();

    // Sifre ekranini sadece scripti kullanma yetkisi olanlar kullanabilir
    if (!yetkiTemel(c, player))
    {
        player.send(HATA_YETKI);

        try { player.closeUI(); } catch (err) {}

        return;
    }

    var uiContext = player.getUIContext();

    if (uiContext.getLast() !== "sifre_giris") return;

    var kalan = sifreKilitKalan(c, player);

    if (kalan > 0)
    {
        uiContext.get("sifre_hata").label("\u00a7c\u00c7ok fazla yanl\u0131\u015f deneme! " + kalan + " sn bekle.");

        return;
    }

    var girilen = String(uiContext.getData().getString("sifre_kutu"));

    if (sifreDogruMu(girilen))
    {
        sifreDenemeSifirla(c, player);
        sifreOnayVer(c, player);
        player.send("\u00a7a\u015eifre do\u011fru! Art\u0131k bir daha \u015fifre sorulmayacak.");

        main(c);

        return;
    }

    var hak = sifreYanlis(c, player);

    if (hak > 0)
    {
        uiContext.get("sifre_hata").label("\u00a7cYanl\u0131\u015f \u015fifre! Kalan hak: " + hak);
    }
    else
    {
        uiContext.get("sifre_hata").label("\u00a7cKilitlendin! " + Math.ceil(SIFRE_KILIT_MS / 60000) + " dakika sonra tekrar dene.");
    }
}


// ---------------------------------------------------
//  YARDIMCI FONKSİYONLAR
// ---------------------------------------------------

// Yaşayan botları döndürür, ölmüş olanları listeden temizler
function getBots(c)
{
    var player = c.getSubject();
    var server = c.getServer();
    var states = player.getStates();
    var raw = String(states.getString(KEY_BOTS));
    var bots = [];
    var alive = [];

    if (raw.length > 0)
    {
        var parts = raw.split(";");

        for (var i = 0; i < parts.length; i++)
        {
            var uuid = String(parts[i]);

            if (uuid.length > 0 && server.entityExists(uuid))
            {
                var e = server.getEntity(uuid);

                if (e !== null && e !== undefined)
                {
                    bots.push(e);
                    alive.push(uuid);
                }
            }
        }
    }

    states.setString(KEY_BOTS, alive.join(";"));

    return bots;
}

function isBot(uuid, bots)
{
    for (var i = 0; i < bots.length; i++)
    {
        if (String(bots[i].getUniqueId()) === String(uuid)) return true;
    }

    return false;
}

// İsimle oyuncu bulur: tam eşleşme, büyük/küçük harf fark etmez, olmazsa baş harflerle
function oyuncuBul(c, isim)
{
    var server = c.getServer();
    var p = null;

    try { p = server.getPlayer(isim); } catch (err) {}

    if (p !== null && p !== undefined) return p;

    var kucuk = String(isim).toLowerCase();

    try
    {
        var liste = server.getAllPlayers();
        var kismi = null;

        for each (var o in liste)
        {
            var ad = String(o.getName()).toLowerCase();

            if (ad === kucuk) return o;
            if (kismi === null && ad.indexOf(kucuk) === 0) kismi = o;
        }

        return kismi;
    }
    catch (err) {}

    return null;
}

function mesafe(a, b)
{
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    var dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// i. botun sıra yeri: derin = ilk sıradan ne kadar geride, lat = yana kayma
// SIRA_BOT'lu (4'lü) askeri dizilim; son satır da ortalanır
function dizilim(i, n)
{
    var satir = Math.floor(i / SIRA_BOT);
    var sutun = i % SIRA_BOT;
    var satirdaki = Math.min(SIRA_BOT, n - satir * SIRA_BOT);

    return {
        satir: satir,
        lat: (sutun - (satirdaki - 1) / 2) * ARALIK
    };
}

// Botu verilen noktaya YÜRÜTÜR (Minecraft'ın yol bulma sistemiyle, ışınlama yok)
function yuruNokta(bot, x, y, z, hiz)
{
    hiz = hiz * HIZ_ORAN; // "Botu Düzenle > Hız" ayarı

    // Çok uzak hedeflerde yol bulma çalışmaz: kısa adımlarla ilerle
    try
    {
        var bp = bot.getPosition();
        var ux = x - bp.x;
        var uz = z - bp.z;
        var ud = Math.sqrt(ux * ux + uz * uz);

        if (ud > UZAK_ADIM)
        {
            var k = UZAK_ADIM / ud;

            x = bp.x + ux * k;
            z = bp.z + uz * k;
            y = bp.y + (y - bp.y) * k;
        }
    }
    catch (err) {}

    try
    {
        var mc = bot.getMinecraftEntity();

        // getNavigator().tryMoveToXYZ(x, y, z, speed)
        mc.func_70661_as().func_75492_a(x, y, z, hiz);
    }
    catch (err)
    {
        // Yedek: doğrudan hız vererek ilerlet
        var p = bot.getPosition();
        var dx = x - p.x;
        var dz = z - p.z;
        var d = Math.sqrt(dx * dx + dz * dz);

        if (d > 0.5)
        {
            var m = bot.getMotion();

            bot.setMotion(dx / d * 0.25 * hiz, m.y, dz / d * 0.25 * hiz);
        }
    }
}

function yolu_temizle(bot)
{
    try
    {
        bot.getMinecraftEntity().func_70661_as().func_75499_g(); // getNavigator().clearPath()
    }
    catch (err) {}
}

// Botu yatayda hafifçe iter
function it(bot, fx, fz)
{
    try
    {
        var m = bot.getMotion();

        bot.setMotion(m.x + fx, m.y, m.z + fz);
    }
    catch (err)
    {
        try { bot.getMinecraftEntity().func_70024_g(fx, 0, fz); } catch (err2) {} // addVelocity
    }
}

// Birbirine SEP_MESAFE'den fazla yaklaşan botları birbirinden uzaklaştırır
// (1 blokluk hücre ızgarasıyla hızlı: 100 bot için bile hafif)
function ayir(bots, pozlar)
{
    var hucre = {};
    var i;

    for (i = 0; i < bots.length; i++)
    {
        var key = Math.floor(pozlar[i].x) + "," + Math.floor(pozlar[i].z);

        if (hucre[key] === undefined) hucre[key] = [];

        hucre[key].push(i);
    }

    for (i = 0; i < bots.length; i++)
    {
        var p = pozlar[i];
        var cx = Math.floor(p.x);
        var cz = Math.floor(p.z);
        var fx = 0;
        var fz = 0;

        for (var gx = -1; gx <= 1; gx++)
        {
            for (var gz = -1; gz <= 1; gz++)
            {
                var liste = hucre[(cx + gx) + "," + (cz + gz)];

                if (liste === undefined) continue;

                for (var l = 0; l < liste.length; l++)
                {
                    var j = liste[l];

                    if (j === i) continue;

                    var q = pozlar[j];

                    // Farklı yükseklikteki botlar birbirini itmesin
                    if (Math.abs(p.y - q.y) > 1.5) continue;

                    var dx = p.x - q.x;
                    var dz = p.z - q.z;
                    var d = Math.sqrt(dx * dx + dz * dz);

                    if (d >= SEP_MESAFE) continue;

                    // Tam üst üste duranları farklı yöne it
                    if (d < 0.01)
                    {
                        dx = (i % 2 === 0 ? 1 : -1) * 0.1;
                        dz = ((i % 3) - 1) * 0.1 + 0.05;
                        d = Math.sqrt(dx * dx + dz * dz);
                    }

                    var w = (SEP_MESAFE - d) / SEP_MESAFE;

                    fx += dx / d * w;
                    fz += dz / d * w;
                }
            }
        }

        if (fx !== 0 || fz !== 0)
        {
            it(bots[i], fx * SEP_KUVVET, fz * SEP_KUVVET);
        }
    }
}

// Gerçek hasar: ÖNCELİK artık garantili Mappet hasarında (damageAs).
// Eskiden önce NPC'nin kendi saldırısı (attackEntityAsMob) deneniyordu;
// bu fonksiyon NPC'nin "Attack Damage" özelliği ayarlanmamışsa hata
// VERMEDEN 0 hasarla "başarılı" dönebiliyordu, bu yüzden botlar hedefe
// yaklaşıp vuruyormuş gibi görünse de can hiç düşmüyordu. Artık direkt
// bilinen bir hasar miktarı (Kuvvet ayarı ya da VARSAYILAN_HASAR) uygulanıyor.
function vur(bot, hedef)
{
    var hasar = (KUVVET_DEGER > 0) ? KUVVET_DEGER : VARSAYILAN_HASAR;

    // 1) Garantili hasar: Mappet'in damageAs fonksiyonu
    try
    {
        var oncekiCan = hedef.getHp();

        hedef.damageAs(bot, hasar);

        // damageAs sessizce işe yaramadıysa (can hiç değişmediyse) alttaki
        // yedeklere düş; değiştiyse başarılı say ve çık
        if (hedef.getHp() < oncekiCan || hedef.getHp() <= 0) return;
    }
    catch (err) {}

    // 2) Yedek: NPC'nin kendi saldırısı (attackEntityAsMob) - bazı
    // sürümlerde damageAs çalışmazsa bu devreye girer
    try
    {
        if (bot.getMinecraftEntity().func_70652_k(hedef.getMinecraftEntity())) return;
    }
    catch (err) {}

    // 3) Son çare: canı doğrudan düşür
    try
    {
        hedef.setHp(Math.max(0, hedef.getHp() - hasar));
    }
    catch (err) {}
}

// ---------------------------------------------------
//  SALDIRMAYACAKLAR LİSTESİ
// ---------------------------------------------------
function beyazListe(player)
{
    var raw = String(player.getStates().getString(KEY_BEYAZ));
    var out = [];

    if (raw.length > 0)
    {
        var p = raw.split(";");

        for (var i = 0; i < p.length; i++)
        {
            if (p[i].length > 0) out.push(p[i]);
        }
    }

    return out;
}

function beyazKaydet(player, liste)
{
    player.getStates().setString(KEY_BEYAZ, liste.join(";"));
}

function listeMetni(player)
{
    var l = beyazListe(player);

    return l.length === 0 ? "(Liste boş)" : l.join(", ");
}

// Bu varlığa saldırılmamalı mı?
function korunuyor(player, e)
{
    var n = "";

    try { n = String(e.getName()).toLowerCase(); } catch (err) { return false; }

    var l = beyazListe(player);

    for (var i = 0; i < l.length; i++)
    {
        if (l[i] === n) return true;
    }

    return false;
}

// ---------------------------------------------------
//  MOD / HEDEF
// ---------------------------------------------------

// Modu ayarlar ve döngüyü yeniden başlatır (eski döngü kendini bitirir)
function modBaslat(c, mod, hedefUuid)
{
    var player = c.getSubject();
    var states = player.getStates();
    var pos = player.getPosition();
    var look = player.getLook();
    var ll = Math.sqrt(look.x * look.x + look.z * look.z);

    states.add(KEY_LOOP, 1);
    states.setString(KEY_MODE, mod);
    states.setString(KEY_HEDEF, hedefUuid || "");
    states.setNumber(KEY_LASTHP, player.getHp());

    if (mod === "dur") return;

    c.setValue("loop", states.getNumber(KEY_LOOP));
    c.setValue("hpmap", "{}");
    c.setValue("hsayac", 0);
    c.setValue("n", 0);
    c.setValue("px", pos.x);
    c.setValue("pz", pos.z);
    c.setValue("hx", ll > 0.01 ? look.x / ll : 0);
    c.setValue("hz", ll > 0.01 ? look.z / ll : 1);
    c.scheduleScript("botTick", 1);
}

function resolveHedef(c, uuid)
{
    uuid = String(uuid || "");

    if (uuid.length === 0) return null;

    var server = c.getServer();

    if (!server.entityExists(uuid)) return null;

    var e = server.getEntity(uuid);

    if (e === null || e === undefined) return null;
    if (e.getHp() <= 0) return null;

    return e;
}

// Sana vuran kişiyi tahmin eder: yakındaki en yakın oyuncu (yoksa en yakın canlı)
function enYakinSaldirgan(c, player, pos, bots)
{
    var liste = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 10);
    var oyuncu = null;
    var od = 9999;
    var diger = null;
    var dd = 9999;

    for each (var e in liste)
    {
        if (e.isSame(player)) continue;
        if (!e.isLivingBase()) continue;
        if (isBot(e.getUniqueId(), bots)) continue;
        if (korunuyor(player, e)) continue;

        var m = mesafe(e.getPosition(), pos);

        if (e.isPlayer())
        {
            if (m < od)
            {
                od = m;
                oyuncu = e;
            }
        }
        else if (m < 6 && m < dd)
        {
            dd = m;
            diger = e;
        }
    }

    return oyuncu !== null ? oyuncu : diger;
}

// Oyuncu şu an kol sallıyor mu? (yeni vuruş: isSwingInProgress + swingProgressInt)
function kolSallaniyor(player)
{
    try
    {
        var mc = player.getMinecraftEntity();

        return mc.field_82175_bq === true && mc.field_110158_av <= 2;
    }
    catch (err)
    {
        return false;
    }
}

// SENİN vurduğun kişiyi bulur: bakış yönündeki, canı az önce düşen ya da kol salladığın kişi
function benimVurdugum(c, player, pos, bots)
{
    var eski = {};

    try { eski = JSON.parse(String(c.getValue("hpmap") || "{}")); } catch (err) { eski = {}; }

    var yeni = {};
    var bulunan = null;
    var enIyi = 0.8; // bakış yönüne yakınlık (cos) - yaklaşık 37 derece
    var sallaniyor = kolSallaniyor(player);
    var look = player.getLook();
    var ll = Math.sqrt(look.x * look.x + look.y * look.y + look.z * look.z);

    if (ll < 0.01) ll = 1;

    var liste = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 8);

    for each (var e in liste)
    {
        if (e.isSame(player)) continue;
        if (!e.isLivingBase()) continue;
        if (isBot(e.getUniqueId(), bots)) continue;

        var id = String(e.getUniqueId());
        var h = e.getHp();

        yeni[id] = h;

        if (korunuyor(player, e)) continue;

        var vurdu = (eski[id] !== undefined && h < eski[id]);

        if (vurdu || sallaniyor)
        {
            var p = e.getPosition();
            var dx = p.x - pos.x;
            var dy = (p.y + 0.9) - (pos.y + 1.62);
            var dz = p.z - pos.z;
            var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (d > 0.01 && d < 7)
            {
                var cos = (dx * look.x + dy * look.y + dz * look.z) / (d * ll);

                // Canı düştüyse geniş açı, sadece kol salladıysan dar açı ve yakın mesafe
                if (cos > enIyi && (vurdu || (cos > 0.95 && d < 5)))
                {
                    enIyi = cos;
                    bulunan = e;
                }
            }
        }
    }

    c.setValue("hpmap", JSON.stringify(yeni));

    return bulunan;
}

// ---------------------------------------------------
//  KOMUTLAR (hem GUI hem CHAT bunları kullanır)
// ---------------------------------------------------

// komut: takip / dur / koruma / koruma_kapat / saldir (arg = oyuncu ismi) / asker / rahat
function komutCalistir(c, komut, arg)
{
    var player = c.getSubject();

    // Koruma kapatma bot kontrolü istemez
    if (komut === "koruma_kapat")
    {
        modBaslat(c, "takip", "");
        player.send("§eKoruma modu kapatıldı, botlar arkandan seni takip ediyor.");

        return;
    }

    var bots = getBots(c);

    if (bots.length === 0)
    {
        player.send("§cHiç botun yok! Önce 'botspawn!' ile bot üret.");

        return;
    }

    if (komut === "takip")
    {
        modBaslat(c, "takip", "");
        player.send("§a" + bots.length + " bot arkanda seni takip ediyor. Sana vuranlara saldıracak.");
    }
    else if (komut === "dur")
    {
        modBaslat(c, "dur", "");

        for (var i = 0; i < bots.length; i++)
        {
            yolu_temizle(bots[i]);
        }

        player.send("§e" + bots.length + " bot durdu.");
    }
    else if (komut === "saldir")
    {
        // "saldir! (Ali)" gibi parantezli yazımlar da kabul edilir
        var isim = String(arg || "").replace(/[()\[\]<>@]/g, "").trim();

        if (isim.length === 0)
        {
            player.send("§cSaldırılacak kişinin ismini yaz! (örn: saldir! Ali)");

            return;
        }

        var hedef = oyuncuBul(c, isim);

        if (hedef === null || hedef === undefined)
        {
            player.send("§c'" + isim + "' adlı oyuncu çevrimiçi değil.");

            return;
        }

        if (hedef.isSame(player))
        {
            player.send("§cKendine saldıramazsın :)");

            return;
        }

        if (korunuyor(player, hedef))
        {
            player.send("§c'" + isim + "' Saldırmayacaklar listesinde! Önce listeden çıkar.");

            return;
        }

        modBaslat(c, "saldir", hedef.getUniqueId());
        player.getStates().setString(KEY_HEDEFAD, String(hedef.getName()));
        player.send("§c" + bots.length + " bot " + hedef.getName() + " kişisine koşuyor!");
    }
    else if (komut === "koruma")
    {
        modBaslat(c, "koruma", "");
        player.send("§aKoruma modu açık: botlar arkanda, sana vuranın ve senin vurduğun kişinin üstüne koşup saldıracak.");
    }
    else if (komut === "asker")
    {
        askerYoklama(c, bots);
    }
    else if (komut === "rahat")
    {
        rahatBaslat(c, bots);
    }
}

// ASKER! komutu: her bot sırayla <BotV1>, <BotV2> ... diye komutana cevap verir
// Cevaplar 5 tick (0.25 sn) gecikmeyle gelir; böylece senin yazdığın mesaj önce sohbette görünür.
function askerYoklama(c, bots)
{
    c.scheduleScript("askerGonder", 5);
}

function askerGonder(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var bots = getBots(c);

    if (bots.length === 0) return;

    // Mesajı alacaklar: komutan + ASKER_MESAFE blok içindeki (aynı boyuttaki) tüm oyuncular
    var alicilar = [player];
    var pos = player.getPosition();
    var boyut = null;

    try { boyut = player.getWorld().getDimensionId(); } catch (err) {}

    try
    {
        var liste = c.getServer().getAllPlayers();

        for each (var o in liste)
        {
            if (o.isSame(player)) continue;

            try
            {
                if (boyut !== null && o.getWorld().getDimensionId() !== boyut) continue;
            }
            catch (err) {}

            if (mesafe(o.getPosition(), pos) <= ASKER_MESAFE) alicilar.push(o);
        }
    }
    catch (err) {}

    for (var a = 0; a < alicilar.length; a++)
    {
        for (var i = 0; i < bots.length; i++)
        {
            alicilar[a].send("§f<§aBotV" + (i + 1) + "§f> §eBUYURUN KOMUTANIM!");
        }

        alicilar[a].send("§7(" + bots.length + " asker hazır)");
    }
}

// ---------------------------------------------------
//  BOT SOHBETİ (v14)
//  "selam bot", "seni kim kurdu" gibi yazdığında en yakındaki bot cevap verir.
//  Yazım hatalarını anlar: "selm bot", "sni kim krudu", "naber", "tsk" ...
//
//  Kurallar:
//   - Sadece yetkili kişiler (sen + yetki verdiklerin) ve kendi botları varken çalışır.
//   - Mesajında "bot" kelimesi geçerse konuşma başlar; sonraki SOHBET_SURE (60 sn) boyunca
//     "bot" demeden de devam edebilirsin ("seni kim kurdu" gibi).
//   - Cevabı en yakındaki bot verir: <BotV3> ... ; SOHBET_MESAFE blok içindekiler görür.
//   - Yeni cevap eklemek için aşağıdaki SOHBET listesine bir madde ekle.
//     kaliplar = [ [grup, grup], [grup] ... ]  -> bir kalıp, İÇİNDEKİ HER GRUPTAN en az bir
//     kelime mesajda varsa eşleşir (kelimeler küçük harf, Türkçe karakter yazmadan).
// ---------------------------------------------------
var SOHBET_MESAFE = 30;           // Sohbet cevabını bu mesafedeki (blok) oyuncular görür
var SOHBET_SURE = 60000;          // "bot" demeden konuşmaya devam süresi (milisaniye)
var KEY_SOHBET = "polat_sohbet";  // Oyuncu state: son sohbet zamanı

var SOHBET_ANLAMADIM = "Bunu anlayamadım komutanım, başka türlü söyler misin?";
var SOHBET_DINLIYORUM = "Buyurun komutanım, dinliyorum!";

var SOHBET = [
    {
        // selam / merhaba
        kaliplar: [ [["selam", "merhaba", "slm", "mrb", "selamlar", "selamun", "sa"]] ],
        cevap: "Selam! Ben Bot."
    },
    {
        // seni kim kurdu / kim yaptı / kim oluşturdu ...
        kaliplar: [
            [["kim", "kimdir", "kimdi"], ["kurdu", "kurdun", "yapti", "yaptin", "olusturdu", "uretti", "yaratti", "yazdi", "hazirladi", "kodladi", "yapan", "kuran", "olusturan", "yaratan", "yazan"]],
            [["sahibin", "sahibi", "yaraticin", "yaraticisi", "yapimcin", "patronun", "komutanin", "baban", "babasi"], ["kim", "kimdir", "kimdi"]]
        ],
        cevap: "Beni Oluşturan Kişi Polat'tır, Ona Çok Minnettarım."
    },
    {
        // kimsin / adın ne
        kaliplar: [
            [["kimsin", "kimsiniz"]],
            [["adin", "ismin", "isim", "adiniz", "ad"], ["ne", "nedir"]]
        ],
        cevap: "Ben Bot! Komutanımın emrindeki bir askerim."
    },
    {
        // nasılsın / naber
        kaliplar: [
            [["nasilsin", "nasilsiniz", "naber", "nbr", "nabersin"]],
            [["ne", "nasil"], ["haber", "gidiyor", "var", "durum"]]
        ],
        cevap: "İyiyim komutanım, emrinizi bekliyorum!"
    },
    {
        // ne yapabilirsin / görevin ne
        kaliplar: [
            [["ne", "neler"], ["yapabilirsin", "yaparsin", "yapiyorsun", "yapiyosun", "yapabiliyorsun"]],
            [["gorevin", "gorev", "vazifen", "vazife", "isin"], ["ne", "nedir"]]
        ],
        cevap: "Seni takip edebilirim, seni koruyabilirim ve emrettiğin kişiye saldırabilirim, komutanım!"
    },
    {
        // teşekkür
        kaliplar: [ [["tesekkurler", "tesekkur", "sagol", "saol", "eyvallah", "tsk", "tskler"]] ],
        cevap: "Rica ederim komutanım!"
    },
    {
        // günaydın
        kaliplar: [ [["gunaydin", "gnaydin", "gunaydinlar"]] ],
        cevap: "Günaydın komutanım! Güne hazırım."
    },
    {
        // iyi geceler / iyi akşamlar
        kaliplar: [ [["iyi"], ["geceler", "aksamlar", "gunler"]] ],
        cevap: "Size de komutanım!"
    },
    {
        // görüşürüz
        kaliplar: [ [["gorusuruz", "hoscakal", "hoscakalin", "bb", "bay"]] ],
        cevap: "Görüşürüz komutanım!"
    }
];

// Küçük harfe çevirir, Türkçe karakterleri sadeleştirir, noktalama atar, tekrar eden harfleri tek yapar
function metinTemizle(m)
{
    var s = String(m);
    var harita = {
        "\u00e7": "c", "\u00c7": "c", "\u011f": "g", "\u011e": "g",
        "\u0131": "i", "\u0130": "i", "\u00f6": "o", "\u00d6": "o",
        "\u015f": "s", "\u015e": "s", "\u00fc": "u", "\u00dc": "u",
        "\u00e2": "a", "\u00c2": "a", "\u00ee": "i", "\u00ce": "i",
        "\u00fb": "u", "\u00db": "u"
    };
    var out = "";

    for (var i = 0; i < s.length; i++)
    {
        var ch = s.charAt(i);

        out += (harita[ch] !== undefined) ? harita[ch] : ch;
    }

    out = out.toLowerCase();
    out = out.replace(/[^a-z0-9]+/g, " ");
    out = out.replace(/(.)\1+/g, "$1");

    return out.replace(/\s+/g, " ").trim();
}

// İki kelime arası düzenleme mesafesi (harf eksik/fazla/yanlış + yer değiştirme = 1)
function kelimeMesafe(a, b)
{
    var al = a.length;
    var bl = b.length;

    if (Math.abs(al - bl) > 2) return 99;

    var d = [];
    var i, j;

    for (i = 0; i <= al; i++)
    {
        d[i] = [i];
    }

    for (j = 0; j <= bl; j++)
    {
        d[0][j] = j;
    }

    for (i = 1; i <= al; i++)
    {
        for (j = 1; j <= bl; j++)
        {
            var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;

            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);

            if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1))
            {
                d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
            }
        }
    }

    return d[al][bl];
}

// Mesajdaki kelime, kalıptaki kelimeye benziyor mu? (kısa kelimeler tam eşleşmeli)
function kelimeBenzer(mesajKelime, kalipKelime)
{
    if (mesajKelime === kalipKelime) return true;

    var l = kalipKelime.length;
    var izin = l <= 2 ? 0 : (l <= 5 ? 1 : 2);

    if (izin === 0) return false;
    if (mesajKelime.charAt(0) !== kalipKelime.charAt(0)) return false;

    return kelimeMesafe(mesajKelime, kalipKelime) <= izin;
}

// Bu kelime "bot" diye hitap mı? (bot, botlar, botv1, bt, bpt ...)
function botKelimesiMi(t)
{
    if (t === "bt") return true;
    if (t.indexOf("bot") === 0 && t.length <= 8) return true;

    return t.length >= 3 && t.charAt(0) === "b" && kelimeMesafe(t, "bot") <= 1;
}

// Kelime listesine en uygun cevabı bulur (hiçbiri uymazsa null)
function sohbetCevapBul(tokens)
{
    var enIyi = null;
    var enSkor = 0;

    for (var i = 0; i < SOHBET.length; i++)
    {
        for (var k = 0; k < SOHBET[i].kaliplar.length; k++)
        {
            var kalip = SOHBET[i].kaliplar[k];
            var tamam = true;

            for (var g = 0; g < kalip.length; g++)
            {
                var grup = kalip[g];
                var bulundu = false;

                for (var t = 0; t < tokens.length && !bulundu; t++)
                {
                    for (var a = 0; a < grup.length; a++)
                    {
                        if (kelimeBenzer(tokens[t], metinTemizle(grup[a])))
                        {
                            bulundu = true;
                            break;
                        }
                    }
                }

                if (!bulundu)
                {
                    tamam = false;
                    break;
                }
            }

            // Daha çok grup eşleşen kalıp daha özeldir, o kazanır
            if (tamam && kalip.length > enSkor)
            {
                enSkor = kalip.length;
                enIyi = SOHBET[i].cevap;
            }
        }
    }

    return enIyi;
}

// Komutan + SOHBET_MESAFE blok içindeki (aynı boyuttaki) oyuncular
function yakinOyuncular(c, player, uzak)
{
    var alicilar = [player];
    var pos = player.getPosition();
    var boyut = null;

    try { boyut = player.getWorld().getDimensionId(); } catch (err) {}

    try
    {
        var liste = c.getServer().getAllPlayers();

        for each (var o in liste)
        {
            if (o.isSame(player)) continue;

            try
            {
                if (boyut !== null && o.getWorld().getDimensionId() !== boyut) continue;
            }
            catch (err) {}

            if (mesafe(o.getPosition(), pos) <= uzak) alicilar.push(o);
        }
    }
    catch (err) {}

    return alicilar;
}

// chat() normal bir sohbet mesajı görünce burayı çağırır
function sohbetDene(c, player, msg)
{
    if (!yetkiVar(c, player)) return;

    var norm = metinTemizle(msg);

    if (norm.length === 0) return;

    var tumu = norm.split(" ");
    var tokens = [];
    var hitap = false;

    for (var i = 0; i < tumu.length; i++)
    {
        if (botKelimesiMi(tumu[i])) hitap = true;
        else tokens.push(tumu[i]);
    }

    var states = player.getStates();
    var simdi = new Date().getTime();
    var son = Number(states.getNumber(KEY_SOHBET));
    var aktif = (son > 0 && (simdi - son) < SOHBET_SURE);

    // Ne "bot" denmiş ne de konuşma sürüyor -> normal sohbet, karışma
    if (!hitap && !aktif) return;

    var bots = getBots(c);

    if (bots.length === 0) return;

    var cevap = tokens.length > 0 ? sohbetCevapBul(tokens) : null;

    if (cevap === null)
    {
        if (!hitap) return; // konuşma sürerken alakasız mesajlara cevap verme

        cevap = tokens.length === 0 ? SOHBET_DINLIYORUM : SOHBET_ANLAMADIM;
    }

    states.setNumber(KEY_SOHBET, simdi);

    // Cevabı en yakındaki bot versin
    var pos = player.getPosition();
    var en = 0;
    var enD = 999999;

    for (var b = 0; b < bots.length; b++)
    {
        var d = mesafe(bots[b].getPosition(), pos);

        if (d < enD)
        {
            enD = d;
            en = b;
        }
    }

    c.setValue("sohbetMetin", cevap);
    c.setValue("sohbetNo", en + 1);
    c.scheduleScript("sohbetCevap", 10); // 0.5 sn sonra: önce senin mesajın görünsün
}

function sohbetCevap(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var metin = c.getValue("sohbetMetin");
    var no = c.getValue("sohbetNo");

    if (metin === null || metin === undefined) return;

    var satir = "§f<§aBotV" + no + "§f> §e" + metin;
    var alicilar = yakinOyuncular(c, player, SOHBET_MESAFE);

    for (var a = 0; a < alicilar.length; a++)
    {
        alicilar[a].send(satir);
    }
}

// ---------------------------------------------------
//  CHAT KOMUTLARI
//  Mappet ayarlarında "Chat" tetikleyicisine bu scripti ve "chat" fonksiyonunu bağla.
// ---------------------------------------------------
function chat(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var msg = "";

    try { msg = String(c.getValue("message")); } catch (err) { return; }

    msg = msg.trim();

    if (msg.length < 2) return;

    // "bot spawn!" ve "bot rahat!" (boşluklu) yazımları da kabul edilsin
    msg = msg.replace(/^bot\s+spawn/i, "botspawn");
    msg = msg.replace(/^bot\s+rahat/i, "rahat");

    var parcalar = msg.split(/\s+/);
    var ilk = parcalar[0].toLowerCase();

    var komut = ilk;

    // Komutlar "!" ile biter (botspawn!, takip! ...)
    if (ilk.charAt(ilk.length - 1) === "!")
    {
        komut = ilk.substring(0, ilk.length - 1);
    }
    else if (!((ilk === "saldir" || ilk === "saldır") && parcalar.length > 1))
    {
        // Sadece "saldir Ali" (! olmadan) da kabul edilir, diğerleri için ! şart
        // Komut değil -> bot sohbeti olabilir ("selam bot", "seni kim kurdu")
        sohbetDene(c, player, msg);

        return;
    }

    if (KOMUTLAR.indexOf(komut) < 0)
    {
        // Komut değil -> bot sohbeti olabilir
        sohbetDene(c, player, msg);

        return;
    }

    var arg = parcalar.slice(1).join(" ");

    // Yetkisiz kişi komut yazarsa hata alır
    if (!yetkiTemel(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    // Yetkili ama şifreyi girmemişse komut çalışmaz (mesaj sohbette de görünmesin)
    if (!sifreOnayli(c, player))
    {
        try { c.cancel(); } catch (err) {}

        player.send("§c[HATA] Önce şifreyi girmen gerekiyor. §7Scripti menüden aç ve şifreyi yaz.");

        return;
    }

    // Komut mesajı sohbette görünmesin (asker! hariç: onun mesajı görünür kalır)
    if (komut !== "asker")
    {
        try { c.cancel(); } catch (err) {}
    }

    if (komut === "botspawn")
    {
        // Ana menü değil, doğrudan "Bot Oluştur" ekranı
        olusturEkraniAc(c);
    }
    else if (komut === "takip" || komut === "takib")
    {
        komutCalistir(c, "takip", "");
    }
    else if (komut === "dur")
    {
        komutCalistir(c, "dur", "");
    }
    else if (komut === "koruma")
    {
        // Açıksa kapat, kapalıysa aç
        if (String(player.getStates().getString(KEY_MODE)) === "koruma")
        {
            komutCalistir(c, "koruma_kapat", "");
        }
        else
        {
            komutCalistir(c, "koruma", "");
        }
    }
    else if (komut === "saldir" || komut === "saldır")
    {
        komutCalistir(c, "saldir", arg);
    }
    else if (komut === "imha")
    {
        botlariImhaEt(c);
    }
    else if (komut === "asker")
    {
        komutCalistir(c, "asker", "");
    }
    else if (komut === "rahat")
    {
        komutCalistir(c, "rahat", "");
    }
    else if (komut === "morphuygula")
    {
        if (!yetkiVar(c, player))
        {
            player.send(HATA_YETKI);
        }
        else
        {
            morphSkiniUygula(c, null);
        }
    }
    else
    {
        player.send("§6--- Bot Komutları (menü açmadan çalışır) ---");
        player.send("§fbotspawn! §7- bot oluşturma ekranını açar");
        player.send("§ftakip! §7- botlar seni takip eder");
        player.send("§fdur! §7- botlar durur");
        player.send("§fkoruma! §7- koruma modunu açar/kapatır");
        player.send("§fsaldir! isim §7- o kişiye saldırtır");
        player.send("§fasker! §7- botlar sırayla \"Emredersiniz komutanım!\" der");
        player.send("§frahat! §7- botlar 10'lu sıralar halinde yürüyerek dizilir");
        player.send("§f(sohbet) §7- \"selam bot\", \"seni kim kurdu\" gibi yaz, bot cevap verir");
        player.send("§fmorphuygula! §7- su an uzerindeki morph'unu (model + skin) botlara kopyalar");
        player.send("§fimha! §7- tüm botları yok eder");
    }
}

// ---------------------------------------------------
//  1) ANA MENÜ
// ---------------------------------------------------
function main(c)
{
    // Chat tetikleyicisi "main"e bağlıysa menü AÇMA, komutu chat() işlesin
    var gelen = null;

    try { gelen = c.getValue("message"); } catch (err) {}

    if (gelen !== null && gelen !== undefined)
    {
        chat(c);

        return;
    }

    var player = c.getSubject();

    // Yetkili ama şifreyi henüz girmediyse önce şifre ekranı açılır (bir kez girilir)
    if (yetkiTemel(c, player) && !sifreOnayli(c, player))
    {
        sifreEkraniAc(c);

        return;
    }

    if (!yetkiKontrol(c)) return;

    var ui = mappet.createUI(c, "menuHandler").background();

    var baslik = ui.label("Kendi Botunu Oluştur");
    baslik.rxy(0.5, 0.5).wh(160, 20).anchor(0.5, 1).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var olustur = ui.button("Bot Oluştur").id("olustur");
    olustur.rxy(0.5, 0.5).ry(0.5, 8).wh(160, 20).anchorX(0.5);

    var imha = ui.button("Tüm Botları İmha Et").id("imha");
    imha.rxy(0.5, 0.5).ry(0.5, 32).wh(160, 20).anchorX(0.5);

    // Sağ üst köşe
    var komut = ui.button("Bota Komut Ver").id("komut");
    komut.rx(1, -125).y(10).wh(115, 20);

    // Sol alt köşe: sahip ve TAM YETKİLİLERDE "NPC Yönetim Ekleme" görünür
    if (sahipMi(player) || tamYetkiliMi(c, player))
    {
        var yonetim = ui.button("NPC Yönetim Ekleme").id("yonetim");
        yonetim.rx(0, 10).ry(1, -30).wh(140, 20);
    }

    // Onun hemen ÜSTÜNDE: SADECE sahipte "Tam Yetki Ver" görünür
    if (sahipMi(player))
    {
        var tam = ui.button("Tam Yetki Ver").id("tamyetki");
        tam.rx(0, 10).ry(1, -54).wh(140, 20);
    }

    player.openUI(ui);
}

function menuHandler(c)
{
    if (!yetkiKontrol(c)) return;

    var last = c.getSubject().getUIContext().getLast();

    if (last === "olustur")
    {
        olusturEkraniAc(c);
    }
    else if (last === "komut")
    {
        komutEkraniAc(c);
    }
    else if (last === "imha")
    {
        botlariImhaEt(c);
    }
    else if (last === "yonetim")
    {
        yonetimEkraniAc(c);
    }
    else if (last === "tamyetki")
    {
        tamYetkiEkraniAc(c);
    }
}

// Tüm botları yok eder ve döngüyü durdurur
function botlariImhaEt(c)
{
    var player = c.getSubject();
    var bots = getBots(c);
    var sayi = 0;

    modBaslat(c, "dur", "");

    for (var i = 0; i < bots.length; i++)
    {
        try
        {
            bots[i].kill();
        }
        catch (err)
        {
            try { bots[i].getMinecraftEntity().func_70106_y(); } catch (err2) {} // setDead()
        }

        sayi++;
    }

    player.getStates().setString(KEY_BOTS, "");
    player.send("§c" + sayi + " bot imha edildi.");

    try { player.closeUI(); } catch (err) {}
}

// ---------------------------------------------------
//  1b) NPC YÖNETİM EKLEME (SAHİP + TAM YETKİLİLER)
// ---------------------------------------------------
function yonetimEkraniAc(c)
{
    var player = c.getSubject();

    if (!yonetimYetkisi(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var ui = mappet.createUI(c, "yonetimHandler").background();

    var baslik = ui.label("NPC Yönetim - Yetkili Kişiler");
    baslik.rxy(0.5, 0.5).ry(0.5, -80).wh(220, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var liste = ui.text(yetkiMetni(c)).id("liste");
    liste.rxy(0.5, 0.5).ry(0.5, -55).wh(220, 50).anchor(0.5, 0).textAnchor(0.5);

    var isim = ui.textbox("", 32).id("isim");
    isim.rxy(0.5, 0.5).ry(0.5, 20).wh(220, 20).anchor(0.5, 0.5);
    isim.tooltip("Scripti kullanabilecek oyuncunun ismi", 0);

    var ekle = ui.button("Yetki Ver").id("ekle");
    ekle.rxy(0.5, 0.5).ry(0.5, 45).wh(220, 20).anchor(0.5, 0.5);

    var cikar = ui.button("Yetkiyi Al").id("cikar");
    cikar.rxy(0.5, 0.5).ry(0.5, 70).wh(220, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 95).wh(220, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}

// ---------------------------------------------------
//  1c) TAM YETKİ VER (SADECE SAHİP) - v18
// ---------------------------------------------------
function tamYetkiEkraniAc(c)
{
    var player = c.getSubject();

    if (!sahipMi(player) || !sifreOnayli(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var ui = mappet.createUI(c, "tamYetkiHandler").background();

    var baslik = ui.label("Tam Yetki - Yetkili Kişiler");
    baslik.rxy(0.5, 0.5).ry(0.5, -80).wh(220, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var liste = ui.text(tamYetkiMetni(c)).id("liste");
    liste.rxy(0.5, 0.5).ry(0.5, -55).wh(220, 50).anchor(0.5, 0).textAnchor(0.5);

    var isim = ui.textbox("", 32).id("isim");
    isim.rxy(0.5, 0.5).ry(0.5, 20).wh(220, 20).anchor(0.5, 0.5);
    isim.tooltip("Tam yetki verilecek oyuncunun ismi", 0);

    var ekle = ui.button("Tam Yetki Ver").id("ekle");
    ekle.rxy(0.5, 0.5).ry(0.5, 45).wh(220, 20).anchor(0.5, 0.5);

    var cikar = ui.button("Tam Yetkiyi Al").id("cikar");
    cikar.rxy(0.5, 0.5).ry(0.5, 70).wh(220, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 95).wh(220, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}

function tamYetkiHandler(c)
{
    var player = c.getSubject();

    // Tam yetkiyi SADECE sahip verebilir / alabilir
    if (!sahipMi(player) || !sifreOnayli(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();

    if (last === "geri")
    {
        main(c);

        return;
    }

    if (last !== "ekle" && last !== "cikar") return;

    var isim = String(data.getString("isim")).trim().toLowerCase();

    if (isim.length === 0)
    {
        player.send("§cBir isim yaz!");

        return;
    }

    if (isim === SAHIP)
    {
        player.send("§eSahip zaten her zaman tam yetkili.");

        return;
    }

    var l = tamYetkiListe(c);
    var idx = l.indexOf(isim);

    if (last === "ekle")
    {
        if (idx >= 0)
        {
            player.send("§e" + isim + " zaten tam yetkili.");
        }
        else
        {
            l.push(isim);
            tamYetkiKaydet(c, l);
            player.send("§a" + isim + " artık TAM YETKİLİ: scripti kullanır, NPC Yönetim Ekleme butonunu görür.");
        }
    }
    else
    {
        if (idx < 0)
        {
            player.send("§e" + isim + " tam yetkili listesinde yok.");
        }
        else
        {
            l.splice(idx, 1);
            tamYetkiKaydet(c, l);
            player.send("§e" + isim + " kişisinin tam yetkisi alındı.");
        }
    }

    uiContext.get("liste").label(tamYetkiMetni(c));
    uiContext.get("isim").label("");
}

function yonetimHandler(c)
{
    var player = c.getSubject();

    // Sadece sahip ve tam yetkililer normal yetki verebilir / alabilir
    if (!yonetimYetkisi(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();

    if (last === "geri")
    {
        main(c);

        return;
    }

    if (last !== "ekle" && last !== "cikar") return;

    var isim = String(data.getString("isim")).trim().toLowerCase();

    if (isim.length === 0)
    {
        player.send("§cBir isim yaz!");

        return;
    }

    if (isim === SAHIP)
    {
        player.send("§eSahip zaten her zaman yetkili.");

        return;
    }

    var l = yetkiListe(c);
    var idx = l.indexOf(isim);

    if (last === "ekle")
    {
        if (idx >= 0)
        {
            player.send("§e" + isim + " zaten yetkili.");
        }
        else
        {
            l.push(isim);
            yetkiKaydet(c, l);
            player.send("§a" + isim + " artık scripti kullanabilir.");
        }
    }
    else
    {
        if (idx < 0)
        {
            player.send("§e" + isim + " yetkili listesinde yok.");
        }
        else
        {
            l.splice(idx, 1);
            yetkiKaydet(c, l);
            player.send("§e" + isim + " kişisinin yetkisi alındı.");
        }
    }

    uiContext.get("liste").label(yetkiMetni(c));
    uiContext.get("isim").label("");
}

// ---------------------------------------------------
//  2) BOT OLUŞTURMA EKRANI
// ---------------------------------------------------
function olusturEkraniAc(c)
{
    var ui = mappet.createUI(c, "olusturHandler").background();

    var yazi = ui.label("Kaç adet bot üretmek istersin?");
    yazi.rxy(0.5, 0.5).ry(0.5, -30).wh(200, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    yazi.color(0xffffff).background(0x88000000);

    var kutu = ui.textbox("1", 3).id("adet");
    kutu.rxy(0.5, 0.5).wh(100, 20).anchor(0.5, 0.5);
    kutu.tooltip("1 - " + MAX_BOT + " arası bir sayı gir", 0);

    var buton = ui.button("Oluştur").id("onayla");
    buton.rxy(0.5, 0.5).ry(0.5, 30).wh(100, 20).anchor(0.5, 0.5);

    // Botu Düzenle: sahip + yetki verilen kişiler (ayarlar herkese ayrı kaydedilir)
    if (yetkiVar(c, c.getSubject()))
    {
        var duzenle = ui.button("Botu Düzenle").id("duzenle");
        duzenle.rxy(0.5, 0.5).ry(0.5, 55).wh(100, 20).anchor(0.5, 0.5);
    }

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 80).wh(100, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui, true);
}

// ---------------------------------------------------
//  2b) BOTU DÜZENLE (Kuvvet / Hız / Görünüm / Eşya) - SADECE YETKİLİLER
// ---------------------------------------------------

// Botun skinini değiştirir. Mappet sürümüne göre birkaç yolu dener, çalışırsa true döner.
var SKIN_HATA = "";

function skinUygula(npc, yol)
{
    SKIN_HATA = "";

    // 1) Asıl yol: NPC'nin morph'unu al, "Skin" alanını değiştirip geri ver
    //    (Mappet NPC görünümü Blockbuster morph'udur, skin de morph içindedir)
    try
    {
        var snbt = null;

        try
        {
            var m = npc.getMorph();

            if (m !== null && m !== undefined)
            {
                var nbt = m.toNBT();

                nbt.func_74778_a("Skin", yol); // NBTTagCompound.setString("Skin", yol)
                snbt = String(nbt.toString());
            }
        }
        catch (e0) { SKIN_HATA = String(e0); }

        // Morph okunamadıysa düz Blockbuster modeli (Steve) + skin ile yeni morph kur
        if (snbt === null) snbt = "{Name:\"blockbuster.steve\",Skin:\"" + yol + "\"}";

        npc.setMorph(mappet.createMorph(snbt));

        return true;
    }
    catch (e1) { SKIN_HATA = String(e1); }

    // 2) Eski yöntemler (bazı sürümlerde çalışır)
    try
    {
        var st = npc.getState();

        try { st.setTexture(yol); return true; } catch (e2) {}
        try { st.setSkin(yol); return true; } catch (e3) {}
    }
    catch (e4) {}

    try { npc.setTexture(yol); return true; } catch (e5) {}

    return false;
}

// Oyuncunun O AN üzerinde olan Blockbuster morph'unun içinden
// "Skin" alanını okur ve döndürür. Morph yoksa / Skin alanı yoksa null döner.
function oyuncuMorphSkini(player)
{
    try
    {
        var m = player.getMorph();

        if (m === null || m === undefined) return null;

        var nbt = m.toNBT();
        var skin = "";

        try { skin = String(nbt.func_74779_i("Skin")); } catch (e0) { return null; } // getString("Skin")

        if (skin === "null" || skin === "undefined") return null;
        if (skin.trim().length === 0) return null;

        return skin;
    }
    catch (err)
    {
        return null;
    }
}

function sayiOku(metin, varsayilan)
{
    var v = parseFloat(String(metin).replace(",", ".").trim());

    return isNaN(v) ? varsayilan : v;
}

// ---------------------------------------------------
//  BOTA EŞYA / ZIRH VER - yardımcılar (v9)
// ---------------------------------------------------

// Slot tanımları: id = UI bileşen kimliği, key = state anahtarı, ad = mesajlarda görünen isim
var SLOTLAR = [
    { id: "esya", key: KEY_ESYA, ad: "Eşya" },
    { id: "kask", key: KEY_KASK, ad: "Kask" },
    { id: "gogus", key: KEY_GOGUS, ad: "Göğüslük" },
    { id: "bacak", key: KEY_BACAK, ad: "Pantolon" },
    { id: "bot", key: KEY_BOT, ad: "Bot" }
];

// Bir slotun kayıtlı SNBT metnini döndürür ("" = kayıtlı yok)
function slotOku(player, key)
{
    var v = String(player.getStates().getString(key));

    if (v === "null" || v === "undefined") return "";

    return v;
}

// Tüm kayıtlı slotları {esya, kask, gogus, bacak, bot} olarak döndürür
function botKit(player)
{
    var kit = {};

    for (var i = 0; i < SLOTLAR.length; i++)
    {
        kit[SLOTLAR[i].id] = slotOku(player, SLOTLAR[i].key);
    }

    return kit;
}

function kitVarMi(kit)
{
    for (var i = 0; i < SLOTLAR.length; i++)
    {
        if (kit[SLOTLAR[i].id].length > 0) return true;
    }

    return false;
}

// SNBT metninden eşya oluşturur; geçersizse null döner
function esyaOlustur(snbt)
{
    try
    {
        var item = mappet.createItem(mappet.createCompound(snbt));

        if (item === null || item === undefined || item.isEmpty()) return null;

        return item;
    }
    catch (err)
    {
        return null;
    }
}

// Eşyayı botun ilgili yerine koyar (ana el / kask / göğüslük / pantolon / bot)
function slotVer(npc, id, item)
{
    if (id === "esya") npc.setMainItem(item);
    else if (id === "kask") npc.setHelmet(item);
    else if (id === "gogus") npc.setChestplate(item);
    else if (id === "bacak") npc.setLeggings(item);
    else if (id === "bot") npc.setBoots(item);
}

// Tek bir bota kayıtlı tüm eşya ve zırhları verir. Verilen parça sayısını döndürür.
function botaKitVer(npc, kit)
{
    var sayi = 0;

    for (var i = 0; i < SLOTLAR.length; i++)
    {
        var id = SLOTLAR[i].id;

        if (kit[id].length === 0) continue;

        var item = esyaOlustur(kit[id]);

        if (item === null) continue;

        try
        {
            slotVer(npc, id, item);
            sayi++;
        }
        catch (err) {}
    }

    return sayi;
}

// Şu an yaşayan tüm botlara kayıtlı kiti verir. İşlem gören bot sayısını döndürür.
function kitiTumBotlaraUygula(c, kit)
{
    var bots = getBots(c);
    var sayi = 0;

    for (var i = 0; i < bots.length; i++)
    {
        if (botaKitVer(bots[i], kit) > 0) sayi++;
    }

    return sayi;
}

// Yaşayan tüm botların elini ve zırhını boşaltır
function tumBotlarinKitiniTemizle(c)
{
    var bots = getBots(c);

    for (var i = 0; i < bots.length; i++)
    {
        try { bots[i].setMainItem(mappet.createItem("minecraft:air")); } catch (err) {}
        try { bots[i].clearArmor(); } catch (err) {}
    }
}

function duzenleEkraniAc(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var states = player.getStates();
    var kuvvet = Number(states.getNumber(KEY_KUVVET));
    var hiz = Number(states.getNumber(KEY_HIZ));
    var skin = String(states.getString(KEY_SKIN));

    if (!(kuvvet > 0)) kuvvet = VARSAYILAN_HASAR;
    if (!(hiz >= MIN_HIZ)) hiz = YURUME_HIZ;
    if (skin === "null" || skin === "undefined") skin = "";

    var ui = mappet.createUI(c, "duzenleHandler").background();

    var baslik = ui.label("Botu Düzenle");
    baslik.rxy(0.5, 0.5).ry(0.5, -125).wh(220, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var kl = ui.label("Kuvvet");
    kl.rxy(0.5, 0.5).ry(0.5, -98).wh(220, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    kl.color(0xffffff);

    var kk = ui.textbox(String(kuvvet), 6).id("kuvvet");
    kk.rxy(0.5, 0.5).ry(0.5, -80).wh(220, 20).anchor(0.5, 0.5);
    kk.tooltip("Vuruş hasarı: 1 - " + MAX_KUVVET + " (2 = 1 kalp)", 0);

    var hl = ui.label("Hız");
    hl.rxy(0.5, 0.5).ry(0.5, -52).wh(220, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    hl.color(0xffffff);

    var hk = ui.textbox(String(hiz), 6).id("hiz");
    hk.rxy(0.5, 0.5).ry(0.5, -34).wh(220, 20).anchor(0.5, 0.5);
    hk.tooltip("Yürüme hızı: " + MIN_HIZ + " - " + MAX_HIZ + " (normal " + YURUME_HIZ + ")", 0);

    var kv = ui.button("Kuvvetlendir").id("kuvvetlendir");
    kv.rxy(0.5, 0.5).ry(0.5, -6).wh(220, 20).anchor(0.5, 0.5);

    // Yeşil ışık / durum satırı (başta boş)
    var durum = ui.label("").id("durum");
    durum.rxy(0.5, 0.5).ry(0.5, 18).wh(220, 16).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var gl = ui.label("Görünüm Özelleştir");
    gl.rxy(0.5, 0.5).ry(0.5, 46).wh(220, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    gl.color(0xffffff).background(0x88000000);

    var sk = ui.textbox(skin, 256).id("skin");
    sk.rxy(0.5, 0.5).ry(0.5, 72).wh(220, 20).anchor(0.5, 0.5);
    sk.tooltip("Skin linki (https://...png) veya texture yolu", 0);

    var su = ui.button("Skini Uygula").id("skinuygula");
    su.rxy(0.5, 0.5).ry(0.5, 96).wh(220, 20).anchor(0.5, 0.5);

    // v7: artık hesap skini değil, aktif morph'un skinini kopyalar
    var ks = ui.button("Kendi Morphumu Kopyala").id("kendiskin");
    ks.rxy(0.5, 0.5).ry(0.5, 120).wh(220, 20).anchor(0.5, 0.5);
    ks.tooltip("Su an uzerinde olan Blockbuster morph'unun TAMAMINI (model + skin) bota uygular. Morph yoksa hesap skinine doner.", 0);

    // v8: botların eline eşya ver
    var ev = ui.button("Bota Eşya ve Zırh Ver").id("esyaver");
    ev.rxy(0.5, 0.5).ry(0.5, 144).wh(220, 20).anchor(0.5, 0.5);
    ev.tooltip("Envanterinden eşya (örn. kılıç) ve zırh seç; botlar hazır doğar.", 0);

    // v15: Blockbuster morph seç (örn. tavşan) -> botlar o morph olarak doğar
    var mb = ui.button("Morph Ekle").id("morphekle");
    mb.rxy(0.5, 0.5).ry(0.5, 168).wh(220, 20).anchor(0.5, 0.5);
    mb.tooltip("Blockbuster morph seçicisini açar; seçtiğin morph botlara uygulanır.", 0);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 196).wh(220, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}

function durumYaz(uiContext, yazi, renk)
{
    try
    {
        var d = uiContext.get("durum");

        d.label(yazi);
        try { d.color(renk).background(0x88000000); } catch (err) {}
    }
    catch (err) {}
}

function duzenleHandler(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();
    var states = player.getStates();

    if (last === "geri")
    {
        olusturEkraniAc(c);

        return;
    }

    if (last === "esyaver")
    {
        esyaEkraniAc(c);

        return;
    }

    if (last === "morphekle")
    {
        morphEkraniAc(c);

        return;
    }

    if (last === "kuvvetlendir")
    {
        var kuvvet = sayiOku(data.getString("kuvvet"), 0);
        var hiz = sayiOku(data.getString("hiz"), 0);

        if (kuvvet < 1 || hiz <= 0)
        {
            durumYaz(uiContext, "§c● Kuvvet ve Hız için geçerli sayı gir!", 0xff5555);

            return;
        }

        kuvvet = Math.min(MAX_KUVVET, Math.floor(kuvvet));
        hiz = Math.max(MIN_HIZ, Math.min(MAX_HIZ, hiz));

        states.setNumber(KEY_KUVVET, kuvvet);
        states.setNumber(KEY_HIZ, hiz);

        // Yeşil ışık
        durumYaz(uiContext, "§a● Botunuz kuvvetlendi!", 0x55ff55);
        player.send("§a● Botunuz kuvvetlendi! §7(Kuvvet: " + kuvvet + ", Hız: " + hiz + ") Mevcut botlar da bunu hemen kullanır.");

        return;
    }

    if (last === "skinuygula")
    {
        var yol = String(data.getString("skin")).trim();

        if (yol.length === 0)
        {
            durumYaz(uiContext, "§c● Bir skin linki yaz!", 0xff5555);

            return;
        }

        var sonuc = skiniKaydetVeUygula(c, yol, "manuel");

        durumYaz(uiContext, sonuc.basarili ? "§a● Bot Güncellendi!" : "§c● Skin uygulanamadı!", sonuc.basarili ? 0x55ff55 : 0xff5555);
    }
    else if (last === "kendiskin")
    {
        morphSkiniUygula(c, uiContext);
    }
}

// ---------------------------------------------------
//  2c) BOTA EŞYA / ZIRH VER EKRANI (v9)
//  Bir slota tıkla -> Mappet eşya seçicisi açılır (envanterin burada görünür) ->
//  eşyayı seç. İstediğin kadar slot doldur, sonra "Aktar!" -> yeşil "Kaydedildi!" yazar.
//  Slotlar: Eşya (elde tutulur), Kask, Göğüs, Bacak, Bot
// ---------------------------------------------------
function esyaEkraniAc(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var ui = mappet.createUI(c, "esyaHandler").background();

    var baslik = ui.label("Bota Eşya ve Zırh Ver");
    baslik.rxy(0.5, 0.5).ry(0.5, -70).wh(260, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var ipucu = ui.label("Slota tıkla ve envanterinden eşyayı seç");
    ipucu.rxy(0.5, 0.5).ry(0.5, -48).wh(260, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ipucu.color(0xaaaaaa);

    var etiketler = ["Eşya", "Kask", "Göğüs", "Bacak", "Bot"];
    var kit = botKit(player);

    for (var i = 0; i < SLOTLAR.length; i++)
    {
        var sx = (i - 2) * 50; // 5 slot yan yana, ortada

        var et = ui.label(etiketler[i]);
        et.rx(0.5, sx).ry(0.5, -30).wh(46, 12).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
        et.color(0xffffff);

        // Slota tıklayınca envanterin açılır, eşya seçersin
        var slot = ui.item().id(SLOTLAR[i].id);
        slot.rx(0.5, sx).ry(0.5, -10).wh(24, 24).anchor(0.5, 0.5);
        slot.tooltip(SLOTLAR[i].ad + ": tıkla ve envanterinden seç", 0);

        // Daha önce kaydedilmiş parça varsa slotta göster
        var kayitli = kit[SLOTLAR[i].id];

        if (kayitli.length > 0)
        {
            var onceki = esyaOlustur(kayitli);

            if (onceki !== null) slot.stack(onceki);
        }
    }

    // Yeşil / kırmızı durum satırı
    var durum = ui.label("").id("durum");
    durum.rxy(0.5, 0.5).ry(0.5, 20).wh(260, 16).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var aktar = ui.button("Aktar!").id("aktar");
    aktar.rxy(0.5, 0.5).ry(0.5, 44).wh(240, 20).anchor(0.5, 0.5);

    var temizle = ui.button("Hepsini Temizle").id("temizle");
    temizle.rxy(0.5, 0.5).ry(0.5, 68).wh(240, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 92).wh(240, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}

function esyaHandler(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();
    var states = player.getStates();

    if (last === "geri")
    {
        duzenleEkraniAc(c);

        return;
    }

    if (last === "temizle")
    {
        for (var t = 0; t < SLOTLAR.length; t++)
        {
            states.setString(SLOTLAR[t].key, "");
        }

        tumBotlarinKitiniTemizle(c);
        durumYaz(uiContext, "§e● Eşya ve zırhlar temizlendi.", 0xffff55);
        player.send("§eBot eşyası ve zırhları temizlendi.");

        return;
    }

    if (last !== "aktar") return;

    // Bu ekranda değiştirilen (dolu seçilmiş) slotları kaydet; dokunulmayanlar eskisi gibi kalır
    var kaydedilen = [];

    for (var i = 0; i < SLOTLAR.length; i++)
    {
        var s = SLOTLAR[i];

        if (!data.has(s.id)) continue;

        var item = null;

        try { item = mappet.createItem(data.getCompound(s.id)); } catch (err) { item = null; }

        if (item === null || item === undefined || item.isEmpty()) continue;

        // Bot her parçadan tek bir tane taşısın (64'lük yığın olsa bile)
        try { item.setCount(1); } catch (err) {}

        states.setString(s.key, String(item.serialize().stringify()));
        kaydedilen.push(s.ad);
    }

    if (kaydedilen.length === 0)
    {
        if (kitVarMi(botKit(player)))
        {
            durumYaz(uiContext, "§e● Değişiklik yok, kayıtlı parçalar zaten duruyor.", 0xffff55);
        }
        else
        {
            durumYaz(uiContext, "§c● Önce bir slota tıklayıp eşya seç!", 0xff5555);
        }

        return;
    }

    // Şu an yaşayan botlara da hemen giydir
    kitiTumBotlaraUygula(c, botKit(player));

    // Yeşil yazı
    durumYaz(uiContext, "§a● Kaydedildi!", 0x55ff55);
    player.send("§a● Kaydedildi! §7(" + kaydedilen.join(", ") + ") Artık §fbotspawn! §7ile doğan botlar bunlarla hazır gelecek.");
}

// Oyuncunun o an üzerindeki morph'un TAMAMINI (model + skin) bota kopyalar.
// Morph yoksa hesap skinine düşer. Hem "Kendi Morphumu Kopyala" butonu hem
// "morphuygula!" chat komutu bunu kullanır.
// uiContext verilirse (buton üzerinden çağrıldıysa) durum satırını da günceller.
function morphSkiniUygula(c, uiContext)
{
    var player = c.getSubject();
    var snbt = oyuncuMorphSnbt(player);

    if (snbt !== null)
    {
        var sonuc = morphiKaydetVeUygula(c, snbt);

        if (uiContext)
        {
            durumYaz(uiContext, sonuc.basarili ? "§a● Morphun kopyalandı!" : "§c● Morph uygulanamadı!", sonuc.basarili ? 0x55ff55 : 0xff5555);
        }

        if (sonuc.basarili) player.send("§aMorphun bota kopyalandı! Artık §fbotspawn! §ayazabilirsin.");

        return;
    }

    // Üzerinde morph yok -> hesap skinine düş
    var yol = "https://minotar.net/skin/" + String(player.getName());
    var s2 = skiniKaydetVeUygula(c, yol, "hesap");

    if (uiContext)
    {
        durumYaz(uiContext, s2.basarili ? "§e● Morph bulunamadı, hesap skinin kullanıldı." : "§c● Skin uygulanamadı!", s2.basarili ? 0xffff55 : 0xff5555);
    }
}

// Oyuncunun üzerindeki morph'un tamamını SNBT metni olarak verir (yoksa null)
function oyuncuMorphSnbt(player)
{
    try
    {
        var m = player.getMorph();

        if (m === null || m === undefined) return null;

        var t = String(m.toNBT().toString());

        return (t.length > 2) ? t : null;
    }
    catch (err)
    {
        return null;
    }
}

// Bota morph uygular. Başarılıysa true.
var MORPH_HATA = "";

function botaMorphVer(npc, snbt)
{
    try
    {
        var m = mappet.createMorph(snbt);

        if (m === null || m === undefined) { MORPH_HATA = "morph oluşturulamadı"; return false; }

        npc.setMorph(m);

        return true;
    }
    catch (err)
    {
        MORPH_HATA = String(err);

        return false;
    }
}

// Morph'u kaydeder (yeni botlar için) + yaşayan tüm botlara uygular
function morphiKaydetVeUygula(c, snbt)
{
    var player = c.getSubject();
    var states = player.getStates();

    states.setString(KEY_MORPH, snbt);
    states.setString(KEY_SKIN, ""); // eski skin yeni morph'un üstüne binmesin

    var bots = getBots(c);
    var basarili = 0;

    for (var i = 0; i < bots.length; i++)
    {
        if (botaMorphVer(bots[i], snbt)) basarili++;
    }

    if (bots.length > 0 && basarili === 0)
    {
        player.send("§cMorph uygulanamadı. Hata: §7" + MORPH_HATA);

        return { basarili: false };
    }

    // Yeni botlar için morph geçerli mi, bir kez dene
    try
    {
        if (mappet.createMorph(snbt) === null) return { basarili: false };
    }
    catch (err)
    {
        player.send("§cMorph geçersiz. Hata: §7" + String(err));

        return { basarili: false };
    }

    return { basarili: true };
}

// ---------------------------------------------------
//  2d) MORPH EKLE EKRANI (v15)
//  Morph kutusuna tıkla -> Blockbuster morph seçicisi açılır -> morph seç ->
//  "Kaydet". Kaydedilen morph botspawn! ile doğan her botta olur, yaşayan botlara da hemen uygulanır.
// ---------------------------------------------------
function morphEkraniAc(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var ui = mappet.createUI(c, "morphHandler").background();

    var baslik = ui.label("Morph Ekle");
    baslik.rxy(0.5, 0.5).ry(0.5, -104).wh(240, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var ipucu = ui.label("Kutuya tıkla ve morph seç (örn. tavşan)");
    ipucu.rxy(0.5, 0.5).ry(0.5, -84).wh(240, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ipucu.color(0xaaaaaa);

    // Daha önce kaydedilmiş morph varsa kutuda göster, yoksa Alex göster
    var kayitli = String(player.getStates().getString(KEY_MORPH));
    var onceki = null;

    if (kayitli !== "" && kayitli !== "null" && kayitli !== "undefined")
    {
        try { onceki = mappet.createMorph(kayitli); } catch (err) { onceki = null; }
    }

    if (onceki === null) onceki = mappet.createMorph("{Name:\"blockbuster.alex\"}");

    // editing = true  ->  kutuya tıklayınca Blockbuster morph seçicisi açılır
    var kutu = ui.morph(onceki, true);

    kutu.id("morph");
    kutu.rxy(0.5, 0.5).ry(0.5, -40).wh(120, 70).anchor(0.5, 0.5);

    try { kutu.editing(); } catch (err) {}

    // Yedek yol: seçici açılmazsa morph adını elle yaz
    var ad = ui.textbox("", 80).id("morphad");
    ad.rxy(0.5, 0.5).ry(0.5, 8).wh(240, 20).anchor(0.5, 0.5);
    ad.tooltip("İsteğe bağlı: morph adını yaz (örn. minecraft:rabbit, blockbuster.alex). Doluysa kutudaki yerine bu kullanılır.", 0);

    // Yeşil / kırmızı durum satırı
    var durum = ui.label("").id("durum");
    durum.rxy(0.5, 0.5).ry(0.5, 32).wh(260, 16).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var kaydet = ui.button("Kaydet").id("kaydet");
    kaydet.rxy(0.5, 0.5).ry(0.5, 56).wh(240, 20).anchor(0.5, 0.5);

    var sifirla = ui.button("Morphu Sıfırla (Normal NPC)").id("sifirla");
    sifirla.rxy(0.5, 0.5).ry(0.5, 80).wh(240, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 104).wh(240, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}

function morphHandler(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();
    var states = player.getStates();

    if (last === "geri")
    {
        duzenleEkraniAc(c);

        return;
    }

    if (last === "sifirla")
    {
        states.setString(KEY_MORPH, "");
        durumYaz(uiContext, "§e● Morph sıfırlandı. Yeni botlar normal doğar.", 0xffff55);
        player.send("§eKayıtlı morph silindi. (Yaşayan botların görünümü değişmez; yeni botlar normal NPC olur.)");

        return;
    }

    if (last !== "kaydet") return;

    var snbt = "";
    var yazilan = "";

    try { yazilan = String(data.getString("morphad")).trim(); } catch (err) { yazilan = ""; }

    if (yazilan.length > 0)
    {
        // Elle yazılan morph adı: "{...}" ise olduğu gibi, değilse {Name:"ad"}
        snbt = (yazilan.charAt(0) === "{") ? yazilan : "{Name:\"" + yazilan.replace(/"/g, "") + "\"}";
    }
    else
    try
    {
        if (data.has("morph"))
        {
            var comp = data.getCompound("morph");

            try { snbt = String(comp.stringify()); } catch (e1) { snbt = String(comp); }
        }
    }
    catch (err) { snbt = ""; }

    if (snbt === "" || snbt === "null" || snbt === "undefined" || snbt === "{}")
    {
        durumYaz(uiContext, "§c● Önce kutuya tıklayıp bir morph seç!", 0xff5555);

        return;
    }

    var sonuc = morphiKaydetVeUygula(c, snbt);

    if (sonuc.basarili)
    {
        durumYaz(uiContext, "§a● Morph kaydedildi!", 0x55ff55);
        player.send("§a● Morph kaydedildi! Artık §fbotspawn! §ayazabilirsin. Yaşayan botlar da hemen bu morph oldu.");
    }
    else
    {
        durumYaz(uiContext, "§c● Morph uygulanamadı!", 0xff5555);
    }
}

// Verilen skin yolunu state'e kaydeder (yeni doğacak botlar için) ve
// ŞU AN YAŞAYAN tüm botlara uygular. kaynak: "morph" / "hesap" / "manuel" -> sadece mesaj seçimi için.
function skiniKaydetVeUygula(c, yol, kaynak)
{
    var player = c.getSubject();
    var states = player.getStates();

    states.setString(KEY_SKIN, yol);

    var bots = getBots(c);
    var basarili = 0;

    for (var i = 0; i < bots.length; i++)
    {
        if (skinUygula(bots[i], yol)) basarili++;
    }

    if (kaynak === "morph")
    {
        player.send("§aMorph skinin bota kopyalandı! Artık §fbotspawn! §ayazabilirsin.");
    }
    else if (kaynak === "hesap")
    {
        player.send("§eAktif bir morph bulamadım, bu yüzden Minecraft hesap skinini kopyaladım.");
    }
    else
    {
        player.send("§aBot Güncellendi! Artık §fbotspawn! §ayazabilirsin.");
    }

    if (bots.length > 0 && basarili === 0)
    {
        player.send("§cSkin uygulanamadı. Hata: §7" + SKIN_HATA);
        player.send("§eBu hata mesajını bana yaz, ona göre düzelteyim.");

        return { basarili: false };
    }

    return { basarili: true };
}

function olusturHandler(c)
{
    if (!yetkiKontrol(c)) return;

    var player = c.getSubject();
    var uiContext = player.getUIContext();
    var last = uiContext.getLast();

    if (last === "geri")
    {
        main(c);

        return;
    }

    if (last === "duzenle")
    {
        duzenleEkraniAc(c);

        return;
    }

    if (last !== "onayla") return;

    var data = uiContext.getData();
    var adet = parseInt(data.getString("adet"));

    if (isNaN(adet) || adet < 1)
    {
        player.send("§cLütfen geçerli bir sayı gir!");

        return;
    }

    if (adet > MAX_BOT)
    {
        player.send("§eMaksimum " + MAX_BOT + " bot üretilebilir, sayı " + MAX_BOT + " olarak ayarlandı.");
        adet = MAX_BOT;
    }

    var world = player.getWorld();
    var pos = player.getPosition();
    var look = player.getLook();
    var states = player.getStates();
    var raw = String(states.getString(KEY_BOTS));
    var olusan = 0;
    var skinYolu = String(states.getString(KEY_SKIN));
    if (skinYolu === "null" || skinYolu === "undefined") skinYolu = "";
    var morphSnbt = String(states.getString(KEY_MORPH));
    if (morphSnbt === "null" || morphSnbt === "undefined") morphSnbt = "";

    // "Bota Eşya ve Zırh Ver" ile kaydedilen eşya + zırhlar
    var kit = botKit(player);

    // Baktığın yön (yatay) ve yan yön
    var ll = Math.sqrt(look.x * look.x + look.z * look.z);
    var fx = ll > 0.01 ? look.x / ll : 0;
    var fz = ll > 0.01 ? look.z / ll : 1;
    var yx = -fz;
    var yz = fx;
    var yaw = Math.atan2(-fx, fz) * 180 / Math.PI;

    for (var i = 0; i < adet; i++)
    {
        // Askeri dizilim: SIRA_BOT'lu sıralar, her sıra bir öncekinin ARKASINDA (daha ileride)
        var s = dizilim(i, adet);
        var ileri = SPAWN_ONU + s.satir * ARALIK;
        var x = pos.x + fx * ileri + yx * s.lat;
        var z = pos.z + fz * ileri + yz * s.lat;
        var npc = world.spawnNpc(NPC_ID, x, pos.y, z);

        if (npc !== null && npc !== undefined)
        {
            raw += (raw.length > 0 ? ";" : "") + npc.getUniqueId();
            olusan++;

            // Spawn olunca komutana (sana) doğru baksın: her bot kendi konumundan sana döner
            try
            {
                var bakX = pos.x - x;
                var bakZ = pos.z - z;
                var bakYaw = (Math.abs(bakX) > 0.001 || Math.abs(bakZ) > 0.001)
                    ? Math.atan2(-bakX, bakZ) * 180 / Math.PI
                    : yaw;

                // setRotations(pitch, yaw, yawHead)
                npc.setRotations(0, bakYaw, bakYaw);
            }
            catch (err) {}

            // Botu Düzenle > Morph Ekle'de seçilen morph (örn. tavşan)
            if (morphSnbt.length > 0) botaMorphVer(npc, morphSnbt);

            // Botu Düzenle'de seçilen skin (morph'un üstüne uygulanır)
            if (skinYolu.length > 0) skinUygula(npc, skinYolu);

            // Seçilen eşya elinde, zırhlar üzerinde hazır gelsin
            botaKitVer(npc, kit);
        }
    }

    states.setString(KEY_BOTS, raw);
    player.send("§a" + olusan + " bot " + SIRA_BOT + "'lü sıralar halinde dizildi! Komutlar: takip!  dur!  koruma!  saldir! isim  imha!");

    try { player.closeUI(); } catch (err) {}
}

// ---------------------------------------------------
//  3) KOMUT EKRANI
// ---------------------------------------------------
function komutEkraniAc(c)
{
    var player = c.getSubject();
    var korumaAcik = String(player.getStates().getString(KEY_MODE)) === "koruma";

    var ui = mappet.createUI(c, "komutHandler").background();

    var baslik = ui.label("Bota Komut Ver");
    baslik.rxy(0.5, 0.5).ry(0.5, -80).wh(200, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var takip = ui.button("Takip Et!").id("takip");
    takip.rxy(0.5, 0.5).ry(0.5, -50).wh(200, 20).anchor(0.5, 0.5);

    var dur = ui.button("Dur!").id("dur");
    dur.rxy(0.5, 0.5).ry(0.5, -25).wh(200, 20).anchor(0.5, 0.5);

    var koruma = ui.toggle("Koruma!", korumaAcik).id("koruma");
    koruma.rxy(0.5, 0.5).wh(200, 20).anchor(0.5, 0.5);

    var isim = ui.textbox("", 32).id("hedef");
    isim.rxy(0.5, 0.5).ry(0.5, 30).wh(200, 20).anchor(0.5, 0.5);
    isim.tooltip("Saldırılacak oyuncunun ismi", 0);

    var saldir = ui.button("Saldır!").id("saldir");
    saldir.rxy(0.5, 0.5).ry(0.5, 55).wh(200, 20).anchor(0.5, 0.5);

    var beyaz = ui.button("Saldırmayacaklar").id("beyaz");
    beyaz.rxy(0.5, 0.5).ry(0.5, 85).wh(200, 20).anchor(0.5, 0.5);

    var asker = ui.button("Asker!").id("asker");
    asker.rxy(0.5, 0.5).ry(0.5, 110).wh(200, 20).anchor(0.5, 0.5);

    var rahat = ui.button("Rahat!").id("rahat");
    rahat.rxy(0.5, 0.5).ry(0.5, 135).wh(200, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 160).wh(200, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}

function komutHandler(c)
{
    if (!yetkiKontrol(c)) return;

    var player = c.getSubject();
    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();

    if (last === "geri")
    {
        main(c);

        return;
    }

    if (last === "beyaz")
    {
        beyazEkraniAc(c);

        return;
    }

    if (last === "takip" || last === "dur" || last === "asker" || last === "rahat")
    {
        komutCalistir(c, last, "");
    }
    else if (last === "saldir")
    {
        komutCalistir(c, "saldir", String(data.getString("hedef")));
    }
    else if (last === "koruma")
    {
        komutCalistir(c, data.getBoolean("koruma") ? "koruma" : "koruma_kapat", "");
    }
}

// ---------------------------------------------------
//  3b) SALDIRMAYACAKLAR EKRANI
// ---------------------------------------------------
function beyazEkraniAc(c)
{
    var player = c.getSubject();
    var ui = mappet.createUI(c, "beyazHandler").background();

    var baslik = ui.label("Saldırmayacak Kişiler");
    baslik.rxy(0.5, 0.5).ry(0.5, -80).wh(200, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var liste = ui.text(listeMetni(player)).id("liste");
    liste.rxy(0.5, 0.5).ry(0.5, -55).wh(200, 50).anchor(0.5, 0).textAnchor(0.5);

    var isim = ui.textbox("", 32).id("isim");
    isim.rxy(0.5, 0.5).ry(0.5, 20).wh(200, 20).anchor(0.5, 0.5);
    isim.tooltip("Saldırılmayacak kişinin ismi", 0);

    var ekle = ui.button("Ekle").id("ekle");
    ekle.rxy(0.5, 0.5).ry(0.5, 45).wh(200, 20).anchor(0.5, 0.5);

    var cikar = ui.button("Listeden Çıkar").id("cikar");
    cikar.rxy(0.5, 0.5).ry(0.5, 70).wh(200, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 95).wh(200, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}

function beyazHandler(c)
{
    if (!yetkiKontrol(c)) return;

    var player = c.getSubject();
    var uiContext = player.getUIContext();
    var last = uiContext.getLast();
    var data = uiContext.getData();

    if (last === "geri")
    {
        komutEkraniAc(c);

        return;
    }

    if (last !== "ekle" && last !== "cikar") return;

    var isim = String(data.getString("isim")).trim().toLowerCase();

    if (isim.length === 0)
    {
        player.send("§cBir isim yaz!");

        return;
    }

    var l = beyazListe(player);
    var idx = l.indexOf(isim);

    if (last === "ekle")
    {
        if (idx >= 0)
        {
            player.send("§e" + isim + " zaten listede.");
        }
        else
        {
            l.push(isim);
            beyazKaydet(player, l);
            player.send("§a" + isim + " artık saldırı listesinden muaf. Sana vursa da saldırılmayacak.");
        }
    }
    else
    {
        if (idx < 0)
        {
            player.send("§e" + isim + " listede yok.");
        }
        else
        {
            l.splice(idx, 1);
            beyazKaydet(player, l);
            player.send("§e" + isim + " listeden çıkarıldı.");
        }
    }

    uiContext.get("liste").label(listeMetni(player));
    uiContext.get("isim").label("");
}

// ---------------------------------------------------
//  4) ANA DÖNGÜ (her TICK_ARALIK tickte bir)
// ---------------------------------------------------
function botTick(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var states = player.getStates();

    // Yeni bir döngü başladıysa bu eski döngüyü bitir
    if (Number(c.getValue("loop")) !== Number(states.getNumber(KEY_LOOP))) return;

    var mod = String(states.getString(KEY_MODE));

    if (mod === "" || mod === "dur") return;

    // Botu Düzenle ayarlarını oku (hız oranı + kuvvet)
    var ayarHiz = Number(states.getNumber(KEY_HIZ));
    var ayarKuvvet = Number(states.getNumber(KEY_KUVVET));

    HIZ_ORAN = (ayarHiz >= MIN_HIZ) ? ayarHiz / YURUME_HIZ : 1;
    KUVVET_DEGER = (ayarKuvvet > 0) ? ayarKuvvet : 0;

    var n = Number(c.getValue("n"));

    if (isNaN(n)) n = 0;

    c.setValue("n", n + 1);

    // Bot listesini 20 döngüde bir yenile (performans)
    var bots = c.getValue("botlar");

    if (bots === null || bots === undefined || n % 20 === 0)
    {
        bots = getBots(c);
        c.setValue("botlar", bots);
    }

    if (bots.length === 0)
    {
        states.setString(KEY_MODE, "");
        player.send("§eBotların kalmadı, mod kapandı.");

        return;
    }

    var pos = player.getPosition();
    var hp = player.getHp();
    var lastHp = states.getNumber(KEY_LASTHP);
    var hedef = resolveHedef(c, String(states.getString(KEY_HEDEF)));

    // Oyuncu hedefi UUID ile bulunamazsa ismiyle tekrar dene
    if (hedef === null && mod === "saldir")
    {
        try
        {
            var adayAd = String(states.getString(KEY_HEDEFAD));
            var aday = adayAd.length > 0 ? oyuncuBul(c, adayAd) : null;

            if (aday !== null && aday !== undefined && aday.getHp() > 0) hedef = aday;
        }
        catch (err) {}
    }
    var sayac = Number(c.getValue("hsayac"));

    if (isNaN(sayac)) sayac = 0;

    // Botların bu döngüdeki konumları (hem hareket hem ayırma için)
    var pozlar = [];

    for (var pi = 0; pi < bots.length; pi++)
    {
        pozlar.push(bots[pi].getPosition());
    }

    // Listeye sonradan eklenen kişiye saldırma
    if (hedef !== null && korunuyor(player, hedef))
    {
        hedef = null;
        states.setString(KEY_HEDEF, "");
    }

    // ---- Yürüyüş yönünü takip et (botlar bunun ARKASINA geçer) ----
    var hx = Number(c.getValue("hx"));
    var hz = Number(c.getValue("hz"));

    if (isNaN(hx)) hx = 0;
    if (isNaN(hz)) hz = 1;

    var px = c.getValue("px");

    if (px !== null && px !== undefined)
    {
        var ddx = pos.x - Number(px);
        var ddz = pos.z - Number(c.getValue("pz"));
        var dl = Math.sqrt(ddx * ddx + ddz * ddz);

        if (dl > 0.08 && dl < 20)
        {
            hx = hx * 0.7 + (ddx / dl) * 0.3;
            hz = hz * 0.7 + (ddz / dl) * 0.3;

            var hl = Math.sqrt(hx * hx + hz * hz);

            if (hl > 0.01)
            {
                hx /= hl;
                hz /= hl;
            }
        }
    }

    c.setValue("px", pos.x);
    c.setValue("pz", pos.z);
    c.setValue("hx", hx);
    c.setValue("hz", hz);

    // ---- TAKİP ve KORUMA: yeni hedef bul ----
    if (mod === "takip" || mod === "koruma")
    {
        var yeni = null;

        // Sana vuran
        if (hp < lastHp)
        {
            yeni = enYakinSaldirgan(c, player, pos, bots);
        }

        // Sadece KORUMA: senin vurduğun (bu, vuran kişiden öncelikli)
        if (mod === "koruma")
        {
            var vurulan = benimVurdugum(c, player, pos, bots);

            if (vurulan !== null) yeni = vurulan;
        }

        if (yeni !== null)
        {
            var yeniId = String(yeni.getUniqueId());

            if (String(states.getString(KEY_HEDEF)) !== yeniId)
            {
                player.send("§6Botlar hedef aldı: §f" + yeni.getName());
            }

            hedef = yeni;
            sayac = 0;
            states.setString(KEY_HEDEF, yeniId);
        }
    }

    states.setNumber(KEY_LASTHP, hp);

    // Hedefi bırakma kuralları (takip/koruma): çok uzaklaştı ya da süre doldu
    if (hedef !== null && mod !== "saldir")
    {
        sayac++;

        if (sayac > HEDEF_SURE || mesafe(hedef.getPosition(), pos) > 30)
        {
            hedef = null;
            sayac = 0;
            states.setString(KEY_HEDEF, "");
        }
    }

    c.setValue("hsayac", sayac);

    // Saldır modunda hedef gittiyse takibe dön
    if (mod === "saldir" && hedef === null)
    {
        mod = "takip";
        states.setString(KEY_MODE, "takip");
        states.setString(KEY_HEDEF, "");
        player.send("§eHedef kalmadı, botlar arkandan seni takip ediyor.");
    }

    var vurTick = (n % VURUS_ARALIK === 0);

    if (hedef !== null)
    {
        // ---- SALDIRI: hedefin ETRAFINDA kendi yerine YÜRÜ, yakınken gerçek hasar ver ----
        var hpos = hedef.getPosition();
        var halkaSay = 8; // her halkada en fazla 8 bot

        for (var i = 0; i < bots.length; i++)
        {
            var bot = bots[i];
            var bp = pozlar[i];
            var d = mesafe(bp, hpos);

            if (ISINLAN_MESAFE > 0 && d > ISINLAN_MESAFE)
            {
                bot.setPosition(hpos.x, hpos.y, hpos.z);
                continue;
            }

            // Hedefin etrafında bu botun payına düşen nokta
            var ring = Math.floor(i / halkaSay);
            var aci = (i % halkaSay) * (2 * Math.PI / halkaSay) + ring * 0.4;
            var yaricap = 1.6 + ring * 1.1;
            var sx = hpos.x + Math.cos(aci) * yaricap;
            var sz = hpos.z + Math.sin(aci) * yaricap;
            var dSlot = Math.sqrt((bp.x - sx) * (bp.x - sx) + (bp.z - sz) * (bp.z - sz));

            if (dSlot > 0.8)
            {
                yuruNokta(bot, sx, hpos.y, sz, d > 10 ? YURUME_HIZ * 1.3 : YURUME_HIZ);
            }

            if (d <= VURUS_MESAFE && vurTick)
            {
                vur(bot, hedef);
            }
        }
    }
    else
    {
        // ---- TAKİP / KORUMA: oyuncunun ARKASINDA 4'lü sıralar halinde yerine geç ----
        var yx = -hz; // yan yön (yürüme yönüne dik)
        var yz = hx;

        for (var i = 0; i < bots.length; i++)
        {
            var bot = bots[i];
            var bp = pozlar[i];
            var s = dizilim(i, bots.length);
            var derin = ARKA_MESAFE + s.satir * ARALIK;
            var sx = pos.x - hx * derin + yx * s.lat;
            var sz = pos.z - hz * derin + yz * s.lat;
            var dPlayer = mesafe(bp, pos);

            if (ISINLAN_MESAFE > 0 && dPlayer > ISINLAN_MESAFE)
            {
                bot.setPosition(sx, pos.y, sz);
                continue;
            }

            var dk = Math.sqrt((bp.x - sx) * (bp.x - sx) + (bp.z - sz) * (bp.z - sz));

            if (dk > BOT_DURMA)
            {
                var hiz = YURUME_HIZ;

                if (dPlayer > 6) hiz = YURUME_HIZ * 1.4;
                if (dPlayer > 15) hiz = YURUME_HIZ * 1.8;

                yuruNokta(bot, sx, pos.y, sz, hiz);
            }
        }
    }

    // Yakınlaşan botları birbirinden ayır (iç içe girmesinler)
    ayir(bots, pozlar);

    c.scheduleScript("botTick", TICK_ARALIK);
}

// =====================================================================
//  v16: "rahat!" KOMUTU
//
//  Botlar 10'lu sıralar halinde, komutana dönük, YÜRÜYEREK dizilir.
//  Hepsi yerine geçince (ya da en fazla 15 sn sonra) sırayla
//  "EMREDERSİNİZ KOMUTANIM!" yazar.
//  Chat'ten "rahat!" / "bot rahat!" ya da "Bota Komut Ver" ekranındaki
//  "Rahat!" butonuyla çalışır.
// =====================================================================

var RAHAT_SIRA = 10;              // Bir sırada kaç bot (10'lu sıralar)
var RAHAT_ONU = 4;                // İlk sıra komutandan kaç blok ilerde dizilsin
var RAHAT_ARALIK = 1.3;           // Aynı sıradaki botlar arası boşluk (blok)
var RAHAT_SATIR_ARALIK = 1.6;     // Sıralar arası boşluk (blok)
var RAHAT_YAKIN = 0.8;            // Yerine bu kadar yaklaşan bot "yerinde" sayılır
var RAHAT_BEKLEME_MAX = 150;      // En fazla bu kadar döngü bekle (150 x 2 tick = 15 sn), sonra yine de cevap ver
var RAHAT_TICK = 2;               // Rahat döngüsü hızı (tick)

// i. botun 10'lu dizilimdeki yeri: satir = kaçıncı sıra, lat = yana kayma (son sıra da ortalanır)
function rahatDizilim(i, n)
{
    var satir = Math.floor(i / RAHAT_SIRA);
    var sutun = i % RAHAT_SIRA;
    var satirdaki = Math.min(RAHAT_SIRA, n - satir * RAHAT_SIRA);

    return {
        satir: satir,
        lat: (sutun - (satirdaki - 1) / 2) * RAHAT_ARALIK
    };
}

// "rahat!" komutu: dizilim noktasını komutanın bakış yönüne göre sabitler ve döngüyü başlatır
function rahatBaslat(c, bots)
{
    var player = c.getSubject();
    var states = player.getStates();
    var pos = player.getPosition();
    var look = player.getLook();
    var ll = Math.sqrt(look.x * look.x + look.z * look.z);
    var fx = ll > 0.01 ? look.x / ll : 0;
    var fz = ll > 0.01 ? look.z / ll : 1;

    // Takip / koruma / saldır döngüsünü durdurur ve yeni döngü kimliği verir
    // (başka bir komut gelirse rahat döngüsü de kendiliğinden biter)
    modBaslat(c, "dur", "");

    for (var i = 0; i < bots.length; i++)
    {
        yolu_temizle(bots[i]);
    }

    c.setValue("rloop", states.getNumber(KEY_LOOP));
    c.setValue("rax", pos.x);
    c.setValue("ray", pos.y);
    c.setValue("raz", pos.z);
    c.setValue("rfx", fx);
    c.setValue("rfz", fz);
    c.setValue("rn", 0);

    player.send("§a" + bots.length + " bot " + RAHAT_SIRA + "'lu sıralar halinde diziliyor...");

    c.scheduleScript("rahatTick", 1);
}

// Her döngüde botlar kendi yerlerine YÜRÜR; hepsi yerine geçince cevap verirler
function rahatTick(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var states = player.getStates();

    // Başka bir komut verildiyse (takip!, dur!, saldir! ...) bu döngü biter
    if (Number(c.getValue("rloop")) !== Number(states.getNumber(KEY_LOOP))) return;

    var n = Number(c.getValue("rn"));

    if (isNaN(n)) n = 0;

    c.setValue("rn", n + 1);

    var bots = getBots(c);

    if (bots.length === 0) return;

    var ax = Number(c.getValue("rax"));
    var ay = Number(c.getValue("ray"));
    var az = Number(c.getValue("raz"));
    var fx = Number(c.getValue("rfx"));
    var fz = Number(c.getValue("rfz"));
    var yx = -fz; // yan yön (bakış yönüne dik)
    var yz = fx;

    // Hepsi komutana dönük dursun (komutan dizilimin tam karşısında)
    var yaw = Math.atan2(fx, -fz) * 180 / Math.PI;

    var hepsiYerinde = true;
    var pozlar = [];

    for (var i = 0; i < bots.length; i++)
    {
        var bot = bots[i];
        var bp = bot.getPosition();
        var s = rahatDizilim(i, bots.length);
        var ileri = RAHAT_ONU + s.satir * RAHAT_SATIR_ARALIK;
        var sx = ax + fx * ileri + yx * s.lat;
        var sz = az + fz * ileri + yz * s.lat;
        var dk = Math.sqrt((bp.x - sx) * (bp.x - sx) + (bp.z - sz) * (bp.z - sz));

        pozlar.push(bp);

        if (dk > RAHAT_YAKIN)
        {
            hepsiYerinde = false;

            var hiz = YURUME_HIZ;

            if (dk > 6) hiz = YURUME_HIZ * 1.4;
            if (dk > 15) hiz = YURUME_HIZ * 1.8;

            yuruNokta(bot, sx, ay, sz, hiz);
        }
        else
        {
            // Yerine geldi: dur ve komutana dön
            yolu_temizle(bot);

            try { bot.setRotations(0, yaw, yaw); } catch (err) {}
        }
    }

    // Hepsi yerinde ya da süre doldu -> cevap ver ve bitir
    if (hepsiYerinde || n >= RAHAT_BEKLEME_MAX)
    {
        for (var k = 0; k < bots.length; k++)
        {
            yolu_temizle(bots[k]);

            try { bots[k].setRotations(0, yaw, yaw); } catch (err) {}
        }

        rahatEmredersiniz(c, bots);

        return;
    }

    // Yolda birbirine girmesinler
    ayir(bots, pozlar);

    c.scheduleScript("rahatTick", RAHAT_TICK);
}

// Her bot sırayla "EMREDERSİNİZ KOMUTANIM!" der (komutan + ASKER_MESAFE blok içindeki herkes görür)
function rahatEmredersiniz(c, bots)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var alicilar = yakinOyuncular(c, player, ASKER_MESAFE);

    for (var a = 0; a < alicilar.length; a++)
    {
        for (var i = 0; i < bots.length; i++)
        {
            alicilar[a].send("§f<§aBotV" + (i + 1) + "§f> §eEMREDERSİNİZ KOMUTANIM!");
        }

        alicilar[a].send("§7(" + bots.length + " asker sıraya girdi)");
    }
}