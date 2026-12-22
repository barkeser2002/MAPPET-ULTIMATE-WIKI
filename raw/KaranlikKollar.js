// ============================================================================
//  KARA KOLLAR (v3 - FIX)
// ----------------------------------------------------------------------------
//  v3 DEĞİŞİKLİKLER (bu sürümde düzeltilenler):
//    * TEK VURUŞ = TEK FIRLATMA: Her vuruş yalnızca bir kez fırlatır. Fırlatma
//      sürerken ve bittikten sonraki kısa süre (SAVURMA_KILIT) yeni vuruş algılanmaz;
//      böylece üst üste vurunca kişi zincirleme / tekrar tekrar fırlatılmaz.
//    * FIRLATILANA +50 HASAR: Fırlatılan kişiye SAVURMA_HASAR (50) kadar ek hasar
//      verilir. Zırh ya da vuruş bağışıklığı yüzünden eksik kalırsa kalan kısmı
//      doğrudan düşülür; yani net 50 hasar garantidir. HASAR_ANI ile hasarın
//      fırlatma başında mı sonunda mı verileceğini seçebilirsin.
//    * Ek hasarın kendisi yeni bir "vuruş" gibi algılanmaz (tekrar fırlatmaz).
//    * Vuruş algılama daha güvenilir: tam nişan almasan da bakış konisindeki hedef
//      sayılır (VURUS_KONI).
//
//  v2'den gelenler:
//    * Kalın siyah kollar (sarmal şeritler + kesit halkaları), dikenli omuzluk,
//      dikenli eklemler, pençeli el, duman aurası, koyu mor vurgu.
//
//  Scripti ÇALIŞTIR (fonksiyon "main"):
//    * MORPH_AC morph'una dönüşürsün.
//    * Omuzlarından İKİ siyah partikül kol çıkar, arkanda yavaşça dalgalanır.
//
//  VURDUĞUNDA (kollar animasyonlu vurur):
//    * 1. vuruşta SAĞ kol, 2. vuruşta SOL kol, 3. vuruşta yine sağ ... sırayla.
//    * Kol hedefe doğru uzanır, çarpar, hedef bakış yönünde SAVURMA_MESAFE (10) blok
//      ileri savrulur ve SAVURMA_HASAR (50) hasar alır.
//
//  Scripti TEKRAR ÇALIŞTIR: kollar kaybolur ve MORPH_KAPAT morph'una dönersin.
//
//  NASIL "VURDUN" ALGILIYOR: Mappet'te vuruş olayı olmadığı için her tick yakındaki
//  varlıkların canına bakılır. Canı düşen varlığa BAKIYORSAN (HIT_MENZIL içinde) vurmuş
//  sayılırsın.
// ============================================================================

// --- KİM KULLANABİLİR ---
var YETKILILER = [];   // boş bırakırsan herkes kullanabilir. Sınırlamak için: ["Oyuncu1", "Oyuncu2"]

// --- MORPH'LAR ---
// Açılınca:
var MORPH_AC = '{Skin:"https://resmim.net/cdn/2026/10/25/Hj172L.png",CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[45.0f,-45.0f,0.0f],F:1b},left_leg:{P:[2.0f,-12.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f]},left_arm:{P:[5.5f,-2.0f,0.0f],R:[45.0f,45.0f,0.0f],F:1b},right_leg:{P:[-2.0f,-12.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,16.0f,0.0f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,Abilities:["hungerless","night_vision","fly"],Updates:1b,HP:900,Attack:"knockback",Hostile:1b},Name:"blockbuster.alex",ForcedSettings:1b}';
// Kapanınca:
var MORPH_KAPAT = '{Sneak:1b,Skin:"https://resmim.net/cdn/2026/10/25/Hj172L.png",CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[45.0f,-45.0f,0.0f],F:1b},left_leg:{P:[2.0f,-12.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f]},left_arm:{P:[5.5f,-2.0f,0.0f],R:[45.0f,45.0f,0.0f],F:1b},right_leg:{P:[-2.0f,-12.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,16.0f,0.0f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,Abilities:["hungerless","night_vision","fly"],Updates:1b,HP:900,Attack:"knockback",Hostile:1b},Name:"blockbuster.alex",ForcedSettings:1b}';

// --- VURUŞ ALGILAMA ---
var HIT_YARICAP    = 8;     // etrafındaki bu mesafedeki (blok) varlıkların canı izlenir
var HIT_MENZIL     = 6;     // bakışın bu mesafedeki canı düşen varlığa denk gelirse "vurdum" sayılır
var VURUS_KONI     = 0.75;  // tam nişan olmasa da bakış yönüne bu kadar yakınsa (1 = tam karşı, 0.75 ≈ 41°) vuruş sayılır

