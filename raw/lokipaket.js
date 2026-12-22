// =====================================================================
//   LOKI ANIMASYON PAKETI   v3   (Mappet 1.12.2)   Giris fonksiyonu: main
//
//   Scripti calistirinca KENDI morfunun ustune durum bazli animasyonlar bindirilir.
//   Skin, ek parcalar (BodyParts), olcek ve KARAKTERE EKLI ANIMASYON (Interp / Fn / Animates)
//   aynen korunur; sadece poz degisir. Tekrar calistirirsan kapanir, morf eski haline doner.
//
//   ANIMASYONLAR
//     Yerinde dururken    : HICBIR SEY YAPMAZ (karakterin kendi pozu, morf birebir orijinal)
//     Yavas yururken      : eller arkada, olculu yuruyus
//     Hizli yururken      : kosu animasyonu (Sprint ya da KOSU_ESIK ustu hiz)
//     Havada ucarken      : elytra gibi - vucut one yatar, kollar kanat gibi acilir,
//                           saga / sola donerken ve yana giderken o yone yatar
//     Havada hizli ucarken: ayni elytra pozu, hiz arttikca daha yatay
//     Havada yavas ucarken: yavas ucus - hafif one egik, kollar yarim acik, bacaklar salinir
//     Havada duragan      : suzulme - dik, nefes alir gibi hafifce inip cikar, kollar/bacaklar sarkar
//     YERE ININCE         : havadayken (ucarken ya da yuksekten dusunce) ayagin yere degdiginde
//                           super kahraman inisi: bir diz yerde, yumruk yerde, bas egik.
//                           Ardindan LOKI SELAMI (sag el goguse capraz). Hareket edersen kesilir.
//     Diger durumlar      : (ziplama, yuzme, egilme) animasyon yok - karakterin kendi pozu
//
//   KARAKTERIN EKLI ANIMASYONU
//     Baslarken morfun kok seviyedeki "Animation" blogu (Interp, Fn, Animates ve varsa diger
//     tum anahtarlar) KAYDEDILIR. Her poz guncellemesinde bu kayit aynen geri yazilir; paket
//     senin interpolation ayarini degistirmez. Ic ice morphlardaki (BodyParts) Animation
//     bloklari ve uzuvlardaki ek anahtarlar da olduklari gibi korunur.
//     (Istersen ANIM_ZORLA = true yaparak sabit bir Interp / Fn dayatabilirsin.)
//
//   FONKSIYONLAR
//   main       Paketi AC / KAPAT
//   animTest   Animasyonlari sirayla oynatir (denemek / yon ayari icin). Tekrar calistirinca durur.
//
//   NOTLAR
//   * Animasyonlar Blockbuster MODEL morphlarinda (CustomPose destekleyen) calisir.
//   * Kol/bacaklarin "Fixate" (F:1b) ayari animasyon sirasinda acilir, vanilla sallanma binmesin diye.
//   * Bir poz ters gorunuyorsa asagidaki SGN_ ayarlarindan ilgilisini -1 yap.
//     (Viraj yatisi ters ise SGN_BANK = -1.)
//   * Hiz esikleri sunucuna gore degisir: HIZ_GOSTER = true yap, actionbar'daki hizlara bak.
// =====================================================================

// ---------------------------------------------------
//  KIM KULLANABILIR
// ---------------------------------------------------
var SAHIP = "";               // bos = herkes. Isim yazarsan sadece o oyuncu kullanabilir

// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var ADIM_TICK = 1;            // Guncelleme sikligi (tick). 1 = en akici. Sunucu laglanirsa 2 yap
var GECIS_TICK = 4;           // Bir animasyondan digerine gecis suresi (tick)

// Karakterin ekli animasyonu (Interp / Fn / Animates) korunur. Sabit deger dayatmak istersen:
var ANIM_ZORLA = false;       // true: asagidaki degerleri tum pozlarda yaz (karakterinkini ezer)
var ANIM_INTERP = 10;         // ANIM_ZORLA acikken: Animation.Interp
var ANIM_FN = "";             // ANIM_ZORLA acikken: Animation.Fn (bos = yazilmaz)

var HIZLI_KOLLAR = "kanat";   // Ucusta kollar: "kanat" (elytra gibi acik) veya "ileri" (supermen)
var HOVER_ANIM = true;        // true: havada duragan icin ozel suzulme animasyonu.  false: karakterin kendi pozu

