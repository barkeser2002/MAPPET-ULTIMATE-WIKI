// =====================================================================
//   DOOM ANİMASYON PAKETİ   v2  -  "DOOM"   (Mappet Script)
//   Giriş fonksiyonu: main
//
//   *** SADECE "OyuncuAdi" ADLI OYUNCU KULLANABİLİR. ***
//
//   Marvel'ın Doctor Doom'u gibi: heybetli, soğukkanlı, tehditkâr.
//   Scripti çalıştırınca (önce istediğin karaktere/skine dönüşmüş olmalısın)
//   o karakterin ÜSTÜNE durum bazlı animasyonlar bindirilir. Skin ve morph
//   ayarların aynen korunur, sadece poz değişir.
//
//   ANİMASYONLAR
//     Beklerken        : Doom duruşu: eller arkada kavuşuk, göğüs dik, çene havada,
//                        yavaş ve tehditkâr etrafı süzme
//     Yürürken         : İmparatorluk yürüyüşü: dik, ağır adımlar, omuz salınımı
//     Koşarken         : Hücum koşusu: öne eğik, eller arkada, geniş adımlar
//     Eğilirken        : Pusu: alçak, öne eğik, bacaklar açık, avını gözleyen duruş
//     Havada asılıyken : Doom levitasyonu: yavaş süzülme, açık eller, yeşil enerji halkası
//     Uçarken          : Hıza göre öne yatma, kollar geride, virajda yana yatma
//     HIZLI uçarken    : Füze gibi yatay süpermen duruşu + titreşim + enerji izi
//     HIZLA YÜKSELİRKEN: Roket: dimdik, kollar yanda sıkılı yumruk, bakış gökyüzünde
//     HIZLA ALÇALIRKEN : Dalış: başı aşağı, yumruklar önde, meteor gibi
//     ÇAKILIŞ          : Süper kahraman inişi (bir yumruk yerde, diz çökmüş), yer sarsılır,
//                        yeşil şok dalgası, 3 ŞİMŞEK çarpar, sonra Doom ayağa kalkar
//     Ayrıca           : kalkış, zıplama, düşme, yüzme, yumuşak iniş
//
//   FONKSİYONLAR
//   main       Animasyon paketini AÇAR / KAPATIR (kapatınca eski morph'una döner)
//   animTest   Tüm animasyonları sırayla (her biri ~3.5 sn) oynatır. Çakılma testinde
//              şimşekler de çarpar. Tekrar çalıştırınca durur.
//
//   ÖNEMLİ NOTLAR
//   * Animasyonlar Blockbuster MODEL morphlarında (blockbuster.alex / steve ve
//     CustomPose destekleyenler) çalışır. Vanilla mob morphlarında etki etmez.
//   * Bir şey ters görünüyorsa aşağıdaki SGN_ ayarlarından ilgili olanı -1 yap.
//   * Hız eşikleri sunucuna göre değişir: HIZ_GOSTER = true yap, uçarken ve
//     düşerken actionbar'daki hızlara bak, YUKSELIS_ESIK / DALIS_ESIK / SLAM_ESIK
//     değerlerini ona göre ayarla.
//   * Şimşekler GERÇEKTİR (yakındaki oyunculara/varlıklara hasar verir, yangın çıkarabilir).
//     Merkeze SIMSEK_YARICAP kadar uzakta çarparlar. Sadece efekt istersen
//     SIMSEK_GERCEK = false yap.
// =====================================================================

// ---------------------------------------------------
//  KİM KULLANABİLİR (script onun üstüne yazılıdır)
// ---------------------------------------------------
var SAHIP = "OyuncuAdi";

// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var ADIM_TICK = 1;            // Animasyon güncelleme sıklığı (tick). 1 = en akıcı. Sunucu yavaşlarsa 2 yap
var GECIS_TICK = 8;           // Bir animasyondan diğerine yumuşak geçiş süresi (tick)
var TABAN_IDLE = false;       // true: beklerken karakterin KENDİ kol pozu korunur (false: Doom eller-arkada)
var HIZLI_KOLLAR = "geri";    // Hızlı uçuşta kollar: "geri" (yanda, jet gibi) veya "ileri" (süpermen)

// Doom "eller arkada" duruşu (kol dönüşü, derece). Morph'undaki kol pozuyla aynı değerler.
var KOL_ARKA_X = 45;
var KOL_ARKA_Y = 45;

// Hız eşikleri (blok/tick). HIZ_GOSTER ile kendi sunucuna göre ayarla
var HOVER_ESIK = 0.05;        // Uçarken bu hızın altı = havada asılı
var KOSU_ESIK = 0.25;         // Yerde bu hızın üstü = koşu (Sprint basılıysa zaten koşu)
var HIZLI_ESIK = 0.62;        // Uçarken bu hızın üstü (veya sprint) = hızlı uçuş
var YUKSELIS_ESIK = 0.28;     // Yukarı bu hızdan hızlıysa = roket yükseliş
var DALIS_ESIK = 0.28;        // Aşağı bu hızdan hızlıysa = dalış
var SLAM_ESIK = 0.40;         // Yere bu hızla (veya daha hızlı) inerse = ÇAKILIŞ (şimşekler + süper kahraman inişi)
var SLAM_YUKSELIS_GEREK = false; // true: sadece hızla yükselip sonra çakılırsan çakılış sayılır

var KALKIS_TICK = 14;         // Uçmaya başlarken kalkış animasyonu süresi
var INIS_TICK = 10;           // Yumuşak iniş süresi
var SLAM_TICK = 42;           // Çakılış animasyonunun süresi (2.1 sn)

// Şimşekler
var SIMSEK_ADET = 3;          // Çakılışta kaç şimşek çarpsın
var SIMSEK_YARICAP = 4.5;     // Şimşekler merkezden kaç blok uzağa düşsün (0 = tam üstüne)
var SIMSEK_GECIKME = 6;       // İlk şimşek çakılıştan kaç tick sonra
var SIMSEK_ARALIK = 7;        // Şimşekler arası tick
var SIMSEK_GERCEK = true;     // true: gerçek yıldırım (hasar/yangın olabilir)  false: sadece efekt + ses

// Yön işaretleri: bir animasyon ters yöne gidiyorsa ilgili değeri -1 yap
var SGN_GOVDE = 1;            // +1: gövde / uçuş eğimi ÖNE doğru
var SGN_KOL = 1;              // +1: kollar "ileri" derken gerçekten ileri
var SGN_KOL_Z = 1;            // +1: kollar "açık" derken gerçekten dışa doğru
var SGN_BACAK = 1;            // +1: bacaklar "ileri" derken gerçekten ileri
var SGN_BANK = 1;             // +1: viraj alırken doğru yöne yatar