// --- SAVURMA ---
var SAVURMA_MESAFE = 10;    // vurulan kaç blok ileri savrulsun (bakış yönünde)
var SAVURMA_TICK   = 10;    // savrulma kaç tick sürsün (10 tick = yarım saniye; 10 blok / 10 tick = tick başına 1 blok)
var SAVURMA_YAY    = 0.8;   // savrulurken en fazla kaç blok yükselsin (hafif yay çizer)
var SAVURMA_BEKLE  = 3;     // kol hedefe çarpana kadar kaç tick geçsin (sonra savrulma başlar)
var SAVURMA_KILIT  = 14;    // fırlatma bittikten sonra kaç tick YENİ vuruş algılanmasın (üst üste vurunca zincirleme fırlatmayı engeller)

// --- FIRLATILANA EK HASAR ---
var SAVURMA_HASAR  = 50;    // fırlatılan varlığa eklenen NET hasar (0 yaparsan hasar vermez)
var HASAR_ANI      = "son"; // "son": fırlatma bitince hasar verilir (önerilen)   "bas": fırlatma başlarken hasar verilir

// --- KOL ANİMASYONU (tick) ---
var VURUS_UZAMA    = 4;     // kol hedefe uzanma süresi
var VURUS_TUTMA    = 5;     // kol hedefte kalıp onu itme süresi
var VURUS_GERI     = 6;     // kolun geri çekilme süresi
var KARE_TICK      = 2;     // kollar kaç tick'te bir çizilsin (parçacık çok gelirse 3 yap)

// --- KOL GÖRÜNÜMÜ ---
var KOL_KALINLIK     = 1.0;   // GENEL KALINLIK ÇARPANI: 1.3 = daha kalın, 0.8 = daha ince
var KOL_SERIT        = 3;     // kol boyunca sarmal şerit sayısı (3 = kalın görünüm, 2 = hafif)
var KOL_HALKA_NOKTA  = 5;     // kesit halkalarındaki nokta sayısı (kolu dolgun gösterir)
var KOL_NOKTA        = 22;    // bostaki kolda örnek (kesit) sayısı
var KOL_NOKTA_VURUS  = 36;    // vuran kolda örnek sayısı (uzun)
var KOL_SPIRAL_TUR   = 2.0;   // kol boyunca kaç tur spiral
var KOL_SPIRAL_YARICAP = 0.40; // kolun en kalın yeri (omuz yakını) yarıçapı (blok)
var KOL_EKLEM        = 2;     // kol üzerinde dikenli eklem halkası sayısı (0 = yok)
var KOL_PARMAK       = 5;     // kolun ucunda kaç pençe parmağı (0 = yok)
var OMUZ_YUKSEKLIK   = 1.45;  // kolun çıkış noktası: ayaktan kaç blok yukarı
var OMUZ_YAN         = 0.3;   // çıkış noktası ortadan ne kadar yanda
var OMUZ_ARKA        = 0.15;  // çıkış noktası ne kadar arkada
var BOSTA_YAN        = 1.5;   // boştaki kolun ucu ne kadar yanda
var BOSTA_YUKARI     = 1.35;  // boştaki kolun ucu omuzdan ne kadar yukarıda
var BOSTA_ARKA       = 0.55;  // boştaki kolun ucu ne kadar arkada
var OMUZLUK          = true;  // false: omuz dikenleri kapanır
var AURA             = true;  // false: kolun etrafındaki duman kapanır
var MOR_VURGU        = true;  // false: koyu mor vurgu partikülleri kapanır
var PARTIKUL         = true;  // false: kol partikülleri kapanır
var SES              = true;  // false: vuruş sesi kapanır

var KARA      = [0.01, 0.0, 0.0];     // SİYAH (R sıfır olursa kırmızı görünür, o yüzden 0.01)
var KARA_GRI  = [0.12, 0.12, 0.12];   // koyu gri vurgu (derinlik hissi)
var KARA_MOR  = [0.30, 0.0, 0.42];    // koyu mor vurgu (parıltı hissi)

var DEBUG     = false;

var K_AKTIF = "kk_aktif";     // OYUNCU state: kollar açık mı
var K_LOOP  = "kk_loop";      // OYUNCU state: döngü kimliği
var K_NABIZ = "kk_nabiz";     // OYUNCU state: döngünün son çalışma zamanı (oyuncu çıkarsa takılı kalmasın)

// ---------------------------------------------------
//  LİSTE YARDIMCILARI (Java List de, dizi de çalışsın)
// ---------------------------------------------------
function listeBoy(l)
{
    if (l === null || l === undefined) return 0;

    return (typeof l.size === "function") ? l.size() : l.length;
}

function listeAl(l, i) { return (typeof l.get === "function") ? l.get(i) : l[i]; }

// ---------------------------------------------------
//  PARTİKÜL YARDIMCILARI
//  Partikül adı yoksa / hata olursa sessizce atlanır, script bozulmaz.
// ---------------------------------------------------
var PT_ONBELLEK = {};

function ptip(ad)
{
    if (PT_ONBELLEK[ad] === undefined)
    {
        var t = null;

        try { t = mappet.getParticleType(ad); } catch (err) { t = null; }

        PT_ONBELLEK[ad] = (t === undefined) ? null : t;
    }

    return PT_ONBELLEK[ad];
}

function kpar(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!PARTIKUL) return;

    var t = ptip(ad);

    if (t === null) return;

    try { world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}

