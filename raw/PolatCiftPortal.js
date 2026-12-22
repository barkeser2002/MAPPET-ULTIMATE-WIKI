// ============================================================================
//  ÇİFT HOLOGRAM PORTAL - DÖNGÜ (v3 - partikül efektleri)
// ----------------------------------------------------------------------------
//  Scripti çalıştır (fonksiyon "main") -> BAKTIĞIN oyuncunun etrafında iki portal açılır:
//     * biri ayağının 1 blok ALTINDA (alt portal)
//     * biri kafasının 5 blok ÜSTÜNDE (üst portal)
//  Oyuncu üst portaldan çıkıp YAVAŞÇA süzülerek aşağı iner (animasyonlu), alt portala
//  "girer" -> o anda HASAR alır (varsayılan 40) -> üst portaldan tekrar çıkar. Bu SONSUZ
//  BİR DÖNGÜDÜR: oyuncu ölene, çıkana ya da sen durdurana kadar sürer.
//
//  v3 YENİLİK - PARTİKÜL / SES EFEKTLERİ (PARTIKUL = false yaparsan hepsi kapanır):
//     * YAKALANMA: oyuncu yakalandığı anda bulunduğu yerde "kafes" şeklinde içe çöken halkalar +
//       portal girdabı + patlama; ardından ~1.5 sn boyunca etrafında daralan mor/mavi sarmal
//       (spiral) ve en sonda büyük bir parlama.
//     * DÖNGÜ BOYUNCA: oyuncuyu saran zıt yönde dönen iki "bağ halkası", etrafında yörüngede
//       dönen 3 ışık küresi, iki portal arasında akan enerji hattı ve portalların çerçevesinde
//       dönen renkli halkalar.
//     * HER GEÇİŞTE: alt portalda darbe dalgası + kıvılcım, iki portal arasında dikey şimşek,
//       üst portaldan çıkışta patlama. Oyuncu ölürse büyük bir patlama.
//     * SERBEST BIRAKINCA: totem parıltısı.
//
//  Kullanım:
//     * Bir oyuncuya bak + scripti çalıştır  -> o oyuncuda döngü başlar
//     * Scripti tekrar çalıştır (aynı oyuncuya bakarken ya da hiç kimseye bakmazken)
//       -> döngü durur
//
//  Önemli:
//     * HERKES kullanabilir (HERKES_KULLANSIN = true). Sadece sen istersen false yap:
//       o zaman SAHIP_ADI ve YETKILILER kullanır.
//     * Hedef YERDEYSE önce otomatik 5 blok havaya çıkarılır, sonra döngü başlar.
//     * "koruma_sistemi.js" ile koruması AÇIK olan oyuncuya uygulanmaz (IGNORE_KORUMA = true
//       yaparsan korumayı da yok sayar; ama koruma ışınlanmayı geri alacağı için zaten bozulur).
//     * 40 hasar normal bir oyuncuyu (20 can) ilk geçişte öldürür. Döngü, oyuncu ölünce biter.
//       Daha uzun sürmesini istiyorsan HASAR değerini düşür.
//     * Yaratıcı moddaki / uçan oyuncu süzülmeyi uçarak bozabilir.
// ============================================================================

// --- YETKİ ---
var HERKES_KULLANSIN = true;   // true: script herkese açık | false: sadece SAHIP_ADI ve YETKILILER kullanır
var SAHIP_ADI     = "OyuncuAdi";   // HERKES_KULLANSIN = false iken kullanabilen kişi (büyük/küçük harf fark etmez)
var YETKILILER    = [];        // başka kullanabilecekler. Örn: ["Ali", "Veli"]
var IGNORE_KORUMA = false;     // true: koruma_sistemi.js ile korunan oyuncuyu da dahil et

// --- HEDEF SEÇİMİ ---
var MENZIL        = 64;        // baktığın oyuncu en fazla kaç blok uzakta olabilir
var TOLERANS      = 0.9;       // nişan toleransı (blok): oyuncunun gövdesine yakın bakman yeterli

// --- DÖNGÜ ---
var HASAR         = 40;        // her geçişte alınan hasar
var SUZUL_SEVIYE  = 230;       // iniş hızı: 254 = çok yavaş (~1 blok/sn) | 253 = ~2 blok/sn | 252 = ~3 blok/sn (varsayılan)
                               // 251 = ~4 blok/sn | daha da hızlısı için 250, 249... (255 KULLANMA, havada asılı kalır)
