// =====================================================================
//  TELEKINEZI (v3) - SHIFT + calistir = RENK MENUSU | normal calistir = telekinezi ac/kapa
//
//  * Normal calistirinca: telekinezi acilir/kapanir
//  * SHIFT basili tutarak calistirinca: renk menusu acilir
//  * Menude 2 renk secilir (24 hazir renk + HEX kodu). Telekinezide iki renk BIRDEN gorunur.
//  * Renkler HER OYUNCUYA OZELDIR. "Renk Sifirla" iki rengi de beyaza dondurur.
// =====================================================================

var TELEKINEZI_MENZIL    = 20;
var TELEKINEZI_ACI_ESIGI = 15;
var TELEKINEZI_ARALIK    = -1;

var PARTIKUL     = true;
var SES          = true;
var EFEKT_ARALIK = 2;
var BENDEN_PARTIKUL = false;
var ISIN_NOKTA   = 24;

var VARSAYILAN_RENK = 0xffffff;  // beyaz (Renk Sifirla bunu uygular)

// Hazir renk paleti (24 renk): [ad, 0xRRGGBB]
var PALET = [
    ["Kirmizi",      0xff1a1a], ["Koyu Kirmizi", 0x990000], ["Turuncu",   0xff7a00], ["Amber",     0xffb000],
    ["Sari",         0xffee00], ["Limon",        0xa8ff00], ["Yesil",     0x22dd44], ["Koyu Yesil",0x0a7a2a],
    ["Turkuaz",      0x00c9a7], ["Camgobegi",    0x00e5ff], ["Gok Mavisi",0x3aa0ff], ["Mavi",      0x1a3cff],
    ["Lacivert",     0x1a1a99], ["Indigo",       0x5a2cff], ["Mor",       0x9b30ff], ["Eflatun",   0xff2bd6],
    ["Pembe",        0xff7ab8], ["Fusya",        0xff2f6d], ["Beyaz",     0xffffff], ["Gumus",     0xb0b0b0],
    ["Gri",          0x606060], ["Kahverengi",   0x8a5a2b], ["Altin",     0xffd24a], ["Siyah",     0x111111]
];

// ---------------------------------------------------
//  RENK YARDIMCILARI (oyuncuya ozel)
// ---------------------------------------------------
function rgbDizi(n)
{
    n = Math.floor(Number(n)) & 0xffffff;

    // reddust'ta R = 0 olursa partikul kirmizi cizilir, o yuzden en az 0.01
    return [Math.max(((n >> 16) & 255) / 255, 0.01), ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function renkInt(oyuncu, yuva)
{
    try
    {
        var s = oyuncu.getStates();

        if (s.has("tk_c" + yuva)) return Math.floor(Number(s.getNumber("tk_c" + yuva))) & 0xffffff;
    }
    catch (err) {}

    return VARSAYILAN_RENK;
}

function renkOku(oyuncu)
{
    return [rgbDizi(renkInt(oyuncu, 1)), rgbDizi(renkInt(oyuncu, 2))];
}

function varsayilanRenkler()
{
    return [rgbDizi(VARSAYILAN_RENK), rgbDizi(VARSAYILAN_RENK)];
}

function hexYaz(n)
{
    var s = (Math.floor(n) & 0xffffff).toString(16).toUpperCase();

    while (s.length < 6) s = "0" + s;

    return s;
}

// ---------------------------------------------------
//  PARTIKUL / SES YARDIMCILARI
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

// Elden hedefe giden isin: noktalar iki renk SIRAYLA
function isinCiz(world, renkler, ax, ay, az, bx, by, bz)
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

        toz(world, renkler[i % 2], ax + dx * f, ay + dy * f, az + dz * f);
    }
}

// Hedefin govdesinde donen halka: noktalar iki renk
function hedefEfekti(world, renkler, cx, cy, cz, adim)
{
    for (var k = 0; k < 6; k++)
    {
        var a = adim * 0.4 + k * 1.0472;

        toz(world, renkler[k % 2], cx + Math.cos(a) * 0.8, cy, cz + Math.sin(a) * 0.8);
    }
}

function elEfekti(world, renkler, hx, hy, hz)
{
    toz(world, renkler[0], hx, hy, hz);
    toz(world, renkler[1], hx, hy + 0.05, hz);
}

