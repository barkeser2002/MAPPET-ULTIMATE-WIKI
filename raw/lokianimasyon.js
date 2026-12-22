// =====================================================================
//   LOK\u0130 AN\u0130MASYON PAKET\u0130   v1  -  "H\u0130LELER TANRISI"   (Mappet Script)
//   Giri\u015f fonksiyonu: main
//
//   Marvel'\u0131n Loki'si gibi: zarif, kurnaz, alayc\u0131 ve k\u0131vrak. Her hareketi
//   bir g\u00f6steri; her duru\u015fu bir oyun.
//   Scripti \u00e7al\u0131\u015ft\u0131r\u0131nca (\u00f6nce istedi\u011fin karaktere/skine d\u00f6n\u00fc\u015fm\u00fc\u015f olmal\u0131s\u0131n)
//   o karakterin \u00dcST\u00dcNE durum bazl\u0131 animasyonlar bindirilir. Skin ve morph
//   ayarlar\u0131n aynen korunur, sadece poz de\u011fi\u015fir.
//
//   AN\u0130MASYONLAR
//     Beklerken        : Kibirli tilki duru\u015fu: a\u011f\u0131rl\u0131k tek bacakta, ba\u015f yana yat\u0131k,
//                        alayc\u0131 s\u00fczme, arada zarif bir el jesti
//     Y\u00fcr\u00fcrken         : Sal\u0131na sal\u0131na y\u00fcr\u00fcy\u00fc\u015f: uzun, s\u00fcz\u00fclen ad\u0131mlar, kal\u00e7a sallan\u0131\u015f\u0131
//     Ko\u015farken         : K\u0131vrak sprint: \u00f6ne e\u011fik, kollar savrulur, atik ad\u0131mlar
//     E\u011filirken        : Sinsi av: al\u00e7ak, kollar \u00f6nde ve a\u00e7\u0131k, av arayan tilki
//     Havada as\u0131l\u0131yken : Sei\u00f0r b\u00fcy\u00fcs\u00fc: s\u00fcz\u00fclme, kollar a\u00e7\u0131k, ellerde d\u00f6nen sihir
//     U\u00e7arken          : S\u00fcz\u00fcl\u00fc\u015f: pelerin gibi geriye a\u00e7\u0131lan kollar, h\u0131za g\u00f6re yatma
//     HIZLI u\u00e7arken    : Ok gibi yatay duru\u015f, hafif burgu, ye\u015fil-alt\u0131n sihir izi
//     HIZLA Y\u00dcKSEL\u0130RKEN: Bir kol g\u00f6ky\u00fcz\u00fcn\u00fc i\u015faret eder, g\u00f6vde dimdik, burgu
//     HIZLA AL\u00c7ALIRKEN : Dal\u0131\u015f: ba\u015f\u0131 a\u015fa\u011f\u0131, kollar geride, ak\u0131c\u0131
//     \u00c7AKILI\u015e          : "S\u0130H\u0130RL\u0130 \u0130N\u0130\u015e": k\u0131vrak diz \u00e7\u00f6kme, sonra aya\u011fa kalk\u0131p
//                        tiyatral selam; ye\u015fil sihir patlamas\u0131 ve 3 SAHTE KOPYA (yank\u0131)
//     Ayr\u0131ca           : kalk\u0131\u015f, z\u0131plama, d\u00fc\u015fme, y\u00fczme, yumu\u015fak ini\u015f
//     \u00d6zel             : "I\u015f\u0131nlanma" efekti (portal k\u0131v\u0131lc\u0131mlar\u0131) h\u0131zl\u0131 u\u00e7u\u015f ve ini\u015fte
//
//   FONKS\u0130YONLAR
//   main       Animasyon paketini A\u00c7AR / KAPATIR (kapat\u0131nca eski morph'una d\u00f6ner)
//   animTest   T\u00fcm animasyonlar\u0131 s\u0131rayla (her biri ~3.5 sn) oynat\u0131r. Tekrar \u00e7al\u0131\u015ft\u0131r\u0131nca durur.
//
//   \u00d6NEML\u0130 NOTLAR
//   * Animasyonlar Blockbuster MODEL morphlar\u0131nda (blockbuster.alex / steve ve
//     CustomPose destekleyenler) \u00e7al\u0131\u015f\u0131r. Vanilla mob morphlar\u0131nda etki etmez.
//   * Bir \u015fey ters g\u00f6r\u00fcn\u00fcyorsa a\u015fa\u011f\u0131daki SGN_ ayarlar\u0131ndan ilgili olan\u0131 -1 yap.
//   * H\u0131z e\u015fikleri sunucuna g\u00f6re de\u011fi\u015fir: HIZ_GOSTER = true yap, u\u00e7arken ve
//     d\u00fc\u015ferken actionbar'daki h\u0131zlara bak, YUKSELIS_ESIK / DALIS_ESIK / SLAM_ESIK
//     de\u011ferlerini ona g\u00f6re ayarla.
//   * Sahte kopyalar SADECE g\u00f6rseldir (par\u00e7ac\u0131k yank\u0131lar\u0131), kimseye zarar vermez.
//   * Doom paketiyle ayn\u0131 anda kullan\u0131labilir; ikisi de farkl\u0131 state anahtarlar\u0131
//     kullan\u0131r (ama ayn\u0131 anda sadece birini a\u00e7).
// =====================================================================