var SUZUL_SURE    = 20;        // süzülme efekti en fazla kaç saniye sürsün (yere inince zaten biter)
var YERE_TICK     = 8;         // üst portaldan çıktıktan en az kaç tick sonra "yere indi mi" bakılsın
var HAVAYA_CIK    = 5;         // hedef yerdeyse başlamadan önce kaç blok havaya çıkarılsın
var LIFT_BEKLE    = 10;        // havaya çıktıktan kaç tick sonra asıl döngü (portallar + iniş) başlasın
var MESAJ_HEDEF   = false;     // true: hedef oyuncuya her geçişte "portal seni çekiyor" mesajı gider
var MESAJ_MESAFE  = 30;        // aktif/deaktif mesajını kaç blok mesafedeki herkes görsün (hedef oyuncuya göre)
var BILDIR_SAHIP  = false;     // true: her geçişte (ve ölünce) sana bilgi mesajı gider

// --- KONUM ---
var PORTAL_GIRIS    = 0.4;       // ayağı alt portalın bu kadar üstüne inince "portala girdi" sayılır
var UST_GIRIS      = 0.9;       // oyuncu üst portalın İÇİNE ışınlanır: ayağı portalın bu kadar altında olur (0.9 = gövdenin ortası portalda)
var ALT_Y         = -1.0;      // alttaki portal: AYAK seviyesine göre (negatif = aşağıda)
var UST_Y         = 5.0;       // üstteki portal: KAFA tepesine göre kaç blok yukarıda
var KAFA_UZUNLUK  = 1.8;       // ayaktan kafa tepesine yükseklik (oyuncu boyu)

// --- GÖRÜNTÜ (portal scriptiyle aynı) ---
var IMG_URL        = "https://i.hizliresim.com/naifn1gj.png";
var KULLANICI_RESMI = true;    // true: hedef oyuncu portal scriptinde resim ayarladıysa onu kullanır ("portal_resim")
var SCALE          = 7.0;      // resim boyutu
var RANGE          = 96;       // kaç blok uzaktaki oyunculara gösterilsin
var FRAME_TICKS    = 2;        // kaç tick'te bir güncellensin (2 = akıcı)
var DONUS_UST      = -10;      // üstteki portal her karede kaç derece dönsün
var DONUS_ALT      = -10;      // alttaki portal her karede kaç derece dönsün
var YATIKLIK       = 90;       // 90 = yere paralel. Alttan ters/görünmez görünürse -90 dene
var IMG_Y          = 0.0;      // Pose içi dikey kayma
var YAW_FIX        = 0;        // başlangıç yönü ince ayarı
var DONUS_EKSENI   = "y";      // "y" -> R = [yatıklık, dönüş, 0] | "z" -> R = [yatıklık, 0, dönüş]

// --- PARTİKÜL / SES (v3) ---
var PARTIKUL       = true;     // false: bütün partikül efektleri kapanır
var SES            = true;     // false: efekt sesleri kapanır
var YAKALA_SURE    = 30;       // yakalanma sarmalının süresi (tick, 30 = 1.5 sn)
var RIM_YARICAP    = 3.4;      // portal çerçevesindeki halkanın yarıçapı (resmin boyuna göre ayarla; SCALE/2 civarı)
var RIM_PARTIKUL   = true;     // false: portal çerçevesi halkaları kapanır (sunucu yükünü azaltır)
var MOR            = [0.62, 0.15, 1.0];   // toz rengi: R, G, B (0-1; R sıfır olmasın)
var CYAN           = [0.05, 0.85, 1.0];
var PEMBE          = [1.0, 0.25, 0.7];

var DEBUG          = false;    // true: sohbette teknik teşhis mesajları (normalde kapalı)

// --- STATE ANAHTARLARI ---
// Hedef oyuncuda:
var K_AKTIF = "cp_aktif";      // döngü açık mı
var K_LOOP  = "cp_loop";       // döngü kimliği
var K_NABIZ = "cp_nabiz";      // döngünün son çalışma zamanı
var K_SAHIPADI = "cp_sahip";   // döngüyü başlatanın adı
var K_RESIM = "portal_resim";  // portal scriptindeki kişisel resim (varsa kullanılır)
// Scripti çalıştıranda:
var K_HEDEF = "cp_hedef";      // şu an döngü uyguladığı oyuncunun adı

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function yetkiliMi(p)
{
    var k = String(p.getName()).toLowerCase();

    if (k === SAHIP_ADI.toLowerCase()) return true;

    for (var i = 0; i < YETKILILER.length; i++)
    {
        if (k === String(YETKILILER[i]).toLowerCase()) return true;
    }

    return false;
}