// Eller arkada (yavas yuruyus) kol donusu, derece. Karakterin kendi "eller arkada" degerleriyle ayni olsun
var KOL_ARKA_X = 45;
var KOL_ARKA_Y = 45;

// Hiz esikleri (blok/tick)
var HOVER_ESIK = 0.05;        // Ucarken bu yatay hizin alti (ve dikey hiz da dusukse) = havada duragan
var HOVER_DIKEY = 0.10;       // Ucarken bu dikey hizin alti sayilir "duragan"
var YAVAS_ESIK = 0.20;        // Ucarken bu yatay hizin alti (hover ustu) = YAVAS UCUS animasyonu
var KOSU_ESIK = 0.25;         // Yerde bu hizin ustu = kosu (Sprint basiliysa zaten kosu)
var HIZLI_ESIK = 0.62;        // Ucarken bu hizda elytra pozu tam yatay'a ulasir

// Yon isaretleri: bir animasyon ters yone gidiyorsa ilgili degeri -1 yap
var SGN_GOVDE = 1;            // +1: govde / ucus egimi ONE dogru
var SGN_KOL = 1;              // +1: kollar "ileri" derken gercekten ileri
var SGN_KOL_Z = 1;            // +1: kollar "acik" derken gercekten disa dogru
var SGN_BACAK = 1;            // +1: bacaklar "ileri" derken gercekten ileri
var SGN_BANK = 1;             // +1: viraj / yana giderken dogru yone yatar

var INIS_TICK = 26;           // Kahraman inisi suresi (tick)
var SELAM_TICK = 56;          // Loki selami suresi (tick)
var INIS_HIZ = 1.5;           // Kahraman inisi animasyon hizi (1 = eski hiz, buyudukce daha hizli)
var SELAM_HIZ = 1.5;          // Loki selami animasyon hizi (1 = eski hiz, buyudukce daha hizli)
var INIS_MIN_HAVA = 6;        // Ucustan inince inis animasyonu icin en az bu kadar tick havada kalinmali
var SERT_INIS_HAVA = 24;      // Ucmadan bu kadar tick havada kalinirsa (yuksekten dusme) da inis oynar
var SGN_KOL_Y = 1;            // +1: Loki selaminda sag el goguse dogru capraz gelir (ters ise -1)

var EFEKT = true;             // Hizli ucusta iz efekti, inis tozu
var SES = true;               // Inis sesi
var MESAJ = true;             // Acilis / kapanis sohbet bildirimi
var HIZ_GOSTER = false;       // true: actionbar'a hizlari yazar (esikleri ayarlamak icin)
var DEBUG = false;            // true: durum degisimlerini actionbar'a yazar

// Oyuncu hicbir morph'ta degilse ve okunamiyorsa kullanilacak yedek morph (bos = kullanma)
var YEDEK_MORPH = '';

var K_AKTIF = "loki_aktif";   // Oyuncu state: paket acik mi
var K_LOOP = "loki_loop";     // Oyuncu state: dongu kimligi
var K_NABIZ = "loki_nabiz";   // Oyuncu state: dongunun son calisma zamani
var K_ORIJ = "loki_orijinal"; // Oyuncu state: paketten onceki morph (geri donmek icin)
var K_ANIM = "loki_anim";     // Oyuncu state: karakterin kaydedilen Animation blogu

// Varsayilan Alex/Steve pozu (morph'ta CustomPose yoksa kullanilir)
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

function sn(x) { return Math.sin(x); }

function sahipMi(p)
{
    return p !== null && p !== undefined && p.isPlayer() && (SAHIP === "" || kucuk(p.getName()) === kucuk(SAHIP));
}

function hataLog(metin)
{
    try { mappet.getLogger().error("loki_animasyon: " + metin); }
    catch (err) {}
}

function yumusat(t)
{
    t = sinirla(t, 0, 1);

    return t * t * (3 - 2 * t);
}

// ---------------------------------------------------
//  SNBT AYRISTIRMA
// ---------------------------------------------------

// s[bas] == '{' ise eslesen '}' indeksini verir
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

// Ust seviye virgullerden boler (koseli/kume parantez ve tirnak icindekileri bolmez)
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
        else u.ek.push(pc);   // C, F, S, ... ek anahtarlar aynen korunur
    }

    return u;
}

// Morph metnindeki kok CustomPose'u ayirir. Yoksa null doner.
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