// ---------------------------------------------------
//  K\u0130M KULLANAB\u0130L\u0130R
//  Bo\u015f liste = scripti \u00e7al\u0131\u015ft\u0131ran herkes. \u0130sim yazarsan sadece onlar kullan\u0131r.
//  \u00d6rnek: var SAHIPLER = ["OyuncuAdi", "Steve"];
// ---------------------------------------------------
var SAHIPLER = [];

// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var ADIM_TICK = 1;            // Animasyon g\u00fcncelleme s\u0131kl\u0131\u011f\u0131 (tick). 1 = en ak\u0131c\u0131. Sunucu yava\u015flarsa 2 yap
var GECIS_TICK = 8;           // Bir animasyondan di\u011ferine yumu\u015fak ge\u00e7i\u015f s\u00fcresi (tick)
var TABAN_IDLE = false;       // true: beklerken karakterin KEND\u0130 kol pozu korunur (false: Loki'nin kendi duru\u015fu)
var HIZLI_KOLLAR = "geri";    // H\u0131zl\u0131 u\u00e7u\u015fta kollar: "geri" (yanda, jet gibi) veya "ileri" (s\u00fcpermen)

// "Eller arkada" duru\u015fu (kol d\u00f6n\u00fc\u015f\u00fc, derece). Loki'de k\u0131smen kullan\u0131l\u0131r.
var KOL_ARKA_X = 45;
var KOL_ARKA_Y = 45;

// H\u0131z e\u015fikleri (blok/tick). HIZ_GOSTER ile kendi sunucuna g\u00f6re ayarla
var HOVER_ESIK = 0.05;        // U\u00e7arken bu h\u0131z\u0131n alt\u0131 = havada as\u0131l\u0131
var KOSU_ESIK = 0.25;         // Yerde bu h\u0131z\u0131n \u00fcst\u00fc = ko\u015fu (Sprint bas\u0131l\u0131ysa zaten ko\u015fu)
var HIZLI_ESIK = 0.62;        // U\u00e7arken bu h\u0131z\u0131n \u00fcst\u00fc (veya sprint) = h\u0131zl\u0131 u\u00e7u\u015f
var YUKSELIS_ESIK = 0.28;     // Yukar\u0131 bu h\u0131zdan h\u0131zl\u0131ysa = y\u00fckseli\u015f
var DALIS_ESIK = 0.28;        // A\u015fa\u011f\u0131 bu h\u0131zdan h\u0131zl\u0131ysa = dal\u0131\u015f
var SLAM_ESIK = 0.40;         // Yere bu h\u0131zla (veya daha h\u0131zl\u0131) inerse = S\u0130H\u0130RL\u0130 \u0130N\u0130\u015e (kopyalar + selam)
var SLAM_YUKSELIS_GEREK = false; // true: sadece h\u0131zla y\u00fckselip sonra \u00e7ak\u0131l\u0131rsan sihirli ini\u015f say\u0131l\u0131r

var KALKIS_TICK = 14;         // U\u00e7maya ba\u015flarken kalk\u0131\u015f animasyonu s\u00fcresi
var INIS_TICK = 10;           // Yumu\u015fak ini\u015f s\u00fcresi
var SLAM_TICK = 46;           // Sihirli ini\u015f animasyonunun s\u00fcresi (2.3 sn)

// Sahte kopyalar (yank\u0131lar)
var KOPYA_ADET = 3;           // Sihirli ini\u015fte ka\u00e7 sahte kopya belirsin
var KOPYA_YARICAP = 3.2;      // Kopyalar merkezden ka\u00e7 blok uzakta belirsin
var KOPYA_GECIKME = 5;        // \u0130lk kopya ini\u015ften ka\u00e7 tick sonra
var KOPYA_ARALIK = 6;         // Kopyalar aras\u0131 tick
var KOPYA_OMUR = 22;          // Her kopyan\u0131n g\u00f6r\u00fcnme s\u00fcresi (tick)

// Y\u00f6n i\u015faretleri: bir animasyon ters y\u00f6ne gidiyorsa ilgili de\u011feri -1 yap
var SGN_GOVDE = 1;            // +1: g\u00f6vde / u\u00e7u\u015f e\u011fimi \u00d6NE do\u011fru
var SGN_KOL = 1;              // +1: kollar "ileri" derken ger\u00e7ekten ileri
var SGN_KOL_Z = 1;            // +1: kollar "a\u00e7\u0131k" derken ger\u00e7ekten d\u0131\u015fa do\u011fru
var SGN_BACAK = 1;            // +1: bacaklar "ileri" derken ger\u00e7ekten ileri
var SGN_BANK = 1;             // +1: viraj al\u0131rken do\u011fru y\u00f6ne yatar

var EFEKT = true;             // Par\u00e7ac\u0131k efektleri (ye\u015fil-alt\u0131n sihir, iz, kopyalar)
var SES = true;               // Sesler
var HIZ_GOSTER = false;       // true: actionbar'a h\u0131zlar\u0131 yazar (e\u015fikleri ayarlamak i\u00e7in)
var DEBUG = false;            // true: durum de\u011fi\u015fimlerini actionbar'a yazar

// Oyuncu hi\u00e7bir morph'ta de\u011filse ve okunam\u0131yorsa kullan\u0131lacak yedek morph (bo\u015f = kullanma)
var YEDEK_MORPH = '';

var K_AKTIF = "loki_aktif";   // Oyuncu state: paket a\u00e7\u0131k m\u0131
var K_LOOP = "loki_loop";     // Oyuncu state: d\u00f6ng\u00fc kimli\u011fi
var K_NABIZ = "loki_nabiz";   // Oyuncu state: d\u00f6ng\u00fcn\u00fcn son \u00e7al\u0131\u015fma zaman\u0131
var K_ORIJ = "loki_orijinal"; // Oyuncu state: paketten \u00f6nceki morph (geri d\u00f6nmek i\u00e7in)