// Aktif / deaktif mesajları: hedef oyuncunun MESAJ_MESAFE blok çevresindeki herkese
// (hedefin kendisi ve scripti çalıştıran da dahil) gider.
function duyur(c, sahip, hedef, mesaj)
{
    try
    {
        var gonderilen = {};
        var hp = hedef.getPosition();
        var hb = boyutNo(hedef);
        var liste = c.getServer().getAllPlayers();

        for (var i = 0; i < liste.length; i++)
        {
            var o = liste[i];
            var ad = String(o.getName());
            var ob = boyutNo(o);

            if (hb !== null && ob !== null && hb !== ob) continue;

            var op = o.getPosition();
            var dx = op.x - hp.x, dy = op.y - hp.y, dz = op.z - hp.z;

            if (Math.sqrt(dx * dx + dy * dy + dz * dz) <= MESAJ_MESAFE)
            {
                o.send(mesaj);
                gonderilen[ad] = true;
            }
        }

        // Scripti çalıştıran uzaktaysa da mesajı görsün
        if (sahip && !gonderilen[String(sahip.getName())]) sahip.send(mesaj);
    }
    catch (err) {}
}

function sayi(st, anahtar)
{
    var n = Number(st.getNumber(anahtar));

    return isNaN(n) ? 0 : n;
}

function metin(st, anahtar)
{
    var r = String(st.getString(anahtar));

    return (r === "null" || r === "undefined") ? "" : r;
}

function boyutNo(e)
{
    try { return e.getDimension(); } catch (err) { return null; }
}

function resimGecerli(u)
{
    return /^https?:\/\/[^\s"'\\]{4,200}$/.test(String(u));
}

function resimUrl(p)
{
    if (KULLANICI_RESMI)
    {
        try
        {
            var r = String(p.getStates().getString(K_RESIM)).trim();

            if (resimGecerli(r)) return r;
        }
        catch (err) {}
    }

    return IMG_URL;
}

function buildMorph(rx, ry, rz, url)
{
    return mappet.createMorph(
        '{RemoveParentSpace:1b,Pose:{P:[0.0f,' + IMG_Y.toFixed(3) + 'f,0.0f],'
      + 'R:[' + rx.toFixed(3) + 'f,' + ry.toFixed(3) + 'f,' + rz.toFixed(3) + 'f],'
      + 'S:[' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f]},'
      + 'Texture:"' + url + '",Name:"blockbuster.image",ForcedSettings:0b}'
    );
}

function portalCiz(world, x, y, z, donus, url)
{
    var spin = donus % 360;
    var ry = 0, rz = 0;

    if (DONUS_EKSENI === "z") rz = spin;
    else                      ry = spin;

    world.displayMorph(buildMorph(YATIKLIK, ry, rz, url), FRAME_TICKS + 2, x, y, z, YAW_FIX, 0, RANGE, null);
}

// ---------------------------------------------------
//  PARTİKÜL / SES EFEKTLERİ (v3)
//  Hepsi güvenlidir: partikül adı yoksa ya da bir hata olursa sessizce atlanır,
//  döngüyü bozmaz.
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

// Tek paket partikül. n > 0: n adet, (dx,dy,dz) rastgele yayılma, hiz = hız
// n = 0: tek partikül, hareket yönü/hızı = hiz * (dx,dy,dz)  (negatif hiz = ters yön)
function par(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!PARTIKUL) return;

    var t = ptip(ad);

    if (t === null) return;

    try { world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}

// Renkli toz (reddust): n = 0 iken (dx,dy,dz) = (R,G,B) rengi olur
function toz(world, renk, x, y, z)
{
    par(world, "reddust", x, y, z, 0, renk[0], renk[1], renk[2], 1);
}

function sesCal(world, ad, x, y, z, siddet, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, siddet, perde); } catch (err) {}
}

// Yatay halka: n nokta, r yarıçap, ofs başlangıç açısı (radyan)
//  renk verilirse renkli toz, yoksa "ad" partikülü; disa = true ise partiküller dışa doğru
//  (hiz negatifse içe doğru) hareket eder
function halka(world, ad, renk, x, y, z, r, n, ofs, disa, hiz)
{
    for (var i = 0; i < n; i++)
    {
        var a = ofs + i * 6.2831853 / n;
        var cx = Math.cos(a);
        var sz = Math.sin(a);
        var px = x + cx * r;
        var pz = z + sz * r;

        if (renk)
        {
            toz(world, renk, px, y, pz);
        }
        else if (disa)
        {
            par(world, ad, px, y, pz, 0, cx, 0.1, sz, hiz);
        }
        else
        {
            par(world, ad, px, y, pz, 1, 0, 0, 0, 0);
        }
    }
}