var EFEKT = true;             // Parçacık efektleri (yeşil enerji, iz, şok dalgası)
var SES = true;               // Sesler
var HIZ_GOSTER = false;       // true: actionbar'a hızları yazar (eşikleri ayarlamak için)
var DEBUG = false;            // true: durum değişimlerini actionbar'a yazar

// Oyuncu hiçbir morph'ta değilse ve okunamıyorsa kullanılacak yedek morph (boş = kullanma)
var YEDEK_MORPH = '';

var K_AKTIF = "anim_aktif";   // Oyuncu state: paket açık mı
var K_LOOP = "anim_loop";     // Oyuncu state: döngü kimliği
var K_NABIZ = "anim_nabiz";   // Oyuncu state: döngünün son çalışma zamanı
var K_ORIJ = "anim_orijinal"; // Oyuncu state: paketten önceki morph (geri dönmek için)

// Varsayılan Alex/Steve pozu (morph'ta CustomPose yoksa kullanılır)
var UZUV_SIRASI = ["anchor", "body", "head", "left_arm", "right_arm", "left_leg", "right_leg", "bodywear", "left_armwear", "right_armwear", "left_legwear", "right_legwear", "outer"];
var ALEX_P = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0],
    left_arm: [5.5, -2, 0], right_arm: [-5.5, -2, 0], left_leg: [2, -12, 0], right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0], left_armwear: [0, -4, 0], right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0], right_legwear: [0, -6, 0], outer: [0, 4, 0]
};

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function kucuk(s) { return String(s).toLowerCase(); }

function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }

function sahipMi(p)
{
    return p !== null && p !== undefined && p.isPlayer() && kucuk(p.getName()) === kucuk(SAHIP);
}

function hataLog(metin)
{
    try { mappet.getLogger().error("animasyon_paketi: " + metin); }
    catch (err) {}
}

function yumusat(t)
{
    t = sinirla(t, 0, 1);

    return t * t * (3 - 2 * t);
}

function sn(x) { return Math.sin(x); }

// ---------------------------------------------------
//  SNBT AYRIŞTIRMA (morph metnindeki CustomPose bloğunu okuyup yeniden yazar)
// ---------------------------------------------------
function eslestir(s, bas)
{
    var d = 0;
    var tirnak = false;

    for (var i = bas; i < s.length; i++)
    {
        var ch = s.charAt(i);

        if (tirnak)
        {
            if (ch === "\\") i++;
            else if (ch === "\"") tirnak = false;

            continue;
        }

        if (ch === "\"")
        {
            tirnak = true;
            continue;
        }

        if (ch === "{") d++;
        else if (ch === "}")
        {
            d--;

            if (d === 0) return i;
        }
    }

    return -1;
}

function ustSeviyeBol(g)
{
    var out = [];
    var d = 0;
    var tirnak = false;
    var bas = 0;

    for (var i = 0; i < g.length; i++)
    {
        var ch = g.charAt(i);

        if (tirnak)
        {
            if (ch === "\\") i++;
            else if (ch === "\"") tirnak = false;

            continue;
        }

        if (ch === "\"")
        {
            tirnak = true;
            continue;
        }

        if (ch === "[" || ch === "{") d++;
        else if (ch === "]" || ch === "}") d--;
        else if (ch === "," && d === 0)
        {
            out.push(g.substring(bas, i));
            bas = i + 1;
        }
    }

    if (bas < g.length) out.push(g.substring(bas));

    return out;
}

function sayiDizisi(s)
{
    var a = String(s).split(",");
    var o = [];

    for (var i = 0; i < a.length; i++) o.push(parseFloat(String(a[i]).replace(/[fFdD\s]/g, "")));

    return o;
}

function uzuvAyristir(ad, govde)
{
    var parcalar = ustSeviyeBol(govde);
    var u = { ad: ad, p: null, r: null, ek: [] };

    for (var i = 0; i < parcalar.length; i++)
    {
        var pc = parcalar[i].replace(/^\s+|\s+$/g, "");
        var kolon = pc.indexOf(":");

        if (kolon < 0 || pc === "") continue;

        var anahtar = pc.substring(0, kolon);
        var deger = pc.substring(kolon + 1);

        if (anahtar === "P" && deger.charAt(0) === "[") u.p = sayiDizisi(deger.substring(1, deger.length - 1));
        else if (anahtar === "R" && deger.charAt(0) === "[") u.r = sayiDizisi(deger.substring(1, deger.length - 1));
        else u.ek.push(pc);
    }

    return u;
}

// Morph metnindeki CustomPose'u ayırır. Yoksa null döner.
function poseAyir(snbt)
{
    var ci = snbt.indexOf("CustomPose:{");

    if (ci < 0) return null;

    var ac = ci + "CustomPose:".length;
    var kp = eslestir(snbt, ac);

    if (kp < 0) return null;

    var ic = snbt.substring(ac + 1, kp);
    var sm = /Size:\[[^\]]*\]/.exec(ic);
    var size = sm ? sm[0].substring(5) : "[0.6f,1.8f,0.6f]";
    var sonuc = { once: snbt.substring(0, ci), sonra: snbt.substring(kp + 1), size: size, limbler: [], virgul: false };
    var pi = ic.indexOf("Poses:{");

    if (pi < 0) return sonuc;

    var pac = pi + "Poses:".length;
    var pkp = eslestir(ic, pac);

    if (pkp < 0) return sonuc;

    var pic = ic.substring(pac + 1, pkp);
    var i = 0;

    while (i < pic.length)
    {
        var kolon = pic.indexOf(":", i);

        if (kolon < 0) break;

        var ad = pic.substring(i, kolon).replace(/^[\s,]+|\s+$/g, "");
        var acik = pic.indexOf("{", kolon);

        if (acik < 0) break;

        var kapa = eslestir(pic, acik);

        if (kapa < 0) break;

        sonuc.limbler.push(uzuvAyristir(ad, pic.substring(acik + 1, kapa)));
        i = kapa + 1;
    }

    return sonuc;
}

function varsayilanBaz(snbt)
{
    var mm = /Name:"([^"]*)"/.exec(snbt);
    var model = mm ? kucuk(mm[1]) : "";
    var armX = (model.indexOf("steve") >= 0) ? 6 : 5.5;
    var limbler = [];

    for (var i = 0; i < UZUV_SIRASI.length; i++)
    {
        var ad = UZUV_SIRASI[i];
        var p = ALEX_P[ad].slice();

        if (ad === "left_arm") p[0] = armX;
        if (ad === "right_arm") p[0] = -armX;

        limbler.push({ ad: ad, p: p, r: null, ek: (ad === "anchor") ? ["C:16777215"] : [] });
    }

    var icerik = snbt.length > 2 ? snbt.substring(1) : "}";

    return { once: "{", sonra: icerik, size: "[0.6f,1.8f,0.6f]", limbler: limbler, virgul: icerik.charAt(0) !== "}" };
}