// Varsay\u0131lan Alex/Steve pozu (morph'ta CustomPose yoksa kullan\u0131l\u0131r)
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
    try { mappet.getLogger().error("loki_animasyon: " + metin); }
    catch (err) {}
}

function yumusat(t)
{
    t = sinirla(t, 0, 1);

    return t * t * (3 - 2 * t);
}

function sn(x) { return Math.sin(x); }

// K\u0131sa s\u00fcreli "darbe" (0..1): s\u00fcrekli dalgan\u0131n sadece tepe noktalar\u0131nda y\u00fckselir (jestler i\u00e7in)
function darbe(x, keskin)
{
    return Math.pow(Math.max(0, Math.sin(x)), keskin);
}

// ---------------------------------------------------
//  SNBT AYRI\u015eTIRMA (morph metnindeki CustomPose blo\u011funu okuyup yeniden yazar)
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

// Morph metnindeki CustomPose'u ay\u0131r\u0131r. Yoksa null d\u00f6ner.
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
//  POZ PARAMETRELER\u0130 (niyet cinsinden; i\u015faretler yazarken uygulan\u0131r)
//   ay: kal\u00e7a y\u00fcksekli\u011fi (piksel)      arx/ary/arz: g\u00f6vde+bacak e\u011fimi (anchor): \u00f6ne / d\u00f6nme / yana yatma
//   bx/by/bz: g\u00f6vde (sadece burulma ve yana sallanma \u00f6nerilir)   hx/hy/hz: kafa (hz = yana yatma)
//   rax/ray/raz: sa\u011f kol (ileri kald\u0131r / d\u00f6nme / d\u0131\u015fa a\u00e7)         lax...: sol kol
//   rlx/rly/rlz: sa\u011f bacak (ileri / d\u00f6nme / d\u0131\u015fa a\u00e7)              llx...: sol bacak
//   ka: 0..1 "eller arkada" a\u011f\u0131rl\u0131\u011f\u0131             kom: 0..1 \u00f6ne e\u011filirken bacaklar\u0131 dik tutma oran\u0131
//   tb: 1 ise karakterin kendi pozu taban al\u0131n\u0131r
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
//  AN\u0130MASYONLAR (LOK\u0130)
//  d.t: zaman (tick)   d.faz: ad\u0131m faz\u0131   d.vs: yatay h\u0131z (blok/tick)
//  d.vy: dikey h\u0131z     d.dyaw: d\u00f6n\u00fc\u015f h\u0131z\u0131 (derece/tick)
//  \u00d6ne e\u011filmeler anchor ile yap\u0131l\u0131r; bacaklar "kom" ile dik tutulur (g\u00f6vde-bacak kopmaz).
// ---------------------------------------------------

// Kibirli tilki duru\u015fu: a\u011f\u0131rl\u0131k tek bacakta, ba\u015f yana yat\u0131k, alayc\u0131 s\u00fczme, arada zarif el jesti
function poz_bekle(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.045);
    var j = darbe(d.t * 0.019, 10);          // nadir, k\u0131sa el jesti
    var bak = darbe(d.t * 0.013 + 1.2, 14);  // ani yan bak\u0131\u015f

    P.ay = 0.25 * s;
    P.arx = -1.5 + 0.6 * sn(d.t * 0.045 + 0.4);
    P.kom = 1;
    P.arz = 2.2 + 0.7 * s;
    P.bz = -1.6 - 0.5 * s;
    P.by = 2 * sn(d.t * 0.02);
    P.hx = -3 + 1.0 * sn(d.t * 0.04);
    P.hz = 5 + 2 * sn(d.t * 0.03);
    P.hy = 12 * sn(d.t * 0.014) + 16 * bak;
    P.rlx = -4;
    P.llx = 5;
    P.rlz = 5;
    P.llz = 3;

    if (TABAN_IDLE)
    {
        P.tb = 1;
        P.laz = 1.2 * s;
        P.raz = 1.2 * s;
        P.lax = 50 * j;
    }
    else
    {
        P.ka = 0.55;
        P.raz = 3 + 0.8 * s;
        P.laz = 4 + 10 * j;
        P.lax = 8 + 50 * j;
        P.lay = 22 * j;
    }

    return P;
}

// Sal\u0131na sal\u0131na y\u00fcr\u00fcy\u00fc\u015f: uzun ad\u0131mlar, kal\u00e7a sallan\u0131\u015f\u0131, kibirli omuz
function poz_yuru(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.2, 0.7, 1.1);

    P.ka = 0.6;
    P.arx = -1;
    P.kom = 1;
    P.rlx = 27 * amp * s;
    P.llx = -27 * amp * s;
    P.rlz = 2;
    P.llz = 2;
    P.rax = -6 * s;
    P.lax = 6 * s;
    P.by = 5 * amp * s;
    P.bz = 2.4 * s;
    P.hz = 4 * sn(d.faz * 0.5);
    P.hy = -3 * s;
    P.hx = -3;
    P.arz = 2.2 * s;
    P.ay = Math.abs(Math.cos(d.faz)) * 0.7 - 0.3;

    return P;
}

