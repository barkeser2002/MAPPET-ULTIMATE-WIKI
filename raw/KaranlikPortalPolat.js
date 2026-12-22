// ============================================================================
//  IMPACT MORPH + PORTAL IŞINLANMA MENÜSÜ
// ----------------------------------------------------------------------------
//  * Scripti açınca (SHIFT'e basmana gerek yok): "Hangi evrene gitmek istiyorsun?"
//    menüsü gelir. Eski davranışa dönmek için SHIFT_GEREKLI = true yap.
//     Butona basınca kafanın üstünde yatay dönen bir PORTAL açılır.
//    Portala DEĞDİĞİN anda butonun komutu senin adına çalışır (/warp ...).
//  * YENİ: Işınlanıp VARDIĞIN yerde aynı portal görsel olarak açılır.
//    Bu varış portalı İŞLEVSİZDİR: hiçbir yere ışınlamaz, sadece görüntüdür.
//    Kapatmak için VARIS_PORTALI = false yap.
//  * YENİ - SÜZÜLEREK İNİŞ: Işınlanıp vardığında varış portalı kafanın üstünde açılır,
//    sen portalın içinden başlayıp YAVAŞÇA aşağı süzülürsün (hasar almazsın, yere
//    inince biter). Kapatmak için SUZUL_ACIK = false yap.
//  * YENİ - CHAT KOMUTU: Sohbete  portal! isim  yaz, o portal açılır (butona basmışsın gibi).
//      portal! 1545Koy      portal! (303Mekan)      portal! konsey (baş harfler yeter)
//      portal!              -> kullanabileceğin portal isimlerini listeler
//    "Düzenle"den sonradan eklediğin butonlar da otomatik çalışır.
//    KURULUM: Mappet'te "Chat" tetikleyicisine bu scripti bağla, fonksiyon adı "chat"
//    (ya da "main" bırakabilirsin; main sohbet mesajını kendisi ayırt eder).
//  * YENİ - OYUNCUYA IŞINLAN: Menüdeki "Oyuncuya Işınlan" butonu ya da sohbette
//      portal! oyuncu Ali        (portal! oyuncu -> çevrimiçi oyuncuları listeler)
//    Portal açılır; ona değince Ali'nin O ANKİ konumuna ışınlanırsın (başka boyuttaysa
//    boyut da değişir). Vardığında yine işlevsiz varış portalı açılır.
//    Varsayılan olarak sadece SAHİP kullanır: herkese açmak için OYUNCU_TP_YETKI = "herkes".
//  * SHIFT_GEREKLI = true ise: shift basılıyken menü, shift'siz sadece dönen resim efekti çıkar.
//  * Menünün solundaki "Düzenle" ile kendi butonunu ekleyebilirsin
//    (isim + komut -> Kaydet). Aynı isimle tekrar kaydedersen komutu günceller,
//    "Sil" ile özel butonu silersin.
//
//  Kurulum: Mappet'te script'e bağla (fonksiyon adı "main"). Menüdeki tıklamaları
//  aynı dosyadaki "handler" fonksiyonu işler.
//
//  GÜVENLİK: Butonların komutları sunucu yetkisiyle çalışır ("@s" yerine
//  scripti açan oyuncunun adı konur). Bu yüzden "Düzenle" sadece SAHİBİ içindir. SAHIP_ADI'na kendi
//  oyuncu adını yaz. Boş bırakırsan "Düzenle"ye ilk basan kişi sahip olur.
// ============================================================================

// --- AÇILIŞ ---
var SHIFT_GEREKLI  = false;  // false: script açılınca menü (Düzenle dahil) HER ZAMAN gelir, shift gerekmez
                             // true : eski davranış (shift = menü, shift'siz = sadece dönen resim efekti)

// --- HEDEFLER ---
var VARSAYILAN = [
    { ad: "1545Koy",      komut: "/execute @s ~ ~ ~ /warp 1545koy @s" },
    { ad: "303Mekan",     komut: "/execute @s ~ ~ ~ /warp 303kizilkale @s" },
    { ad: "KonseyKalesi", komut: "/execute @s ~ ~ ~ /warp konsey @s" },
    { ad: "BuzKalesi",   komut: "/execute @s ~ ~ ~ /warp buzkalesi @s" }
];
var MAKS_BUTON     = 12;     // menüdeki en fazla buton (hazır + özel)
var SAHIP_ADI      = "OyuncuAdi"; // Düzenleme yetkisi olan kişi (büyük/küçük harf fark etmez). Boş bırakma!
var YETKILILER     = [];     // Sahibin yanında düzenleme yetkisi verdiğin diğer oyuncular. Örn: ["Ali", "Veli"]
// "Düzenle" butonunu HERKES görür: herkes KENDİNE AİT butonlar ve KENDİ portal resmini ayarlar.
// Kişisel butonlar sadece o oyuncuda görünür ve oyuncunun KENDİ yetkisiyle çalışır.
// Sahip + yetkililer ayrıca "Herkese göster" kutusuyla GENEL buton ekleyebilir (sunucu yetkisiyle çalışır).
var KISISEL_MAKS   = 6;      // her oyuncu en fazla kaç kişisel buton ekleyebilir
var KREDI_YAZISI   = "Bu Scripti Polat Yaptı - İyi RP'ler Dileriz";  // ekranın en üstünde ortada görünür

// --- PORTAL ---
var PORTAL_SURE    = 600;    // hedef portalı kaç tick açık kalsın (20 tick = 1 sn)
var TEMAS_YARICAP  = 1.6;    // portalın yatay temas yarıçapı (blok)
var TEMAS_DIKEY    = 0.6;    // portal yüksekliğine ne kadar yakınken "değdi" sayılsın
var DURATION       = 300;    // shift'siz (sadece görsel) efekt kaç tick sürsün

// --- VARIŞ PORTALI (ışınlandıktan sonra vardığın yerde açılan, İŞLEVSİZ görsel portal) ---
var VARIS_PORTALI       = true;  // true: vardığın yerde aynı portal görsel olarak açılır
var VARIS_PORTAL_SURE   = 200;   // varış portalı kaç tick açık kalsın (200 = 10 sn)
var VARIS_USTU          = 5;     // varış portalı kafanın kaç blok ÜSTÜNDE olsun (yerde istersen -1.7)
var VARIS_BEKLEME_TICK  = 5;     // ışınlanmanın olup olmadığı kaç tick'te bir kontrol edilsin
var VARIS_MAKS_DENEME   = 60;    // en fazla kaç kontrol beklensin (60 x 5 tick = 15 sn). Warp gecikmesi uzunsa artır
var VARIS_UZAKLIK       = 4;     // portaldan bu kadar blok uzaklaşırsan "ışınlandı" sayılır

// --- SÜZÜLEREK İNİŞ (varış portalından yavaşça aşağı) ---
var SUZUL_ACIK     = true;   // false: süzülme yok, sadece varış portalı açılır
var SUZUL_SEVIYE   = 250;    // iniş hızı: 254 = yavaş (~1 blok/sn) | 253 = biraz hızlı (~2 blok/sn)
                             // 255 = havada asılı kalır (inmez), kullanma