function tabanHazirla(snbt)
{
    var a = poseAyir(snbt);

    if (a === null || a.limbler.length === 0) return varsayilanBaz(snbt);

    return a;
}

function imza(snbt)
{
    var a = poseAyir(snbt);

    return a === null ? snbt : a.once + "|" + a.sonra;
}

// ---------------------------------------------------
//  POZ PARAMETRELERİ (niyet cinsinden; işaretler yazarken uygulanır)
//   ay: kalça yüksekliği (piksel)      arx/ary/arz: gövde+bacak eğimi (anchor): öne / dönme / yana yatma
//   bx/by/bz: gövde (sadece burulma ve yana sallanma önerilir)   hx/hy/hz: kafa
//   rax/ray/raz: sağ kol (ileri kaldır / dönme / dışa aç)         lax...: sol kol
//   rlx/rly/rlz: sağ bacak (ileri / dönme / dışa aç)              llx...: sol bacak
//   ka: 0..1 "eller arkada" (Doom) ağırlığı      kom: 0..1 öne eğilirken bacakları dik tutma oranı
//   tb: 1 ise karakterin kendi pozu taban alınır
// ---------------------------------------------------
var PARAMETRELER = ["tb", "ka", "kom", "ay", "arx", "ary", "arz", "bx", "by", "bz", "hx", "hy", "hz", "rax", "ray", "raz", "lax", "lay", "laz", "rlx", "rly", "rlz", "llx", "lly", "llz"];

function bosPoz()
{
    var o = {};

    for (var i = 0; i < PARAMETRELER.length; i++) o[PARAMETRELER[i]] = 0;

    return o;
}

function pozKarisim(a, b, k)
{
    var o = {};

    for (var i = 0; i < PARAMETRELER.length; i++)
    {
        var n = PARAMETRELER[i];

        o[n] = a[n] + (b[n] - a[n]) * k;
    }

    return o;
}

// ---------------------------------------------------
//  ANİMASYONLAR (DOOM)
//  d.t: zaman (tick)   d.faz: adım fazı   d.vs: yatay hız (blok/tick)
//  d.vy: dikey hız     d.dyaw: dönüş hızı (derece/tick)
//  Öne eğilmeler anchor ile yapılır; bacaklar "kom" ile dik tutulur (gövde-bacak kopmaz).
// ---------------------------------------------------

// Doom duruşu: eller arkada, göğüs dik, çene havada, yavaş etrafı süzme
function poz_bekle(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.06);

    P.ay = 0.3 * s;
    P.arx = -2 + 0.8 * sn(d.t * 0.06 + 0.5);
    P.kom = 1;
    P.hx = -4 + 1.2 * sn(d.t * 0.05);
    P.hy = 8 * sn(d.t * 0.018);
    P.bz = 1.2 * sn(d.t * 0.035);
    P.arz = 1.0 * sn(d.t * 0.035 + 1);
    P.rlz = 6;
    P.llz = 6;
    P.rlx = -3;
    P.llx = -1;

    if (TABAN_IDLE)
    {
        P.tb = 1;
        P.raz = 1.2 * s;
        P.laz = 1.2 * s;
    }
    else
    {
        P.ka = 1;
        P.raz = 1.5 + 0.8 * s;
        P.laz = 1.5 + 0.8 * s;
    }

    return P;
}

// İmparatorluk yürüyüşü: dik, ağır, ölçülü adımlar
function poz_yuru(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.2, 0.7, 1.1);

    P.ka = 1;
    P.arx = -2;
    P.kom = 1;
    P.rlx = 22 * amp * s;
    P.llx = -22 * amp * s;
    P.rlz = 3;
    P.llz = 3;
    P.rax = 3 * s;
    P.lax = -3 * s;
    P.by = 3.5 * amp * s;
    P.hy = -2 * s;
    P.hx = -4;
    P.bz = 1.6 * s;
    P.arz = 1.5 * s;
    P.ay = Math.abs(Math.cos(d.faz)) * 0.6 - 0.2;

    return P;
}

// Hücum koşusu: öne eğik, eller arkada, uzun adımlar
function poz_kosu(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.3, 0.8, 1.2);

    P.ka = 1;
    P.rax = -8;
    P.lax = -8;
    P.arx = 18;
    P.kom = 0.9;
    P.rlx = 44 * amp * s + 4;
    P.llx = -44 * amp * s + 4;
    P.rlz = 2;
    P.llz = 2;
    P.by = 6 * amp * s;
    P.hy = -3 * s;
    P.hx = -14;
    P.arz = 2 * s;
    P.bz = 1.5 * s;
    P.ay = 1.5 * Math.abs(Math.cos(d.faz)) - 0.6;

    return P;
}

// Pusu: alçak, öne eğik, bacaklar açık, avını gözleyen duruş
function poz_egil(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.05);

    P.ka = 1;
    P.arx = 14;
    P.kom = 0.8;
    P.ay = -1.2 + 0.15 * s;
    P.hx = -12 + 1.2 * s;
    P.hy = 5 * sn(d.t * 0.02);
    P.rlz = 9;
    P.llz = 9;
    P.rlx = 6;
    P.llx = -2;
    P.by = 2 * s;
    P.arz = 1.2 * s;

    return P;
}

function poz_egil_yuru(d)
{
    var P = poz_egil(d);
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.1, 0.7, 1.1);

    P.rlx = 14 * amp * s + 6;
    P.llx = -14 * amp * s - 2;
    P.by = 4 * s;
    P.hy = -2 * s;
    P.rax = 2 * s;
    P.lax = -2 * s;
    P.ay = -1.2 + 0.4 * Math.abs(Math.cos(d.faz));

    return P;
}

// Doom levitasyonu: yavaş süzülme, açık eller
function poz_hover(d)
{
    var P = bosPoz();
    var b = sn(d.t * 0.05);

    P.ay = 1.6 * b;
    P.arx = -3 + 1.5 * sn(d.t * 0.04);
    P.kom = 0.5;
    P.hx = -6 + 2 * sn(d.t * 0.035 + 1);
    P.hy = 12 * sn(d.t * 0.025);
    P.rax = -4 + 3 * b;
    P.lax = -4 + 3 * sn(d.t * 0.05 + 1);
    P.raz = 26 + 5 * sn(d.t * 0.05);
    P.laz = 26 + 5 * sn(d.t * 0.05 + 1.2);
    P.rlx = -9 + 3 * sn(d.t * 0.045 + 2);
    P.llx = -4 + 3 * sn(d.t * 0.045 + 3);
    P.rlz = 3;
    P.llz = 3;
    P.bz = 1.2 * sn(d.t * 0.03);

    return P;
}

