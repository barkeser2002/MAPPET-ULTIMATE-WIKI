var TELEKINEZI_MENZIL    = 20;   // hedef kilitleme ve kontrol mesafesi (blok)
var TELEKINEZI_ACI_ESIGI = 15;   // derece - crosshair'e ne kadar yakin olmali
var TELEKINEZI_ARALIK    = -1;   // kac tick'te bir hedef guncellensin

// --- PARTIKUL / SES (v2) ---
var PARTIKUL     = true;         // false: butun partikul efektleri kapanir
var SES          = true;         // false: efekt sesleri kapanir
var EFEKT_ARALIK = 2;            // isin + halkalar her kac adimda bir cizilsin (1 = her adim, daha agir)
var BENDEN_PARTIKUL = false;      // false: bizden (el/isin baslangici) partikul cikmaz, sadece hedefte gorunur
var ISIN_NOKTA   = 24;           // isinda en fazla kac kirmizi nokta
var KIRMIZI      = [1.0, 0.05, 0.05];   // ana kirmizi: R, G, B (0-1; R sifir olmasin)
var KOYU_KIRMIZI = [0.55, 0.02, 0.02];  // iz / gölge tonu
var PARLAK       = [1.0, 1.0, 1.0];     // BEYAZ (vurgu, kometlerin basi, patlama cekirdegi)
var PEMBE        = [1.0, 0.55, 0.55];   // acik kirmizi / pembe gecis tonu
var CESITLI = true;                     // 10 farkli partikul turu
var TURLER = ['reddust','endRod','crit','magicCrit','portal','enchantmenttable','flame','fireworksSpark','witchMagic','dragonbreath'];
var BEYAZ_KIVILCIM = true;              // endRod (beyaz parlayan kivilcim) efekti
var YOGUNLUK     = 1.0;                 // efekt yogunlugu carpani (0.5 = daha hafif/hizli, 2 = daha yogun)
var TON          = [KIRMIZI, PARLAK, PEMBE, KOYU_KIRMIZI, PARLAK];   // renk paleti: kirmizi + beyaz + pembe

// ---------------------------------------------------
//  PARTIKUL / SES YARDIMCILARI
//  Partikul ya da ses adi yoksa / hata olursa sessizce atlanir, telekinezi bozulmaz.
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

// Tek paket partikul. n > 0: n adet, (dx,dy,dz) rastgele yayilma, hiz = hiz
// n = 0: tek partikul, hareket yonu/hizi = hiz * (dx,dy,dz)
function par(world, ad, x, y, z, n, dx, dy, dz, hiz)
{
    if (!PARTIKUL) return;

    var t = ptip(ad);

    if (t === null) return;

    try { world.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (err) {}
}

// Renkli toz (reddust): n = 0 iken (dx,dy,dz) = (R,G,B)
function toz(world, renk, x, y, z)
{
    par(world, "reddust", x, y, z, 0, renk[0], renk[1], renk[2], 1);
}

function sesCal(world, ad, x, y, z, siddet, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, siddet, perde); } catch (err) {}
}

// ---------------------------------------------------
//  ANIMASYONLU EFEKT YARDIMCILARI (hepsi sadece kirmizi tonlari)
// ---------------------------------------------------
// 10 farkli partikul turunun hepsi: her cagrida hedefin etrafinda birkac nokta
function cesitli(w, cx, cy, cz, adim)
{
    if (!CESITLI) return;

    for (var i = 1; i < TURLER.length; i++)
    {
        var a = adim * 0.35 + i * 0.6283;
        var y = cy - 0.9 + ((adim * 0.04 + i * 0.1) % 1) * 1.9;
        var h = TURLER[i] === 'portal' || TURLER[i] === 'enchantmenttable' ? 0.4 : 0.05;

        par(w, TURLER[i], cx + Math.cos(a) * 0.85, y, cz + Math.sin(a) * 0.85, TURLER[i] === 'portal' || TURLER[i] === 'enchantmenttable' ? 3 : 1, 0.1, h, 0.1, 0.02);
    }
}

function adet(n) { return Math.max(1, Math.round(n * YOGUNLUK)); }