// Morph'ta CustomPose yoksa Alex/Steve varsayilanindan bir taban kurar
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

// ---------------------------------------------------
//  KARAKTERE EKLI ANIMASYON (Animation blogu) - yakala / geri yaz
// ---------------------------------------------------

// Morph metnini kok seviyedeki ogelere boler: { parcalar: [...], son: "}..." } (kok { } degilse null)
function kokBol(snbt)
{
    snbt = String(snbt);

    if (snbt.charAt(0) !== "{") return null;

    var kapa = eslestir(snbt, 0);

    if (kapa < 0) return null;

    return { parcalar: ustSeviyeBol(snbt.substring(1, kapa)), son: snbt.substring(kapa) };
}

function animasyonOgesiMi(pc)
{
    return /^\s*Animation:\{/.test(pc);
}

// Kok seviyedeki Animation blogunu AYNEN dondurur (yoksa ""). Ic ice morphlara dokunmaz.
function animasyonYakala(snbt)
{
    var k = kokBol(snbt);

    if (k === null) return "";

    for (var i = 0; i < k.parcalar.length; i++)
    {
        if (animasyonOgesiMi(k.parcalar[i])) return k.parcalar[i].replace(/^\s+|\s+$/g, "");
    }

    return "";
}

// Karsilastirma icin: kok seviyedeki Animation blogunu cikarir
function animasyonSil(snbt)
{
    var k = kokBol(snbt);

    if (k === null) return String(snbt);

    var kalan = [];

    for (var i = 0; i < k.parcalar.length; i++)
    {
        if (!animasyonOgesiMi(k.parcalar[i])) kalan.push(k.parcalar[i]);
    }

    return "{" + kalan.join(",") + k.son;
}

// Kok Animation blogunu, kaydedilen blokla degistirir (kayit bos ise blok kalmaz)
function animasyonKoru(snbt, kayit)
{
    var k = kokBol(snbt);

    if (k === null) return String(snbt);

    var kalan = [];

    for (var i = 0; i < k.parcalar.length; i++)
    {
        if (!animasyonOgesiMi(k.parcalar[i])) kalan.push(k.parcalar[i]);
    }

    if (kayit !== "") kalan.unshift(kayit);

    return "{" + kalan.join(",") + k.son;
}

// ANIM_ZORLA icin: Animates:1b, Interp, Fn dayatir, Animation'daki diger anahtarlari korur
function animasyonZorla(snbt, kayit)
{
    var k = kokBol(snbt);

    if (k === null) return String(snbt);

    var ayar = "Animates:1b,Interp:" + ANIM_INTERP + (ANIM_FN !== "" ? ",Fn:\"" + ANIM_FN + "\"" : "");
    var kalan = "";

    if (kayit !== "")
    {
        var ic = kayit.substring(kayit.indexOf("{") + 1, kayit.lastIndexOf("}"));

        kalan = ic.replace(/(^|,)(Animates|Interp|Fn):("[^"]*"|[^,}]*)/g, "$1").replace(/^,+|,+$/g, "").replace(/,,+/g, ",");
    }

    return animasyonKoru(snbt, "Animation:{" + ayar + (kalan !== "" ? "," + kalan : "") + "}");
}

// Pozsuz imza: morph'un baskasi tarafindan degistirilip degistirilmedigini anlamak icin
function imza(snbt)
{
    snbt = animasyonSil(snbt);

    var a = poseAyir(snbt);

    return a === null ? snbt : a.once + "|" + a.sonra;
}

// ---------------------------------------------------
//  POZ PARAMETRELERI
//   tb: 1 ise karakterin kendi pozu taban alinir (hicbir sey eklenmezse "pozu degistirme")
//   ka: 0..1 "eller arkada" agirligi      kom: 0..1 one egilirken bacaklari dik tutma orani
//   ay: kalca yuksekligi (piksel)         arx/ary/arz: gövde+bacak egimi (anchor): one / donme / yana yatma
//   bx/by/bz: govde   hx/hy/hz: kafa
//   rax/ray/raz: sag kol (ileri / donme / disa ac)     lax...: sol kol
//   rlx/rly/rlz: sag bacak (ileri / donme / disa ac)   llx...: sol bacak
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
//  ANIMASYONLAR
//  d.t: zaman (tick)   d.faz: adim fazi   d.vs: yatay hiz (blok/tick)
//  d.vy: dikey hiz     d.dyaw: donus hizi (derece/tick)   d.vlat: yana hiz (sag + / sol -)
// ---------------------------------------------------

// Yerinde durma: HICBIR SEY YAPMAZ -> karakterin kendi pozu
function poz_bekle(d)
{
    var P = bosPoz();

    P.tb = 1;

    return P;
}

// Havada duragan (suzulme): dik, hafifce inip cikar, kollar yana yarim acik, bacaklar rahat sarkar.
// HOVER_ANIM = false ise karakterin kendi pozu kullanilir
function poz_hover(d)
{
    var P = bosPoz();

    if (!HOVER_ANIM)
    {
        P.tb = 1;

        return P;
    }

    var a = sn(d.t * 0.12);          // yavas yukari-asagi dalga
    var b = sn(d.t * 0.12 + 1.6);    // ona gore gecikmeli ikinci dalga

    P.ay = 0.7 * a;
    P.arx = 3 + 1.5 * b;
    P.hx = -3 + 2 * b;
    P.hy = 2.5 * sn(d.t * 0.07);
    P.by = 1.5 * sn(d.t * 0.09);
    P.rax = -6 + 3 * b;
    P.lax = -6 + 3 * b;
    P.raz = 16 + 4 * a;
    P.laz = 16 + 4 * a;
    P.kom = 0;
    P.rlx = 7 + 4 * b;
    P.llx = 4 - 4 * b;
    P.rlz = 4;
    P.llz = 4;

    return P;
}

// Yavas ucus: hizla birlikte egim ve kanat acikligi artar, bacaklar yavasca salinir,
// donerken / yana giderken hafifce yatar
function poz_yavasucus(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - HOVER_ESIK) / (YAVAS_ESIK - HOVER_ESIK), 0, 1);
    var lean = 10 + 22 * k + sinirla(-d.vy * 60, -12, 20);
    var bank = sinirla(d.dyaw * 2.2 + d.vlat * 90, -28, 28) * (0.4 + 0.6 * k);
    var a = sn(d.t * 0.2);

    P.ay = 0.4 * sn(d.t * 0.12);
    P.arx = lean;
    P.kom = 0.2;
    P.hx = -lean * 0.8;
    P.hy = 1.5 * sn(d.t * 0.07);
    P.by = 1.2 * a * k;
    P.arz = bank;
    P.rax = -8 - 4 * k;
    P.lax = -8 - 4 * k;
    P.raz = 14 + 8 * k + 2 * a;
    P.laz = 14 + 8 * k - 2 * a;
    P.rlx = 5 + 8 * a * (0.4 + k);
    P.llx = 5 - 8 * a * (0.4 + k);
    P.rlz = 3;
    P.llz = 3;

    return P;
}