// YAKALANMA ANI (oyuncunun YAKALANDIĞI ilk konumda, ışınlanmadan hemen önce):
// kafes gibi içe çöken halkalar + girdap + patlama
function yakalaPatlama(world, x, y, z)
{
    if (!PARTIKUL) return;

    // Zeminden yukarı doğru sıkışan halkalar ("kafes")
    for (var k = 0; k < 7; k++)
    {
        halka(world, "endRod", null, x, y + 0.1 + k * 0.4, z, 3.0 - k * 0.2, 14, k * 0.45, true, -0.09);
        halka(world, null, (k % 2 === 0) ? MOR : CYAN, x, y + 0.1 + k * 0.4, z, 2.4 - k * 0.15, 10, k * 0.3, false, 0);
    }

    // Portal girdabı + parlama
    par(world, "portal", x, y + 1.0, z, 90, 0.5, 1.2, 0.5, 0.9);
    par(world, "dragonbreath", x, y + 0.2, z, 40, 1.0, 0.05, 1.0, 0.03);
    par(world, "fireworksSpark", x, y + 1.0, z, 50, 0.15, 0.3, 0.15, 0.4);
    par(world, "witchMagic", x, y + 1.0, z, 40, 0.5, 0.8, 0.5, 0.2);

    sesCal(world, "block.portal.trigger", x, y, z, 1.0, 1.3);
    sesCal(world, "entity.endermen.teleport", x, y, z, 1.0, 0.7);
}

// YAKALANMA SARMALI: oyuncunun etrafında daralan 3 kollu spiral (her tick bir kare)
function yakalamaKare(c, ad, kimlik, S, t, dunya)
{
    var q = c.getServer().getPlayer(ad);

    if (!q) return;

    var st = q.getStates();

    if (sayi(st, K_AKTIF) !== 1 || sayi(st, K_LOOP) !== kimlik) return;

    var world = dunya ? dunya : c.getWorld();
    var pos = q.getPosition();

    if (t === 0)
    {
        // Havaya çıkış noktasında varış parlaması
        par(world, "endRod", pos.x, pos.y + 1.0, pos.z, 40, 0.5, 0.8, 0.5, 0.3);
        par(world, "fireworksSpark", pos.x, pos.y + 1.0, pos.z, 30, 0.2, 0.3, 0.2, 0.3);
        sesCal(world, "entity.firework.twinkle", pos.x, pos.y, pos.z, 1.0, 0.8);
    }

    if (t >= YAKALA_SURE)
    {
        // Büyük final: parlama + dışa dalga
        par(world, "fireworksSpark", pos.x, pos.y + 1.0, pos.z, 80, 0.2, 0.4, 0.2, 0.5);
        par(world, "totem", pos.x, pos.y + 1.0, pos.z, 40, 0.4, 0.7, 0.4, 0.5);
        halka(world, "endRod", null, pos.x, pos.y + 0.8, pos.z, 0.8, 24, 0, true, 0.35);
        halka(world, "dragonbreath", null, pos.x, pos.y + 0.8, pos.z, 0.5, 18, 0.2, true, 0.18);
        sesCal(world, "entity.generic.explode", pos.x, pos.y, pos.z, 0.5, 1.5);

        return;
    }

    var p = t / YAKALA_SURE;
    var r = 3.0 * (1 - p) + 0.6;

    for (var k = 0; k < 3; k++)
    {
        var a = t * 0.6 + k * 2.0944;
        var h = ((t * 0.14) + k * 0.7) % 2.2;
        var px = pos.x + Math.cos(a) * r;
        var pz = pos.z + Math.sin(a) * r;
        var py = pos.y + 0.1 + h;

        toz(world, (k === 1) ? CYAN : MOR, px, py, pz);
        par(world, "endRod", px, py, pz, 0, -Math.cos(a), 0, -Math.sin(a), 0.04);   // içe süzülen kıvılcım
    }

    // Ayağın altında daralan halka
    halka(world, "witchMagic", null, pos.x, pos.y + 0.1, pos.z, 4.0 * (1 - p) + 0.4, 12, t * 0.3, false, 0);

    c.scheduleScript(1, function (ctx)
    {
        yakalamaKare(ctx, ad, kimlik, S, t + 1, dunya);
    });
}