var SUZUL_SURE     = 12;     // en fazla kaç saniye süzülsün (yere inince zaten biter)
var SUZUL_PARCACIK = true;   // süzülürken ayaklarının altında bulut efekti
var SUZUL_KONTROL  = 4;      // yere indi mi diye kaç tick'te bir bakılsın

// --- UÇMAYI KAPAT (ışınlanıp varınca) ---
var UCMA_KAPAT     = true;   // true: portala girip ışınlanınca uçma otomatik kapanır
var UCMA_OYUN_MODU = "survival";  // Yaratıcı (creative) moddaysan uçmayı kapatmanın tek yolu oyun modunu değiştirmek.
                             // "survival" veya "adventure" yaz. Oyun modunu hiç değiştirmesin istersen "" yap
                             // (o zaman yaratıcı moddakinin uçması kapanmaz)
var UCMA_KORUMA    = 8;      // uçmayı kapatınca havadan düşerse hasar almasın diye kaç saniye hasar koruması

// --- OYUNCUYA IŞINLAN (portalla) ---
var OYUNCU_TP_YETKI  = "sahip";  // "sahip": sadece sahip kullanır (Düzenle yetkisi olan) | "herkes": herkes kullanır
var OYUNCU_TP_BILDIR = true;     // true: ışınlanılan oyuncuya "X sana ışınlandı" mesajı gider
var OYUNCU_TP_BEKLE  = 3;        // başka boyuta geçişte, boyut değişince konuma kaç tick sonra ışınlanılsın

var KAFA_UZUNLUK   = 1.8;    // ayaktan kafa tepesine yükseklik (oyuncu boyu)
var KAFA_USTU      = 5;      // portalı kafanın kaç blok ÜSTÜNE koysun (yürüyerek girmek için -1.7 yap = yerde)
var FRAME_TICKS    = 2;      // kaç tick'te bir güncellensin (2 = akıcı)
var SPIN_PER_FRAME = -10;    // her karede kaç derece dönsün (negatif = ters yön)
var SCALE          = 7.0;    // resim boyutu
var RANGE          = 96;     // kaç blok uzaktaki oyunculara gösterilsin
var IMG_URL        = "https://i.hizliresim.com/chx2q6uu.png";

var YATIKLIK       = 90;     // 90 = yere paralel. Alttan ters/görünmez görünürse -90 dene
var IMG_Y          = 0.0;    // Pose içi dikey kayma (yatıkken 0 kalsın)
var YAW_FIX        = 0;      // başlangıç yönü ince ayarı

// DÖNÜŞ EKSENİ: "y" -> R = [yatıklık, dönüş, 0] (önerilen) | "z" -> R = [yatıklık, 0, dönüş]
var DONUS_EKSENI   = "y";

var SUNUCU_OLARAK_CALISTIR = true;  // true: komut sunucu yetkisiyle çalışır (@s -> oyuncu adı). Eski davranış için false

var DEBUG          = false;

var K_OZEL  = "portal_ozel";   // SUNUCU state: özel butonlar (JSON)
var K_SAHIP = "portal_sahip";  // SUNUCU state: düzenleme sahibi
var K_KISISEL = "portal_kisisel"; // OYUNCU state: kişisel butonlar (JSON)
var K_RESIM   = "portal_resim";    // OYUNCU state: kişisel portal resmi (URL)
var K_YETKI = "portal_yetki";  // SUNUCU state: menüden verilen yetkiler (JSON)
var MAKS_YETKILI = 30;         // menüden en fazla kaç kişiye yetki verilebilir

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function jsonOku(c, anahtar)
{
    try
    {
        var r = String(c.getServer().getStates().getString(anahtar));

        if (r === "" || r === "null" || r === "undefined") return [];

        var a = JSON.parse(r);

        return Array.isArray(a) ? a : [];
    }
    catch (err)
    {
        return [];
    }
}

function ozelButonlar(c)
{
    var l = jsonOku(c, K_OZEL);
    var temiz = [];

    for (var i = 0; i < l.length; i++)
    {
        if (l[i] && typeof l[i].ad === "string" && typeof l[i].komut === "string") temiz.push(l[i]);
    }

    return temiz;
}

function ozelYaz(c, liste)
{
    c.getServer().getStates().setString(K_OZEL, JSON.stringify(liste));
}

// Oyuncunun kendi kişisel butonları
function kisiselButonlar(p)
{
    try
    {
        var r = String(p.getStates().getString(K_KISISEL));

        if (r === "" || r === "null" || r === "undefined") return [];

        var a = JSON.parse(r);
        var temiz = [];

        if (!Array.isArray(a)) return [];

        for (var i = 0; i < a.length; i++)
        {
            if (a[i] && typeof a[i].ad === "string" && typeof a[i].komut === "string") temiz.push(a[i]);
        }

        return temiz;
    }
    catch (err)
    {
        return [];
    }
}

function kisiselYaz(p, liste)
{
    p.getStates().setString(K_KISISEL, JSON.stringify(liste));
}

// Oyuncunun menüde göreceği tüm butonlar: hazır + genel + KENDİ kişisel butonları
function hedefleriAl(c, p)
{
    var l = VARSAYILAN.concat(ozelButonlar(c));

    if (p)
    {
        var k = kisiselButonlar(p);

        for (var i = 0; i < k.length; i++) l.push({ ad: k[i].ad, komut: k[i].komut, kisisel: true });
    }

    return l.slice(0, MAKS_BUTON);
}

// Oyuncunun portal resmi (kendi ayarladığı, yoksa varsayılan)
function resimUrl(p)
{
    try
    {
        var r = String(p.getStates().getString(K_RESIM)).trim();

        if (resimGecerli(r)) return r;
    }
    catch (err) {}

    return IMG_URL;
}

// Resim adresi güvenli mi? (NBT'yi bozacak tırnak/ters bölü/boşluk olmasın)
function resimGecerli(u)
{
    return /^https?:\/\/[^\s"'\\]{4,200}$/.test(String(u));
}

// Asıl sahip mi? (Yetkileri sadece sahip verip alabilir)
function sahipMi(c, p)
{
    var ad = String(p.getName());

    if (SAHIP_ADI !== "") return ad.toLowerCase() === SAHIP_ADI.toLowerCase();

    var kayitli = String(c.getServer().getStates().getString(K_SAHIP));

    return kayitli === "" || kayitli === "null" || kayitli === ad;
}

// Menüden verilen yetkiler: [{ ad, duzenle, tp }]
function yetkiListesi(c)
{
    var l = jsonOku(c, K_YETKI);
    var temiz = [];

    for (var i = 0; i < l.length; i++)
    {
        if (l[i] && typeof l[i].ad === "string") temiz.push(l[i]);
    }

    return temiz;
}

function yetkiYaz(c, liste)
{
    c.getServer().getStates().setString(K_YETKI, JSON.stringify(liste));
}

function yetkiBul(c, ad)
{
    var l = yetkiListesi(c);
    var k = String(ad).toLowerCase();

    for (var i = 0; i < l.length; i++)
    {
        if (l[i].ad.toLowerCase() === k) return l[i];
    }

    return null;
}

// Koddaki YETKILILER listesindekiler her şeye yetkilidir
function statikYetkili(ad)
{
    var k = String(ad).toLowerCase();

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (k === String(YETKILILER[i]).toLowerCase()) return true;
    }

    return false;
}