// Tek siyah nokta (bazıları koyu gri / koyu mor: derinlik ve parıltı hissi)
function karaToz(world, x, y, z)
{
    var rnd = Math.random();
    var r = KARA;

    if (MOR_VURGU && rnd < 0.07) r = KARA_MOR;
    else if (rnd < 0.25) r = KARA_GRI;

    kpar(world, "reddust", x, y, z, 0, r[0], r[1], r[2], 1);
}

// Siyah patlama: çarpma anında
function karaPatlama(world, x, y, z)
{
    var n = 18;

    for (var i = 0; i < n; i++)
    {
        var yy = 1 - 2 * (i + 0.5) / n;
        var rr = Math.sqrt(Math.max(0, 1 - yy * yy));
        var phi = i * 2.399963;
        var r = 0.5 + Math.random() * 0.7;

        karaToz(world, x + Math.cos(phi) * rr * r, y + yy * r, z + Math.sin(phi) * rr * r);
    }

    kpar(world, "smoke", x, y, z, 5, 0.4, 0.4, 0.4, 0.03);
    kpar(world, "sweepAttack", x, y, z, 1, 0, 0, 0, 0);
}

function sesCal(world, ad, x, y, z, siddet, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, siddet, perde); } catch (err) {}
}

// ---------------------------------------------------
//  EĞRİ MATEMATİĞİ (Bezier + eğriye dik iki eksen)
// ---------------------------------------------------
function bez1(t, a, b, c, d) { var m = 1 - t; return m * m * m * a + 3 * m * m * t * b + 3 * m * t * t * c + t * t * t * d; }
function bezd(t, a, b, c, d) { var m = 1 - t; return 3 * m * m * (b - a) + 6 * m * t * (c - b) + 3 * t * t * (d - c); }

// Eğrinin t noktası: konum (x,y,z), teğet (tx,ty,tz) ve teğete dik iki eksen (a, b)
function egriAl(t, px, py, pz)
{
    var o = {};

    o.x = bez1(t, px[0], px[1], px[2], px[3]);
    o.y = bez1(t, py[0], py[1], py[2], py[3]);
    o.z = bez1(t, pz[0], pz[1], pz[2], pz[3]);

    var dx = bezd(t, px[0], px[1], px[2], px[3]);
    var dy = bezd(t, py[0], py[1], py[2], py[3]);
    var dz = bezd(t, pz[0], pz[1], pz[2], pz[3]);
    var dl = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dl < 0.0001) { dx = 0; dy = 0; dz = 1; dl = 1; }

    o.tx = dx / dl; o.ty = dy / dl; o.tz = dz / dl;

    // a = normalize(cross(T, yukarı)), b = cross(T, a)
    var ax = -o.tz, az = o.tx;
    var al = Math.sqrt(ax * ax + az * az);

    if (al < 0.001) { ax = 1; az = 0; al = 1; }

    o.ax = ax / al; o.ay = 0; o.az = az / al;
    o.bx = o.ty * o.az - o.tz * o.ay;
    o.by = o.tz * o.ax - o.tx * o.az;
    o.bz = o.tx * o.ay - o.ty * o.ax;

    return o;
}

// Kolun t (0..1) noktasındaki yarıçapı: omuzda kalın, dirsek yakınında kas şişliği, bilekte ince
function kolYaricap(t)
{
    var taban = KOL_SPIRAL_YARICAP * (1 - 0.5 * t);
    var kas = 1 + 0.35 * Math.exp(-Math.pow((t - 0.3) / 0.14, 2));
    var giris = Math.min(1, 0.5 + 2.5 * t);   // omuzda yumuşak başlangıç

    return taban * kas * giris * KOL_KALINLIK;
}