// Yorunge: halka uzerinde donen "komet" (parlak bas + sonuk kuyruk)
//  r: yaricap, egim: halkanin yatiklik acisi, faz: donus acisi, donus: halkanin kendi ekseninde donusu
function kometHalka(w, cx, cy, cz, r, kometSayisi, kuyruk, egim, faz, donus, yon)
{
    var se = Math.sin(egim), ce = Math.cos(egim);
    var cd = Math.cos(donus), sd = Math.sin(donus);

    for (var k = 0; k < kometSayisi; k++)
    {
        var baz = faz + k * 6.2831853 / kometSayisi;

        for (var j = 0; j <= kuyruk; j++)
        {
            var a = baz - yon * j * 0.28;
            var lx = r * Math.cos(a);
            var ly = r * Math.sin(a) * se;
            var lz = r * Math.sin(a) * ce;
            var x = lx * cd - lz * sd;
            var z = lx * sd + lz * cd;

            toz(w, j === 0 ? PARLAK : (j === 1 ? PEMBE : (j < 3 ? KIRMIZI : KOYU_KIRMIZI)), cx + x, cy + ly, cz + z);
        }
    }
}

// Kure kabugu (fibonacci dagilimi): patlama / nabiz icin
function kure(w, cx, cy, cz, r, n, renk)
{
    for (var i = 0; i < n; i++)
    {
        var yy = 1 - 2 * (i + 0.5) / n;
        var rr = Math.sqrt(Math.max(0, 1 - yy * yy));
        var phi = i * 2.399963;

        toz(w, renk, cx + Math.cos(phi) * rr * r, cy + yy * r, cz + Math.sin(phi) * rr * r);
    }
}

// Yerde yayilan duz halka (sok dalgasi)
function sokDalgasi(w, cx, cy, cz, r, renk)
{
    var n = Math.max(10, Math.min(48, Math.round(r * 9)));

    for (var i = 0; i < n; i++)
    {
        var a = i * 6.2831853 / n;

        toz(w, renk, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r);
    }
}

// Elden hedefe giden DUZ kirmizi isin (baska partikul yok)
function isinCiz(world, ax, ay, az, bx, by, bz, adim, yx, yz)
{
    var dx = bx - ax;
    var dy = by - ay;
    var dz = bz - az;
    var uz = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (uz < 0.3) return;

    var n = Math.max(3, Math.min(ISIN_NOKTA, Math.ceil(uz / 0.8)));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;

        toz(world, KIRMIZI, ax + dx * f, ay + dy * f, az + dz * f);
    }
}

// Hedefin etrafinda: yorungede donen cift halka, yukselen cift sarmal, nabiz atan aura, kivilcimlar.
// Ilk 14 adimda ek olarak "yakalama" animasyonu: yerden yayilan sok dalgalari + yukselen sutun.
//  (cx, cy, cz) = hedefin govde merkezi
function hedefEfekti(world, cx, cy, cz, adim)
{
    var t = adim * 0.3;

    // 1) Iki yorunge halkasi, ters yonlerde donen kometler (kuyruklu)
    kometHalka(world, cx, cy, cz, 1.15, adet(3), 4, 0.55, t * 1.6, t * 0.4, 1);
    kometHalka(world, cx, cy, cz, 1.15, adet(3), 4, -0.55, -t * 1.6, -t * 0.4, -1);

    // 2) Yukselen cift sarmal (DNA gibi), asagi dogru sonen iz
    for (var s = 0; s < 2; s++)
    {
        var yuk = ((adim * 0.05 + s * 0.5) % 1) * 2.4 - 1.2;

        for (var q = 0; q < 4; q++)
        {
            var a = t * 2.2 + s * 3.14159 - q * 0.32;

            toz(world, s === 1 ? (q < 2 ? PARLAK : PEMBE) : (q === 0 ? PEMBE : (q < 3 ? KIRMIZI : KOYU_KIRMIZI)), cx + Math.cos(a) * 0.6, cy + yuk - q * 0.13, cz + Math.sin(a) * 0.6);
        }
    }

    // 3) Nabiz atan aura: yaricap sinuzle buyuyup kuculur
    var puls = 0.95 + Math.sin(adim * 0.22) * 0.18;

    kure(world, cx, cy, cz, puls, adet(4), KIRMIZI);
    kure(world, cx, cy, cz, puls * 0.8, adet(2), PEMBE);

    // 4) Her ~16 adimda bir kalp atisi gibi bir kabuk patlar
    if (adim % 16 === 0) kure(world, cx, cy, cz, 0.55, adet(14), PARLAK);

    // 5) Yukari suzulen kivilcimlar
    for (var e = 0; e < adet(3); e++)
    {
        toz(world, TON[e % TON.length], cx + (Math.random() * 2 - 1) * 0.7, cy - 1.0 + Math.random() * 2.0, cz + (Math.random() * 2 - 1) * 0.7);
    }

    // 5b) Beyaz parlayan kivilcimlar (endRod) yukari suzulur
    if (BEYAZ_KIVILCIM && adim % 2 === 0)
    {
        par(world, 'endRod', cx, cy, cz, adet(2), 0.5, 0.8, 0.5, 0.02);
    }

    // 5c) 10 farkli partikul turu
    cesitli(world, cx, cy, cz, adim);

    // 6) Yakalama animasyonu (ilk adimlar): ayaktan yayilan iki sok dalgasi + yukselen sutun
    if (adim < 14)
    {


        for (var c = 0; c < 6; c++)
        {
            var ac = c * 1.0472 + adim * 0.5;

            toz(world, PARLAK, cx + Math.cos(ac) * 0.35, cy - 1.0 + adim * 0.22, cz + Math.sin(ac) * 0.35);
        }
    }
}