function duzenleyebilirMi(c, p)
{
    if (sahipMi(c, p)) return true;
    if (statikYetkili(p.getName())) return true;

    var r = yetkiBul(c, p.getName());

    return !!(r && r.duzenle);
}

function tpYetkisiVar(c, p)
{
    if (sahipMi(c, p)) return true;
    if (statikYetkili(p.getName())) return true;

    var r = yetkiBul(c, p.getName());

    return !!(r && r.tp);
}

function sahipligiAl(c, p)
{
    if (SAHIP_ADI !== "") return;

    var st = c.getServer().getStates();
    var kayitli = String(st.getString(K_SAHIP));

    if (kayitli === "" || kayitli === "null") st.setString(K_SAHIP, String(p.getName()));
}

// Ekranın en üstünde, ortada kredi yazısı
function krediYaz(ui)
{
    var k = ui.label(KREDI_YAZISI);

    k.rx(0.5, -150).ry(0, 10).wh(300, 16);
    k.labelAnchor(0.5, 0.5);
    k.color(0xffd700).background(0x88000000);

    return k;
}

function gecerliIsim(isim)
{
    return /^[A-Za-z0-9_]{1,16}$/.test(String(isim));
}

function ortaYazi(ui, metin, y, id)
{
    var l = ui.label(metin);

    if (id) l.id(id);

    l.rx(0.5, -150).ry(0.5, y).wh(300, 20);
    l.labelAnchor(0.5, 0.5);

    return l;
}

function dugme(ui, metin, id, x, y, w)
{
    var b = ui.button(metin);

    b.id(id);
    b.rx(0.5, x).ry(0.5, y).wh(w, 20);

    return b;
}

function durumYaz(ctx, mesaj, basarili)
{
    var d = ctx.get("durum");

    d.label(mesaj);
    d.color(basarili ? 0x55ff55 : 0xff5555);
}

// ---------------------------------------------------
//  PORTAL GÖRÜNTÜSÜ
// ---------------------------------------------------
function buildMorph(rx, ry, rz, url) {
    return mappet.createMorph(
        '{RemoveParentSpace:1b,Pose:{P:[0.0f,' + IMG_Y.toFixed(3) + 'f,0.0f],'
      + 'R:[' + rx.toFixed(3) + 'f,' + ry.toFixed(3) + 'f,' + rz.toFixed(3) + 'f],'
      + 'S:[' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f]},'
      + 'Texture:"' + url + '",Name:"blockbuster.image",ForcedSettings:0b}'
    );
}

// Oyuncunun bulunduğu boyutun (dünyanın) numarası; okunamazsa null
function boyutAl(p)
{
    try
    {
        return p.getDimension();
    }
    catch (err)
    {
        try
        {
            return p.getWorld().getDimensionId();
        }
        catch (err2)
        {
            return null;
        }
    }
}

// Portalı oyuncunun kafasının üstünde açar. komut verilirse portala değince çalışır.
// sure ve ust verilmezse normal değerler (PORTAL_SURE / DURATION ve KAFA_USTU) kullanılır.
function portalBaslat(c, p, komut, sure, ust)
{
    var pos = p.getPosition();
    var yukseklik = (ust === undefined || ust === null) ? KAFA_USTU : ust;
    var x = Math.floor(pos.x) + 0.5;
    var y = pos.y + KAFA_UZUNLUK + yukseklik;
    var z = Math.floor(pos.z) + 0.5;
    var toplamSure = sure ? sure : (komut ? PORTAL_SURE : DURATION);

    // Portal, oyuncunun şu an bulunduğu dünyada (boyutta) açılır
    var dunya = null;

    try { dunya = p.getWorld(); } catch (err) {}

    if (DEBUG) p.send("§e[portal] basladi -> " + x + " " + y + " " + z);

    spinFrame(c, String(p.getName()), x, y, z, 0, komut, toplamSure, dunya, resimUrl(p));
}

// Komutu çalıştırır. Sunucu yetkisiyle çalıştırılırsa "@s" oyuncunun adıyla
// değiştirilir; böylece /execute ve /warp gibi yetki isteyen komutlar da çalışır.
function komutuCalistir(c, p, komut)
{
    // Oyuncuya ışınlanma portalı: komut yerine { tp: "oyuncuAdi" } nesnesi gelir
    if (typeof komut === "object")
    {
        if (komut.tp !== undefined) return oyuncuyaIsinla(c, p, komut.tp);

        // Kişisel buton: komut oyuncunun KENDİ yetkisiyle çalışır (sunucu yetkisi verilmez)
        p.executeCommand(String(komut.cmd).replace(/^\/+/, ""));

        return true;
    }

    var ad = String(p.getName());

    if (SUNUCU_OLARAK_CALISTIR)
    {
        var hazir = String(komut).replace(/@s(?![A-Za-z0-9_])/g, ad);
        var sonuc = c.executeCommand(hazir);

        if (DEBUG) p.send("§e[portal] komut: " + hazir + " -> sonuç " + sonuc);
    }
    else
    {
        p.executeCommand(komut);
    }

    return true;
}

function temasVar(p, x, y, z)
{
    var pp = p.getPosition();
    var dx = pp.x - x;
    var dz = pp.z - z;

    if (dx * dx + dz * dz > TEMAS_YARICAP * TEMAS_YARICAP) return false;

    return pp.y <= y + TEMAS_DIKEY && pp.y + KAFA_UZUNLUK >= y - TEMAS_DIKEY;
}

// ---------------------------------------------------
//  VARIŞ PORTALI (işlevsiz, sadece görsel)
//  Işınlanma komutu çalışınca oyuncu uzaklaşana kadar (ya da boyut değişene
//  kadar) bekler; vardığı yerde aynı portalı SADECE GÖRÜNTÜ olarak açar.
//  Bu portalda komut yoktur ve temas kontrol edilmez: hiçbir yere ışınlamaz.
// ---------------------------------------------------
function varisPortaliBekle(c, ad, ox, oy, oz, boyut, deneme)
{
    c.scheduleScript(VARIS_BEKLEME_TICK, function (ctx) {
        var q = ctx.getServer().getPlayer(ad);

        if (!q) return;

        var pp = q.getPosition();
        var dx = pp.x - ox;
        var dy = pp.y - oy;
        var dz = pp.z - oz;
        var uzaklik = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var yeniBoyut = boyutAl(q);
        var boyutDegisti = (boyut !== null && yeniBoyut !== null && yeniBoyut !== boyut);

        if (uzaklik > VARIS_UZAKLIK || boyutDegisti)
        {
            if (DEBUG) q.send("§e[portal] varis portali aciliyor");

            // Varış portalı açılır + süzülerek iniş (portal komutsuz: sadece görüntü)
            if (boyutDegisti)
            {
                // Başka boyut: oyuncu konuma birkaç tick sonra taşınıyor, onu bekle
                ctx.scheduleScript(OYUNCU_TP_BEKLE + 3, function (c2) { varisAnimasyonu(c2, ad); });
            }
            else
            {
                varisAnimasyonu(ctx, ad);
            }

            return;
        }

        // Henüz ışınlanmadı (warp gecikmeli olabilir): tekrar bak
        if (deneme < VARIS_MAKS_DENEME) varisPortaliBekle(ctx, ad, ox, oy, oz, boyut, deneme + 1);
    });
}