// K\u0131vrak sprint: \u00f6ne e\u011fik, kollar savrulur
function poz_kosu(d)
{
    var P = bosPoz();
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.3, 0.8, 1.2);

    P.ka = 0.15;
    P.rax = 46 * amp * s;
    P.lax = -46 * amp * s;
    P.raz = 5;
    P.laz = 5;
    P.arx = 17;
    P.kom = 0.9;
    P.rlx = 46 * amp * s + 4;
    P.llx = -46 * amp * s + 4;
    P.rlz = 2;
    P.llz = 2;
    P.by = -7 * amp * s;
    P.hy = 3 * s;
    P.hx = -13;
    P.hz = 3 * s;
    P.arz = 2.5 * s;
    P.bz = 1.5 * s;
    P.ay = 1.6 * Math.abs(Math.cos(d.faz)) - 0.6;

    return P;
}

// Sinsi av: al\u00e7ak, kollar \u00f6nde ve a\u00e7\u0131k, av arayan tilki
function poz_egil(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.05);

    P.arx = 18;
    P.kom = 0.7;
    P.ay = -1.7 + 0.15 * s;
    P.hx = -13 + 1.2 * s;
    P.hy = 11 * sn(d.t * 0.021);
    P.hz = 4 * sn(d.t * 0.03);
    P.rax = 20 + 3 * s;
    P.lax = 16 - 3 * s;
    P.raz = 20;
    P.laz = 22;
    P.rlz = 10;
    P.llz = 10;
    P.rlx = 8;
    P.llx = -3;
    P.by = 2.5 * s;
    P.arz = 1.3 * s;

    return P;
}

function poz_egil_yuru(d)
{
    var P = poz_egil(d);
    var s = sn(d.faz);
    var amp = sinirla(d.vs / 0.1, 0.7, 1.1);

    P.rlx = 15 * amp * s + 8;
    P.llx = -15 * amp * s - 3;
    P.by = 5 * s;
    P.hy = -3 * s;
    P.rax = 20 + 5 * s;
    P.lax = 16 - 5 * s;
    P.ay = -1.7 + 0.45 * Math.abs(Math.cos(d.faz));

    return P;
}

// Sei\u00f0r b\u00fcy\u00fcs\u00fc: s\u00fcz\u00fclme, kollar a\u00e7\u0131k, ellerde d\u00f6nen sihir
function poz_hover(d)
{
    var P = bosPoz();
    var b = sn(d.t * 0.05);

    P.ay = 1.7 * b;
    P.arx = -2 + 1.5 * sn(d.t * 0.04);
    P.kom = 0.5;
    P.hx = -8 + 2 * sn(d.t * 0.035 + 1);
    P.hy = 10 * sn(d.t * 0.025);
    P.hz = 4 * sn(d.t * 0.03);
    P.rax = 30 + 9 * sn(d.t * 0.07);
    P.lax = 30 + 9 * sn(d.t * 0.07 + 1.5);
    P.raz = 34 + 4 * sn(d.t * 0.05);
    P.laz = 34 + 4 * sn(d.t * 0.05 + 1.2);
    P.ray = 24 * sn(d.t * 0.09);
    P.lay = -24 * sn(d.t * 0.09 + 1);
    P.rlx = -10 + 3 * sn(d.t * 0.045 + 2);
    P.llx = -5 + 3 * sn(d.t * 0.045 + 3);
    P.rlz = 3;
    P.llz = 3;
    P.bz = 1.5 * sn(d.t * 0.03);
    P.by = 3 * sn(d.t * 0.04);

    return P;
}

// S\u00fcz\u00fcl\u00fc\u015f: pelerin gibi geriye a\u00e7\u0131lan kollar, h\u0131za g\u00f6re yatma, virajda yana yatma
function poz_ucus(d)
{
    var P = bosPoz();
    var k = sinirla(d.vs / 0.55, 0, 1);
    var lean = 10 + 32 * k + sinirla(-d.vy * 70, -12, 12);

    P.arx = lean;
    P.kom = 0.35;
    P.hx = -lean * 0.8;
    P.rax = -(10 + 18 * k);
    P.lax = -(10 + 18 * k);
    P.raz = 22 + 10 * k;
    P.laz = 22 + 10 * k;
    P.rlx = -3 + 3 * sn(d.t * 0.22);
    P.llx = -3 - 3 * sn(d.t * 0.22);
    P.rlz = 2;
    P.llz = 2;
    P.ay = 0.45 * sn(d.t * 0.1);
    P.by = 2 * sn(d.t * 0.07);
    P.arz = sinirla(d.dyaw * 3.0, -35, 35) * (0.4 + 0.6 * k) * SGN_BANK;

    return P;
}

// H\u0131zl\u0131 u\u00e7u\u015f: ok gibi yatay duru\u015f, hafif burgu
function poz_hizli(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - 0.5) / 0.8, 0, 1);

    P.arx = 74 + 5 * k;
    P.kom = 0;
    P.hx = -54;
    P.by = 1.2 * sn(d.t * 1.7);
    P.bz = 1.0 * sn(d.t * 2.1);
    P.ary = 6 * sn(d.t * 0.12);

    if (HIZLI_KOLLAR === "ileri")
    {
        P.rax = 165;
        P.lax = 165;
        P.raz = 5;
        P.laz = 5;
    }
    else
    {
        P.rax = -8;
        P.lax = -8;
        P.raz = 10;
        P.laz = 10;
    }

    P.rlx = -4 + 2 * sn(d.t * 0.65);
    P.llx = -4 - 2 * sn(d.t * 0.65);
    P.rlz = 1;
    P.llz = 1;
    P.arz = sinirla(d.dyaw * 3.4, -40, 40) * SGN_BANK + 5 * sn(d.t * 0.1);

    return P;
}