// Uçuş: hıza göre öne yatma, kollar geride, virajda yana yatma
function poz_ucus(d)
{
    var P = bosPoz();
    var k = sinirla(d.vs / 0.55, 0, 1);
    var lean = 10 + 32 * k + sinirla(-d.vy * 70, -12, 12);

    P.arx = lean;
    P.kom = 0.35;
    P.hx = -lean * 0.8;
    P.rax = -(12 + 14 * k);
    P.lax = -(12 + 14 * k);
    P.raz = 10 + 6 * k;
    P.laz = 10 + 6 * k;
    P.rlx = -2 + 3 * sn(d.t * 0.25);
    P.llx = -2 - 3 * sn(d.t * 0.25);
    P.rlz = 2;
    P.llz = 2;
    P.ay = 0.4 * sn(d.t * 0.1);
    P.arz = sinirla(d.dyaw * 3.0, -35, 35) * (0.4 + 0.6 * k) * SGN_BANK;

    return P;
}

// Hızlı uçuş: füze duruşu
function poz_hizli(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - 0.5) / 0.8, 0, 1);

    P.arx = 74 + 5 * k;
    P.kom = 0;
    P.hx = -54;
    P.by = 1.0 * sn(d.t * 1.9);
    P.bz = 0.8 * sn(d.t * 2.3);

    if (HIZLI_KOLLAR === "ileri")
    {
        P.rax = 165;
        P.lax = 165;
        P.raz = 5;
        P.laz = 5;
    }
    else
    {
        P.rax = -6;
        P.lax = -6;
        P.raz = 8;
        P.laz = 8;
    }

    P.rlx = -3 + 2 * sn(d.t * 0.7);
    P.llx = -3 - 2 * sn(d.t * 0.7);
    P.rlz = 1;
    P.llz = 1;
    P.arz = sinirla(d.dyaw * 3.4, -40, 40) * SGN_BANK;

    return P;
}

// Hızla yükseliş: roket duruşu
function poz_yukselis(d)
{
    var P = bosPoz();

    P.arx = -3;
    P.kom = 0;
    P.ay = 1.2;
    P.hx = -14;
    P.rax = -10;
    P.lax = -10;
    P.raz = 4;
    P.laz = 4;
    P.rlx = -7;
    P.llx = -7;
    P.rlz = 0;
    P.llz = 0;
    P.by = 1.2 * sn(d.t * 1.8);
    P.bz = 0.8 * sn(d.t * 2.2);

    return P;
}

// Hızla alçalış: başı aşağı dalış
function poz_dalis(d)
{
    var P = bosPoz();
    var k = sinirla((-d.vy - DALIS_ESIK) / 0.6, 0, 1);

    P.arx = 100 + 40 * k;
    P.kom = 0;
    P.hx = -(P.arx * 0.55);
    P.rax = 160;
    P.lax = 160;
    P.raz = 4;
    P.laz = 4;
    P.rlx = -4 + 2 * sn(d.t * 0.8);
    P.llx = -4 - 2 * sn(d.t * 0.8);
    P.by = 1.0 * sn(d.t * 2.0);

    return P;
}

// Kalkış: eller arkadan açılır, Doom yükselmeye başlar
function poz_kalkis(d, u)
{
    var P = bosPoz();
    var e = yumusat(u);

    P.ka = 1 - e;
    P.ay = -2 * (1 - e) + 1.8 * sn(u * Math.PI);
    P.arx = -3 * e;
    P.kom = 0.5;
    P.hx = -10 * e;
    P.rax = -4 * e;
    P.lax = -4 * e;
    P.raz = 34 * e;
    P.laz = 34 * e;
    P.rlx = -8 * e;
    P.llx = -8 * e;
    P.rlz = 4;
    P.llz = 4;

    return P;
}

// ÇAKILIŞ: süper kahraman inişi (u: 0..1). Diz çök, yumruk yerde, sonra heybetle ayağa kalk
function poz_slam(d, u)
{
    var C = bosPoz();
    var yol = (u < 0.25) ? yumusat(u / 0.25) : 1;
    var titre = (u >= 0.25 && u < 0.55) ? 1 : 0;

    C.ay = -3.2 * yol + titre * 0.35 * sn(d.t * 2.6);
    C.arx = 28 * yol;
    C.kom = 0.2;
    C.hx = 20 * yol;
    C.by = -6 * yol;
    C.bz = titre * 1.4 * sn(d.t * 2.2);
    C.rax = 62 * yol;
    C.raz = 6 * yol;
    C.lax = -28 * yol;
    C.laz = 14 * yol;
    C.rlx = -42 * yol;
    C.rlz = 6 * yol;
    C.llx = 38 * yol;
    C.llz = 16 * yol;

    if (u < 0.55) return C;

    // Ayağa kalkış: çömelmeden Doom duruşuna
    return pozKarisim(C, poz_bekle(d), yumusat((u - 0.55) / 0.45));
}

// Yumuşak iniş (u: 0..1): Doom süzülerek yere basar
function poz_inis(d, u)
{
    var P = bosPoz();
    var dip = sn(u * Math.PI);

    P.ka = 0.5 + 0.5 * u;
    P.ay = -1.8 * dip;
    P.arx = 8 * dip;
    P.kom = 0.8;
    P.hx = -4 * dip;
    P.raz = 18 * (1 - u);
    P.laz = 18 * (1 - u);
    P.rlx = 10 * dip;
    P.llx = 10 * dip;
    P.rlz = 6 * dip;
    P.llz = 6 * dip;

    return P;
}

// Doom sıçraması: eller arkada, bacaklar adım atar gibi
function poz_ziplama(d)
{
    var P = bosPoz();

    P.ka = 1;
    P.arx = 8;
    P.kom = 0.4;
    P.ay = 0.5;
    P.hx = -8;
    P.rlx = 26;
    P.llx = -20;
    P.rlz = 4;
    P.llz = 4;

    return P;
}

// Serbest düşüş: dik, kollar hafif açık
function poz_dusme(d)
{
    var P = bosPoz();

    P.ka = 0.3;
    P.raz = 20 + 5 * sn(d.t * 0.5);
    P.laz = 20 + 5 * sn(d.t * 0.5 + 1);
    P.rlx = -6;
    P.llx = -6;
    P.rlz = 8;
    P.llz = 8;
    P.hx = -3;
    P.by = 0.8 * sn(d.t * 1.4);

    return P;
}

