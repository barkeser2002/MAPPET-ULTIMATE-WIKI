// =====================================================================
//   ISTANBUL BEYEFENDISI ANIMASYON PAKETI  v1   (Mappet Script)
//   Giris fonksiyonu: main
//
//   Saygin, vakur bir Istanbul beyefendisi: dik durus, eller arkada, olculu
//   adimlar, cep saatine bakis, sapka selami. Skin ve morph ayarlarin
//   aynen korunur, sadece poz degisir.
//
//   ANIMASYONLAR
//     Beklerken      : Dik ve vakur durus, eller arkada. Arada cep saatine bakar,
//                      arada sapkasini hafifce kaldirip selam verir, yana bakar.
//     Yururken       : Olculu, agirbasli adimlar, eller arkada.
//     Kosarken       : Telasli beyefendi: bir eliyle sapkasini tutar, tempolu adimlar.
//     Egilirken      : Nazik egilme, eller arkada, hafif one egik.
//     Havada asili   : Sakin, dik, eller arkada, hafif sallanis.
//     Ucarken        : Akici suzulus, eller arkada.
//     HIZLI ucarken  : Eller arkada, one yatik suzulus.
//     HIZLA YUKSELIRKEN / ALCALIRKEN : Bir eliyle sapkasini tutar.
//     CAKILIS        : "BEYEFENDI SELAMI": yere inince eli gogsunde derin bir selam.
//     Ayrica         : kalkis, ziplama (sapka tutarak), dusme, yuzme, yumusak inis
//
//   FONKSIYONLAR
//   main       Animasyon paketini ACAR / KAPATIR (kapatinca eski morph'una doner)
//   animTest   Tum animasyonlari sirayla (her biri ~3.5 sn) oynatir.
//
//   NOTLAR
//   * Blockbuster MODEL morphlarinda (alex / steve ve CustomPose destekleyenler)
//     calisir. Vanilla mob morphlarinda etki etmez.
//   * Eller arkada duruyorsa ama garip gorunuyorsa KOL_ARKA_X / KOL_ARKA_Y degerlerini
//     ayarla. Ters yone giden bir sey varsa ilgili SGN_ degerini -1 yap.
//   * Hiz esikleri sunucuna gore degisir: HIZ_GOSTER = true yap, esikleri ayarla.
// =====================================================================

// ---------------------------------------------------
//  KIM KULLANABILIR
//  Bos liste = scripti calistiran herkes. Isim yazarsan sadece onlar kullanir.
//  Ornek: var SAHIPLER = ["OyuncuAdi"];
// ---------------------------------------------------
var SAHIPLER = [];

// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var ADIM_TICK = 1;            // Animasyon guncelleme sikligi (tick). Sunucu yavaslarsa 2 yap
var GECIS_TICK = 10;          // Bir animasyondan digerine yumusak gecis suresi (tick)
var TABAN_IDLE = false;       // true: beklerken karakterin KENDI kol pozu korunur

// "Eller arkada" durusu (kol donusu, derece)
var KOL_ARKA_X = 45;
var KOL_ARKA_Y = 45;

// Hiz esikleri (blok/tick)
var HOVER_ESIK = 0.05;
var KOSU_ESIK = 0.25;
var HIZLI_ESIK = 0.62;
var YUKSELIS_ESIK = 0.28;
var DALIS_ESIK = 0.28;
var SLAM_ESIK = 0.40;            // Yere bu hizla inerse = beyefendi selami
var SLAM_YUKSELIS_GEREK = false;

var KALKIS_TICK = 14;
var INIS_TICK = 10;
var SLAM_TICK = 46;              // Selam animasyonunun suresi (2.3 sn)

// Yon isaretleri: bir animasyon ters yone gidiyorsa ilgili degeri -1 yap
var SGN_GOVDE = 1;
var SGN_KOL = 1;
var SGN_KOL_Z = 1;
var SGN_BACAK = 1;
var SGN_BANK = 1;