// ---------------------------------------------------
//  SÜZÜLEREK İNİŞ
//  Varış portalını açar, oyuncuyu portalın içine alır ve yavaşça aşağı süzdürür.
//  (1.12.2'de levitation seviye 254 = negatif seviye = yavaş aşağı süzülme)
// ---------------------------------------------------
// Oyuncunun uçmasını kapatır (yaratıcı moddakilerin uçması bozulmaz)
function ucmayiKapat(c, q, ad)
{
    if (!UCMA_KAPAT) return;

    try
    {
        var cap = q.getMinecraftEntity().field_71075_bZ;   // PlayerCapabilities

        if (cap.field_75098_d)         // yaratıcı moddaysa
        {
            if (UCMA_OYUN_MODU !== "")
            {
                c.executeCommand("gamemode " + UCMA_OYUN_MODU + " " + ad);
                q.send("§e[Portal] §fUçma kapatıldı (oyun modun " + UCMA_OYUN_MODU + " yapıldı).");
            }
            else
            {
                cap.field_75100_b = false; // en azından havada uçuşu kes
                q.getMinecraftEntity().func_71016_p();
            }
        }
        else
        {
            cap.field_75100_b = false; // isFlying
            cap.field_75101_c = false; // allowFlying
            q.getMinecraftEntity().func_71016_p();   // oyuncuya güncel yetenekleri gönder
        }
    }
    catch (err)
    {
        mappet.getLogger().error("ucma kapatilamadi: " + err);
    }

    // Havadayken uçma kapanınca düşme hasarı almasın
    c.executeCommand("effect " + ad + " minecraft:resistance " + UCMA_KORUMA + " 4 true");
}

function varisAnimasyonu(c, ad)
{
    var q = c.getServer().getPlayer(ad);

    if (!q) return;

    ucmayiKapat(c, q, ad);

    var pos = q.getPosition();
    var portalY = pos.y + KAFA_UZUNLUK + VARIS_USTU;
    var x = Math.floor(pos.x) + 0.5;
    var z = Math.floor(pos.z) + 0.5;

    // Varış portalı (işlevsiz, sadece görüntü) kafanın üstünde açılır
    portalBaslat(c, q, null, VARIS_PORTAL_SURE, VARIS_USTU);

    // Süzülme kapalıysa ya da portal yerdeyse (VARIS_USTU < 1) animasyon yok
    if (!SUZUL_ACIK || VARIS_USTU < 1) return;

    // Oyuncuyu portalın içine al
    q.setPosition(x, portalY - 1.0, z);

    c.executeCommand("effect " + ad + " minecraft:levitation " + SUZUL_SURE + " " + SUZUL_SEVIYE + " true");
    // Düşme hasarına karşı güvence
    c.executeCommand("effect " + ad + " minecraft:resistance " + (SUZUL_SURE + 3) + " 4 true");

    q.send("§b[Portal] §fPortaldan süzülerek iniyorsun...");

    suzulKontrol(c, ad, 0);
}

// Her SUZUL_KONTROL tick'te: bulut efekti çıkar, yere indiyse levitation'ı kaldır
function suzulKontrol(c, ad, tick)
{
    c.scheduleScript(SUZUL_KONTROL, function (ctx) {
        var q = ctx.getServer().getPlayer(ad);

        if (!q) return;

        var gecen = tick + SUZUL_KONTROL;
        var pp = q.getPosition();

        if (SUZUL_PARCACIK)
        {
            ctx.executeCommand("particle cloud " + pp.x.toFixed(2) + " " + pp.y.toFixed(2) + " " + pp.z.toFixed(2) + " 0.3 0.1 0.3 0.01 6");
        }

        var yerde = false;

        try { yerde = !!q.getMinecraftEntity().field_70122_E; } catch (err) {}

        // İlk tick'lerde henüz havadayken yanlış "yerde" okumasın
        if ((yerde && gecen >= 10) || gecen >= SUZUL_SURE * 20)
        {
            ctx.executeCommand("effect " + ad + " minecraft:levitation 0");

            return;
        }

        suzulKontrol(ctx, ad, gecen);
    });
}

function spinFrame(c, ad, x, y, z, tick, komut, sure, dunya, url)
{
    if (tick >= sure) return;

    // Portala değdi mi? (sadece komutlu portalda)
    if (komut)
    {
        var p = c.getServer().getPlayer(ad);

        if (!p) return;

        if (temasVar(p, x, y, z))
        {
            p.send("§a[Portal] Portala değdin, ışınlanıyorsun...");

            // Işınlanmadan ÖNCEKİ konum ve boyut (varış portalı için karşılaştırılır)
            var once = p.getPosition();
            var oncekiBoyut = boyutAl(p);

            try
            {
                var basarili = komutuCalistir(c, p, komut);

                if (VARIS_PORTALI && basarili !== false) varisPortaliBekle(c, ad, once.x, once.y, once.z, oncekiBoyut, 0);
            }
            catch (err)
            {
                mappet.getLogger().error("portal komut hatası (" + komut + "): " + err);
                p.send("§c[Portal] Komut çalıştırılamadı (sunucu loguna bakın).");
            }

            return; // portal bir kez kullanılır, kapanır
        }
    }

    var world = dunya ? dunya : c.getWorld();
    var spin = ((tick / FRAME_TICKS) * SPIN_PER_FRAME) % 360;
    var ry = 0, rz = 0;

    if (DONUS_EKSENI === "z") rz = spin;
    else                      ry = spin;

    world.displayMorph(buildMorph(YATIKLIK, ry, rz, url), FRAME_TICKS + 2, x, y, z, YAW_FIX, 0, RANGE, null);

    c.scheduleScript(FRAME_TICKS, function (ctx) {
        spinFrame(ctx, ad, x, y, z, tick + FRAME_TICKS, komut, sure, dunya, url);
    });
}

// ---------------------------------------------------
//  OYUNCUYA IŞINLAN (portalla)
//  Menüden "Oyuncuya Işınlan" ya da sohbetten  portal! oyuncu isim
//  Portal açılır, ona değince hedef oyuncunun O ANKİ konumuna ışınlanırsın
//  (başka boyuttaysa boyut da değişir). Vardığında işlevsiz varış portalı açılır.
// ---------------------------------------------------

// Bu kişi oyuncuya ışınlanabilir mi?
function oyuncuTpIzinli(c, p)
{
    if (OYUNCU_TP_YETKI === "herkes") return true;

    return tpYetkisiVar(c, p);   // sahip + yetki verilenler
}

// Çevrimiçi oyuncu isimleri (haric = listeden çıkarılacak isim, örn. kendin)
function cevrimiciIsimler(c, haric)
{
    var out = [];
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.length; i++)
    {
        var ad = String(liste[i].getName());

        if (ad !== haric) out.push(ad);
    }

    return out;
}