// Kavrama ani: iki renkli kucuk patlama
function kavramaPatlama(world, renkler, x, y, z)
{
    if (!PARTIKUL) return;

    for (var i = 0; i < 20; i++)
    {
        toz(world, renkler[i % 2], x + (Math.random() * 2 - 1) * 0.6, y + (Math.random() * 2 - 1) * 0.8, z + (Math.random() * 2 - 1) * 0.6);
    }

    sesCal(world, "entity.endermen.teleport", x, y, z, 1.0, 0.6);
    sesCal(world, "block.portal.trigger", x, y, z, 0.6, 1.6);
}

// Birakma ani: iki renkli parilti
function birakmaEfekti(hedef, renkler)
{
    if (!PARTIKUL) return;

    if (!renkler) renkler = varsayilanRenkler();

    try
    {
        var world = hedef.getWorld();
        var pos = hedef.getPosition();

        for (var i = 0; i < 14; i++)
        {
            toz(world, renkler[i % 2], pos.x + (Math.random() * 2 - 1) * 0.5, pos.y + 1.0 + (Math.random() * 2 - 1) * 0.7, pos.z + (Math.random() * 2 - 1) * 0.5);
        }

        sesCal(world, "entity.firework.twinkle", pos.x, pos.y, pos.z, 0.8, 1.2);
    }
    catch (err) {}
}

// ---------------------------------------------------
//  ACIK/KAPALI + YARDIMCILAR
// ---------------------------------------------------
function telekineziAcikMi(c, uuid)
{
    var s = c.getServer().getStates();

    return s.has("telekinezi_acik_" + uuid) && s.getNumber("telekinezi_acik_" + uuid) === 1;
}

function telekineziAyarla(c, uuid, deger)
{
    c.getServer().getStates().setNumber("telekinezi_acik_" + uuid, deger);
}

function oyuncuOnlineMi(c, uuid)
{
    var tum = c.getServer().getAllPlayers();

    for (var i = 0; i < tum.length; i++)
    {
        if (tum[i] && tum[i].getUniqueId() === uuid) return true;
    }

    return false;
}

function hedefiSerbestBirak(hedef, renkler)
{
    if (!hedef) return;

    try { hedef.setNoGravity(false); } catch (e) {}

    birakmaEfekti(hedef, renkler);
}

// Oyuncu SHIFT'e (egilme) basili mi?
function shiftBasili(p)
{
    try { return !!p.getMinecraftEntity().func_70093_af(); } catch (e1) {}

    try { return !!p.isSneaking(); } catch (e2) {}

    return false;
}

// ---------------------------------------------------
//  GIRIS
// ---------------------------------------------------
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer()) return;

    // SHIFT basiliysa telekinezi degil, renk menusu
    if (shiftBasili(oyuncu))
    {
        renkMenusuAc(c, oyuncu, "");

        return;
    }

    var uuid = oyuncu.getUniqueId();
    var durumlar = oyuncu.getStates();

    if (telekineziAcikMi(c, uuid))
    {
        telekineziAyarla(c, uuid, 0);

        oyuncu.send("§c[TELEKINEZI] Kapatildi!");
    }
    else
    {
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

        try { hedef.setNoGravity(true); } catch (e) {}

        oyuncu.send("§a[TELEKINEZI] Acildi! §7(Renk menusu: SHIFT basili tutarak calistir)");

        kavramaPatlama(c.getWorld(), renkOku(oyuncu), hedefPos.x, hedefPos.y + 1.0, hedefPos.z);

        telekineziDongusu(c, oyuncu, hedef, uuid, 0);
    }
}