var EFEKT = true;             // Parcacik efektleri (ince altin parilti, hafif bulut)
var SES = true;               // Sesler
var HIZ_GOSTER = false;
var DEBUG = false;

var YEDEK_MORPH = '';

var K_AKTIF = "bey_aktif";
var K_LOOP = "bey_loop";
var K_NABIZ = "bey_nabiz";
var K_ORIJ = "bey_orijinal";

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

function sahipMi(p)
{
    if (p === null || p === undefined || !p.isPlayer()) return false;

    if (SAHIPLER.length === 0) return true;

    for (var i = 0; i < SAHIPLER.length; i++)
    {
        if (kucuk(p.getName()) === kucuk(SAHIPLER[i])) return true;
    }

    return false;
}

function hataLog(metin)
{
    try { mappet.getLogger().error("istanbul_beyefendisi: " + metin); }
    catch (err) {}
}

function yumusat(t)
{
    t = sinirla(t, 0, 1);

    return t * t * (3 - 2 * t);
}

function sn(x) { return Math.sin(x); }

// Kisa sureli "darbe" (0..1): surekli dalganin sadece tepe noktalarinda yukselir (jestler icin)
function darbe(x, keskin)
{
    return Math.pow(Math.max(0, Math.sin(x)), keskin);
}

// ---------------------------------------------------
//  SNBT AYRISTIRMA (morph metnindeki CustomPose blogunu okuyup yeniden yazar)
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

// Morph metnindeki CustomPose'u ayirir. Yoksa null doner.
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
//  POZ PARAMETRELERI (niyet cinsinden; isaretler yazarken uygulanir)
//   ay: kalca yuksekligi (piksel)   arx/ary/arz: govde+bacak egimi: one / donme / yana yatma
//   bx/by/bz: govde (burulma, yana sallanma)   hx/hy/hz: kafa (hx pozitif = asagi bakis)
//   rax/ray/raz: sag kol (ileri kaldir / donme / disa ac)    lax...: sol kol
//   rlx/rly/rlz: sag bacak                                    llx...: sol bacak
//   ka: 0..1 "eller arkada" agirligi      kom: 0..1 one egilirken bacaklari dik tutma orani
//   tb: 1 ise karakterin kendi pozu taban alinir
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

// ka azaldiginda, arkada kalmasi istenen kolu yerinde tutar
function kolArkada(P, sag, sol)
{
    var e = 1 - P.ka;

    if (sag)
    {
        P.rax -= KOL_ARKA_X * e;
        P.ray -= KOL_ARKA_Y * e;
    }

    if (sol)
    {
        P.lax -= KOL_ARKA_X * e;
        P.lay += KOL_ARKA_Y * e;
    }
}

// Bir eliyle sapkasini tutar, diger eli arkada kalir
function sapkaTut(P, sag)
{
    P.ka = 0.25;

    if (sag)
    {
        kolArkada(P, false, true);
        P.rax = 148;
        P.raz = 6;
    }
    else
    {
        kolArkada(P, true, false);
        P.lax = 148;
        P.laz = 6;
    }
}

// ---------------------------------------------------
//  ANIMASYONLAR (ISTANBUL BEYEFENDISI)
//  d.t: zaman (tick)   d.faz: adim fazi   d.vs: yatay hiz (blok/tick)
//  d.vy: dikey hiz     d.dyaw: donus hizi (derece/tick)
// ---------------------------------------------------