// Yavas yuruyus: eller arkada, dik, olculu adimlar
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

// Kosu: one egik, genis adimlar, kollar sallanir
function poz_kosu(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.3, 0.8, 1.2);

    P.rlx = 52 * amp * s;
    P.llx = -52 * amp * s;
    P.rax = -62 * amp * s;
    P.lax = 62 * amp * s;
    P.raz = 10 + 4 * Math.abs(s);
    P.laz = 10 + 4 * Math.abs(s);
    P.arx = 16 + 2 * Math.cos(2 * d.faz);
    P.kom = 0.9;
    P.hx = -12;
    P.by = 8 * amp * s;
    P.hy = -4 * amp * s;
    P.bz = 2 * s;
    P.ay = 1.4 * Math.abs(Math.cos(d.faz)) - 0.5;

    return P;
}

// Ucus: elytra gibi. Hiz arttikca vucut yataya yatar; kollar kanat gibi acilir;
// saga/sola donerken ve yana giderken o yone yatar; yukari/asagi gidince egim degisir
function poz_ucus(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - HOVER_ESIK) / (HIZLI_ESIK - HOVER_ESIK), 0, 1);
    var lean = 30 + 50 * k + sinirla(-d.vy * 100, -25, 40);
    var tit = sn(d.t * 1.7) * k;
    var bank = sinirla(d.dyaw * 3.4 + d.vlat * 140, -45, 45) * (0.5 + 0.5 * k);

    P.arx = lean;
    P.kom = 0;
    P.hx = -lean * 0.9;
    P.by = 1.0 * tit;
    P.bz = 0.8 * sn(d.t * 2.1) * k;
    P.arz = bank;

    if (HIZLI_KOLLAR === "ileri")
    {
        P.rax = 168;
        P.lax = 168;
        P.raz = 6;
        P.laz = 6;
    }
    else
    {
        P.rax = -10 - 6 * k;
        P.lax = -10 - 6 * k;
        P.raz = 20 + 12 * k + 2 * tit;
        P.laz = 20 + 12 * k - 2 * tit;
    }

    P.rlx = -5 + 2 * sn(d.t * 0.6);
    P.llx = -5 - 2 * sn(d.t * 0.6);
    P.rlz = -2;
    P.llz = -2;
    P.ay = 0.3 * sn(d.t * 0.1);

    return P;
}