// İsimden oyuncu bulur (büyük/küçük harf fark etmez, baş harfler yeter).
// Dönüş: { ad: "Ali" } | { belirsiz: ["Ali", "Alp"] } | null
function oyuncuBulIsim(c, isim)
{
    var kucuk = String(isim).toLowerCase();

    if (kucuk === "") return null;

    var adlar = cevrimiciIsimler(c, "");
    var kismi = [];

    for (var i = 0; i < adlar.length; i++)
    {
        var k = adlar[i].toLowerCase();

        if (k === kucuk) return { ad: adlar[i] };
        if (k.indexOf(kucuk) === 0) kismi.push(adlar[i]);
    }

    if (kismi.length === 1) return { ad: kismi[0] };
    if (kismi.length > 1) return { belirsiz: kismi };

    return null;
}

function boyutNo(e)
{
    try
    {
        return e.getDimension();
    }
    catch (err)
    {
        return null;
    }
}

// p oyuncusunu hedefAd oyuncusunun şu anki konumuna ışınlar.
// Dönüş: false = ışınlanamadı (hedef çevrimdışı vb.), true = ışınlandı
function oyuncuyaIsinla(c, p, hedefAd)
{
    var ben = String(p.getName());
    var t = c.getServer().getPlayer(hedefAd);

    if (!t)
    {
        p.send("§c[Portal] '" + hedefAd + "' artık çevrimiçi değil, ışınlanamadın.");

        return false;
    }

    if (String(t.getName()) === ben)
    {
        p.send("§c[Portal] Kendine ışınlanamazsın.");

        return false;
    }

    var tp = t.getPosition();
    var benimBoyut = boyutNo(p);
    var hedefBoyut = boyutNo(t);

    if (benimBoyut !== null && hedefBoyut !== null && benimBoyut !== hedefBoyut)
    {
        // Başka boyut: önce boyutu değiştir, biraz sonra hedefin o anki konumuna git
        p.setDimension(hedefBoyut);

        c.scheduleScript(OYUNCU_TP_BEKLE, function (ctx) {
            var q = ctx.getServer().getPlayer(ben);
            var h = ctx.getServer().getPlayer(hedefAd);

            if (!q || !h) return;

            var hp = h.getPosition();

            q.setPosition(hp.x, hp.y, hp.z);
        });
    }
    else
    {
        p.setPosition(tp.x, tp.y, tp.z);
    }

    p.send("§a[Portal] " + String(t.getName()) + " oyuncusuna ışınlandın.");

    if (OYUNCU_TP_BILDIR) t.send("§e[Portal] §f" + ben + " §esana ışınlandı.");

    return true;
}

// Oyuncuya ışınlanma portalını açar
function portalOyuncuAc(c, p, hedefAd)
{
    portalBaslat(c, p, { tp: String(hedefAd) });
    p.send("§a[Portal] " + hedefAd + " oyuncusuna portal açıldı. Portala değince ışınlanacaksın.");
}

// Sohbet:  portal! oyuncu isim   (isim yoksa çevrimiçi oyuncuları listeler)
function oyuncuKomutu(c, p, istenen)
{
    if (!oyuncuTpIzinli(c, p))
    {
        p.send("§c[Portal] Oyuncuya ışınlanma yetkin yok.");

        return;
    }

    var ben = String(p.getName());

    if (istenen === "")
    {
        var adlar = cevrimiciIsimler(c, ben);

        p.send("§6[Portal] Kullanım: §fportal! oyuncu isim");
        p.send("§6[Portal] Çevrimiçi: §f" + (adlar.length > 0 ? adlar.join(", ") : "(senden başka kimse yok)"));

        return;
    }

    var sonuc = oyuncuBulIsim(c, istenen);

    if (sonuc === null)
    {
        p.send("§c[Portal] '" + istenen + "' adında çevrimiçi oyuncu yok.");

        return;
    }

    if (sonuc.belirsiz)
    {
        p.send("§e[Portal] '" + istenen + "' birden fazla oyuncuya uyuyor: §f" + sonuc.belirsiz.join(", "));

        return;
    }

    if (sonuc.ad === ben)
    {
        p.send("§c[Portal] Kendine ışınlanamazsın.");

        return;
    }

    portalOyuncuAc(c, p, sonuc.ad);
}

// Menüdeki "Oyuncuya Işınlan" ekranı
function tpEkraniAc(c, p)
{
    if (!oyuncuTpIzinli(c, p))
    {
        p.send("§c[Portal] Oyuncuya ışınlanma yetkin yok.");

        return;
    }

    var isimler = cevrimiciIsimler(c, String(p.getName()));
    var ui = mappet.createUI(c, "handler").background();

    krediYaz(ui);
    ortaYazi(ui, "Hangi oyuncuya ışınlanmak istiyorsun?", -100);

    if (isimler.length > 0)
    {
        var liste = ui.stringList(isimler, 0);

        liste.id("oyuncu_liste");
        liste.background(0x88000000);
        liste.rx(0.5, -150).ry(0.5, -76).wh(300, 84);
    }
    else
    {
        ortaYazi(ui, "Çevrimiçi başka oyuncu yok.", -40);
    }

    ortaYazi(ui, "Ya da ismini yaz:", 10);

    var ad = ui.textbox();

    ad.id("oyuncu_ad");
    ad.maxLength(32);
    ad.updateDelay(100);
    ad.rx(0.5, -150).ry(0.5, 32).wh(300, 20);

    ortaYazi(ui, "", 56, "durum");

    dugme(ui, "Portal Aç", "tp_ac", -150, 80, 145);
    dugme(ui, "Yenile", "tp_yenile", 5, 80, 145);
    dugme(ui, "Geri", "geri", -150, 104, 300);

    p.openUI(ui, true);
}

// "Portal Aç" butonuna basılınca: yazılan isim, yoksa listeden seçilen oyuncu
function tpSec(c, p, ctx)
{
    if (!oyuncuTpIzinli(c, p)) return;

    var data = ctx.getData();
    var yazilan = "";
    var secilen = "";

    try { yazilan = String(data.getString("oyuncu_ad")).trim(); } catch (err) {}

    try
    {
        if (data.has("oyuncu_liste")) secilen = String(data.getString("oyuncu_liste")).trim();
    }
    catch (err) {}

    var istenen = yazilan !== "" ? yazilan : secilen;

    if (istenen === "")
    {
        durumYaz(ctx, "Listeden bir oyuncu seç ya da ismini yaz.", false);

        return;
    }

    var sonuc = oyuncuBulIsim(c, istenen);

    if (sonuc === null)
    {
        durumYaz(ctx, "'" + istenen + "' çevrimiçi değil.", false);

        return;
    }

    if (sonuc.belirsiz)
    {
        durumYaz(ctx, "Birden fazla uyuyor: " + sonuc.belirsiz.join(", "), false);

        return;
    }

    if (sonuc.ad === String(p.getName()))
    {
        durumYaz(ctx, "Kendine ışınlanamazsın.", false);

        return;
    }

    p.closeUI();
    portalOyuncuAc(c, p, sonuc.ad);
}

// ---------------------------------------------------
//  CHAT KOMUTU:  portal! isim
// ---------------------------------------------------