// Bakis yonune en yakin acidaki oyuncu/NPC'yi bulur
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

        if (!e || e.isSame(oyuncu) || !(e.isPlayer() || e.isNpc())) continue;

        var ePos = e.getPosition();
        var toX = ePos.x - pos.x;
        var toY = (ePos.y + 1.0) - eyeY;
        var toZ = ePos.z - pos.z;
        var mesafe = Math.sqrt(toX * toX + toY * toY + toZ * toZ);

        if (mesafe > TELEKINEZI_MENZIL || mesafe < 0.01) continue;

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
    if (adim === undefined || adim === null) adim = 0;

    // Renkler her adimda okunur: menuden degisince aninda uygulanir
    var renkler = varsayilanRenkler();

    try { renkler = renkOku(oyuncu); } catch (er) {}

    // Scripti calistiran oyuncu oyundan ciktiysa telekinezi otomatik durur
    if (!oyuncuOnlineMi(c, uuid))
    {
        telekineziAyarla(c, uuid, 0);
        hedefiSerbestBirak(hedef, renkler);

        return;
    }

    if (!telekineziAcikMi(c, uuid))
    {
        hedefiSerbestBirak(hedef, renkler);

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
        var hedefY = eyeY + dirY * mesafe - 1.0;
        var hedefZ = eyeZ + dirZ * mesafe;

        hedef.setPosition(hedefX, hedefY, hedefZ);
        hedef.setMotion(0, 0, 0);

        if (PARTIKUL && adim % EFEKT_ARALIK === 0)
        {
            var world = c.getWorld();

            var yanX = -Math.cos(yawRad);
            var yanZ = -Math.sin(yawRad);
            var elX = eyeX + dirX * 0.7 + yanX * 0.3;
            var elY = eyeY + dirY * 0.7 - 0.35;
            var elZ = eyeZ + dirZ * 0.7 + yanZ * 0.3;

            var mX = hedefX;
            var mY = hedefY + 1.0;
            var mZ = hedefZ;

            if (BENDEN_PARTIKUL)
            {
                elEfekti(world, renkler, elX, elY, elZ);
                isinCiz(world, renkler, elX, elY, elZ, mX, mY, mZ);
            }

            hedefEfekti(world, renkler, mX, mY, mZ, adim);
        }
    }
    catch (e)
    {
        telekineziAyarla(c, uuid, 0);
        hedefiSerbestBirak(hedef, renkler);

        try { oyuncu.send("§c[TELEKINEZI] Kapatildi! (hedef kayboldu)"); } catch (e2) {}

        return;
    }

    c.scheduleScript(TELEKINEZI_ARALIK, function (ctx)
    {
        telekineziDongusu(ctx, oyuncu, hedef, uuid, adim + 1);
    });
}

// =====================================================================
//  RENK MENUSU
// =====================================================================
function ortala(b, x, y, w, h)
{
    b.rxy(0.5, 0.5).rx(0.5, x).ry(0.5, y).wh(w, h).anchor(0.5, 0.5);

    return b;
}

function yazi(ui, metin, x, y, w, h, renk)
{
    var l = ortala(ui.label(metin), x, y, w, h);

    l.labelAnchor(0.5, 0.5);

    if (renk !== undefined) l.color(renk);

    return l;
}

function aktifYuva(p)
{
    try
    {
        var s = p.getStates();

        if (s.has("tk_yuva") && Number(s.getNumber("tk_yuva")) === 2) return 2;
    }
    catch (e) {}

    return 1;
}

// Buton uzerindeki yazi: HER ZAMAN beyaz, koyu yari saydam zemin uzerinde (renk degisse de siyaha donmez)
function butonEtiketi(ui, metin, x, y, w, h, yaziRengi)
{
    var l = ortala(ui.label(metin), x, y, w, h);

    l.labelAnchor(0.5, 0.5);

    if (yaziRengi === undefined)
    {
        // Varsayilan: beyaz yazi, koyu zemin
        l.color(0xffffff);
        l.background(0x99000000);

        return l;
    }

    // Yazi, secilen rengin kendisi. Okunsun diye zemin zit renkte: koyu renkte acik zemin, acik renkte koyu zemin
    var r = (yaziRengi >> 16) & 255;
    var g = (yaziRengi >> 8) & 255;
    var b = yaziRengi & 255;
    var parlaklik = 0.299 * r + 0.587 * g + 0.114 * b;

    l.color(0xff000000 | yaziRengi);
    l.background(parlaklik > 150 ? 0xcc000000 : 0xccffffff);

    return l;
}