// Vakur durus: dik, eller arkada; arada cep saati, sapka selami ve yana bakis
function poz_bekle(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.03);
    var saat = darbe(d.t * 0.012, 12);
    var sapka = darbe(d.t * 0.007 + 2.0, 14);
    var bak = darbe(d.t * 0.010 + 1.0, 12);

    P.ay = 0.12 * s;
    P.arx = -1.2;
    P.kom = 1;
    P.hx = -3 + 0.8 * s;
    P.hy = 8 * sn(d.t * 0.011) + 14 * bak;
    P.hz = 1.5 * s;
    P.by = 1.2 * sn(d.t * 0.015);
    P.rlx = -2;
    P.llx = 2;
    P.rlz = 3;
    P.llz = 3;

    if (TABAN_IDLE)
    {
        P.tb = 1;
        return P;
    }

    P.ka = 1;

    if (saat >= sapka && saat > 0.01)
    {
        // Sol elle cep saatine bakar, bas hafifce asagi
        P.ka = 1 - 0.85 * saat;
        kolArkada(P, true, false);
        P.lax = 70 * saat;
        P.laz = 3 * saat;
        P.hx += 16 * saat;
    }
    else if (sapka > 0.01)
    {
        // Sag elle sapkasini hafifce kaldirip selam verir
        P.ka = 1 - 0.85 * sapka;
        kolArkada(P, false, true);
        P.rax = 140 * sapka;
        P.raz = 6 * sapka;
        P.hx += 6 * sapka;
        P.hz += 4 * sapka;
    }

    return P;
}

// Olculu, agirbasli yuruyus: eller arkada
function poz_yuru(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.2, 0.7, 1.05);

    P.ka = 1;
    P.arx = -1;
    P.kom = 1;
    P.rlx = 20 * amp * s;
    P.llx = -20 * amp * s;
    P.rlz = 2;
    P.llz = 2;
    P.rax = -1.5 * s;
    P.lax = 1.5 * s;
    P.by = 2 * amp * s;
    P.bz = 0.8 * s;
    P.hz = 0.8 * sn(d.faz * 0.5);
    P.hy = 2 * s;
    P.hx = -3;
    P.ay = Math.abs(Math.cos(d.faz)) * 0.25 - 0.1;

    return P;
}

// Telasli beyefendi: sol eliyle sapkasini tutar, tempolu adimlar
function poz_kosu(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.3, 0.8, 1.15);

    sapkaTut(P, false);
    P.arx = 9;
    P.kom = 0.9;
    P.rlx = 38 * amp * s + 3;
    P.llx = -38 * amp * s + 3;
    P.rlz = 2;
    P.llz = 2;
    P.by = -4 * amp * s;
    P.hx = -8;
    P.hy = 2 * s;
    P.ay = 1.0 * Math.abs(Math.cos(d.faz)) - 0.4;

    return P;
}

// Nazik egilme: hafif one egik, eller arkada
function poz_egil(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.04);

    P.ka = 1;
    P.arx = 10;
    P.kom = 0.8;
    P.ay = -0.9 + 0.1 * s;
    P.hx = 6 + 0.8 * s;
    P.hy = 8 * sn(d.t * 0.017);
    P.hz = 2 * sn(d.t * 0.03);
    P.rlx = 3;
    P.llx = -1;
    P.rlz = 2;
    P.llz = 2;
    P.by = 1.2 * s;

    return P;
}

function poz_egil_yuru(d)
{
    var P = poz_egil(d);
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.1, 0.7, 1.1);

    P.rlx = 11 * amp * s + 3;
    P.llx = -11 * amp * s - 1;
    P.by = 2.5 * s;
    P.hy = -2 * s;
    P.ay = -0.9 + 0.25 * Math.abs(Math.cos(d.faz));

    return P;
}

// Havada sakinlik: dik, eller arkada, hafif sallanis
function poz_hover(d)
{
    var P = bosPoz();

    P.ka = 1;
    P.ay = 1.2 * sn(d.t * 0.04);
    P.arx = -2 + 1.0 * sn(d.t * 0.035);
    P.kom = 0.5;
    P.hx = -3 + 1.5 * sn(d.t * 0.03);
    P.hy = 8 * sn(d.t * 0.02);
    P.hz = 2 * sn(d.t * 0.025);
    P.rlx = -6 + 2 * sn(d.t * 0.04 + 2);
    P.llx = 4 + 2 * sn(d.t * 0.04 + 3);
    P.rlz = 3;
    P.llz = 3;
    P.by = 1.5 * sn(d.t * 0.03);
    P.bz = 1.0 * sn(d.t * 0.025);

    return P;
}