// DÖNGÜ EFEKTİ (kare() her çağrıldığında): bağ halkaları, yörünge küreleri, enerji hattı, portal çerçevesi
function donguEfekti(world, q, S, adim)
{
    if (!PARTIKUL) return;

    var pos = q.getPosition();
    var altY = S.y0 + ALT_Y;
    var ustY = S.y0 + KAFA_UZUNLUK + UST_Y;
    var yuk = ustY - altY;
    var k;

    // 1) Oyuncuyu saran iki "bağ halkası" (ayak ve göğüs), zıt yönlerde döner
    halka(world, null, MOR, pos.x, pos.y + 0.15, pos.z, 0.95, 8, adim * 0.5, false, 0);
    halka(world, null, CYAN, pos.x, pos.y + 1.1, pos.z, 0.95, 8, -adim * 0.5, false, 0);

    // 2) Etrafında yörüngede dönen 3 ışık küresi
    for (k = 0; k < 3; k++)
    {
        var a = adim * 0.45 + k * 2.0944;
        var yy = pos.y + 0.9 + Math.sin(adim * 0.3 + k * 2.1) * 0.8;
        var px = pos.x + Math.cos(a) * 1.5;
        var pz = pos.z + Math.sin(a) * 1.5;

        par(world, "endRod", px, yy, pz, 1, 0, 0, 0, 0);
        toz(world, PEMBE, px, yy, pz);
    }

    // 3) İki portal arasında akan enerji hattı (tek paket)
    par(world, "portal", S.x, altY + yuk * 0.5, S.z, 14, 0.5, yuk * 0.28, 0.5, 0.6);

    // 4) Portal çerçeveleri (iki karede bir)
    if (RIM_PARTIKUL && adim % 2 === 0)
    {
        halka(world, null, MOR, S.x, ustY, S.z, RIM_YARICAP, 14, adim * 0.12, false, 0);
        halka(world, null, CYAN, S.x, altY, S.z, RIM_YARICAP, 14, -adim * 0.12, false, 0);
    }
}

// GEÇİŞ EFEKTİ (alt portala girip hasar aldığı an): darbe dalgası + dikey şimşek + üst portaldan çıkış patlaması
function gecisEfekti(world, S, altY, ustY)
{
    if (!PARTIKUL) return;

    var k;

    // Alt portal: darbe dalgası ve kıvılcımlar
    for (k = 0; k < 4; k++)
    {
        halka(world, "magicCrit", null, S.x, altY + 0.3, S.z, 0.5 + k * 0.6, 12, k * 0.4, true, 0.45);
    }

    par(world, "fireworksSpark", S.x, altY + 0.3, S.z, 50, 0.15, 0.3, 0.15, 0.35);
    par(world, "explode", S.x, altY + 0.3, S.z, 10, 0.6, 0.2, 0.6, 0.08);

    // İki portal arasında dikey şimşek
    par(world, "endRod", S.x, (ustY + altY) / 2, S.z, 70, 0.12, (ustY - altY) * 0.45, 0.12, 0.02);

    // Üst portaldan çıkış patlaması
    for (k = 0; k < 3; k++)
    {
        halka(world, "dragonbreath", null, S.x, ustY - 0.5, S.z, 0.6 + k * 0.7, 12, k * 0.5, true, 0.1);
    }

    par(world, "endRod", S.x, ustY - UST_GIRIS, S.z, 40, 0.5, 0.5, 0.5, 0.25);

    sesCal(world, "entity.generic.explode", S.x, altY, S.z, 0.5, 1.4);
    sesCal(world, "entity.endermen.teleport", S.x, ustY, S.z, 1.0, 0.7);
}

// ÖLÜM EFEKTİ: oyuncu alt portala girip ölürse
function oluEfekti(world, S, altY)
{
    if (!PARTIKUL) return;

    par(world, "largeexplode", S.x, altY + 0.5, S.z, 3, 0.8, 0.3, 0.8, 0.0);
    par(world, "fireworksSpark", S.x, altY + 0.5, S.z, 100, 0.3, 0.6, 0.3, 0.6);
    par(world, "dragonbreath", S.x, altY + 0.5, S.z, 60, 1.2, 0.2, 1.2, 0.05);
    halka(world, "endRod", null, S.x, altY + 0.4, S.z, 0.6, 28, 0, true, 0.5);

    sesCal(world, "entity.generic.explode", S.x, altY, S.z, 1.0, 0.8);
}

// SERBEST BIRAKMA EFEKTİ (döngü durunca)
function serbestEfekti(q)
{
    if (!PARTIKUL) return;

    try
    {
        var world = q.getWorld();
        var pos = q.getPosition();

        par(world, "totem", pos.x, pos.y + 1.0, pos.z, 50, 0.4, 0.7, 0.4, 0.4);
        par(world, "endRod", pos.x, pos.y + 1.0, pos.z, 30, 0.4, 0.6, 0.4, 0.15);
        sesCal(world, "entity.player.levelup", pos.x, pos.y, pos.z, 0.6, 1.2);
    }
    catch (err) {}
}

// ---------------------------------------------------
//  BAKTIĞIN OYUNCUYU BUL
//  Bakış doğrultusuna en yakın oyuncuyu seçer (blok engeli hesaba katılmaz).
// ---------------------------------------------------
// Oyuncunun altındaki zeminin yüksekliğini bulur (havadaysa). Bulamazsa verilen y'yi döndürür.
function zeminBul(world, x, y, z)
{
    try
    {
        var bx = Math.floor(x), bz = Math.floor(z);
        var by = Math.floor(y);

        for (var i = 0; i < 80; i++)
        {
            var b = world.getBlock(bx, by - 1 - i, bz);

            if (!b.isAir()) return by - i;   // bu bloğun üstü zemin
        }
    }
    catch (err) {}

    return y;
}