// Elde tek kirmizi nokta
function elEfekti(world, hx, hy, hz, adim)
{
    toz(world, KIRMIZI, hx, hy, hz);
}

// Kavrama ani: ic ice 3 kure kabugu + zemin halkasi (sadece kirmizi tonlari); devami hedefEfekti'nin ilk adimlarinda
function kavramaPatlama(world, x, y, z)
{
    if (!PARTIKUL) return;

    kure(world, x, y, z, 0.45, adet(14), PARLAK);
    kure(world, x, y, z, 0.95, adet(26), KIRMIZI);
    kure(world, x, y, z, 1.5, adet(38), KOYU_KIRMIZI);
    kure(world, x, y, z, 1.1, adet(20), PEMBE);
    if (BEYAZ_KIVILCIM) par(world, 'endRod', x, y, z, adet(25), 0.3, 0.3, 0.3, 0.25);

    for (var q = 0; q < TURLER.length; q++) par(world, TURLER[q], x, y, z, 12, 0.5, 0.5, 0.5, 0.08);

    sesCal(world, "entity.endermen.teleport", x, y, z, 1.0, 0.6);
    sesCal(world, "block.portal.trigger", x, y, z, 0.6, 1.6);
}

// Birakma ani: disa dogru yayilan 3 kabuk (patlama bulutu) + zemin dalgasi
function birakmaEfekti(hedef)
{
    if (!PARTIKUL) return;

    try
    {
        var world = hedef.getWorld();
        var pos = hedef.getPosition();
        var cy = pos.y + 1.0;

        kure(world, pos.x, cy, pos.z, 0.5, adet(12), PARLAK);
        kure(world, pos.x, cy, pos.z, 1.1, adet(24), KIRMIZI);
        kure(world, pos.x, cy, pos.z, 1.8, adet(36), KOYU_KIRMIZI);
        if (BEYAZ_KIVILCIM) par(world, 'endRod', pos.x, cy, pos.z, adet(30), 0.3, 0.3, 0.3, 0.3);

        for (var q = 0; q < TURLER.length; q++) par(world, TURLER[q], pos.x, cy, pos.z, 12, 0.6, 0.6, 0.6, 0.1);

        sesCal(world, "entity.firework.twinkle", pos.x, pos.y, pos.z, 0.8, 1.2);
    }
    catch (err)
    {
    }
}

// --- Acik/kapali bayragi: sunucu genel state'inde, UUID anahtarli ---
// (oyuncu oyundan cikmis olsa bile guvenle yazilabilsin diye)
function telekineziAcikMi(c, uuid)
{
    var s = c.getServer().getStates();
    return s.has("telekinezi_acik_" + uuid) && s.getNumber("telekinezi_acik_" + uuid) === 1;
}