// 0..1 araliginda yumusak yukselis - tutma - alcalis
function yamuk(u, a, b)
{
    var w;

    if (u < a) w = u / a;
    else if (u < b) w = 1;
    else w = (1 - u) / (1 - b);

    return yumusat(w);
}

// Kahraman inisi (u: 0..1): bir diz onde, bir bacak arkada, yumruk yerde, bas egik
function poz_inis(d, u)
{
    var P = bosPoz();
    var w = yamuk(u, 0.1, 0.72);

    P.ay = -7 * w;
    P.arx = 20 * w;
    P.bx = 8 * w;
    P.hx = 26 * w;
    P.rax = 38 * w;
    P.raz = 12 * w;
    P.lax = -30 * w;
    P.laz = 22 * w;
    P.llx = 70 * w;
    P.llz = 4 * w;
    P.rlx = -38 * w;
    P.rlz = 3 * w;

    return P;
}

// Loki selami (u: 0..1): sag el goguste capraz, sol el arkada, hafif egilme
function poz_selam(d, u)
{
    var P = bosPoz();
    var w = yamuk(u, 0.25, 0.72);

    P.ay = -1.0 * w;
    P.arx = 28 * w;
    P.hx = -6 * w;
    P.rax = 82 * w + 6 * sn(u * 9) * w;
    P.ray = -52 * SGN_KOL_Y * w;
    P.lax = -34 * w;
    P.laz = -10 * w;
    P.rlx = 8 * w;
    P.llx = -6 * w;

    return P;
}

function pozUret(durum, d)
{
    if (durum === "yuru") return poz_yuru(d);
    if (durum === "kosu") return poz_kosu(d);
    if (durum === "ucus") return poz_ucus(d);
    if (durum === "hover") return poz_hover(d);
    if (durum === "yavasucus") return poz_yavasucus(d);
    if (durum === "inis") return poz_inis(d, sinirla(1 - d.inisKalan / INIS_TICK, 0, 1));
    if (durum === "selam") return poz_selam(d, sinirla(1 - d.selamKalan / SELAM_TICK, 0, 1));

    return poz_bekle(d);
}

var DURUM_ADLARI = {
    bekle: "Yerinde (animasyon yok)", yuru: "Yavas yuruyus (eller arkada)", kosu: "Kosu",
    ucus: "Ucus (elytra)", yavasucus: "Yavas ucus", hover: "Havada duragan", inis: "Kahraman inisi", selam: "Loki selami"
};

// ---------------------------------------------------
//  DURUM ALGILAMA
// ---------------------------------------------------
function gercekGirdi(p)
{
    return {
        // Creative'de yerde isFlying() true kalabilir; ayak yerdeyse "ucuyor" sayma (inis tetiklensin)
        ucuyor: p.isFlying() && !p.isOnGround(),
        yerde: p.isOnGround(),
        egil: p.isSneaking(),
        kos: p.isSprinting(),
        su: p.isInWater()
    };
}

// Test modunda sirayla oynatilan durumlar: [durum, sahte yatay hiz, sahte dikey hiz, etiket]
var TEST_LISTESI = [
    ["bekle", 0, 0, "Yerinde"], ["yuru", 0.15, 0, "Yavas yuruyus"], ["kosu", 0.3, 0, "Kosu"],
    ["hover", 0, 0, "Havada duragan"], ["yavasucus", 0.12, 0, "Yavas ucus"], ["ucus", 0.35, 0, "Normal ucus"], ["ucus", 0.85, 0, "Hizli ucus"],
    ["inis", 0, 0, "Kahraman inisi"], ["selam", 0, 0, "Loki selami"]
];
var TEST_SURE = 80;   // her animasyon icin tick