function poz_yuz(d)
{
    var P = bosPoz();
    var s = sn(d.faz);

    P.arx = 58;
    P.kom = 0;
    P.hx = -36;
    P.rax = 70 * s;
    P.lax = -70 * s;
    P.raz = 14;
    P.laz = 14;
    P.rlx = 18 * sn(2 * d.faz);
    P.llx = -18 * sn(2 * d.faz);
    P.ay = 0.5 * sn(d.t * 0.1);

    return P;
}

function pozUret(durum, d)
{
    if (durum === "yuru") return poz_yuru(d);
    if (durum === "kosu") return poz_kosu(d);
    if (durum === "egil") return poz_egil(d);
    if (durum === "egil_yuru") return poz_egil_yuru(d);
    if (durum === "hover") return poz_hover(d);
    if (durum === "ucus") return poz_ucus(d);
    if (durum === "hizli") return poz_hizli(d);
    if (durum === "yukselis") return poz_yukselis(d);
    if (durum === "dalis") return poz_dalis(d);
    if (durum === "kalkis") return poz_kalkis(d, sinirla(d.ucusSure / KALKIS_TICK, 0, 1));
    if (durum === "slam") return poz_slam(d, sinirla(1 - d.slamKalan / SLAM_TICK, 0, 1));
    if (durum === "inis") return poz_inis(d, sinirla(1 - d.inisKalan / INIS_TICK, 0, 1));
    if (durum === "ziplama") return poz_ziplama(d);
    if (durum === "dusme") return poz_dusme(d);
    if (durum === "yuz") return poz_yuz(d);

    return poz_bekle(d);
}

var DURUM_ADLARI = {
    bekle: "Doom Duruşu", yuru: "İmparatorluk Yürüyüşü", kosu: "Hücum Koşusu", egil: "Pusu", egil_yuru: "Pusu Yürüyüşü",
    hover: "Levitasyon", ucus: "Uçuş", hizli: "Hızlı Uçuş", yukselis: "Roket Yükseliş", dalis: "Dalış", slam: "ÇAKILIŞ + ŞİMŞEK",
    kalkis: "Kalkış", inis: "Yumuşak İniş", ziplama: "Sıçrama", dusme: "Düşme", yuz: "Yüzme"
};

// ---------------------------------------------------
//  DURUM ALGILAMA
// ---------------------------------------------------
function gercekGirdi(p)
{
    return {
        ucuyor: p.isFlying(),
        yerde: p.isOnGround(),
        egil: p.isSneaking(),
        kos: p.isSprinting(),
        su: p.isInWater()
    };
}

// Test listesi: [durum, sahte yatay hız, sahte dikey hız]
var TEST_LISTESI = [
    ["bekle", 0, 0], ["yuru", 0.18, 0], ["kosu", 0.3, 0], ["egil", 0, 0], ["egil_yuru", 0.08, 0],
    ["hover", 0, 0], ["kalkis", 0, 0], ["ucus", 0.35, 0], ["hizli", 0.85, 0], ["yukselis", 0.02, 0.4],
    ["dalis", 0.02, -0.5], ["slam", 0, 0], ["inis", 0, 0], ["ziplama", 0.1, 0.2], ["dusme", 0.1, -0.3], ["yuz", 0.1, 0]
];
var TEST_SURE = 70;

function durumSec(g, d)
{
    var v = d.vs;

    if (g.su && !g.ucuyor) return v > 0.03 ? "yuz" : "bekle";

    if (g.ucuyor)
    {
        if (d.ucusSure < KALKIS_TICK) return "kalkis";
        if (d.vy < -DALIS_ESIK) return "dalis";
        if (d.vy > YUKSELIS_ESIK && v < HIZLI_ESIK) return "yukselis";
        if (v >= HIZLI_ESIK || g.kos) return "hizli";
        if (v < HOVER_ESIK && Math.abs(d.vy) < 0.1) return "hover";

        return "ucus";
    }

    if (!g.yerde) return d.vy < -DALIS_ESIK ? "dalis" : (d.vy > 0.03 ? "ziplama" : "dusme");
    if (d.slamKalan > 0) return "slam";
    if (d.inisKalan > 0) return "inis";

    if (g.egil) return v > 0.02 ? "egil_yuru" : "egil";
    if (v < 0.015) return "bekle";
    if (g.kos || v > KOSU_ESIK) return "kosu";

    return "yuru";
}

// ---------------------------------------------------
//  POZU MORPH METNİNE YAZMA
// ---------------------------------------------------
function sayilar(a)
{
    var s = [];

    for (var i = 0; i < a.length; i++) s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");

    return s.join(",");
}

// Poz parametrelerinden uzuv dönüşümleri: { ad: {x, y, z, sabit} }
function uzuvDonusum(P)
{
    var arkaX = KOL_ARKA_X * P.ka;
    var arkaY = KOL_ARKA_Y * P.ka;

    return {
        anchor: { x: SGN_GOVDE * P.arx, y: P.ary, z: SGN_BANK * P.arz, sabit: false },
        body: { x: SGN_GOVDE * P.bx, y: P.by, z: P.bz, sabit: false },
        head: { x: SGN_GOVDE * P.hx, y: P.hy, z: P.hz, sabit: false },
        right_arm: { x: arkaX - SGN_KOL * P.rax, y: -arkaY + P.ray, z: SGN_KOL_Z * P.raz, sabit: true },
        left_arm: { x: arkaX - SGN_KOL * P.lax, y: arkaY + P.lay, z: -SGN_KOL_Z * P.laz, sabit: true },
        right_leg: { x: -SGN_BACAK * (P.rlx + P.arx * P.kom), y: P.rly, z: SGN_KOL_Z * P.rlz, sabit: true },
        left_leg: { x: -SGN_BACAK * (P.llx + P.arx * P.kom), y: P.lly, z: -SGN_KOL_Z * P.llz, sabit: true }
    };
}

function nbtUret(baz, P)
{
    var don = uzuvDonusum(P);
    var parcalar = [];

    for (var i = 0; i < baz.limbler.length; i++)
    {
        var L = baz.limbler[i];
        var dn = don[L.ad];
        var p = L.p !== null ? L.p.slice() : null;
        var r = L.r !== null ? L.r.slice() : null;
        var ek = L.ek.slice();

        if (dn !== undefined)
        {
            var br = L.r !== null ? L.r : [0, 0, 0];

            r = [br[0] * P.tb + dn.x, br[1] * P.tb + dn.y, br[2] * P.tb + dn.z];

            if (L.ad === "anchor" && p !== null) p[1] = p[1] + P.ay;

            if (dn.sabit)
            {
                var varMi = false;

                for (var k = 0; k < ek.length; k++)
                {
                    if (ek[k].indexOf("F:") === 0) varMi = true;
                }

                if (!varMi) ek.push("F:1b");
            }
        }

        var govde = [];

        if (p !== null) govde.push("P:[" + sayilar(p) + "]");
        if (r !== null) govde.push("R:[" + sayilar(r) + "]");

        for (var e = 0; e < ek.length; e++) govde.push(ek[e]);

        parcalar.push(L.ad + ":{" + govde.join(",") + "}");
    }

    return baz.once + "CustomPose:{Size:" + baz.size + ",Poses:{" + parcalar.join(",") + "}}" + (baz.virgul ? "," : "") + baz.sonra;
}