function telekineziAyarla(c, uuid, deger)
{
    c.getServer().getStates().setNumber("telekinezi_acik_" + uuid, deger);
}

// --- Oyuncu hala sunucuda mi? ---
function oyuncuOnlineMi(c, uuid)
{
    var tum = c.getServer().getAllPlayers();

    for (var i = 0; i < tum.length; i++)
    {
        if (tum[i] && tum[i].getUniqueId() === uuid)
        {
            return true;
        }
    }

    return false;
}

function hedefiSerbestBirak(hedef)
{
    if (!hedef)
    {
        return;
    }

    try
    {
        hedef.setNoGravity(false);
    }
    catch (e)
    {
    }

    // Serbest birakma parlamasi
    birakmaEfekti(hedef);
}

function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var uuid = oyuncu.getUniqueId();
    var durumlar = oyuncu.getStates();

    if (telekineziAcikMi(c, uuid))
    {
        // --- KAPAT ---
        telekineziAyarla(c, uuid, 0);

        oyuncu.send("§c[TELEKINEZI] Kapatildi!");
        // Hedefin yer cekimi, hala calisan dongunun bir sonraki tick'inde
        // (asagidaki telekineziDongusu icinde) otomatik olarak geri acilir.
    }
    else
    {
        // --- AC: once hedef bul ---
        var hedef = hedefBul(c, oyuncu);

        if (!hedef)
        {
            oyuncu.send("§eBakışınızın altında (20 blok içinde) kontrol edilebilir bir hedef bulunamadı.");
            return;
        }

        var pos = oyuncu.getPosition();
        var hedefPos = hedef.getPosition();
        var dx = hedefPos.x - pos.x;
        var dy = (hedefPos.y + 1.0) - (pos.y + 1.62);
        var dz = hedefPos.z - pos.z;
        var tutmaMesafesi = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (tutmaMesafesi < 1) tutmaMesafesi = 1;
        if (tutmaMesafesi > TELEKINEZI_MENZIL) tutmaMesafesi = TELEKINEZI_MENZIL;

        telekineziAyarla(c, uuid, 1);
        durumlar.setNumber("telekinezi_mesafe", tutmaMesafesi);

        try
        {
            hedef.setNoGravity(true);
        }
        catch (e)
        {
            // setNoGravity bu surumde yoksa sorun degil; pozisyonu her tick
            // zorla belirledigimiz icin dusme zaten gorunmeyecek.
        }

        oyuncu.send("§a[TELEKINEZI] Acildi!");

        // Kavrama patlamasi: hedefin bulundugu yerde
        kavramaPatlama(c.getWorld(), hedefPos.x, hedefPos.y + 1.0, hedefPos.z);

        telekineziDongusu(c, oyuncu, hedef, uuid, 0);
    }
}

// Oyuncunun bakis yonune (gercek kafa yaw'i + pitch) en yakin acidaki
// oyuncu/NPC'yi TELEKINEZI_MENZIL icinde bulur.
function hedefBul(c, oyuncu)
{
    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations(); // {x: pitch, y: govde yaw, z: gercek kafa yaw'i}

    var eyeY = pos.y + 1.62;
    var yawRad = rot.z * (Math.PI / 180);
    var pitchRad = rot.x * (Math.PI / 180);

    var dirX = -Math.sin(yawRad) * Math.cos(pitchRad);
    var dirY = -Math.sin(pitchRad);
    var dirZ = Math.cos(yawRad) * Math.cos(pitchRad);

    var yakinlar = world.getEntities(pos.x, pos.y, pos.z, TELEKINEZI_MENZIL + 1);
    var enIyiHedef = null;
    var enIyiAci = TELEKINEZI_ACI_ESIGI;

    for (var i = 0; i < yakinlar.length; i++)
    {
        var e = yakinlar[i];

        if (!e || e.isSame(oyuncu) || !(e.isPlayer() || e.isNpc()))
        {
            continue;
        }

        var ePos = e.getPosition();
        var toX = ePos.x - pos.x;
        var toY = (ePos.y + 1.0) - eyeY;
        var toZ = ePos.z - pos.z;
        var mesafe = Math.sqrt(toX * toX + toY * toY + toZ * toZ);

        if (mesafe > TELEKINEZI_MENZIL || mesafe < 0.01)
        {
            continue;
        }

        var nx = toX / mesafe;
        var ny = toY / mesafe;
        var nz = toZ / mesafe;

        var dot = dirX * nx + dirY * ny + dirZ * nz;
        var aci = Math.acos(Math.max(-1, Math.min(1, dot))) * (180 / Math.PI);

        if (aci < enIyiAci)
        {
            enIyiAci = aci;
            enIyiHedef = e;
        }
    }

    return enIyiHedef;
}