// H\u0131zla y\u00fckseli\u015f: bir kol g\u00f6ky\u00fcz\u00fcn\u00fc i\u015faret eder, g\u00f6vde dimdik, hafif burgu
function poz_yukselis(d)
{
    var P = bosPoz();

    P.arx = -3;
    P.kom = 0;
    P.ay = 1.2;
    P.ary = 14 * sn(d.t * 0.06);
    P.hx = -16;
    P.rax = 168;
    P.raz = 4;
    P.lax = -14;
    P.laz = 10;
    P.rlx = -6;
    P.llx = -9;
    P.rlz = 1;
    P.llz = 1;
    P.by = 1.4 * sn(d.t * 1.8);
    P.bz = 0.9 * sn(d.t * 2.2);

    return P;
}

// H\u0131zla al\u00e7al\u0131\u015f: ba\u015f\u0131 a\u015fa\u011f\u0131 dal\u0131\u015f, kollar geride
function poz_dalis(d)
{
    var P = bosPoz();
    var k = sinirla((-d.vy - DALIS_ESIK) / 0.6, 0, 1);

    P.arx = 100 + 40 * k;
    P.kom = 0;
    P.hx = -(P.arx * 0.55);
    P.rax = -10;
    P.lax = -10;
    P.raz = 9;
    P.laz = 9;
    P.rlx = -5 + 2 * sn(d.t * 0.8);
    P.llx = -5 - 2 * sn(d.t * 0.8);
    P.by = 1.2 * sn(d.t * 2.0);
    P.ary = 8 * sn(d.t * 0.1);

    return P;
}

// Kalk\u0131\u015f: kollar s\u00fcz\u00fclerek a\u00e7\u0131l\u0131r, ayaklar yerden kesilir
function poz_kalkis(d, u)
{
    var P = bosPoz();
    var e = yumusat(u);

    P.ka = 0.55 * (1 - e);
    P.ay = -1.8 * (1 - e) + 2.0 * sn(u * Math.PI);
    P.arx = -2 * e;
    P.kom = 0.5;
    P.hx = -8 * e;
    P.hz = 5 * (1 - e);
    P.rax = 30 * e;
    P.lax = 30 * e;
    P.raz = 34 * e;
    P.laz = 34 * e;
    P.ary = 18 * sn(u * Math.PI);
    P.rlx = -9 * e;
    P.llx = -9 * e;
    P.rlz = 4;
    P.llz = 4;

    return P;
}

// S\u0130H\u0130RL\u0130 \u0130N\u0130\u015e (u: 0..1): k\u0131vrak diz \u00e7\u00f6kme, sonra aya\u011fa kalk\u0131p tiyatral selam, sonra kibirli duru\u015f
function poz_slam(d, u)
{
    var C = bosPoz();
    var yol = (u < 0.2) ? yumusat(u / 0.2) : 1;

    // \u00c7\u00f6melme: bir diz yerde, bir kol dengede, ba\u015f e\u011fik
    C.ay = -2.8 * yol;
    C.arx = 22 * yol;
    C.kom = 0.25;
    C.hx = 16 * yol;
    C.by = -5 * yol;
    C.rax = 30 * yol;
    C.raz = 24 * yol;
    C.lax = -16 * yol;
    C.laz = 30 * yol;
    C.rlx = -38 * yol;
    C.rlz = 6 * yol;
    C.llx = 34 * yol;
    C.llz = 14 * yol;

    // Tiyatral selam: g\u00f6vde \u00f6ne e\u011fik, bir kol g\u00f6\u011f\u00fcste, ba\u015f e\u011fik
    var S = bosPoz();

    S.arx = 26;
    S.kom = 1;
    S.hx = 18;
    S.by = -4;
    S.rax = 40;
    S.raz = -4;
    S.ray = -24;
    S.lax = -18;
    S.laz = 12;
    S.rlx = -4;
    S.llx = 6;
    S.rlz = 6;
    S.llz = 4;
    S.ay = -0.6;

    if (u < 0.35) return C;
    if (u < 0.62) return pozKarisim(C, S, yumusat((u - 0.35) / 0.27));
    if (u < 0.78) return S;

    return pozKarisim(S, poz_bekle(d), yumusat((u - 0.78) / 0.22));
}

// Yumu\u015fak ini\u015f (u: 0..1): k\u0131vrak, hafif ayakla yere basar
function poz_inis(d, u)
{
    var P = bosPoz();
    var dip = sn(u * Math.PI);

    P.ka = 0.3 + 0.25 * u;
    P.ay = -1.6 * dip;
    P.arx = 7 * dip;
    P.kom = 0.8;
    P.hx = -3 * dip;
    P.hz = 5 * u;
    P.raz = 22 * (1 - u);
    P.laz = 22 * (1 - u);
    P.rlx = 11 * dip;
    P.llx = 6 * dip;
    P.rlz = 6 * dip;
    P.llz = 4 * dip;

    return P;
}

// Akrobatik s\u0131\u00e7rama: bir kol havada, bacaklar a\u00e7\u0131k
function poz_ziplama(d)
{
    var P = bosPoz();

    P.ka = 0.2;
    P.arx = 7;
    P.kom = 0.4;
    P.ay = 0.5;
    P.hx = -8;
    P.rax = 150;
    P.raz = 8;
    P.lax = -26;
    P.laz = 22;
    P.rlx = 30;
    P.llx = -24;
    P.rlz = 5;
    P.llz = 5;
    P.ary = 8;

    return P;
}