// Verilen 4 kontrol noktalı eğri boyunca KALIN siyah kol çizer
// (sarmal şeritler + kesit halkaları + dolgu + dikenli eklemler + pençe + aura).
//  px, py, pz: [başlangıç, kontrol1, kontrol2, uç] | pence: uçta el çizilsin mi
function kolEgrisiCiz(world, px, py, pz, adim, nokta, faz, pence)
{
    var boy = Math.sqrt((px[3] - px[0]) * (px[3] - px[0]) + (py[3] - py[0]) * (py[3] - py[0]) + (pz[3] - pz[0]) * (pz[3] - pz[0])) * 1.3;
    var n = Math.max(10, Math.min(nokta, Math.ceil(boy / 0.22)));
    var tur = KOL_SPIRAL_TUR * Math.max(1, boy / 4.5);   // uzun kolda spiral turu da artar
    var halkaAra = 3;

    for (var i = 0; i <= n; i++)
    {
        var t = i / n;
        var e = egriAl(t, px, py, pz);
        var rr = kolYaricap(t);

        // 1) Sarmal şeritler (zamanla döner)
        for (var sr = 0; sr < KOL_SERIT; sr++)
        {
            var fi = t * tur * 6.2832 - adim * 0.35 + faz + sr * 6.2832 / KOL_SERIT;
            var cf = Math.cos(fi) * rr, sf = Math.sin(fi) * rr;

            karaToz(world, e.x + e.ax * cf + e.bx * sf, e.y + e.ay * cf + e.by * sf, e.z + e.az * cf + e.bz * sf);
        }

        // 2) Kesit halkası: kolu içi dolu, kalın bir boru gibi gösterir
        if (i % halkaAra === 0)
        {
            for (var h = 0; h < KOL_HALKA_NOKTA; h++)
            {
                var ah = h * 6.2832 / KOL_HALKA_NOKTA + t * 4 + adim * 0.05;
                var ch = Math.cos(ah) * rr * 0.95, sh = Math.sin(ah) * rr * 0.95;

                karaToz(world, e.x + e.ax * ch + e.bx * sh, e.y + e.ay * ch + e.by * sh, e.z + e.az * ch + e.bz * sh);
            }
        }

        // 3) Orta çekirdek + rastgele iç dolgu
        karaToz(world, e.x, e.y, e.z);

        if (i % 2 === 0)
        {
            var ad = Math.random() * 6.2832, ar = Math.random() * rr * 0.7;
            var cd = Math.cos(ad) * ar, sd = Math.sin(ad) * ar;

            karaToz(world, e.x + e.ax * cd + e.bx * sd, e.y + e.ay * cd + e.by * sd, e.z + e.az * cd + e.bz * sd);
        }
    }

    // 4) Dikenli mekanik eklem halkaları
    for (var j = 1; j <= KOL_EKLEM; j++)
    {
        var te = j / (KOL_EKLEM + 1);
        var ej = egriAl(te, px, py, pz);
        var re = kolYaricap(te) * 1.3;

        for (var q = 0; q < 8; q++)
        {
            var aq = q * 0.7854 + adim * 0.12;
            var cq = Math.cos(aq) * re, sq = Math.sin(aq) * re;

            karaToz(world, ej.x + ej.ax * cq + ej.bx * sq, ej.y + ej.ay * cq + ej.by * sq, ej.z + ej.az * cq + ej.bz * sq);
        }

        // 3 diken (halkadan dışa doğru uzanır)
        for (var d = 0; d < 3; d++)
        {
            var dd = d * 2.0944 + adim * 0.12 + 0.5;

            for (var m = 1; m <= 2; m++)
            {
                var rm = re * (1 + 0.6 * m);
                var cm = Math.cos(dd) * rm, sm = Math.sin(dd) * rm;

                karaToz(world, ej.x + ej.ax * cm + ej.bx * sm - ej.tx * 0.06 * m, ej.y + ej.ay * cm + ej.by * sm - ej.ty * 0.06 * m, ej.z + ej.az * cm + ej.bz * sm - ej.tz * 0.06 * m);
            }
        }
    }

    // 5) El: avuç + nefes alır gibi açılıp kapanan pençe parmakları
    var el = egriAl(1, px, py, pz);

    if (pence)
    {
        // Avuç (küçük küre)
        for (var av = 0; av < 5; av++)
        {
            var u = Math.random() * 2 - 1;
            var fa = Math.random() * 6.2832;
            var sq2 = Math.sqrt(1 - u * u);

            karaToz(world, el.x + el.tx * 0.1 + sq2 * Math.cos(fa) * 0.2, el.y + el.ty * 0.1 + u * 0.2, el.z + el.tz * 0.1 + sq2 * Math.sin(fa) * 0.2);
        }

        for (var k = 0; k < KOL_PARMAK; k++)
        {
            var ak = k * 6.2832 / KOL_PARMAK + adim * 0.04;
            var ck = Math.cos(ak), sk = Math.sin(ak);
            var acik = 0.75 + 0.25 * Math.sin(adim * 0.12 + k * 0.9);

            for (var mm = 1; mm <= 3; mm++)
            {
                var tm = mm / 3;
                var ileri = 0.12 + 0.55 * tm;                       // teğet boyunca ileri
                var rad = (0.4 * acik) * (1 - 0.6 * tm) + 0.08;      // uca doğru içe kıvrılır (pençe)

                karaToz(world,
                    el.x + el.tx * ileri + (el.ax * ck + el.bx * sk) * rad,
                    el.y + el.ty * ileri + (el.ay * ck + el.by * sk) * rad,
                    el.z + el.tz * ileri + (el.az * ck + el.bz * sk) * rad);
            }
        }
    }

    // 6) Aura: kolun etrafında dalgalanan hafif duman
    if (AURA)
    {
        for (var a = 0; a < 3; a++)
        {
            var ta = Math.random();
            var ea = egriAl(ta, px, py, pz);
            var ra = kolYaricap(ta) * (1.6 + Math.random() * 0.8);
            var aa = Math.random() * 6.2832;

            karaToz(world, ea.x + ea.ax * Math.cos(aa) * ra + ea.bx * Math.sin(aa) * ra, ea.y + ea.ay * Math.cos(aa) * ra + ea.by * Math.sin(aa) * ra, ea.z + ea.az * Math.cos(aa) * ra + ea.bz * Math.sin(aa) * ra);
        }

        // Elden yükselen duman
        if (Math.random() < 0.4) kpar(world, "smoke", el.x, el.y, el.z, 1, 0.1, 0.15, 0.1, 0.01);
    }
}