function durumSec(g, d)
{
    var v = d.vs;

    if (g.ucuyor)
    {
        if (v < HOVER_ESIK && Math.abs(d.vy) < HOVER_DIKEY) return "hover";
        if (v < YAVAS_ESIK) return "yavasucus";

        return "ucus";
    }

    // Havada (ziplama / dusme) ve suda: animasyon yok
    if (!g.yerde || g.su) return "bekle";

    if (d.inisKalan > 0) return "inis";
    if (d.selamKalan > 0) return "selam";

    if (v < 0.015) return "bekle";
    if (g.kos || v > KOSU_ESIK) return "kosu";

    return "yuru";
}

// ---------------------------------------------------
//  POZU MORPH METNINE YAZMA
// ---------------------------------------------------
function sayilar(a)
{
    var s = [];

    for (var i = 0; i < a.length; i++) s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");

    return s.join(",");
}

// Poz parametrelerinden uzuv donusumleri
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
//  EFEKTLER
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

// Yere inis anindaki efekt: toz halkasi, ses
function inisEfekti(p)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    ses(world, "entity.player.big_fall", x, y, z, 0.9, 0.8);
    ses(world, "entity.generic.explode", x, y, z, 0.25, 1.4);

    for (var j = 0; j < 16; j++)
    {
        var b = j * 0.3927;

        par(world, "smoke", x + Math.cos(b) * 0.4, y + 0.1, z + Math.sin(b) * 0.4, 2, Math.cos(b) * 0.25, 0.05, Math.sin(b) * 0.25, 0.08);
    }

    par(world, "crit", x, y + 0.2, z, 12, 0.5, 0.1, 0.5, 0.3);
}

function surekliEfekt(p, durum, d)
{
    if (durum !== "ucus" || d.vs < HIZLI_ESIK * 0.8) return;

    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    par(world, "cloud", x, y + 0.8, z, 2, 0.2, 0.2, 0.2, 0.02);

    if (d.sayac % 3 === 0) par(world, "crit", x, y + 0.8, z, 2, 0.3, 0.3, 0.3, 0.1);
}

// ---------------------------------------------------
//  ANA DONGU
// ---------------------------------------------------
function yeniDurum(test)
{
    return {
        px: 0, py: 0, pz: 0, ilk: true, yaw: 0, vs: 0, vy: 0, dyaw: 0, vlat: 0, t: 0, faz: 0,
        inisKalan: 0, selamKalan: 0, havaSure: 0, havadaydi: false, ucustu: false,
        durum: "bekle", aday: "bekle", adayN: 0,
        gecBas: null, gecT: 0, son: poz_bekle(null), sonNbt: "",
        baz: null, metin: "", animasyon: "", tabanImza: "", sayac: 0, test: test, testIdx: 0, testT: 0
    };
}