// Akici suzulus: dik, eller arkada, hiza gore yatma, virajda yana yatma
function poz_ucus(d)
{
    var P = bosPoz();
    var k = sinirla(d.vs / 0.55, 0, 1);
    var lean = 6 + 22 * k + sinirla(-d.vy * 70, -10, 10);

    P.ka = 1;
    P.arx = lean;
    P.kom = 0.35;
    P.hx = -lean * 0.8;
    P.rlx = -2 + 2 * sn(d.t * 0.2);
    P.llx = -2 - 2 * sn(d.t * 0.2);
    P.rlz = 2;
    P.llz = 2;
    P.ay = 0.3 * sn(d.t * 0.1);
    P.by = 1.2 * sn(d.t * 0.07);
    P.arz = sinirla(d.dyaw * 2.5, -25, 25) * (0.4 + 0.6 * k) * SGN_BANK;

    return P;
}

// Hizli ucus: eller arkada, one yatik suzulus
function poz_hizli(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - 0.5) / 0.8, 0, 1);

    P.ka = 1;
    P.arx = 60 + 5 * k;
    P.kom = 0;
    P.hx = -46;
    P.by = 0.8 * sn(d.t * 1.7);
    P.bz = 0.6 * sn(d.t * 2.1);
    P.rlx = -3 + 1.5 * sn(d.t * 0.6);
    P.llx = -3 - 1.5 * sn(d.t * 0.6);
    P.rlz = 1;
    P.llz = 1;
    P.arz = sinirla(d.dyaw * 3.0, -35, 35) * SGN_BANK;

    return P;
}

// Hizla yukselis: bir eliyle sapkasini tutar
function poz_yukselis(d)
{
    var P = bosPoz();

    sapkaTut(P, true);
    P.arx = -2;
    P.kom = 0;
    P.ay = 1.0;
    P.hx = -12;
    P.rlx = -4;
    P.llx = -6;
    P.rlz = 1;
    P.llz = 1;
    P.by = 1.0 * sn(d.t * 1.8);
    P.bz = 0.7 * sn(d.t * 2.2);

    return P;
}

// Hizla alcalis: ters donerek dalis, bir eliyle sapkasini tutar
function poz_dalis(d)
{
    var P = bosPoz();
    var k = sinirla((-d.vy - DALIS_ESIK) / 0.6, 0, 1);

    sapkaTut(P, true);
    P.arx = 95 + 35 * k;
    P.kom = 0;
    P.hx = -(P.arx * 0.55);
    P.rlx = -4 + 1.5 * sn(d.t * 0.8);
    P.llx = -4 - 1.5 * sn(d.t * 0.8);
    P.by = 1.0 * sn(d.t * 2.0);

    return P;
}

// Kalkis: dik durusla, ayaklar yerden kesilir
function poz_kalkis(d, u)
{
    var P = bosPoz();
    var e = yumusat(u);

    P.ka = 1;
    P.ay = -1.0 * (1 - e) + 1.2 * sn(u * Math.PI);
    P.arx = -2 * e;
    P.kom = 0.5;
    P.hx = -6 * e;
    P.rlx = -6 * e;
    P.llx = -3 * e;
    P.rlz = 3;
    P.llz = 3;

    return P;
}

// BEYEFENDI SELAMI (u: 0..1): yere inince kendine gelir, eli gogsunde derin selam, sonra dogrulur
function poz_slam(d, u)
{
    var T = poz_bekle(d);
    var B = bosPoz();

    B.ka = 1;
    B.arx = 38;
    B.kom = 1;
    B.hx = 12;
    B.by = -2;
    B.rax = 100;
    B.ray = 60;
    B.raz = -10;
    B.rlx = -2;
    B.llx = 2;
    B.rlz = 3;
    B.llz = 3;
    B.ay = -0.3;

    if (u < 0.45) return pozKarisim(T, B, yumusat(u / 0.45));
    if (u < 0.7) return B;

    return pozKarisim(B, T, yumusat((u - 0.7) / 0.3));
}