// Omuzluk: omuzda dönen halka, küçük küre ve dışa/yukarı 3 diken
function omuzSus(world, S, y, s, adim)
{
    if (!OMUZLUK) return;

    // Yatay dönen halka
    for (var k = 0; k < 8; k++)
    {
        var a = k * 0.7854 + adim * 0.06 * s;

        karaToz(world, S.x + Math.cos(a) * 0.34, S.y + 0.05, S.z + Math.sin(a) * 0.34);
    }

    // Küre (omuz topuzu)
    for (var i = 0; i < 5; i++)
    {
        var u = Math.random() * 2 - 1;
        var f = Math.random() * 6.2832;
        var q = Math.sqrt(1 - u * u);

        karaToz(world, S.x + q * Math.cos(f) * 0.26, S.y + 0.05 + u * 0.26, S.z + q * Math.sin(f) * 0.26);
    }

    // Diken: dışa ve yukarı
    for (var d = 0; d < 3; d++)
    {
        var ang = (d - 1) * 0.5;                      // üç diken hafif yelpaze
        var dx = y.yanX * s * Math.cos(ang) + y.onX * Math.sin(ang);
        var dz = y.yanZ * s * Math.cos(ang) + y.onZ * Math.sin(ang);

        for (var m = 1; m <= 4; m++)
        {
            var l = m * 0.14;

            karaToz(world, S.x + dx * l * 1.2, S.y + 0.1 + l * 1.4, S.z + dz * l * 1.2);
        }
    }
}

// ---------------------------------------------------
//  KOLLARIN GEOMETRİSİ
// ---------------------------------------------------

// Oyuncunun yönleri: yan (sağı) ve ön vektörü
function yonler(rot)
{
    var yawRad = rot.z * (Math.PI / 180);   // gerçek kafa yaw'ı

    return { yanX: -Math.cos(yawRad), yanZ: -Math.sin(yawRad), onX: -Math.sin(yawRad), onZ: Math.cos(yawRad) };
}

// s: +1 sağ kol, -1 sol kol. Omuz noktası
function omuz(pos, y, s)
{
    return {
        x: pos.x + y.yanX * OMUZ_YAN * s - y.onX * OMUZ_ARKA,
        y: pos.y + OMUZ_YUKSEKLIK,
        z: pos.z + y.yanZ * OMUZ_YAN * s - y.onZ * OMUZ_ARKA
    };
}

// Boştaki kol: omuzdan dışa açılıp yukarı kıvrılan zarif kuğu boynu eğrisi, arkada dalgalanır
function bostaKol(S, y, s, adim)
{
    var faz = (s > 0) ? 0 : 2.4;
    var sallan = Math.sin(adim * 0.12 + faz) * 0.25;
    var sallan2 = Math.cos(adim * 0.09 + faz) * 0.2;
    var E = {
        x: S.x + y.yanX * (BOSTA_YAN * s + sallan2 * s) - y.onX * BOSTA_ARKA,
        y: S.y + BOSTA_YUKARI + sallan,
        z: S.z + y.yanZ * (BOSTA_YAN * s + sallan2 * s) - y.onZ * BOSTA_ARKA
    };

    return {
        E: E,
        // 1. kontrol: önce dışa açılır, 2. kontrol: ucun üstünden yay çizer
        px: [S.x, S.x + y.yanX * 0.9 * s - y.onX * 0.1, E.x - y.yanX * 0.25 * s, E.x],
        py: [S.y, S.y + 0.35, E.y + 0.9, E.y],
        pz: [S.z, S.z + y.yanZ * 0.9 * s - y.onZ * 0.1, E.z - y.yanZ * 0.25 * s, E.z]
    };
}

// Vuran kol: omuzdan dışa savrulup hedefe uzanır
function vurusKol(S, y, s, H)
{
    var ux = H.x - S.x, uy = H.y - S.y, uz = H.z - S.z;
    var ul = Math.sqrt(ux * ux + uy * uy + uz * uz);

    if (ul < 0.01) { ux = y.onX; uy = 0; uz = y.onZ; ul = 1; }

    ux /= ul; uy /= ul; uz /= ul;

    return {
        E: H,
        px: [S.x, S.x + y.yanX * 0.8 * s + y.onX * 0.3, H.x - ux * 1.0 + y.yanX * 0.5 * s, H.x],
        py: [S.y, S.y + 0.5, H.y - uy * 1.0 + 0.2, H.y],
        pz: [S.z, S.z + y.yanZ * 0.8 * s + y.onZ * 0.3, H.z - uz * 1.0 + y.yanZ * 0.5 * s, H.z]
    };
}

function karistir(a, b, g)
{
    var o = { px: [], py: [], pz: [], E: null };

    for (var i = 0; i < 4; i++)
    {
        o.px.push(a.px[i] + (b.px[i] - a.px[i]) * g);
        o.py.push(a.py[i] + (b.py[i] - a.py[i]) * g);
        o.pz.push(a.pz[i] + (b.pz[i] - a.pz[i]) * g);
    }

    return o;
}