function bakilanOyuncu(c, p)
{
    var ent = p.getMinecraftEntity();
    var goz = ent.func_174824_e(1.0);   // gözün konumu (Vec3d)
    var bak = ent.func_70040_Z();       // bakış yönü (Vec3d)

    var gx = goz.field_72450_a, gy = goz.field_72448_b, gz = goz.field_72449_c;
    var lx = bak.field_72450_a, ly = bak.field_72448_b, lz = bak.field_72449_c;

    var benAd = String(p.getName());
    var benBoyut = boyutNo(p);
    var liste = c.getServer().getAllPlayers();
    var enIyi = null;
    var enKucukAci = 999;

    for (var i = 0; i < liste.length; i++)
    {
        var o = liste[i];

        if (String(o.getName()) === benAd) continue;

        var ob = boyutNo(o);

        if (benBoyut !== null && ob !== null && benBoyut !== ob) continue;

        var pos = o.getPosition();
        var dx = pos.x - gx;
        var dy = (pos.y + 0.9) - gy;      // gövdenin ortası
        var dz = pos.z - gz;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (d < 0.5 || d > MENZIL) continue;

        var cos = (dx * lx + dy * ly + dz * lz) / d;
        var aci = Math.acos(Math.max(-1, Math.min(1, cos)));

        if (aci <= Math.atan(TOLERANS / d) + 0.02 && aci < enKucukAci)
        {
            enKucukAci = aci;
            enIyi = o;
        }
    }

    return enIyi;
}