// ---------------------------------------------------
//  MORPH OKUMA / UYGULAMA
// ---------------------------------------------------
function morphMetni(p)
{
    var m = null;

    try { m = p.getMorph(); }
    catch (err) { m = null; }

    if (m === null || m === undefined) return null;

    var t = null;

    try { t = m.toNBT(); }
    catch (e1) { t = null; }

    if (t === null || t === undefined)
    {
        try
        {
            var C = Java.type("net.minecraft.nbt.NBTTagCompound");
            var tag = new C();

            m.toNBT(tag);
            t = tag;
        }
        catch (e2)
        {
            t = null;
        }
    }

    if (t === null || t === undefined) return null;

    var s = String(t);

    return (s.charAt(0) === "{") ? s : null;
}

function morphUygula(p, snbt)
{
    try
    {
        p.setMorph(mappet.createMorph(snbt));

        return true;
    }
    catch (err)
    {
        hataLog("morph uygulanamadi: " + err);

        return false;
    }
}

// ---------------------------------------------------
//  EFEKTLER (Doom: yeşil enerji, şok dalgası, şimşek)
// ---------------------------------------------------
function par(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!EFEKT) return;

    try
    {
        var t = mappet.getParticleType(ad);

        if (t !== null && t !== undefined) world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz);
    }
    catch (err) {}
}

function ses(world, ad, x, y, z, vol, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, vol, perde); }
    catch (err) {}
}

// Yeşil enerji halkası (yerde, verilen yarıçapta)
function enerjiHalkasi(world, x, y, z, r, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i * 6.2832 / n;

        par(world, (i % 2 === 0) ? "happyVillager" : "cloud", x + Math.cos(a) * r, y + 0.1, z + Math.sin(a) * r, 1, 0, 0.05, 0, 0.02);
    }
}

function gecisEfekti(p, onceki, yeni)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (yeni === "kalkis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.4, 1.3);
        enerjiHalkasi(world, x, y, z, 0.7, 12);
    }
    else if (yeni === "yukselis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.7, 0.8);
        enerjiHalkasi(world, x, y, z, 0.5, 8);
    }
    else if (yeni === "dalis" || yeni === "hizli")
    {
        ses(world, "item.elytra.flying", x, y, z, 0.45, 1.1);
    }
    else if (yeni === "inis")
    {
        ses(world, "entity.player.small_fall", x, y, z, 0.6, 0.9);
        par(world, "smoke", x, y + 0.1, z, 6, 0.4, 0.05, 0.4, 0.02);
    }
}

function surekliEfekt(p, durum, d)
{
    if (!EFEKT) return;

    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (durum === "hizli")
    {
        par(world, "cloud", x, y + 0.8, z, 2, 0.2, 0.2, 0.2, 0.02);
        par(world, "happyVillager", x, y + 0.8, z, 1, 0.3, 0.3, 0.3, 0.05);
    }
    else if (durum === "yukselis")
    {
        par(world, "cloud", x, y + 0.1, z, 3, 0.2, 0.1, 0.2, 0.05);
        par(world, "happyVillager", x, y + 0.2, z, 2, 0.3, 0.1, 0.3, 0.05);
    }
    else if (durum === "dalis")
    {
        par(world, "cloud", x, y + 1.4, z, 3, 0.3, 0.3, 0.3, 0.03);
        par(world, "smoke", x, y + 1.0, z, 1, 0.2, 0.2, 0.2, 0.02);
    }
    else if (durum === "hover")
    {
        if (d.sayac % 4 === 0)
        {
            var a = d.t * 0.15;

            par(world, "happyVillager", x + Math.cos(a) * 0.7, y + 0.05, z + Math.sin(a) * 0.7, 1, 0, 0.05, 0, 0.01);
            par(world, "happyVillager", x - Math.cos(a) * 0.7, y + 0.05, z - Math.sin(a) * 0.7, 1, 0, 0.05, 0, 0.01);
        }

        if (d.sayac % 12 === 0) par(world, "endRod", x + (Math.random() - 0.5) * 0.6, y + 0.1, z + (Math.random() - 0.5) * 0.6, 1, 0, 0.05, 0, 0.01);
    }
    else if (durum === "kosu")
    {
        if (d.sayac % 4 === 0) par(world, "smoke", x, y + 0.1, z, 2, 0.2, 0.02, 0.2, 0.01);
    }
    else if (durum === "ucus")
    {
        if (d.sayac % 3 === 0) par(world, "happyVillager", x, y + 0.8, z, 1, 0.25, 0.25, 0.25, 0.03);
    }

    // Çakılış şok dalgası: genişleyen yeşil halka
    if (d.halkaBas >= 0)
    {
        var gec = d.t - d.halkaBas;

        if (gec >= 0 && gec <= 16)
        {
            enerjiHalkasi(world, d.halkaX, d.halkaY, d.halkaZ, 0.6 + gec * 0.5, 28);
        }
        else if (gec > 16)
        {
            d.halkaBas = -1;
        }
    }
}

// Tek bir şimşek: gerçek yıldırım ya da sahte (efekt + ses)
function simsekCak(c, p, s)
{
    var world = p.getWorld();

    if (SIMSEK_GERCEK)
    {
        var r = 0;

        try { r = c.executeCommand("summon lightning_bolt " + s.x.toFixed(2) + " " + s.y.toFixed(2) + " " + s.z.toFixed(2)); }
        catch (err) { r = 0; }

        if (!(r >= 1))
        {
            try { world.spawnEntity("lightning_bolt", s.x, s.y, s.z); }
            catch (e2) {}
        }
    }
    else
    {
        for (var i = 0; i < 24; i++) par(world, (i % 3 === 0) ? "endRod" : "crit", s.x + (Math.random() - 0.5) * 0.4, s.y + i * 0.6, s.z + (Math.random() - 0.5) * 0.4, 1, 0.05, 0.05, 0.05, 0.02);

        ses(world, "entity.lightning.thunder", s.x, s.y, s.z, 3.0, 1.0);
        ses(world, "entity.lightning.impact", s.x, s.y, s.z, 2.0, 1.0);
    }

    par(world, "happyVillager", s.x, s.y + 0.5, s.z, 14, 0.5, 0.6, 0.5, 0.2);
}