// Vuruşun anlık "uzanma" oranı g (0..1): uzan -> tut -> geri çekil
function vurusOrani(yas)
{
    if (yas < VURUS_UZAMA)
    {
        var u = (yas + 1) / VURUS_UZAMA;

        return 1 - (1 - u) * (1 - u);              // yavaşlayarak uzanır (ease-out)
    }

    if (yas < VURUS_UZAMA + VURUS_TUTMA) return 1;

    var r = (yas - VURUS_UZAMA - VURUS_TUTMA + 1) / VURUS_GERI;

    return Math.max(0, 1 - r * r);                  // hızlanarak geri çekilir (ease-in)
}

// ---------------------------------------------------
//  VURUŞ ALGILAMA
// ---------------------------------------------------

// Bakışım tam bu varlığa denk geliyor mu?
function bakiyorMu(p, e)
{
    try
    {
        var ray = p.rayTrace(HIT_MENZIL);

        return !!(ray && ray.isEntity() && ray.getEntity().isSame(e));
    }
    catch (err)
    {
        return false;
    }
}

// Varlık bakış konisinin içinde ve menzilde mi? (tam nişan almasan da vuruş sayılsın)
function konidemi(p, e)
{
    try
    {
        var pp = p.getPosition();
        var ep = e.getPosition();
        var look = p.getLook();
        var dx = ep.x - pp.x;
        var dy = (ep.y + e.getHeight() / 2) - (pp.y + p.getEyeHeight());
        var dz = ep.z - pp.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (d > HIT_MENZIL + 1) return false;
        if (d < 0.01) return true;

        return (dx * look.x + dy * look.y + dz * look.z) / d >= VURUS_KONI;
    }
    catch (err)
    {
        return false;
    }
}

// Etraftaki varlıkların canını izler; canı düşen VE baktığım varlığı (varsa) döndürür.
// Fırlatılmakta olan ve fırlatma sonrası kilit süresindeki varlıklar yok sayılır.
function vurusAlgila(p, world, pos, durum, tick)
{
    var liste = world.getEntities(pos.x, pos.y + 1, pos.z, HIT_YARICAP);
    var n = listeBoy(liste);
    var yeni = {};
    var bulunan = null;

    for (var i = 0; i < n; i++)
    {
        var e = listeAl(liste, i);

        if (!e || e.isSame(p) || !e.isLivingBase()) continue;

        var id = String(e.getUniqueId());
        var hp = Number(e.getHp());

        yeni[id] = hp;

        var eski = durum.hp[id];

        if (bulunan !== null || eski === undefined || hp >= eski - 0.001) continue;
        if (durum.uctayor[id]) continue;
        if (durum.engel[id] !== undefined && tick < durum.engel[id]) continue;
        if (durum.son[id] !== undefined && tick - durum.son[id] <= 6) continue;

        if (bakiyorMu(p, e) || konidemi(p, e)) bulunan = e;
    }

    durum.hp = yeni;

    return bulunan;
}

// ---------------------------------------------------
//  EK HASAR (fırlatılana NET SAVURMA_HASAR kadar)
// ---------------------------------------------------

// Hedefe tam miktar hasar verir: önce saldıran adına normal hasar, zırh / vuruş
// bağışıklığı yüzünden eksik kalırsa kalan kısmı doğrudan düşer. Hasar verildiyse true.
function ekHasar(p, e, miktar)
{
    if (miktar <= 0) return false;

    try
    {
        if (e.isPlayer())
        {
            var gm = Number(e.getGameMode());

            if (gm === 1 || gm === 3) return false;     // yaratıcı / izleyici moddakine hasar verilmez
        }

        var once = Number(e.getHp());

        if (once <= 0) return false;

        var hedefHp = once - miktar;

        try { e.damageAs(p, miktar); }
        catch (e1) { try { e.damage(miktar); } catch (e2) {} }

        var simdi = Number(e.getHp());

        if (simdi > 0 && simdi > Math.max(0, hedefHp) + 0.5)
        {
            if (hedefHp <= 0) e.kill();
            else e.setHp(hedefHp);
        }

        return true;
    }
    catch (err)
    {
        mappet.getLogger().error("kara_kollar ek hasar hatasi: " + err);

        return false;
    }
}

// UUID'ye göre hasar uygular; görsel / ses efekti ekler; algılayıcının canı "yeni vuruş" sanmaması için kaydı günceller
function hasarUygula(c, p, uuid, durum)
{
    var server = c.getServer();

    if (!server.entityExists(uuid)) return;

    var e = server.getEntity(uuid);

    if (!e || Number(e.getHp()) <= 0) return;

    var world = e.getWorld();
    var pos = e.getPosition();

    if (ekHasar(p, e, SAVURMA_HASAR))
    {
        karaPatlama(world, pos.x, pos.y + 1, pos.z);
        kpar(world, "crit", pos.x, pos.y + 1, pos.z, 12, 0.4, 0.5, 0.4, 0.3);
        sesCal(world, "entity.player.attack.crit", pos.x, pos.y + 1, pos.z, 1.0, 0.8);
    }

    try { durum.hp[uuid] = Number(e.getHp()); } catch (err) {}
}