// Yumusak inis (u: 0..1): hafifce diz kirip yere basar
function poz_inis(d, u)
{
    var P = bosPoz();
    var dip = sn(u * Math.PI);

    P.ka = 1;
    P.ay = -0.9 * dip;
    P.arx = 3 * dip;
    P.kom = 0.9;
    P.hx = -2;
    P.rlx = 6 * dip;
    P.llx = 3 * dip;
    P.rlz = 3;
    P.llz = 3;

    return P;
}

// Sicrama: bir eliyle sapkasini tutar
function poz_ziplama(d)
{
    var P = bosPoz();

    sapkaTut(P, false);
    P.arx = 4;
    P.kom = 0.4;
    P.ay = 0.4;
    P.hx = -6;
    P.rlx = 20;
    P.llx = -15;
    P.rlz = 3;
    P.llz = 3;

    return P;
}

// Dusus: sapkasini tutar, sakin
function poz_dusme(d)
{
    var P = bosPoz();

    sapkaTut(P, true);
    P.rlx = -5;
    P.llx = -2;
    P.rlz = 4;
    P.llz = 4;
    P.hx = -3;
    P.arz = 2 * sn(d.t * 0.3);
    P.by = 0.8 * sn(d.t * 1.4);

    return P;
}

// Zarif yuzme
function poz_yuz(d)
{
    var P = bosPoz();
    var s = sn(d.faz);

    P.ka = 0;
    P.arx = 55;
    P.kom = 0;
    P.hx = -33;
    P.rax = 50 * s;
    P.lax = -50 * s;
    P.raz = 14;
    P.laz = 14;
    P.rlx = 14 * sn(2 * d.faz);
    P.llx = -14 * sn(2 * d.faz);
    P.ay = 0.4 * sn(d.t * 0.1);
    P.hz = 2 * s;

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
    bekle: "Vakur Duru\u015f",
    yuru: "Vakur Y\u00fcr\u00fcy\u00fc\u015f",
    kosu: "Telasl\u0131 Ad\u0131mlar",
    egil: "Nazik E\u011filme",
    egil_yuru: "Temkinli Y\u00fcr\u00fcy\u00fc\u015f",
    hover: "Havada Sakinlik",
    ucus: "Ak\u0131c\u0131 S\u00fcz\u00fcl\u00fc\u015f",
    hizli: "H\u0131zl\u0131 S\u00fcz\u00fcl\u00fc\u015f",
    yukselis: "\u015eapka Tutarak Y\u00fckselme",
    dalis: "\u015eapka Tutarak Dal\u0131\u015f",
    slam: "Beyefendi Selam\u0131",
    kalkis: "Kalk\u0131\u015f",
    inis: "Yumu\u015fak \u0130ni\u015f",
    ziplama: "\u015eapka Tutarak S\u0131\u00e7rama",
    dusme: "D\u00fc\u015fme",
    yuz: "Zarif Y\u00fczme"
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

// Test listesi: [durum, sahte yatay hiz, sahte dikey hiz]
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
//  POZU MORPH METNINE YAZMA
// ---------------------------------------------------
function sayilar(a)
{
    var s = [];

    for (var i = 0; i < a.length; i++) s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");

    return s.join(",");
}

// Poz parametrelerinden uzuv donusumleri: { ad: {x, y, z, sabit} }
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
//  EFEKTLER (ince altin parilti, hafif bulut; abartisiz)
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

// Yerde genisleyen ince altin halka
function altinHalka(world, x, y, z, r, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i * 6.2832 / n;

        par(world, "fireworksSpark", x + Math.cos(a) * r, y + 0.1, z + Math.sin(a) * r, 1, 0, 0.03, 0, 0.01);
    }
}

// Hafif bir bulut (sessiz ve zarif)
function puf(world, x, y, z)
{
    par(world, "cloud", x, y + 0.2, z, 8, 0.3, 0.1, 0.3, 0.02);
}