// Çakılışı başlatır: şok dalgası, ses, kamera sarsıntısı ve şimşek planı
function slamBaslat(c, p, d)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    d.slamKalan = SLAM_TICK;
    d.sars = 10;
    d.halkaBas = d.t;
    d.halkaX = x;
    d.halkaY = y;
    d.halkaZ = z;
    d.simsekler = [];

    var a0 = Math.random() * 6.2832;

    for (var i = 0; i < SIMSEK_ADET; i++)
    {
        var a = a0 + i * 6.2832 / Math.max(1, SIMSEK_ADET);

        d.simsekler.push({
            t: d.t + SIMSEK_GECIKME + i * SIMSEK_ARALIK,
            x: x + Math.cos(a) * SIMSEK_YARICAP,
            y: y,
            z: z + Math.sin(a) * SIMSEK_YARICAP,
            yapildi: false
        });
    }

    ses(world, "entity.generic.explode", x, y, z, 1.0, 0.6);
    ses(world, "entity.player.big_fall", x, y, z, 1.0, 0.7);
    par(world, "explode", x, y + 0.3, z, 3, 0.8, 0.1, 0.8, 0.0);
    par(world, "smoke", x, y + 0.2, z, 16, 1.0, 0.1, 1.0, 0.05);
    par(world, "happyVillager", x, y + 0.5, z, 20, 1.2, 0.3, 1.2, 0.3);
}

// ---------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------
function yeniDurum(test)
{
    return {
        px: 0, py: 0, pz: 0, ilk: true, yaw: 0, vs: 0, vy: 0, dyaw: 0, t: 0, faz: 0,
        ucusSure: 0, inisKalan: 0, slamKalan: 0, havada: false, onceUcuyordu: false, minVy: 0, sonYukselis: -99999,
        durum: "bekle", aday: "bekle", adayN: 0,
        gecBas: null, gecT: 0, son: null, sonNbt: "",
        baz: null, tabanImza: "", sayac: 0, test: test, testIdx: 0, testT: 0,
        simsekler: [], sars: 0, halkaBas: -1, halkaX: 0, halkaY: 0, halkaZ: 0
    };
}

// Kamera sarsıntısı (çakılışta)
function sarsinti(p, d)
{
    if (d.sars <= 0) return;

    var genlik = 0.4 * d.sars;

    try
    {
        p.setRotations(
            Number(p.getPitch()) + (Math.random() - 0.5) * genlik,
            Number(p.getYaw()) + (Math.random() - 0.5) * genlik,
            Number(p.getYawHead()) + (Math.random() - 0.5) * genlik
        );
    }
    catch (err) {}

    d.sars--;
}

function kare(c, p, d)
{
    var dt = ADIM_TICK;
    var pos = p.getPosition();
    var yaw = Number(p.getYaw());

    // --- hız ölçümü (konum farkı) ---
    var vx = Number(pos.x) - d.px, vyy = Number(pos.y) - d.py, vz = Number(pos.z) - d.pz;
    var hiz = Math.sqrt(vx * vx + vz * vz) / dt;
    var dik = vyy / dt;
    var dyaw = yaw - d.yaw;

    while (dyaw > 180) dyaw -= 360;
    while (dyaw < -180) dyaw += 360;

    dyaw /= dt;

    if (d.ilk || Math.abs(vx) > 8 || Math.abs(vz) > 8 || Math.abs(vyy) > 8)
    {
        hiz = 0;
        dik = 0;
        dyaw = 0;
        d.ilk = false;
    }

    d.px = Number(pos.x);
    d.py = Number(pos.y);
    d.pz = Number(pos.z);
    d.yaw = yaw;
    d.vs = d.vs * 0.5 + hiz * 0.5;
    d.vy = d.vy * 0.5 + dik * 0.5;
    d.dyaw = d.dyaw * 0.6 + dyaw * 0.4;
    d.t += dt;
    d.sayac++;

    // --- girdi ---
    var g;

    if (d.test)
    {
        var te = TEST_LISTESI[d.testIdx];

        g = { ucuyor: false, yerde: true, egil: false, kos: false, su: false };
        d.vs = te[1];
        d.vy = te[2];
        d.dyaw = (te[0] === "ucus" || te[0] === "hizli") ? 6 * sn(d.t * 0.05) : 0;

        if (d.testT === 0 && te[0] === "slam") slamBaslat(c, p, d);

        d.testT += dt;

        if (te[0] === "kalkis") d.ucusSure = sinirla(d.testT / TEST_SURE, 0, 1) * KALKIS_TICK;
        else d.ucusSure = KALKIS_TICK + 1;

        d.inisKalan = (te[0] === "inis") ? INIS_TICK * (1 - sinirla(d.testT / TEST_SURE, 0, 1)) : 0;

        if (te[0] !== "slam") d.slamKalan = 0;
        else d.slamKalan = Math.max(0, SLAM_TICK - d.testT);

        if (d.testT >= TEST_SURE)
        {
            d.testT = 0;
            d.testIdx = (d.testIdx + 1) % TEST_LISTESI.length;

            try { p.sendActionBar("§b[Animasyon Testi] §f" + DURUM_ADLARI[TEST_LISTESI[d.testIdx][0]] + " §7(" + (d.testIdx + 1) + "/" + TEST_LISTESI.length + ")"); }
            catch (e1) {}
        }
    }
    else
    {
        g = gercekGirdi(p);

        if (g.ucuyor) d.ucusSure += dt;
        else d.ucusSure = 0;

        if (d.inisKalan > 0) d.inisKalan = Math.max(0, d.inisKalan - dt);
        if (d.slamKalan > 0) d.slamKalan = Math.max(0, d.slamKalan - dt);

        // Yakın geçmişteki en hızlı aşağı hız (zamanla sönümlenir)
        d.minVy = Math.min(d.vy, d.minVy * Math.pow(0.9, dt));

        var yerdeMi = g.yerde && !g.ucuyor && !g.su;

        if (yerdeMi && d.havada)
        {
            var yukselmisti = (d.t - d.sonYukselis) < 400;

            if (d.minVy <= -SLAM_ESIK && (!SLAM_YUKSELIS_GEREK || yukselmisti)) slamBaslat(c, p, d);
            else if (d.minVy <= -0.12 || d.onceUcuyordu) d.inisKalan = INIS_TICK;

            d.minVy = 0;
        }

        d.havada = !yerdeMi;
        d.onceUcuyordu = g.ucuyor;

        // Uçmaya başlarsa çakılış animasyonu iptal
        if (g.ucuyor) d.slamKalan = 0;
    }

    // --- durum (iki kare üst üste aynı aday çıkınca geçilir) ---
    var aday = d.test ? TEST_LISTESI[d.testIdx][0] : durumSec(g, d);

    if (aday !== d.durum)
    {
        if (aday === d.aday) d.adayN++;
        else
        {
            d.aday = aday;
            d.adayN = 1;
        }

        if (d.adayN >= (d.test ? 1 : 2) || aday === "kalkis" || aday === "inis" || aday === "slam")
        {
            gecisEfekti(p, d.durum, aday);

            if (DEBUG) { try { p.sendActionBar("§8[anim] " + d.durum + " -> " + aday); } catch (e2) {} }

            d.gecBas = d.son;
            d.gecT = 0;
            d.durum = aday;
            d.adayN = 0;
        }
    }
    else
    {
        d.adayN = 0;
    }

    if (d.durum === "yukselis") d.sonYukselis = d.t;

    if (HIZ_GOSTER && !d.test && d.sayac % 4 === 0)
    {
        try { p.sendActionBar("§7yatay §f" + d.vs.toFixed(2) + " §7dikey §f" + d.vy.toFixed(2) + " §7min §f" + d.minVy.toFixed(2) + " §8[" + d.durum + "]"); }
        catch (e5) {}
    }

    // --- faz (adım ritmi hıza bağlı) ---
    if (d.durum === "yuru") d.faz += d.vs * 1.55 * dt;
    else if (d.durum === "kosu") d.faz += Math.max(d.vs, 0.2) * 1.4 * dt;
    else if (d.durum === "egil_yuru") d.faz += Math.max(d.vs, 0.05) * 2.2 * dt;
    else if (d.durum === "yuz") d.faz += 0.22 * dt;

    // --- poz ---
    var hedef = pozUret(d.durum, d);
    var cikis = hedef;

    if (d.gecBas !== null)
    {
        d.gecT += dt;

        var k = sinirla(d.gecT / GECIS_TICK, 0, 1);

        cikis = pozKarisim(d.gecBas, hedef, yumusat(k));

        if (k >= 1) d.gecBas = null;
    }

    d.son = cikis;

    // --- efektler, şimşekler, sarsıntı ---
    surekliEfekt(p, d.durum, d);

    for (var si = 0; si < d.simsekler.length; si++)
    {
        var sm = d.simsekler[si];

        if (!sm.yapildi && d.t >= sm.t)
        {
            sm.yapildi = true;
            simsekCak(c, p, sm);
        }
    }

    sarsinti(p, d);

    // --- morph'u dışarıdan değiştirildi mi? (her 10 karede bir kontrol) ---
    if (d.sayac % 10 === 0)
    {
        var cur = morphMetni(p);

        if (cur !== null && imza(cur) !== d.tabanImza)
        {
            d.baz = tabanHazirla(cur);
            d.tabanImza = imza(cur);
            d.sonNbt = "";

            try { p.sendActionBar("§b[Animasyon] §fYeni karakter algılandı, paket ona uyarlandı."); }
            catch (e3) {}
        }
    }

    // --- uygula (değişmediyse gönderme) ---
    var nbt = nbtUret(d.baz, cikis);

    if (nbt !== d.sonNbt)
    {
        if (morphUygula(p, nbt)) d.sonNbt = nbt;
    }
}