// ---------------------------------------------------
//  SAVURMA (hedef bakış yönünde SAVURMA_MESAFE blok, SAVURMA_TICK tickte)
// ---------------------------------------------------
function bosMu(world, x, y, z)
{
    try
    {
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);

        return world.getBlock(bx, by, bz).isAir() && world.getBlock(bx, by + 1, bz).isAir();
    }
    catch (err)
    {
        return false;
    }
}

// Bir savurma adımı. Devam edecekse true döner.
function savurAdim(c, s)
{
    var server = c.getServer();

    if (!server.entityExists(s.uuid)) return false;

    var e = server.getEntity(s.uuid);

    if (!e || e.getHp() <= 0) return false;

    var pos = e.getPosition();
    var adimBoyu = SAVURMA_MESAFE / SAVURMA_TICK;
    var f = (s.adim + 1) / SAVURMA_TICK;
    var nx = pos.x + s.dx * adimBoyu;
    var nz = pos.z + s.dz * adimBoyu;
    var ny = s.baseY + SAVURMA_YAY * Math.sin(Math.PI * f);
    var world = e.getWorld();

    if (!bosMu(world, nx, ny, nz))
    {
        // Bir blokluk engeli aşmayı dene; olmazsa duvara çarptı, savurma biter
        if (bosMu(world, nx, ny + 1, nz))
        {
            s.baseY += 1;
            ny += 1;
        }
        else
        {
            kpar(world, "smoke", pos.x, pos.y + 1, pos.z, 6, 0.3, 0.3, 0.3, 0.02);

            return false;
        }
    }

    e.setPosition(nx, ny, nz);
    e.setMotion(0, 0, 0);

    // Arkasında siyah iz
    kpar(world, "smoke", pos.x, pos.y + 1, pos.z, 2, 0.2, 0.3, 0.2, 0.01);
    karaToz(world, pos.x, pos.y + 1, pos.z);

    s.adim++;

    return s.adim < SAVURMA_TICK;
}

// Savurma bitti: kilit süresini başlat, (HASAR_ANI "son" ise) ek hasarı uygula
function savurBitir(c, p, s, durum, tick)
{
    delete durum.uctayor[s.uuid];

    if (HASAR_ANI !== "bas" && !s.hasar)
    {
        s.hasar = true;

        try { hasarUygula(c, p, s.uuid, durum); }
        catch (err) { mappet.getLogger().error("kara_kollar hasar hatasi: " + err); }
    }

    // Hasar da dahil: bu varlıktan gelen can düşüşleri bir süre "yeni vuruş" sayılmaz
    durum.engel[s.uuid] = tick + SAVURMA_KILIT;
}

// ---------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------
function yetkiVar(p)
{
    if (YETKILILER.length === 0) return true;

    var k = String(p.getName()).toLowerCase();

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (String(YETKILILER[i]).toLowerCase() === k) return true;
    }

    return false;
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
        mappet.getLogger().error("kara_kollar morph uygulanamadi: " + err);
        p.send("§c[Kollar] Morph uygulanamadı (sunucu loguna bakın).");

        return false;
    }
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer())
    {
        return;
    }

    if (!yetkiVar(p))
    {
        p.send("§c[Kollar] Bu güç sana ait değil.");

        return;
    }

    var st = p.getStates();
    var canli = st.getNumber(K_AKTIF) === 1 && (Date.now() - st.getNumber(K_NABIZ)) < 3000;

    if (canli)
    {
        // KAPAT: kollar kaybolur, 2. morph'a dön
        st.setNumber(K_AKTIF, 0);
        st.add(K_LOOP, 1);        // çalışan döngü kendini bitirir
        morphUygula(p, MORPH_KAPAT);
        p.send("§e[Kollar] Kara kollar kapandı.");

        return;
    }

    // AÇ
    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);
    st.setNumber(K_NABIZ, Date.now());
    morphUygula(p, MORPH_AC);
    p.send("§a[Kollar] Kara kollar açıldı. Her vuruş sırayla sağ ve sol kolla fırlatır (+" + SAVURMA_HASAR + " hasar). Kapatmak için scripti tekrar çalıştır.");

    var durum = { hp: {}, son: {}, uctayor: {}, engel: {}, vurus: [], savur: [], sag: true };

    dongu(c, String(p.getName()), st.getNumber(K_LOOP), 0, durum);
}

// ---------------------------------------------------
//  ANA DÖNGÜ (her tick)
// ---------------------------------------------------
function dongu(c, ad, kimlik, tick, durum)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return; // oyuncu çıktı, döngü biter
    }

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_LOOP) !== kimlik)
    {
        return; // kapatıldı ya da yeni döngü başladı
    }

    if (p.getHp() <= 0)
    {
        st.setNumber(K_AKTIF, 0);
        st.add(K_LOOP, 1);

        return;
    }

    st.setNumber(K_NABIZ, Date.now());

    try
    {
        kare(c, p, tick, durum);
    }
    catch (err)
    {
        mappet.getLogger().error("kara_kollar dongu hatasi: " + err);
    }

    c.scheduleScript(1, function (ctx)
    {
        dongu(ctx, ad, kimlik, tick + 1, durum);
    });
}