// İsmi karşılaştırmak için sadeleştirir: küçük harf, Türkçe karakter yok, boşluk/noktalama yok
function isimAnahtari(metin)
{
    var harita = {
        "\u00e7": "c", "\u00c7": "c", "\u011f": "g", "\u011e": "g",
        "\u0131": "i", "\u0130": "i", "\u00f6": "o", "\u00d6": "o",
        "\u015f": "s", "\u015e": "s", "\u00fc": "u", "\u00dc": "u"
    };
    var s = String(metin);
    var out = "";

    for (var i = 0; i < s.length; i++)
    {
        var ch = s.charAt(i);

        out += (harita[ch] !== undefined) ? harita[ch] : ch;
    }

    return out.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Hazır + sonradan eklenen butonlar arasından ismi bulur.
// Dönüş: { hedef: buton } | { belirsiz: [butonlar] } | null
function hedefBul(c, p, isim)
{
    var liste = hedefleriAl(c, p);
    var a = isimAnahtari(isim);

    if (a === "") return null;

    // 1) Tam eşleşme
    for (var i = 0; i < liste.length; i++)
    {
        if (isimAnahtari(liste[i].ad) === a) return { hedef: liste[i] };
    }

    // 2) Baş harflerle eşleşme (tek bir sonuç varsa)
    var adaylar = [];

    for (var j = 0; j < liste.length; j++)
    {
        if (isimAnahtari(liste[j].ad).indexOf(a) === 0) adaylar.push(liste[j]);
    }

    if (adaylar.length === 1) return { hedef: adaylar[0] };
    if (adaylar.length > 1) return { belirsiz: adaylar };

    return null;
}

function isimListesi(liste)
{
    var adlar = [];

    for (var i = 0; i < liste.length; i++) adlar.push(liste[i].ad);

    return adlar.join(", ");
}

// Sohbet mesajı "portal! isim" ise o portalı açar (Mappet "Chat" tetikleyicisi)
function chat(c)
{
    var p = c.getSubject();

    if (!p) return;

    var msg = "";

    try { msg = String(c.getValue("message")); } catch (err) { return; }

    // "portal! isim", "Portal!isim", "portal ! (isim)" hepsi kabul
    var m = msg.trim().match(/^portal\s*!\s*(.*)$/i);

    if (!m) return; // normal sohbet, karışma

    try { c.cancel(); } catch (err) {} // komut mesajı sohbette görünmesin

    var isim = String(m[1]).replace(/[()\[\]<>"'@]/g, " ").trim();
    var tum = hedefleriAl(c, p);

    if (isim === "" || isimAnahtari(isim) === "liste")
    {
        p.send("§6[Portal] Kullanım: §fportal! isim");
        p.send("§6[Portal] Portallar: §f" + isimListesi(tum));

        return;
    }

    // portal! oyuncu isim  -> oyuncuya ışınlanma portalı
    var om = isim.match(/^oyuncu(?:\s+(.*))?$/i);

    if (om)
    {
        oyuncuKomutu(c, p, om[1] ? String(om[1]).trim() : "");

        return;
    }

    var sonuc = hedefBul(c, p, isim);

    if (sonuc === null)
    {
        p.send("§c[Portal] '" + isim + "' adında portal yok.");
        p.send("§6[Portal] Portallar: §f" + isimListesi(tum));

        return;
    }

    if (sonuc.belirsiz)
    {
        p.send("§e[Portal] '" + isim + "' birden fazla portala uyuyor: §f" + isimListesi(sonuc.belirsiz));

        return;
    }

    portalAc(c, p, sonuc.hedef);
}

// ---------------------------------------------------
//  GİRİŞ NOKTASI
// ---------------------------------------------------
function main(c)
{
    // Chat tetikleyicisi "main"e bağlıysa menü/portal AÇMA, mesajı chat() işlesin
    var gelen = null;

    try { gelen = c.getValue("message"); } catch (err) {}

    if (gelen !== null && gelen !== undefined)
    {
        chat(c);

        return;
    }

    var s = c.getSubject();

    if (s === null) return;

    if (!SHIFT_GEREKLI || s.isSneaking())
    {
        menuAc(c, s);   // ışınlanma menüsü (SHIFT_GEREKLI = false iken shift'siz de açılır)
        return;
    }

    portalBaslat(c, s, null);   // shift gerekli ve basılı değil: sadece görsel efekt
}

// ---------------------------------------------------
//  EKRANLAR
// ---------------------------------------------------
function menuAc(c, p)
{
    var hedefler = hedefleriAl(c, p);
    var ui = mappet.createUI(c, "handler").background();

    krediYaz(ui);
    ortaYazi(ui, "Hangi evrene gitmek istiyorsun?", -78);

    for (var i = 0; i < hedefler.length; i++)
    {
        var x = (i % 2 === 0) ? -150 : 5;
        var y = -52 + Math.floor(i / 2) * 24;

        dugme(ui, hedefler[i].ad, "h_" + i, x, y, 145);
    }

    // Oyuncuya ışınlan butonu: hedef butonların altında
    if (oyuncuTpIzinli(c, p))
    {
        var satirSayisi = Math.ceil(hedefler.length / 2);

        dugme(ui, "Oyuncuya Işınlan", "tp_menu", -150, -52 + satirSayisi * 24 + 4, 300);
    }

    // Düzenle: herkes görür (herkes kendi butonlarını ve resmini ayarlar)
    {
        var d = ui.button("Düzenle").id("duzenle");

        d.rx(0, 5).ry(0.5, -10).wh(70, 20);
    }

    // Yetkiler butonu: sadece sahip görür
    if (sahipMi(c, p))
    {
        var y = ui.button("Yetkiler").id("yetkiler");

        y.rx(0, 5).ry(0.5, 14).wh(70, 20);
    }

    p.openUI(ui);
}

// ---------------------------------------------------
//  YETKİLER EKRANI (sadece sahip)
//  Oyuncuya "Düzenle" ve/veya "Oyuncuya Işınlan" yetkisi verir / alır.
// ---------------------------------------------------
function yetkiMetni(c)
{
    var l = yetkiListesi(c);

    if (l.length === 0) return "§7Henüz kimseye yetki verilmedi.";

    var s = [];

    for (var i = Math.max(0, l.length - 3); i < l.length; i++)
    {
        var n = [];

        if (l[i].duzenle) n.push("Düzenle");
        if (l[i].tp) n.push("Işınlan");

        s.push("§a" + l[i].ad + " §7(" + n.join(", ") + ")");
    }

    return "§6Yetkililer (" + l.length + "): " + (l.length > 3 ? "§8son 3 gösteriliyor\n" : "\n") + s.join("\n");
}

function yetkiEkraniAc(c, p)
{
    if (!sahipMi(c, p)) return;

    var isimler = cevrimiciIsimler(c, String(p.getName()));
    var ui = mappet.createUI(c, "handler").background();

    krediYaz(ui);
    ortaYazi(ui, "Yetki Yönetimi", -112);

    var t = ui.text(yetkiMetni(c));

    t.rx(0.5, -150).ry(0.5, -94).wh(300, 44);

    if (isimler.length > 0)
    {
        var liste = ui.stringList(isimler, 0);

        liste.id("yetki_liste");
        liste.background(0x88000000);
        liste.rx(0.5, -150).ry(0.5, -46).wh(300, 60);
    }
    else
    {
        ortaYazi(ui, "Çevrimiçi başka oyuncu yok, ismi elle yaz.", -26);
    }

    var ad = ui.textbox();

    ad.id("yetki_ad");
    ad.maxLength(16);
    ad.updateDelay(100);
    ad.tooltip("Oyuncu ismi (boşsa listedeki seçili oyuncu)", 0);
    ad.rx(0.5, -150).ry(0.5, 18).wh(300, 20);

    var t1 = ui.toggle("Düzenle yetkisi", true).id("t_duzenle");

    t1.rx(0.5, -150).ry(0.5, 42).wh(145, 20);

    var t2 = ui.toggle("Işınlanma yetkisi", true).id("t_tp");

    t2.rx(0.5, 5).ry(0.5, 42).wh(145, 20);

    ortaYazi(ui, "", 66, "durum");

    dugme(ui, "Yetki Ver", "yetki_ver", -150, 88, 145);
    dugme(ui, "Yetkiyi Al", "yetki_al", 5, 88, 145);
    dugme(ui, "Geri", "geri", -150, 112, 300);

    p.openUI(ui, true);
}

// Yazılan isim, yoksa listeden seçilen oyuncu
function yetkiHedefIsmi(ctx)
{
    var data = ctx.getData();
    var yazilan = "";
    var secilen = "";

    try { yazilan = String(data.getString("yetki_ad")).trim(); } catch (err) {}

    try
    {
        if (data.has("yetki_liste")) secilen = String(data.getString("yetki_liste")).trim();
    }
    catch (err) {}

    return yazilan !== "" ? yazilan : secilen;
}

function yetkiVer(c, p, ctx)
{
    if (!sahipMi(c, p)) return;

    var isim = yetkiHedefIsmi(ctx);

    if (!gecerliIsim(isim))
    {
        durumYaz(ctx, "Geçerli bir oyuncu ismi yaz ya da listeden seç.", false);

        return;
    }

    var duzenle = false;
    var tp = false;

    try { duzenle = !!ctx.getData().getBoolean("t_duzenle"); } catch (err) {}
    try { tp = !!ctx.getData().getBoolean("t_tp"); } catch (err) {}

    if (!duzenle && !tp)
    {
        durumYaz(ctx, "En az bir yetkiyi işaretle.", false);

        return;
    }

    if (isim.toLowerCase() === String(p.getName()).toLowerCase())
    {
        durumYaz(ctx, "Sen zaten sahipsin.", false);

        return;
    }

    var l = yetkiListesi(c);
    var bulundu = -1;

    for (var i = 0; i < l.length; i++)
    {
        if (l[i].ad.toLowerCase() === isim.toLowerCase()) bulundu = i;
    }

    if (bulundu === -1 && l.length >= MAKS_YETKILI)
    {
        durumYaz(ctx, "En fazla " + MAKS_YETKILI + " kişiye yetki verilebilir.", false);

        return;
    }

    var kayit = { ad: isim, duzenle: duzenle, tp: tp };

    if (bulundu === -1) l.push(kayit);
    else                l[bulundu] = kayit;

    yetkiYaz(c, l);

    var yeniler = [];

    if (duzenle) yeniler.push("Düzenle");
    if (tp) yeniler.push("Işınlanma");

    p.send("§a[Portal] " + isim + " için yetki verildi: " + yeniler.join(", "));

    var hedef = c.getServer().getPlayer(isim);

    if (hedef) hedef.send("§a[Portal] §fSana portal yetkisi verildi: " + yeniler.join(", "));

    yetkiEkraniAc(c, p);   // liste güncel görünsün
}

function yetkiAl(c, p, ctx)
{
    if (!sahipMi(c, p)) return;

    var isim = yetkiHedefIsmi(ctx);

    if (!gecerliIsim(isim))
    {
        durumYaz(ctx, "Yetkisi alınacak oyuncunun ismini yaz ya da listeden seç.", false);

        return;
    }

    var l = yetkiListesi(c);
    var yeni = l.filter(function (r) { return r.ad.toLowerCase() !== isim.toLowerCase(); });

    if (yeni.length === l.length)
    {
        durumYaz(ctx, "'" + isim + "' menüden yetki verilenlerde yok.", false);

        return;
    }

    yetkiYaz(c, yeni);
    p.send("§e[Portal] " + isim + " oyuncusunun yetkisi alındı.");

    var hedef = c.getServer().getPlayer(isim);

    if (hedef) hedef.send("§c[Portal] §fPortal yetkin alındı.");

    yetkiEkraniAc(c, p);
}

function duzenleAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();
    var yetkili = duzenleyebilirMi(c, p);

    krediYaz(ui);

    var benim = kisiselButonlar(p);
    var adlar = [];

    for (var b = 0; b < benim.length; b++) adlar.push(benim[b].ad);

    var liste = adlar.length > 0 ? adlar.join(", ") : "yok";

    if (liste.length > 44) liste = liste.substring(0, 43) + "…";

    ortaYazi(ui, "Kendi Butonların: " + liste, -106);
    ortaYazi(ui, "Buton ismi (örn. Test1)", -80);

    var ad = ui.textbox();

    ad.id("ad");
    ad.maxLength(16);
    ad.updateDelay(100);
    ad.rx(0.5, -150).ry(0.5, -62).wh(300, 20);

    ortaYazi(ui, "Komut (örn. /warp test1)", -36);

    var komut = ui.textbox();

    komut.id("komut");
    komut.maxLength(200);
    komut.updateDelay(100);
    komut.rx(0.5, -150).ry(0.5, -18).wh(300, 20);

    // Sadece yetkililer: butonu herkese göster (sunucu yetkisiyle çalışan GENEL buton)
    if (yetkili)
    {
        var g = ui.toggle("Herkese göster (genel buton)", false).id("genel");

        g.rx(0.5, -150).ry(0.5, 6).wh(300, 20);
    }

    ortaYazi(ui, "", 30, "durum");

    dugme(ui, "Kaydet", "kaydet", -150, 54, 145);
    dugme(ui, "Sil", "sil", 5, 54, 145);
    dugme(ui, "Geri", "geri", -150, 78, 300);
    dugme(ui, "Resmi Düzenle", "resim", -150, 102, 300);

    p.openUI(ui);
}

// Portal resmi ekranı: herkes KENDİ portalının resmini ayarlar
function resimEkraniAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();
    var mevcut = resimUrl(p);

    krediYaz(ui);
    ortaYazi(ui, "Portal Resmini Düzenle", -80);
    ortaYazi(ui, "PNG resminin doğrudan linkini yapıştır (https://...png)", -56);

    var url = ui.textbox(mevcut === IMG_URL ? "" : mevcut);

    url.id("resim_url");
    url.maxLength(200);
    url.updateDelay(100);
    url.tooltip("Örn: https://i.hizliresim.com/xxxx.png", 0);
    url.rx(0.5, -150).ry(0.5, -38).wh(300, 20);

    ortaYazi(ui, "", -12, "durum");

    dugme(ui, "Kaydet", "resim_kaydet", -150, 12, 145);
    dugme(ui, "Varsayılana Dön", "resim_sifirla", 5, 12, 145);
    dugme(ui, "Geri", "duzenle", -150, 36, 300);

    p.openUI(ui);
}

function resimKaydet(c, p, ctx)
{
    var u = "";

    try { u = String(ctx.getData().getString("resim_url")).trim(); } catch (err) {}

    if (!resimGecerli(u))
    {
        durumYaz(ctx, "Geçerli bir link yaz (http:// veya https:// ile başlamalı).", false);

        return;
    }

    p.getStates().setString(K_RESIM, u);
    p.send("§a[Portal] Portal resmin kaydedildi. Bir sonraki portalda görünecek.");
    resimEkraniAc(c, p);
}

function resimSifirla(c, p)
{
    p.getStates().setString(K_RESIM, "");
    p.send("§e[Portal] Portal resmin varsayılana döndü.");
    resimEkraniAc(c, p);
}

// ---------------------------------------------------
//  TIKLAMALAR
// ---------------------------------------------------
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast());

    try
    {
        if (son.indexOf("h_") === 0)    { hedefSec(c, p, parseInt(son.substring(2), 10)); }
        else if (son === "duzenle")     { duzenleBas(c, p); }
        else if (son === "kaydet")      { butonKaydet(c, p, ctx); }
        else if (son === "sil")         { butonSil(c, p, ctx); }
        else if (son === "geri")        { menuAc(c, p); }
        else if (son === "tp_menu")     { tpEkraniAc(c, p); }
        else if (son === "tp_yenile")   { tpEkraniAc(c, p); }
        else if (son === "tp_ac")       { tpSec(c, p, ctx); }
        else if (son === "resim")       { resimEkraniAc(c, p); }
        else if (son === "resim_kaydet")  { resimKaydet(c, p, ctx); }
        else if (son === "resim_sifirla") { resimSifirla(c, p); }
        else if (son === "yetkiler")    { yetkiEkraniAc(c, p); }
        else if (son === "yetki_ver")   { yetkiVer(c, p, ctx); }
        else if (son === "yetki_al")    { yetkiAl(c, p, ctx); }
    }
    catch (err)
    {
        mappet.getLogger().error("portal handler hata (" + son + "): " + err);
        p.send("§c[Portal] Bir hata oluştu (sunucu loguna bakın).");
    }
}