// Serbest d\u00fc\u015f\u00fc\u015f: k\u0131vrak, kollar a\u00e7\u0131k, bacaklar hafif b\u00fck\u00fck
function poz_dusme(d)
{
    var P = bosPoz();

    P.ka = 0.2;
    P.raz = 26 + 6 * sn(d.t * 0.5);
    P.laz = 26 + 6 * sn(d.t * 0.5 + 1);
    P.rax = 10;
    P.lax = 10;
    P.rlx = -7;
    P.llx = -3;
    P.rlz = 8;
    P.llz = 8;
    P.hx = -3;
    P.hz = 4;
    P.by = 1.0 * sn(d.t * 1.4);

    return P;
}

// Zarif kurba\u011falama y\u00fcz\u00fc\u015f
function poz_yuz(d)
{
    var P = bosPoz();
    var s = sn(d.faz);

    P.arx = 58;
    P.kom = 0;
    P.hx = -36;
    P.rax = 64 * s;
    P.lax = -64 * s;
    P.raz = 16;
    P.laz = 16;
    P.rlx = 18 * sn(2 * d.faz);
    P.llx = -18 * sn(2 * d.faz);
    P.ay = 0.5 * sn(d.t * 0.1);
    P.hz = 3 * s;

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
    bekle: "Kibirli Duru\u015f", yuru: "Sal\u0131na Y\u00fcr\u00fcy\u00fc\u015f", kosu: "K\u0131vrak Sprint", egil: "Sinsi Av", egil_yuru: "Sinsi Y\u00fcr\u00fcy\u00fc\u015f",
    hover: "Sei\u00f0r B\u00fcy\u00fcs\u00fc", ucus: "S\u00fcz\u00fcl\u00fc\u015f", hizli: "H\u0131zl\u0131 U\u00e7u\u015f", yukselis: "G\u00f6ky\u00fcz\u00fcn\u00fc \u0130\u015faret", dalis: "Dal\u0131\u015f", slam: "S\u0130H\u0130RL\u0130 \u0130N\u0130\u015e + KOPYALAR",
    kalkis: "Kalk\u0131\u015f", inis: "Yumu\u015fak \u0130ni\u015f", ziplama: "Akrobatik S\u0131\u00e7rama", dusme: "D\u00fc\u015fme", yuz: "Y\u00fczme"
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

// Test listesi: [durum, sahte yatay h\u0131z, sahte dikey h\u0131z]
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
//  POZU MORPH METN\u0130NE YAZMA
// ---------------------------------------------------
function sayilar(a)
{
    var s = [];

    for (var i = 0; i < a.length; i++) s.push((Math.round(a[i] * 4) / 4 + 0).toFixed(2) + "f");

    return s.join(",");
}

// Poz parametrelerinden uzuv d\u00f6n\u00fc\u015f\u00fcmleri: { ad: {x, y, z, sabit} }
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
//  EFEKTLER (Loki: ye\u015fil-alt\u0131n sihir, \u0131\u015f\u0131nlanma k\u0131v\u0131lc\u0131m\u0131, sahte kopyalar)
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

// Ye\u015fil-alt\u0131n sihir halkas\u0131 (yerde, verilen yar\u0131\u00e7apta)
function sihirHalkasi(world, x, y, z, r, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i * 6.2832 / n;

        par(world, (i % 2 === 0) ? "happyVillager" : "fireworksSpark", x + Math.cos(a) * r, y + 0.1, z + Math.sin(a) * r, 1, 0, 0.05, 0, 0.02);
    }
}

// I\u015f\u0131nlanma k\u0131v\u0131lc\u0131m\u0131: portal par\u00e7ac\u0131klar\u0131 + hafif ses
function isinlanma(world, x, y, z)
{
    par(world, "portal", x, y + 1.0, z, 26, 0.35, 0.7, 0.35, 0.6);
    par(world, "happyVillager", x, y + 1.0, z, 8, 0.4, 0.6, 0.4, 0.1);
    ses(world, "entity.endermen.teleport", x, y, z, 0.35, 1.5);
}