function gecisEfekti(p, onceki, yeni)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (yeni === "kalkis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.2, 1.6);
        puf(world, x, y, z);
    }
    else if (yeni === "yukselis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.3, 1.2);
    }
    else if (yeni === "hizli")
    {
        puf(world, x, y + 0.8, z);
    }
    else if (yeni === "dalis")
    {
        ses(world, "item.elytra.flying", x, y, z, 0.3, 1.3);
    }
    else if (yeni === "inis")
    {
        ses(world, "block.cloth.step", x, y, z, 0.5, 1.0);
        puf(world, x, y, z);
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
        par(world, "cloud", x, y + 0.8, z, 1, 0.2, 0.2, 0.2, 0.02);
        if (d.sayac % 4 === 0) par(world, "fireworksSpark", x, y + 0.8, z, 1, 0.3, 0.3, 0.3, 0.03);
    }
    else if (durum === "ucus")
    {
        if (d.sayac % 4 === 0) par(world, "cloud", x, y + 0.6, z, 1, 0.2, 0.2, 0.2, 0.02);
    }
    else if (durum === "yukselis" || durum === "dalis")
    {
        if (d.sayac % 3 === 0) par(world, "fireworksSpark", x, y + 0.5, z, 1, 0.3, 0.3, 0.3, 0.04);
    }
    else if (durum === "kosu")
    {
        if (d.sayac % 4 === 0) par(world, "cloud", x, y + 0.1, z, 1, 0.15, 0.02, 0.15, 0.01);
    }
    else if (durum === "hover")
    {
        if (d.sayac % 12 === 0) par(world, "cloud", x, y + 0.1, z, 1, 0.2, 0.02, 0.2, 0.01);
    }
    else if (durum === "bekle")
    {
        // Sapka selaminde sapkanin ustunde tek bir ince parilti
        var sapka = darbe(d.t * 0.007 + 2.0, 14);

        if (sapka > 0.6 && d.sayac % 4 === 0) par(world, "fireworksSpark", x, y + 2.1, z, 1, 0.1, 0.1, 0.1, 0.01);
    }

    // Selam halkasi: genisleyen ince altin halka
    if (d.halkaBas >= 0)
    {
        var gec = d.t - d.halkaBas;

        if (gec >= 0 && gec <= 14) altinHalka(world, d.halkaX, d.halkaY, d.halkaZ, 0.5 + gec * 0.3, 20);
        else if (gec > 14) d.halkaBas = -1;
    }
}

// Selami baslatir: ince halka ve yumusak ses
function slamBaslat(c, p, d)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    d.slamKalan = SLAM_TICK;
    d.halkaBas = d.t;
    d.halkaX = x;
    d.halkaY = y;
    d.halkaZ = z;

    ses(world, "entity.experience_orb.pickup", x, y, z, 0.4, 1.3);
    ses(world, "block.cloth.step", x, y, z, 0.5, 0.9);
    par(world, "cloud", x, y + 0.2, z, 12, 0.5, 0.05, 0.5, 0.02);
}