function renkMenusuAc(c, p, mesaj)
{
    var aktif = aktifYuva(p);
    var r1 = renkInt(p, 1);
    var r2 = renkInt(p, 2);
    var secRenk = (aktif === 1) ? r1 : r2;
    var ui = mappet.createUI(c, "renkHandler").background();

    // Cerceve + zemin
    ortala(ui.label(""), 0, -8, 284, 244).background(0xff2b2b2b);
    ortala(ui.label(""), 0, -8, 280, 240).background(0xf0121218);

    // Baslik
    ortala(ui.label(""), 0, -112, 280, 24).background(0xff1e1e1e);
    yazi(ui, "§l§fTELEKINEZI RENKLERI", 0, -112, 280, 24);
    yazi(ui, "§7Iki renk secilir, telekinezide ikisi birden gorunur", 0, -93, 280, 12);

    // RENK 1 / RENK 2: buton kendi rengiyle boyanir, renk seridi butonun ustune gelir
    var y1 = ui.button(" ").id("yuva1");
    ortala(y1, -70, -68, 130, 24);
    y1.background(0xff000000 | r1);
    y1.tooltip("Renk 1", 0);

    var y2 = ui.button(" ").id("yuva2");
    ortala(y2, 70, -68, 130, 24);
    y2.background(0xff000000 | r2);
    y2.tooltip("Renk 2", 0);

    // Yazilar (her zaman beyaz, siyaha donmez)
    butonEtiketi(ui, (aktif === 1 ? "> " : "") + "RENK 1" + (aktif === 1 ? " <" : ""), -70, -68, 130, 24, r1);
    butonEtiketi(ui, (aktif === 2 ? "> " : "") + "RENK 2" + (aktif === 2 ? " <" : ""), 70, -68, 130, 24, r2);

    yazi(ui, "§7Secili: §fRenk " + aktif + " §7- asagidan bir renk sec", 0, -40, 280, 12);

    // Palet: her buton kendi rengiyle
    for (var i = 0; i < PALET.length; i++)
    {
        var sutun = i % 8;
        var satir = Math.floor(i / 8);
        var b = ui.button(" ").id("pal_" + i);

        ortala(b, -112 + sutun * 32, -20 + satir * 24, 28, 20);
        b.background(0xff000000 | PALET[i][1]);
        b.tooltip(PALET[i][0], 0);
    }

    // Ozel renk (HEX)
    yazi(ui, "§7Ozel HEX:", -100, 52, 70, 20);

    var hex = ui.textbox(hexYaz(secRenk), 7).id("hex");

    ortala(hex, -30, 52, 70, 20);
    hex.tooltip("6 haneli renk kodu, ornek: FF8800", 0);

    // Uygula: secili rengin rengiyle boyanir, yazi beyaz
    var uygula = ui.button(" ").id("hex_uygula");

    ortala(uygula, 62, 52, 70, 20);
    uygula.background(0xff000000 | secRenk);
    butonEtiketi(ui, "Uygula", 62, 52, 70, 20, secRenk);

    // Durum mesaji
    yazi(ui, mesaj, 0, 74, 270, 12);

    // Renk Sifirla: beyaz zemin, yazi yine beyaz (koyu zemin uzerinde okunur)
    var sifirla = ui.button(" ").id("sifirla");

    ortala(sifirla, -70, 96, 130, 20);
    sifirla.background(0xffffffff);
    butonEtiketi(ui, "Renk Sifirla", -70, 96, 130, 20);

    // Kapat
    var kapat = ui.button(" ").id("kapat");

    ortala(kapat, 70, 96, 130, 20);
    kapat.background(0xff555555);
    butonEtiketi(ui, "Kapat", 70, 96, 130, 20);

    p.openUI(ui, true);
}

function renkKaydet(p, yuva, rgb)
{
    p.getStates().setNumber("tk_c" + yuva, rgb & 0xffffff);
}

function renkHandler(c)
{
    try
    {
        var p = c.getSubject();

        if (!p) return;

        var ctx = p.getUIContext();
        var son = String(ctx.getLast());
        var aktif = aktifYuva(p);

        if (son === "kapat")
        {
            p.closeUI();

            return;
        }

        if (son === "yuva1" || son === "yuva2")
        {
            p.getStates().setNumber("tk_yuva", son === "yuva1" ? 1 : 2);
            renkMenusuAc(c, p, "");

            return;
        }

        if (son.indexOf("pal_") === 0)
        {
            var idx = parseInt(son.substring(4), 10);

            if (idx >= 0 && idx < PALET.length)
            {
                renkKaydet(p, aktif, PALET[idx][1]);
                renkMenusuAc(c, p, "§aRenk " + aktif + ": " + PALET[idx][0]);
            }

            return;
        }

        if (son === "hex_uygula")
        {
            var ham = String(ctx.getData().getString("hex")).replace("#", "").trim();

            if (!/^[0-9a-fA-F]{6}$/.test(ham))
            {
                renkMenusuAc(c, p, "§cGecersiz kod! Ornek: FF8800");

                return;
            }

            renkKaydet(p, aktif, parseInt(ham, 16));
            renkMenusuAc(c, p, "§aRenk " + aktif + ": #" + ham.toUpperCase());

            return;
        }

        if (son === "sifirla")
        {
            renkKaydet(p, 1, VARSAYILAN_RENK);
            renkKaydet(p, 2, VARSAYILAN_RENK);
            renkMenusuAc(c, p, "§eRenkler beyaza sifirlandi");

            return;
        }
    }
    catch (err)
    {
        try { c.getSubject().send("§c[Telekinezi menu hatasi] §f" + err); } catch (e) {}
    }
}