function kare(c, p, d)
{
    var dt = ADIM_TICK;
    var pos = p.getPosition();
    var yaw = Number(p.getYaw());

    // --- hiz olcumu (konum farki) ---
    var vx = Number(pos.x) - d.px, vyy = Number(pos.y) - d.py, vz = Number(pos.z) - d.pz;
    var hiz = Math.sqrt(vx * vx + vz * vz) / dt;
    var dik = vyy / dt;
    var dyaw = yaw - d.yaw;
    var yr = yaw * Math.PI / 180;
    var yan = (vx * (-Math.cos(yr)) + vz * (-Math.sin(yr))) / dt;   // bakis yonune gore saga (+) / sola (-) hiz

    while (dyaw > 180) dyaw -= 360;
    while (dyaw < -180) dyaw += 360;

    dyaw /= dt;

    if (d.ilk || Math.abs(vx) > 8 || Math.abs(vz) > 8 || Math.abs(vyy) > 8)
    {
        hiz = 0;
        dik = 0;
        dyaw = 0;
        yan = 0;
        d.ilk = false;
    }

    d.px = Number(pos.x);
    d.py = Number(pos.y);
    d.pz = Number(pos.z);
    d.yaw = yaw;
    d.vs = d.vs * 0.5 + hiz * 0.5;
    d.vy = d.vy * 0.5 + dik * 0.5;
    d.dyaw = d.dyaw * 0.6 + dyaw * 0.4;
    d.vlat = d.vlat * 0.5 + yan * 0.5;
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
        d.dyaw = (te[0] === "ucus" || te[0] === "yavasucus") ? 6 * sn(d.t * 0.05) : 0;
        d.vlat = (te[0] === "ucus" || te[0] === "yavasucus") ? 0.05 * sn(d.t * 0.05) : 0;
        d.testT += dt;

        var tu = 1 - sinirla(d.testT / TEST_SURE, 0, 1);

        d.inisKalan = (te[0] === "inis") ? INIS_TICK * tu : 0;
        d.selamKalan = (te[0] === "selam") ? SELAM_TICK * tu : 0;

        if (d.testT >= TEST_SURE)
        {
            d.testT = 0;
            d.testIdx = (d.testIdx + 1) % TEST_LISTESI.length;

            try { p.sendActionBar("§b[Animasyon Testi] §f" + TEST_LISTESI[d.testIdx][3] + " §7(" + (d.testIdx + 1) + "/" + TEST_LISTESI.length + ")"); }
            catch (e1) {}
        }
    }
    else
    {
        g = gercekGirdi(p);

        // Inis / selam zamanlayicilari
        var oncekiInis = d.inisKalan;

        if (d.inisKalan > 0) d.inisKalan = Math.max(0, d.inisKalan - dt * INIS_HIZ);

        // inis bittiyse ve durduysa Loki selami
        if (oncekiInis > 0 && d.inisKalan <= 0 && g.yerde && d.vs < 0.05) d.selamKalan = SELAM_TICK;

        // inis sirasinda hizla yurumeye baslarsa inisi kes
        if (d.inisKalan > 0 && d.vs > 0.15 && (INIS_TICK - d.inisKalan) > 8) d.inisKalan = 0;

        if (d.selamKalan > 0)
        {
            if (!g.yerde || d.vs > 0.04 || g.egil) d.selamKalan = 0;
            else d.selamKalan = Math.max(0, d.selamKalan - dt * SELAM_HIZ);
        }

        // Tekrar ucmaya baslarsa ikisi de iptal
        if (g.ucuyor)
        {
            d.inisKalan = 0;
            d.selamKalan = 0;
        }

        // Havada kalma suresi ve yere inis algilama
        if (g.ucuyor || !g.yerde)
        {
            d.havaSure += dt;
            d.havadaydi = true;

            if (g.ucuyor) d.ucustu = true;
        }
        else if (d.havadaydi)
        {
            // yere yeni indi: ucustan ya da yuksekten ise kahraman inisi
            var inisYap = (d.ucustu && d.havaSure >= INIS_MIN_HAVA) || d.havaSure >= SERT_INIS_HAVA;

            if (inisYap && !g.su)
            {
                d.inisKalan = INIS_TICK;
                d.selamKalan = 0;
            }

            d.havadaydi = false;
            d.havaSure = 0;
            d.ucustu = false;
        }
    }

    // --- durum (iki kare ust uste ayni aday cikinca gecilir) ---
    var aday = d.test ? TEST_LISTESI[d.testIdx][0] : durumSec(g, d);

    if (aday !== d.durum)
    {
        if (aday === d.aday) d.adayN++;
        else
        {
            d.aday = aday;
            d.adayN = 1;
        }

        if (d.adayN >= (d.test ? 1 : 2) || aday === "inis" || aday === "selam")
        {
            if (aday === "inis") inisEfekti(p);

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

    if (HIZ_GOSTER && !d.test && d.sayac % 4 === 0)
    {
        try { p.sendActionBar("§7yatay §f" + d.vs.toFixed(2) + " §7dikey §f" + d.vy.toFixed(2) + " §7yan §f" + d.vlat.toFixed(2) + " §8[" + d.durum + "]"); }
        catch (e5) {}
    }

    // --- faz (adim ritmi hiza bagli) ---
    if (d.durum === "yuru") d.faz += d.vs * 1.55 * dt;
    else if (d.durum === "kosu") d.faz += Math.max(d.vs, 0.2) * 1.4 * dt;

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

    surekliEfekt(p, d.durum, d);

    // --- morph'u disaridan degistirildi mi? (her 10 karede bir kontrol) ---
    if (d.sayac % 10 === 0)
    {
        var cur = morphMetni(p);

        if (cur !== null && imza(cur) !== d.tabanImza)
        {
            d.baz = tabanHazirla(cur);
            d.metin = cur;
            d.animasyon = animasyonYakala(cur);
            d.tabanImza = imza(cur);
            d.sonNbt = "";

            try { p.getStates().setString(K_ANIM, d.animasyon); }
            catch (e3) {}

            try { p.sendActionBar("§b[Animasyon] §fYeni karakter algilandi, paket ona uyarlandi."); }
            catch (e4) {}
        }
    }

    // --- uygula (degismediyse gonderme) ---
    var nbt;
    var hamPoz = (d.durum === "bekle") || (d.durum === "hover" && !HOVER_ANIM);

    if (hamPoz && d.gecBas === null && !ANIM_ZORLA)
    {
        // Hicbir sey yapma: morph birebir orijinal haliyle kalir (kendi animasyonuyla)
        nbt = d.metin;
    }
    else
    {
        nbt = nbtUret(d.baz, cikis);
        nbt = ANIM_ZORLA ? animasyonZorla(nbt, d.animasyon) : animasyonKoru(nbt, d.animasyon);
    }

    if (nbt !== d.sonNbt)
    {
        if (morphUygula(p, nbt)) d.sonNbt = nbt;
    }
}

function dongu(c, ad, kimlik, d)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;                                   // oyuncu cikti

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_LOOP) !== kimlik) return;

    if (!sahipMi(p)) return;

    st.setNumber(K_NABIZ, Date.now());

    try { kare(c, p, d); }
    catch (err) { hataLog("dongu hatasi: " + err); }

    c.scheduleScript(ADIM_TICK, function (ctx) { dongu(ctx, ad, kimlik, d); });
}