// ---------------------------------------------------
//  ANA DONGU
// ---------------------------------------------------
function yeniDurum(test)
{
    return {
        px: 0, py: 0, pz: 0, ilk: true, yaw: 0, vs: 0, vy: 0, dyaw: 0, t: 0, faz: 0,
        ucusSure: 0, inisKalan: 0, slamKalan: 0, havada: false, onceUcuyordu: false, minVy: 0, sonYukselis: -99999,
        durum: "bekle", aday: "bekle", adayN: 0,
        gecBas: null, gecT: 0, son: null, sonNbt: "",
        baz: null, tabanImza: "", sayac: 0, test: test, testIdx: 0, testT: 0,
        halkaBas: -1, halkaX: 0, halkaY: 0, halkaZ: 0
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

            try { p.sendActionBar("\u00a76[Beyefendi Testi] \u00a7f" + DURUM_ADLARI[TEST_LISTESI[d.testIdx][0]] + " \u00a77(" + (d.testIdx + 1) + "/" + TEST_LISTESI.length + ")"); }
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

        // Yakin gecmisteki en hizli asagi hiz (zamanla sonumlenir)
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

        // Ucmaya baslarsa selam animasyonu iptal
        if (g.ucuyor) d.slamKalan = 0;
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

        if (d.adayN >= (d.test ? 1 : 2) || aday === "kalkis" || aday === "inis" || aday === "slam")
        {
            gecisEfekti(p, d.durum, aday);

            if (DEBUG) { try { p.sendActionBar("\u00a78[anim] " + d.durum + " -> " + aday); } catch (e2) {} }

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
        try { p.sendActionBar("\u00a77yatay \u00a7f" + d.vs.toFixed(2) + " \u00a77dikey \u00a7f" + d.vy.toFixed(2) + " \u00a77min \u00a7f" + d.minVy.toFixed(2) + " \u00a78[" + d.durum + "]"); }
        catch (e5) {}
    }

    // --- faz (adim ritmi hiza bagli) ---
    if (d.durum === "yuru") d.faz += d.vs * 1.45 * dt;
    else if (d.durum === "kosu") d.faz += Math.max(d.vs, 0.2) * 1.4 * dt;
    else if (d.durum === "egil_yuru") d.faz += Math.max(d.vs, 0.05) * 2.2 * dt;
    else if (d.durum === "yuz") d.faz += 0.2 * dt;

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

    // --- efektler ---
    surekliEfekt(p, d.durum, d);

    // --- morph'u disaridan degistirildi mi? (her 10 karede bir kontrol) ---
    if (d.sayac % 10 === 0)
    {
        var cur = morphMetni(p);

        if (cur !== null && imza(cur) !== d.tabanImza)
        {
            d.baz = tabanHazirla(cur);
            d.tabanImza = imza(cur);
            d.sonNbt = "";

            try { p.sendActionBar("\u00a76[Beyefendi] \u00a7fYeni karakter alg\u0131land\u0131, paket ona uyarland\u0131."); }
            catch (e3) {}
        }
    }

    // --- uygula (degismediyse gonderme) ---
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
//  AC / KAPAT / TEST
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
            p.send("\u00a7c[Beyefendi] \u00d6nce bir karaktere d\u00f6n\u00fc\u015fmelisin (morph), ya da morph okunamad\u0131.");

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
        p.send("\u00a7e[Beyefendi] Bu karakterin uzuv adlar\u0131 tan\u0131nmad\u0131; animasyonlar g\u00f6r\u00fcnmeyebilir. (Blockbuster alex/steve modeli \u00f6nerilir.)");
    }

    if (test)
    {
        p.send("\u00a76[Beyefendi] TEST ba\u015flad\u0131: t\u00fcm animasyonlar s\u0131rayla oynat\u0131lacak. Durdurmak i\u00e7in animTest'i tekrar \u00e7al\u0131\u015ft\u0131r.");
        p.sendActionBar("\u00a76[Beyefendi Testi] \u00a7f" + DURUM_ADLARI[TEST_LISTESI[0][0]] + " \u00a77(1/" + TEST_LISTESI.length + ")");
    }
    else
    {
        p.send("\u00a76[Beyefendi] \u0130stanbul beyefendisi paketi a\u00e7\u0131ld\u0131." + (yedek ? " \u00a7e(Yedek morph kullan\u0131ld\u0131.)" : "") + " \u00a77Kapatmak i\u00e7in scripti tekrar \u00e7al\u0131\u015ft\u0131r.");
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
    p.send("\u00a7e[Beyefendi] Paket kapand\u0131, eski karakterine d\u00f6n\u00fcld\u00fc.");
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
        if (p !== null && p !== undefined && p.isPlayer()) p.send("\u00a7c[Beyefendi] Bu animasyon paketini kullanma yetkin yok. (Ad\u0131n: " + p.getName() + ")");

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
        if (p !== null && p !== undefined && p.isPlayer()) p.send("\u00a7c[Beyefendi] Bu animasyon paketini kullanma yetkin yok. (Ad\u0131n: " + p.getName() + ")");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, true);
}