function dongu(c, ad, kimlik, d)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_LOOP) !== kimlik) return;

    if (!sahipMi(p)) return;

    st.setNumber(K_NABIZ, Date.now());

    try { kare(c, p, d); }
    catch (err) { hataLog("dongu hatasi: " + err); }

    c.scheduleScript(ADIM_TICK, function (ctx) { dongu(ctx, ad, kimlik, d); });
}

// ---------------------------------------------------
//  AÇ / KAPAT / TEST
// ---------------------------------------------------
function paketiBaslat(c, p, test)
{
    var st = p.getStates();
    var kalan = String(st.getString(K_ORIJ));

    if (kalan === "null" || kalan === "undefined") kalan = "";

    if (kalan !== "") morphUygula(p, kalan);

    var metin = morphMetni(p);
    var yedek = false;

    if (metin === null)
    {
        if (YEDEK_MORPH !== "")
        {
            metin = YEDEK_MORPH;
            yedek = true;
        }
        else
        {
            p.send("§c[Animasyon] Önce bir karaktere dönüşmelisin (morph), ya da morph okunamadı.");

            return;
        }
    }

    st.setString(K_ORIJ, yedek ? "" : metin);
    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);
    st.setNumber(K_NABIZ, Date.now());

    var d = yeniDurum(test);

    d.baz = tabanHazirla(metin);
    d.tabanImza = imza(metin);

    var bulunan = {};

    for (var i = 0; i < d.baz.limbler.length; i++) bulunan[d.baz.limbler[i].ad] = true;

    if (!bulunan.body && !bulunan.anchor && !bulunan.right_arm)
    {
        p.send("§e[Animasyon] Bu karakterin uzuv adları tanınmadı; animasyonlar görünmeyebilir. (Blockbuster alex/steve modeli önerilir.)");
    }

    if (test)
    {
        p.send("§a[Animasyon] TEST başladı: tüm animasyonlar sırayla oynatılacak (çakılışta şimşekler çarpar). Durdurmak için animTest'i tekrar çalıştır.");
        p.sendActionBar("§b[Animasyon Testi] §f" + DURUM_ADLARI[TEST_LISTESI[0][0]] + " §7(1/" + TEST_LISTESI.length + ")");
    }
    else
    {
        p.send("§a[Animasyon] Doom paketi açıldı." + (yedek ? " §e(Yedek morph kullanıldı.)" : "") + " §7Kapatmak için scripti tekrar çalıştır.");
    }

    dongu(c, String(p.getName()), st.getNumber(K_LOOP), d);
}

function paketiDurdur(c, p)
{
    var st = p.getStates();
    var orijinal = String(st.getString(K_ORIJ));

    st.setNumber(K_AKTIF, 0);
    st.add(K_LOOP, 1);

    if (orijinal !== "" && orijinal !== "null" && orijinal !== "undefined") morphUygula(p, orijinal);

    st.setString(K_ORIJ, "");
    p.send("§e[Animasyon] Paket kapandı, eski karakterine dönüldü.");
}

function calisiyorMu(p)
{
    var st = p.getStates();

    return st.getNumber(K_AKTIF) === 1 && (Date.now() - st.getNumber(K_NABIZ)) < 3000;
}

function main(c)
{
    var p = c.getSubject();

    if (!sahipMi(p))
    {
        if (p !== null && p !== undefined && p.isPlayer()) p.send("§c[Animasyon] Bu animasyon paketi sadece " + SAHIP + " içindir.");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, false);
}

function animTest(c)
{
    var p = c.getSubject();

    if (!sahipMi(p))
    {
        if (p !== null && p !== undefined && p.isPlayer()) p.send("§c[Animasyon] Bu animasyon paketi sadece " + SAHIP + " içindir.");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, true);
}