function hedefSec(c, p, indeks)
{
    var hedefler = hedefleriAl(c, p);
    var h = hedefler[indeks];

    if (!h) return;

    p.closeUI();
    portalAc(c, p, h);
}

// Seçilen butonun portalını açar (menü butonu ve chat komutu ortak kullanır)
function portalAc(c, p, h)
{
    portalBaslat(c, p, h.kisisel ? { cmd: h.komut } : h.komut);
    p.send("§a[Portal] " + h.ad + " portalı açıldı. Portala değince ışınlanacaksın.");
}

function duzenleBas(c, p)
{
    // Herkes kendi butonlarını düzenler. Sahiplik ataması sadece yetkililer içindir.
    if (duzenleyebilirMi(c, p)) sahipligiAl(c, p);

    duzenleAc(c, p);
}

function butonKaydet(c, p, ctx)
{
    var ad = String(ctx.getData().getString("ad")).replace(/[\r\n\[]+/g, " ").trim();
    var komut = String(ctx.getData().getString("komut")).replace(/[\r\n]+/g, " ").trim();
    var genel = false;

    if (duzenleyebilirMi(c, p))
    {
        try { genel = !!ctx.getData().getBoolean("genel"); } catch (err) {}
    }

    if (ad === "")
    {
        durumYaz(ctx, "Buton ismi boş olamaz.", false);
        return;
    }

    if (komut === "")
    {
        durumYaz(ctx, "Komut boş olamaz.", false);
        return;
    }

    for (var i = 0; i < VARSAYILAN.length; i++)
    {
        if (VARSAYILAN[i].ad.toLowerCase() === ad.toLowerCase())
        {
            durumYaz(ctx, "Bu isim hazır butonlarda var, başka isim seç.", false);
            return;
        }
    }

    var genelListe = ozelButonlar(c);

    for (var g = 0; g < genelListe.length; g++)
    {
        if (genelListe[g].ad.toLowerCase() === ad.toLowerCase() && !genel)
        {
            durumYaz(ctx, "Bu isimde genel bir buton var, başka isim seç.", false);
            return;
        }
    }

    var benim = kisiselButonlar(p);

    if (genel)
    {
        // GENEL buton: herkese görünür, sunucu yetkisiyle çalışır (sadece yetkililer)
        var bulundu = -1;

        for (var j = 0; j < genelListe.length; j++)
        {
            if (genelListe[j].ad.toLowerCase() === ad.toLowerCase()) bulundu = j;
        }

        if (bulundu === -1 && VARSAYILAN.length + genelListe.length >= MAKS_BUTON)
        {
            durumYaz(ctx, "En fazla " + MAKS_BUTON + " buton olabilir. Önce birini sil.", false);
            return;
        }

        if (bulundu === -1) genelListe.push({ ad: ad, komut: komut });
        else                genelListe[bulundu] = { ad: ad, komut: komut };

        ozelYaz(c, genelListe);
        p.send("§a[Portal] '" + ad + "' genel buton olarak kaydedildi.");
    }
    else
    {
        // KİŞİSEL buton: sadece bu oyuncuda görünür, oyuncunun kendi yetkisiyle çalışır
        var k = -1;

        for (var m = 0; m < benim.length; m++)
        {
            if (benim[m].ad.toLowerCase() === ad.toLowerCase()) k = m;
        }

        if (k === -1 && benim.length >= KISISEL_MAKS)
        {
            durumYaz(ctx, "En fazla " + KISISEL_MAKS + " kişisel buton ekleyebilirsin. Önce birini sil.", false);
            return;
        }

        if (k === -1 && VARSAYILAN.length + genelListe.length + benim.length >= MAKS_BUTON)
        {
            durumYaz(ctx, "Menüde yer kalmadı. Önce birini sil.", false);
            return;
        }

        if (k === -1) benim.push({ ad: ad, komut: komut });
        else          benim[k] = { ad: ad, komut: komut };

        kisiselYaz(p, benim);
        p.send("§a[Portal] '" + ad + "' kaydedildi (sadece sende görünür).");
    }

    menuAc(c, p);   // yeni buton hemen diğerlerinin yanında görünür
}

function butonSil(c, p, ctx)
{
    var ad = String(ctx.getData().getString("ad")).trim();

    if (ad === "")
    {
        durumYaz(ctx, "Silinecek butonun ismini yaz.", false);
        return;
    }

    // Önce kendi kişisel butonlarından sil
    var benim = kisiselButonlar(p);
    var yeniBenim = benim.filter(function (b) { return b.ad.toLowerCase() !== ad.toLowerCase(); });

    if (yeniBenim.length !== benim.length)
    {
        kisiselYaz(p, yeniBenim);
        p.send("§e[Portal] '" + ad + "' silindi.");
        menuAc(c, p);

        return;
    }

    // Yetkiliyse genel butonlardan da silebilir
    if (duzenleyebilirMi(c, p))
    {
        var liste = ozelButonlar(c);
        var yeni = liste.filter(function (b) { return b.ad.toLowerCase() !== ad.toLowerCase(); });

        if (yeni.length !== liste.length)
        {
            ozelYaz(c, yeni);
            p.send("§e[Portal] '" + ad + "' genel butonu silindi.");
            menuAc(c, p);

            return;
        }
    }

    durumYaz(ctx, "'" + ad + "' adında kendi butonun yok (hazır butonlar silinemez).", false);
}