function gecisEfekti(p, onceki, yeni)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    if (yeni === "kalkis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.35, 1.5);
        sihirHalkasi(world, x, y, z, 0.7, 12);
    }
    else if (yeni === "yukselis")
    {
        ses(world, "entity.firework.launch", x, y, z, 0.6, 1.0);
        sihirHalkasi(world, x, y, z, 0.5, 8);
    }
    else if (yeni === "hizli")
    {
        isinlanma(world, x, y, z);
    }
    else if (yeni === "dalis")
    {
        ses(world, "item.elytra.flying", x, y, z, 0.4, 1.3);
    }
    else if (yeni === "inis")
    {
        ses(world, "entity.player.small_fall", x, y, z, 0.5, 1.1);
        par(world, "happyVillager", x, y + 0.1, z, 6, 0.4, 0.05, 0.4, 0.02);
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
        par(world, "happyVillager", x, y + 0.8, z, 2, 0.2, 0.2, 0.2, 0.03);
        par(world, "fireworksSpark", x, y + 0.8, z, 1, 0.3, 0.3, 0.3, 0.05);
    }
    else if (durum === "yukselis")
    {
        par(world, "happyVillager", x, y + 0.1, z, 3, 0.2, 0.1, 0.2, 0.05);
        par(world, "fireworksSpark", x, y + 0.2, z, 2, 0.3, 0.1, 0.3, 0.05);
    }
    else if (durum === "dalis")
    {
        par(world, "happyVillager", x, y + 1.4, z, 3, 0.3, 0.3, 0.3, 0.03);
        par(world, "portal", x, y + 1.0, z, 2, 0.2, 0.2, 0.2, 0.2);
    }
    else if (durum === "hover")
    {
        if (d.sayac % 3 === 0)
        {
            // iki elde d\u00f6nen sihir
            var a = d.t * 0.2;

            par(world, "happyVillager", x + Math.cos(a) * 0.95, y + 1.0 + 0.2 * sn(a * 2), z + Math.sin(a) * 0.95, 1, 0, 0.03, 0, 0.01);
            par(world, "happyVillager", x - Math.cos(a) * 0.95, y + 1.0 + 0.2 * sn(a * 2 + 1.5), z - Math.sin(a) * 0.95, 1, 0, 0.03, 0, 0.01);
        }

        if (d.sayac % 10 === 0) par(world, "fireworksSpark", x + (Math.random() - 0.5) * 0.8, y + 0.2, z + (Math.random() - 0.5) * 0.8, 1, 0, 0.05, 0, 0.01);
    }
    else if (durum === "kosu")
    {
        if (d.sayac % 4 === 0) par(world, "happyVillager", x, y + 0.1, z, 1, 0.2, 0.02, 0.2, 0.01);
    }
    else if (durum === "ucus")
    {
        if (d.sayac % 3 === 0) par(world, "happyVillager", x, y + 0.8, z, 1, 0.25, 0.25, 0.25, 0.03);
    }
    else if (durum === "bekle")
    {
        // arada bir el jestinde sihir k\u0131v\u0131lc\u0131m\u0131
        var j = darbe(d.t * 0.019, 10);

        if (j > 0.6 && d.sayac % 3 === 0)
        {
            var yw = Number(p.getYaw()) * 3.14159 / 180;

            par(world, "happyVillager", x - Math.sin(yw) * 0.5 + Math.cos(yw) * 0.4, y + 1.1, z + Math.cos(yw) * 0.5 + Math.sin(yw) * 0.4, 2, 0.1, 0.1, 0.1, 0.02);
        }
    }

    // Sihirli ini\u015f halkas\u0131: geni\u015fleyen ye\u015fil-alt\u0131n halka
    if (d.halkaBas >= 0)
    {
        var gec = d.t - d.halkaBas;

        if (gec >= 0 && gec <= 16) sihirHalkasi(world, d.halkaX, d.halkaY, d.halkaZ, 0.6 + gec * 0.45, 26);
        else if (gec > 16) d.halkaBas = -1;
    }

    // Sahte kopya yank\u0131lar\u0131 (sadece g\u00f6rsel): ye\u015fil \u0131\u015f\u0131kl\u0131 s\u00fctunlar
    for (var i = 0; i < d.kopyalar.length; i++)
    {
        var k = d.kopyalar[i];

        if (k.yapildi && !k.bitti)
        {
            var yas = d.t - k.t;

            if (yas > KOPYA_OMUR) { k.bitti = true; continue; }

            var f = 1 - yas / KOPYA_OMUR;

            for (var h = 0; h < 6; h++)
            {
                par(world, (h % 2 === 0) ? "happyVillager" : "portal", k.x + (Math.random() - 0.5) * 0.35, k.y + 0.2 + h * 0.32 * (0.6 + 0.4 * f), k.z + (Math.random() - 0.5) * 0.35, 1, 0.03, 0.03, 0.03, 0.02);
            }
        }
    }
}

// Tek bir sahte kopya belirir (sadece efekt + ses)
function kopyaCak(p, k)
{
    var world = p.getWorld();

    isinlanma(world, k.x, k.y, k.z);
    ses(world, "entity.endermen.teleport", k.x, k.y, k.z, 0.5, 1.2 + Math.random() * 0.4);
    par(world, "fireworksSpark", k.x, k.y + 1.0, k.z, 14, 0.3, 0.6, 0.3, 0.1);
}

// Sihirli ini\u015fi ba\u015flat\u0131r: halka, ses, hafif kamera sars\u0131nt\u0131s\u0131 ve kopya plan\u0131
function slamBaslat(c, p, d)
{
    var world = p.getWorld();
    var pos = p.getPosition();
    var x = Number(pos.x), y = Number(pos.y), z = Number(pos.z);

    d.slamKalan = SLAM_TICK;
    d.sars = 5;
    d.halkaBas = d.t;
    d.halkaX = x;
    d.halkaY = y;
    d.halkaZ = z;
    d.kopyalar = [];

    var a0 = Math.random() * 6.2832;

    for (var i = 0; i < KOPYA_ADET; i++)
    {
        var a = a0 + i * 6.2832 / Math.max(1, KOPYA_ADET);

        d.kopyalar.push({
            t: d.t + KOPYA_GECIKME + i * KOPYA_ARALIK,
            x: x + Math.cos(a) * KOPYA_YARICAP,
            y: y,
            z: z + Math.sin(a) * KOPYA_YARICAP,
            yapildi: false,
            bitti: false
        });
    }

    ses(world, "entity.endermen.teleport", x, y, z, 0.8, 0.8);
    ses(world, "entity.player.big_fall", x, y, z, 0.7, 1.0);
    par(world, "happyVillager", x, y + 0.5, z, 24, 1.2, 0.3, 1.2, 0.3);
    par(world, "fireworksSpark", x, y + 0.4, z, 24, 1.0, 0.3, 1.0, 0.2);
    par(world, "portal", x, y + 0.8, z, 30, 0.8, 0.8, 0.8, 0.8);
}