function kare(c, p, tick, durum)
{
    var world = p.getWorld();
    var pos = p.getPosition();

    // 1) Vurdum mu? Canı düşen ve baktığım varlık -> sıradaki kol vurur (tek vuruş = tek fırlatma)
    var hedef = vurusAlgila(p, world, pos, durum, tick);

    if (hedef !== null)
    {
        var look = p.getLook();
        var ll = Math.sqrt(look.x * look.x + look.z * look.z);
        var id = String(hedef.getUniqueId());
        var hp = hedef.getHp();

        durum.son[id] = tick;
        durum.vurus.push({
            s: durum.sag ? 1 : -1,               // 1. vuruş sağ, 2. sol, 3. sağ ...
            uuid: id,
            yas: 0,
            dx: ll > 0.01 ? look.x / ll : 0,     // savurma yönü: bakış yönü (yatay)
            dz: ll > 0.01 ? look.z / ll : 1,
            hx: hedef.getPosition().x,
            hy: hedef.getPosition().y + 1.0,
            hz: hedef.getPosition().z,
            canli: hp > 0,
            basladi: false
        });

        durum.sag = !durum.sag;

        if (DEBUG) p.send("§8[kol] vurdun -> " + (durum.sag ? "sol" : "sağ") + " kol vuruyor");
    }

    // 2) Aktif vuruşların kol animasyonunu ilerlet; çarpma anında savurmayı başlat
    var vurusYuzu = { "1": null, "-1": null };
    var kalanVurus = [];

    for (var v = 0; v < durum.vurus.length; v++)
    {
        var w = durum.vurus[v];

        // Hedef hâlâ varsa kolun ucu onu takip eder
        try
        {
            if (c.getServer().entityExists(w.uuid))
            {
                var he = c.getServer().getEntity(w.uuid);

                if (he)
                {
                    var hp2 = he.getPosition();

                    w.hx = hp2.x;
                    w.hy = hp2.y + 1.0;
                    w.hz = hp2.z;
                }
            }
        }
        catch (err) {}

        // Çarpma anı: siyah patlama + ses + savurma başlar
        if (w.yas === SAVURMA_BEKLE && !w.basladi)
        {
            w.basladi = true;
            karaPatlama(world, w.hx, w.hy, w.hz);
            sesCal(world, "entity.player.attack.knockback", w.hx, w.hy, w.hz, 1.0, 0.7);
            sesCal(world, "entity.generic.explode", w.hx, w.hy, w.hz, 0.4, 1.6);

            if (w.canli)
            {
                var yeniSavur = { uuid: w.uuid, dx: w.dx, dz: w.dz, adim: 0, baseY: w.hy - 1.0, hasar: false };

                durum.uctayor[w.uuid] = true;

                // "bas" modunda hasar fırlatma başlarken verilir
                if (HASAR_ANI === "bas")
                {
                    yeniSavur.hasar = true;
                    hasarUygula(c, p, w.uuid, durum);
                }

                durum.savur.push(yeniSavur);
            }
        }

        if (w.yas < VURUS_UZAMA + VURUS_TUTMA + VURUS_GERI)
        {
            kalanVurus.push(w);
            vurusYuzu[String(w.s)] = w;
        }

        w.yas++;
    }

    durum.vurus = kalanVurus;

    // 3) Savurmaları bir adım ilerlet (biten savurmada kilit + ek hasar)
    var kalanSavur = [];

    for (var q = 0; q < durum.savur.length; q++)
    {
        var s = durum.savur[q];
        var devam = false;

        try { devam = savurAdim(c, s); } catch (err2) { mappet.getLogger().error("kara_kollar savurma hatasi: " + err2); }

        if (devam) kalanSavur.push(s);
        else savurBitir(c, p, s, durum, tick);
    }

    durum.savur = kalanSavur;

    // 4) Kolları çiz (KARE_TICK'te bir)
    if (tick % KARE_TICK !== 0) return;

    var rot = p.getRotations();
    var y = yonler(rot);

    for (var side = 0; side < 2; side++)
    {
        var sg = side === 0 ? 1 : -1;
        var S = omuz(pos, y, sg);
        var bosta = bostaKol(S, y, sg, tick);
        var vur = vurusYuzu[String(sg)];

        // Omuz dikenleri her zaman çizilir
        omuzSus(world, S, y, sg, tick);

        if (vur === null)
        {
            kolEgrisiCiz(world, bosta.px, bosta.py, bosta.pz, tick, KOL_NOKTA, sg < 0 ? 3.1416 : 0, true);
        }
        else
        {
            var g = vurusOrani(vur.yas - 1);
            var atak = vurusKol(S, y, sg, { x: vur.hx, y: vur.hy, z: vur.hz });
            var egri = karistir(bosta, atak, g);

            kolEgrisiCiz(world, egri.px, egri.py, egri.pz, tick, Math.round(KOL_NOKTA + (KOL_NOKTA_VURUS - KOL_NOKTA) * g), sg < 0 ? 3.1416 : 0, true);
        }
    }
}