// ---------------------------------------------------
//  DÖNGÜYÜ BAŞLAT / DURDUR
// ---------------------------------------------------
function durdur(c, hedefAd, sebep)
{
    var q = c.getServer().getPlayer(hedefAd);

    if (!q) return;

    var st = q.getStates();

    st.setNumber(K_AKTIF, 0);
    st.add(K_LOOP, 1);

    c.executeCommand("effect " + hedefAd + " minecraft:levitation 0");

    var sahipAd = metin(st, K_SAHIPADI);
    var sahip = sahipAd !== "" ? c.getServer().getPlayer(sahipAd) : null;

    duyur(c, sahip, q, "§aStrength Gücü deaktif edildi! §f" + hedefAd + " §aartık Serbest");

    // Ölmediyse serbest bırakma parıltısı
    if (sebep !== "oyuncu öldü") serbestEfekti(q);
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!HERKES_KULLANSIN && !yetkiliMi(p))
    {
        p.send("§c[Portal] Bu scripti kullanma yetkin yok.");

        return;
    }

    var ben = p.getStates();
    var eskiHedef = metin(ben, K_HEDEF);
    var hedef = bakilanOyuncu(c, p);

    // Aktif bir döngü var mı?
    var eski = eskiHedef !== "" ? c.getServer().getPlayer(eskiHedef) : null;
    var eskiAktif = eski && sayi(eski.getStates(), K_AKTIF) === 1 && (Date.now() - sayi(eski.getStates(), K_NABIZ)) < 3000;

    // Kimseye bakmıyorsa ya da aynı oyuncuya bakıyorsa: durdur
    if (eskiAktif && (!hedef || String(hedef.getName()) === eskiHedef))
    {
        durdur(c, eskiHedef, "");
        ben.setString(K_HEDEF, "");

        return;
    }

    if (!hedef)
    {
        p.send("§c[Portal] Bakışının doğrultusunda oyuncu yok. Bir oyuncuya bakıp tekrar dene.");

        return;
    }

    var hedefAd = String(hedef.getName());
    var hst = hedef.getStates();

    if (!IGNORE_KORUMA && sayi(hst, "koruma_aktif") === 1)
    {
        p.send("§c[Portal] " + hedefAd + " korumalı, döngü uygulanamaz.");

        return;
    }

    // Başka bir oyuncuda döngü açıksa onu kapat
    if (eskiAktif) durdur(c, eskiHedef, "");

    hst.setNumber(K_AKTIF, 1);
    hst.add(K_LOOP, 1);
    hst.setNumber(K_NABIZ, Date.now());
    hst.setString(K_SAHIPADI, String(p.getName()));
    ben.setString(K_HEDEF, hedefAd);

    var pos = hedef.getPosition();
    var dunya = null;

    try { dunya = hedef.getWorld(); } catch (err) {}

    var yerde = false;

    try { yerde = !!hedef.getMinecraftEntity().field_70122_E; } catch (err) {}

    // Zemin yüksekliği: yerdeyse oyuncunun ayağı, havadaysa altındaki zemin
    var y0 = yerde ? pos.y : zeminBul(dunya ? dunya : c.getWorld(), pos.x, pos.y, pos.z);

    var S = {
        x: Math.floor(pos.x) + 0.5,
        z: Math.floor(pos.z) + 0.5,
        y0: y0,                    // yerin (ayak) yüksekliği
        gecis: 0,                  // kaç geçiş yapıldı
        son: 0                     // son geçişin tick'i
    };

    duyur(c, p, hedef, "§4§lStrength Gücü Aktif Edildi! Artık " + hedefAd + " Portal Döngüsüne Kapıldı");

    // YAKALANMA ANI: oyuncu hâlâ ilk konumundayken kafes + girdap patlaması (v3)
    yakalaPatlama(dunya ? dunya : c.getWorld(), pos.x, pos.y, pos.z);

    // Zeminden HAVAYA_CIK blok yukarıda değilse önce o yüksekliğe çıkar
    // ("yerde mi" okunamasa bile çalışsın diye zemin yüksekliğine göre karar verilir)
    var yukseklik = pos.y - y0;

    if (DEBUG) p.send("§e[portal] yerde=" + yerde + " zemin=" + y0.toFixed(2) + " oyuncu=" + pos.y.toFixed(2) + " yukseklik=" + yukseklik.toFixed(2));

    if (yukseklik < HAVAYA_CIK - 0.5)
    {
        var hy = y0 + HAVAYA_CIK;

        // 1) Normal Minecraft /tp komutuyla havaya çıkar (en güvenilir yol)
        try
        {
            c.executeCommand("tp " + hedefAd + " " + S.x.toFixed(2) + " " + hy.toFixed(2) + " " + S.z.toFixed(2));
        }
        catch (err)
        {
            mappet.getLogger().error("cift_portal_dongu tp komutu hatasi: " + err);
        }

        // 2) Garanti olsun diye aynı konuma script ile de taşı
        try
        {
            hedef.setPosition(S.x, hy, S.z);
            hiziSifirla(hedef);
        }
        catch (err2)
        {
            mappet.getLogger().error("cift_portal_dongu havaya cikarma hatasi: " + err2);
            p.send("§c[Portal] Havaya çıkarılamadı (sunucu loguna bakın).");
        }

        // Portallar ışınlandığı (havaya çıktığı) noktaya göre açılır
        S.y0 = hy;

        if (DEBUG) p.send("§e[portal] havaya cikarildi -> y=" + hy.toFixed(2));
    }
    else
    {
        // Zaten yüksekte: portallar şu anki konumuna göre açılır
        S.y0 = pos.y;
    }

    // Yavaş süzülme efekti (yere inince alt portaldan geçiş yapılır)
    c.executeCommand("effect " + hedefAd + " minecraft:levitation " + SUZUL_SURE + " " + SUZUL_SEVIYE + " true");

    // Asıl döngü, havaya çıkma tamamlandıktan sonra başlar
    var kimlik0 = hst.getNumber(K_LOOP);
    var url0 = resimUrl(hedef);

    // Yakalanma sarmalı: oyuncunun etrafında daralan spiral (v3)
    c.scheduleScript(1, function (ctx)
    {
        yakalamaKare(ctx, hedefAd, kimlik0, S, 0, dunya);
    });

    c.scheduleScript(LIFT_BEKLE, function (ctx)
    {
        kare(ctx, hedefAd, kimlik0, S, 0, dunya, url0);
    });
}

// ---------------------------------------------------
//  GEÇİŞ: alt portala "girer" -> hasar -> üst portaldan çıkar -> yavaş süzülür
// ---------------------------------------------------
function hasarVer(c, sahip, q)
{
    var once = Number(q.getHp());

    try { q.damage(HASAR); } catch (err) {}

    if (Number(q.getHp()) < once) return;

    try { q.damageAs(sahip, HASAR); } catch (err2) {}

    if (Number(q.getHp()) < once) return;

    // Son çare: canı doğrudan düşür
    try { q.setHp(Math.max(0, once - HASAR)); } catch (err3) {}
}

// Oyuncunun hızını sıfırlar (hasarın geri tepmesi ya da önceki hareket onu savurmasın)
function hiziSifirla(q)
{
    try
    {
        var ent = q.getMinecraftEntity();

        ent.field_70159_w = 0;      // motionX
        ent.field_70181_x = 0;      // motionY
        ent.field_70179_y = 0;      // motionZ
        ent.field_70133_I = true;   // velocityChanged: oyuncuya yeni hızı gönder
    }
    catch (err) {}
}