// ---------------------------------------------------
//  ANA D\u00d6NG\u00dc
// ---------------------------------------------------
function yeniDurum(test)
{
    return {
        px: 0, py: 0, pz: 0, ilk: true, yaw: 0, vs: 0, vy: 0, dyaw: 0, t: 0, faz: 0,
        ucusSure: 0, inisKalan: 0, slamKalan: 0, havada: false, onceUcuyordu: false, minVy: 0, sonYukselis: -99999,
        durum: "bekle", aday: "bekle", adayN: 0,
        gecBas: null, gecT: 0, son: null, sonNbt: "",
        baz: null, tabanImza: "", sayac: 0, test: test, testIdx: 0, testT: 0,
        kopyalar: [], sars: 0, halkaBas: -1, halkaX: 0, halkaY: 0, halkaZ: 0
    };
}

// Kamera sars\u0131nt\u0131s\u0131 (sihirli ini\u015fte hafif)
function sarsinti(p, d)
{
    if (d.sars <= 0) return;

    var genlik = 0.3 * d.sars;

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

    // --- h\u0131z \u00f6l\u00e7\u00fcm\u00fc (konum fark\u0131) ---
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

            try { p.sendActionBar("\u00a7a[Loki Testi] \u00a7f" + DURUM_ADLARI[TEST_LISTESI[d.testIdx][0]] + " \u00a77(" + (d.testIdx + 1) + "/" + TEST_LISTESI.length + ")"); }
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

        // Yak\u0131n ge\u00e7mi\u015fteki en h\u0131zl\u0131 a\u015fa\u011f\u0131 h\u0131z (zamanla s\u00f6n\u00fcmlenir)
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

        // U\u00e7maya ba\u015flarsa sihirli ini\u015f animasyonu iptal
        if (g.ucuyor) d.slamKalan = 0;
    }

    // --- durum (iki kare \u00fcst \u00fcste ayn\u0131 aday \u00e7\u0131k\u0131nca ge\u00e7ilir) ---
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

    // --- faz (ad\u0131m ritmi h\u0131za ba\u011fl\u0131) ---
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

    // --- efektler, kopyalar, sars\u0131nt\u0131 ---
    surekliEfekt(p, d.durum, d);

    for (var si = 0; si < d.kopyalar.length; si++)
    {
        var sm = d.kopyalar[si];

        if (!sm.yapildi && d.t >= sm.t)
        {
            sm.yapildi = true;
            kopyaCak(p, sm);
        }
    }

    sarsinti(p, d);

    // --- morph'u d\u0131\u015far\u0131dan de\u011fi\u015ftirildi mi? (her 10 karede bir kontrol) ---
    if (d.sayac % 10 === 0)
    {
        var cur = morphMetni(p);

        if (cur !== null && imza(cur) !== d.tabanImza)
        {
            d.baz = tabanHazirla(cur);
            d.tabanImza = imza(cur);
            d.sonNbt = "";

            try { p.sendActionBar("\u00a7a[Loki] \u00a7fYeni karakter alg\u0131land\u0131, paket ona uyarland\u0131."); }
            catch (e3) {}
        }
    }

    // --- uygula (de\u011fi\u015fmediyse g\u00f6nderme) ---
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
//  A\u00c7 / KAPAT / TEST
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
            p.send("\u00a7c[Loki] \u00d6nce bir karaktere d\u00f6n\u00fc\u015fmelisin (morph), ya da morph okunamad\u0131.");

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
        p.send("\u00a7e[Loki] Bu karakterin uzuv adlar\u0131 tan\u0131nmad\u0131; animasyonlar g\u00f6r\u00fcnmeyebilir. (Blockbuster alex/steve modeli \u00f6nerilir.)");
    }

    if (test)
    {
        p.send("\u00a7a[Loki] TEST ba\u015flad\u0131: t\u00fcm animasyonlar s\u0131rayla oynat\u0131lacak (sihirli ini\u015fte kopyalar belirir). Durdurmak i\u00e7in animTest'i tekrar \u00e7al\u0131\u015ft\u0131r.");
        p.sendActionBar("\u00a7a[Loki Testi] \u00a7f" + DURUM_ADLARI[TEST_LISTESI[0][0]] + " \u00a77(1/" + TEST_LISTESI.length + ")");
    }
    else
    {
        p.send("\u00a7a[Loki] Hileler Tanr\u0131s\u0131 paketi a\u00e7\u0131ld\u0131." + (yedek ? " \u00a7e(Yedek morph kullan\u0131ld\u0131.)" : "") + " \u00a77Kapatmak i\u00e7in scripti tekrar \u00e7al\u0131\u015ft\u0131r.");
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
    p.send("\u00a7e[Loki] Paket kapand\u0131, eski karakterine d\u00f6n\u00fcld\u00fc.");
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
        if (p !== null && p !== undefined && p.isPlayer()) p.send("\u00a7c[Loki] Bu animasyon paketini kullanma yetkin yok. (Ad\u0131n: " + p.getName() + ")");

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
        if (p !== null && p !== undefined && p.isPlayer()) p.send("\u00a7c[Loki] Bu animasyon paketini kullanma yetkin yok. (Ad\u0131n: " + p.getName() + ")");

        return;
    }

    if (calisiyorMu(p)) paketiDurdur(c, p);
    else paketiBaslat(c, p, true);
}