function telekineziDongusu(c, oyuncu, hedef, uuid, adim)
{
    if (adim === undefined || adim === null)
    {
        adim = 0;
    }

    // --- YENI: Scripti calistiran oyuncu oyundan ciktiysa telekinezi otomatik durur ---
    if (!oyuncuOnlineMi(c, uuid))
    {
        telekineziAyarla(c, uuid, 0);
        hedefiSerbestBirak(hedef);
        return;
    }

    if (!telekineziAcikMi(c, uuid))
    {
        // Kapatildi - hedefi serbest birak (yer cekimini geri ac) ve dur
        hedefiSerbestBirak(hedef);
        return;
    }

    try
    {
        var durumlar = oyuncu.getStates();
        var pos = oyuncu.getPosition();
        var rot = oyuncu.getRotations();
        var mesafe = durumlar.getNumber("telekinezi_mesafe");

        var eyeX = pos.x;
        var eyeY = pos.y + 1.62;
        var eyeZ = pos.z;

        var yawRad = rot.z * (Math.PI / 180);
        var pitchRad = rot.x * (Math.PI / 180);

        var dirX = -Math.sin(yawRad) * Math.cos(pitchRad);
        var dirY = -Math.sin(pitchRad);
        var dirZ = Math.cos(yawRad) * Math.cos(pitchRad);

        var hedefX = eyeX + dirX * mesafe;
        var hedefY = eyeY + dirY * mesafe - 1.0; // hedefin govde/ayak hizasina getir
        var hedefZ = eyeZ + dirZ * mesafe;

        hedef.setPosition(hedefX, hedefY, hedefZ);
        hedef.setMotion(0, 0, 0);

        // --- PARTIKUL: enerji isini + hedefin etrafi + el parlamasi ---
        if (PARTIKUL && adim % EFEKT_ARALIK === 0)
        {
            var world = c.getWorld();

            // Oyuncunun yan yonu (isin dalgasi icin) ve "el" noktasi (goz + biraz one/asagi/saga)
            var yanX = -Math.cos(yawRad);
            var yanZ = -Math.sin(yawRad);
            var elX = eyeX + dirX * 0.7 + yanX * 0.3;
            var elY = eyeY + dirY * 0.7 - 0.35;
            var elZ = eyeZ + dirZ * 0.7 + yanZ * 0.3;

            // Hedefin govde merkezi (bakis isininin ucu)
            var mX = hedefX;
            var mY = hedefY + 1.0;
            var mZ = hedefZ;

            if (BENDEN_PARTIKUL)
            {
                elEfekti(world, elX, elY, elZ, adim);
                isinCiz(world, elX, elY, elZ, mX, mY, mZ, adim, yanX, yanZ);
            }
            hedefEfekti(world, mX, mY, mZ, adim);
        }
    }
    catch (e)
    {
        // Hedef artik gecersizse (cikis yapti vb.) telekinezi kendini kapatir
        telekineziAyarla(c, uuid, 0);
        hedefiSerbestBirak(hedef);

        try
        {
            oyuncu.send("§c[TELEKINEZI] Kapatildi! (hedef kayboldu)");
        }
        catch (e2)
        {
        }

        return;
    }

    c.scheduleScript(TELEKINEZI_ARALIK, function (ctx)
    {
        telekineziDongusu(ctx, oyuncu, hedef, uuid, adim + 1);
    });
}