// ---------------------------------------------------
//  AC / KAPAT / TEST
// ---------------------------------------------------
function bildir(p, metin)
{
    if (MESAJ) p.send(metin);
}

function paketiBaslat(c, p, test)
{
    var st = p.getStates();

    // Onceki bir oturum coktuyse ondan kalan orijinal morph'a don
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
            bildir(p, "§c[Loki] Once bir karaktere donusmelisin (morph), ya da morph okunamadi.");

            return;
        }
    }

    var d = yeniDurum(test);

    d.metin = metin;
    d.baz = tabanHazirla(metin);
    d.animasyon = animasyonYakala(metin);   // karakterin ekli animasyonunu KAYDET
    d.tabanImza = imza(metin);

    st.setString(K_ORIJ, yedek ? "" : metin);
    st.setString(K_ANIM, d.animasyon);
    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);
    st.setNumber(K_NABIZ, Date.now());

    var bulunan = {};

    for (var i = 0; i < d.baz.limbler.length; i++) bulunan[d.baz.limbler[i].ad] = true;

    if (!bulunan.body && !bulunan.anchor && !bulunan.right_arm)
    {
        bildir(p, "§e[Loki] Bu karakterin uzuv adlari taninmadi; animasyonlar gorunmeyebilir. (Blockbuster alex/steve modeli onerilir.)");
    }

    var im = /Interp:(\d+)/.exec(d.animasyon);
    var fm = /Fn:"([^"]*)"/.exec(d.animasyon);
    var animYazi = d.animasyon === "" ? "karakterde ekli animasyon yok" : ("Interp:" + (im ? im[1] : "?") + (fm ? " Fn:" + fm[1] : ""));

    if (test)
    {
        bildir(p, "§a[Loki] TEST basladi: animasyonlar sirayla oynatilacak. Durdurmak icin animTest'i tekrar calistir.");

        try { p.sendActionBar("§b[Animasyon Testi] §f" + TEST_LISTESI[0][3] + " §7(1/" + TEST_LISTESI.length + ")"); }
        catch (e1) {}
    }
    else
    {
        bildir(p, "§a[Loki] Animasyon paketi acildi §7(kayitli animasyon: " + animYazi + ")" + (yedek ? " §e(Yedek morph kullanildi.)" : "") + " §7Kapatmak icin scripti tekrar calistir.");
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
    st.setString(K_ANIM, "");
    bildir(p, "§c[Loki] Animasyon paketi kapandi, eski karakterine donuldu.");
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
        if (p !== null && p !== undefined && p.isPlayer() && SAHIP !== "") p.send("§c[Loki] Bu animasyon paketi sadece " + SAHIP + " icindir.");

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
        if (p !== null && p !== undefined && p.isPlayer() && SAHIP !== "") p.send("§c[Loki] Bu animasyon paketi sadece " + SAHIP + " icindir.");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, true);
}