function olduMu(q)
{
    try
    {
        if (Number(q.getHp()) <= 0) return true;

        return !!q.getMinecraftEntity().field_70128_L;   // isDead
    }
    catch (err)
    {
        return false;
    }
}

function gecisYap(c, sahip, q, ad, S, tick)
{
    S.gecis += 1;
    S.son = tick;

    // Efektler için dünya (oyuncunun dünyası, yoksa script dünyası)
    var world = null;

    try { world = q.getWorld(); } catch (e0) {}

    if (!world) world = c.getWorld();

    var altY = S.y0 + ALT_Y;
    var ustY = S.y0 + KAFA_UZUNLUK + UST_Y;

    hasarVer(c, sahip, q);

    if (olduMu(q))
    {
        oluEfekti(world, S, altY);

        return false;
    }

    // Alt portaldaki darbe + dikey şimşek + üst portaldan çıkış patlaması (v3)
    gecisEfekti(world, S, altY, ustY);

    // Üst portalın içinden çık
    q.setPosition(S.x, ustY - UST_GIRIS, S.z);
    hiziSifirla(q);   // geri tepme / eski hız savurmasın: portalın tam içinde dur

    // Yavaş süzülme (1.12.2'de levitation seviye 254 = negatif seviye = yavaş aşağı)
    c.executeCommand("effect " + ad + " minecraft:levitation " + SUZUL_SURE + " " + SUZUL_SEVIYE + " true");

    if (MESAJ_HEDEF) q.send("§5[Portal] §fPortal seni çekiyor... (geçiş " + S.gecis + ")");
    if (BILDIR_SAHIP && sahip) sahip.send("§7[Portal] " + ad + " geçiş #" + S.gecis + ": -" + HASAR + " can");

    return true;
}

// ---------------------------------------------------
//  HER KARE: portalları çiz, yere indi mi bak, sıradaki kareyi planla
// ---------------------------------------------------
function kare(c, ad, kimlik, S, tick, dunya, url)
{
    var q = c.getServer().getPlayer(ad);

    if (!q) return;   // oyuncu çıktı, döngü biter

    var st = q.getStates();

    if (sayi(st, K_AKTIF) !== 1 || sayi(st, K_LOOP) !== kimlik) return;   // kapatıldı ya da yeni döngü

    st.setNumber(K_NABIZ, Date.now());

    // Oyuncu öldüyse döngü biter
    if (olduMu(q))
    {
        durdur(c, ad, "oyuncu öldü");

        return;
    }

    try
    {
        var world = dunya ? dunya : c.getWorld();
        var adim = tick / FRAME_TICKS;

        // Üst portal ve alt portal (sabit konumda)
        portalCiz(world, S.x, S.y0 + KAFA_UZUNLUK + UST_Y, S.z, adim * DONUS_UST, url);
        portalCiz(world, S.x, S.y0 + ALT_Y, S.z, adim * DONUS_ALT, url);

        // Döngü boyunca partikül efektleri: bağ halkaları, yörünge küreleri, enerji hattı (v3)
        donguEfekti(world, q, S, adim);

        // Süzülürken portalın dikey hattından uzaklaştıysa (savrulma, itme) geri çek
        var pp0 = q.getPosition();
        var ox = pp0.x - S.x;
        var oz = pp0.z - S.z;

        if (ox * ox + oz * oz > 0.36)   // 0.6 bloktan fazla saptıysa
        {
            q.setPosition(S.x, pp0.y, S.z);
            hiziSifirla(q);
        }

        // Süzülürken düşme hasarı birikmesin
        try { q.getMinecraftEntity().field_70143_c = 0; } catch (e1) {}

        // Alt portala (yere) ulaştı mı?
        var gecen = tick - S.son;
        var yerde = false;

        try { yerde = !!q.getMinecraftEntity().field_70122_E; } catch (e2) {}

        var py = q.getPosition().y;

        // Alt portala girdi mi? (ayağı alt portalın yüksekliğine indi) ya da başka bir şeye çarpıp yere indiyse
        if ((py <= S.y0 + ALT_Y + PORTAL_GIRIS && gecen >= 4) || (yerde && gecen >= 20))
        {
            var sahipAd = metin(st, K_SAHIPADI);
            var sahip = sahipAd !== "" ? c.getServer().getPlayer(sahipAd) : null;

            if (!gecisYap(c, sahip, q, ad, S, tick))
            {
                durdur(c, ad, "oyuncu öldü");

                return;
            }
        }
    }
    catch (err)
    {
        mappet.getLogger().error("cift_portal_dongu kare hatası: " + err);
    }

    c.scheduleScript(FRAME_TICKS, function (ctx)
    {
        kare(ctx, ad, kimlik, S, tick + FRAME_TICKS, dunya, url);
    });
}