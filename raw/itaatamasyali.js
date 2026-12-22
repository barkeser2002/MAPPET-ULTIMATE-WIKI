// =====================================================
//  ITAAT SCRIPTI - Mappet Script  (v2 - OyuncuAdi ozel)
//  Giris fonksiyonlari: main  (hizli kullanim)  /  panel  (arayuz)
//
//  * SADECE ismi "OyuncuAdi" olan oyuncu kullanabilir (YETKILILER).
//  * main: BAKTIGIN oyuncunun kafasi animasyonla asagi egilir, govde de egilir (Blockbuster pozu).
//          Egik kalir, YERINDEN KIPIRDAYAMAZ. Ayni oyuncuya bakip tekrar calistirinca kalkar.
//          Hicbir yazi / mesaj yok (hedefe bildirim ayardan acilabilir).
//  * SHIFT basili iken main = PANEL acar (SHIFT_PANEL). Ayrica "panel" fonksiyonu da var.
//  * PANEL: kim egik, kac saniyedir, tek tikla kaldir / hepsini kaldir, baktigini egdir,
//           derinlik / hiz / poz / otomatik kalkma / efekt ayarlari, canli onizleme.
//  * YENI MOTOR: tek merkezi dongu (animTick) tum egik oyunculari yonetir; sunucu yeniden
//           baslasa / oyuncu cikip girse bile takili kalmaz (itaatGiris, itaatAcil).
//
//  BAGLANTILAR:  main -> esya sag tik / tus   |   itaatGiris -> oyuncu girisi tetikleyicisi
//                itaatAcil -> yonetici: herkesi hemen kaldirir
//  Script adi Mappet panelinde "itaat" olmali (sonuna .js yazma).
// =====================================================

var YETKILILER = ["oyuncuadi"];   // Scripti kullanabilen isimler (kucuk harf). Bos = herkes. SADECE SAHIBI
var MENZIL = 30;                 // Bakarak secebilecegin en uzak mesafe (blok)
var EGIK_PITCH = 80;             // Kafa ne kadar egilsin (0 = duz, 90 = tam yere bakar)
var EGILME_TICK = 14;            // Kafanin asagi inme suresi (tick, 20 tick = 1 sn)
var KALKMA_TICK = 16;            // Kafanin geri kalkma suresi (tick)
var TUTMA_ARALIK = 2;            // Egik beklerken kac tickte bir yeniden sabitlensin
var BEKLEME_MS = 1000;           // Art arda basmayi engelleyen bekleme (ms)
var HATA_AYIKLA = false;         // true: hangi yontemin calistigini sana yazar

// ---- GOVDE EGME AYARLARI ----
var GOVDE_EGIL = true;           // true: kafayla birlikte govde de egilsin
var POZ_ADI = "sneaking";        // Blockbuster modelindeki pose adi (panelden de secilebilir)
var YEDEK_MORPH_KULLAN = true;   // Hedefin morph'u yoksa yedek morph ile poz verilsin mi?
var YEDEK_MORPH = "{Name:\"blockbuster.alex\"}";   // Morph'u olmayan oyuncular icin yedek model
var POZ_KONTROL_TICK = 40;       // Egik beklerken pozun bozulup bozulmadigi kac tickte bir kontrol edilsin

// ---- YENI VARSAYILANLAR (panelden degisir) ----
var HAREKET_KILIDI = true;       // Egik oyuncu yerinden kipirdayamasin
var EFEKTLER = true;             // Altin halka / sesler (yazi degil, sadece gorsel)
var HEDEFE_BILDIR = false;       // Hedefe ekran basligi gonder (varsayilan: hicbir yazi yok)
var OTO_SURE = 0;                // Otomatik kalkma suresi (sn). 0 = sen kaldirana kadar
var SHIFT_PANEL = true;          // SHIFT basiliyken main paneli acsin

var K_AKTIF = "itaat_aktif";     // Oyuncu state: kafa egik mi (1/0)
var K_LOOP = "itaat_loop";       // Oyuncu state: animasyon kimligi
var K_PITCH = "itaat_pitch";     // Oyuncu state: su anki pitch
var K_PITCH0 = "itaat_pitch0";   // Oyuncu state: egilmeden onceki pitch
var K_YAW = "itaat_yaw";         // Oyuncu state: sabitlenen yaw
var K_PX = "itaat_px";           // Oyuncu state: sabitlenen konum
var K_PY = "itaat_py";
var K_PZ = "itaat_pz";
var K_SON = "itaat_son";         // Oyuncu state: son kullanim zamani
var K_MORPH = "itaat_morph";     // Oyuncu state: egilmeden onceki morph (NBT yazisi)
var K_MORPHVAR = "itaat_morphvar"; // Oyuncu state: morph'u biz mi degistirdik (1/0)

var SS = "\u00a7";
var POZLAR = ["sneaking", "kneeling", "crouching"];
var DURUM = "";
var A = null;                    // o anki ayarlar (her giriste yuklenir)

function yetkiliMi(player)
{
    if (YETKILILER.length === 0) return true;

    return YETKILILER.indexOf(String(player.getName()).toLowerCase()) >= 0;
}

// ---------------------------------------------------
//  YARDIMCILAR / AYARLAR (sunucu state'inde saklanir)
// ---------------------------------------------------
function simdi() { return new Date().getTime(); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lc(s) { return String(s).toLowerCase(); }

function trunc(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, Math.max(0, n - 1)) + "\u2026" : s;
}

function srv(c) { return c.getServer().getStates(); }

function sn(st, k, d) { return st.has(k) ? Number(st.getNumber(k)) : d; }

function ayarOku(c)
{
    var st = srv(c);
    var hiz = sn(st, "itaat.s.hiz", EGILME_TICK);

    return {
        pitch: sn(st, "itaat.s.pitch", EGIK_PITCH),
        egilme: hiz,
        kalkma: Math.max(6, Math.round(hiz * KALKMA_TICK / EGILME_TICK)),
        govde: sn(st, "itaat.s.govde", GOVDE_EGIL ? 1 : 0) === 1,
        poz: POZLAR[clamp(sn(st, "itaat.s.poz", Math.max(0, POZLAR.indexOf(POZ_ADI))), 0, POZLAR.length - 1)],
        pozIdx: clamp(sn(st, "itaat.s.poz", Math.max(0, POZLAR.indexOf(POZ_ADI))), 0, POZLAR.length - 1),
        kilit: sn(st, "itaat.s.kilit", HAREKET_KILIDI ? 1 : 0) === 1,
        efekt: sn(st, "itaat.s.efekt", EFEKTLER ? 1 : 0) === 1,
        bildir: sn(st, "itaat.s.bildir", HEDEFE_BILDIR ? 1 : 0) === 1,
        oto: sn(st, "itaat.s.oto", OTO_SURE),
        menzil: sn(st, "itaat.s.menzil", MENZIL)
    };
}

function kayitOku(c)
{
    var st = srv(c);

    if (!st.has("itaat.liste")) return {};

    try { var o = JSON.parse(String(st.getString("itaat.liste"))); return (o && typeof o === "object") ? o : {}; }
    catch (e) { return {}; }
}

function kayitYaz(c, o) { srv(c).setString("itaat.liste", JSON.stringify(o)); }

function sayiAnahtar(o) { return Object.keys(o).length; }

function sneaking(player)
{
    try { return player.isSneaking() === true; }
    catch (e) { return false; }
}

// ---------------------------------------------------
//  EFEKTLER (sadece gorsel / ses)
// ---------------------------------------------------
var PTIP = {};

function ptip(ad)
{
    if (PTIP[ad] === undefined)
    {
        try { PTIP[ad] = mappet.getParticleType(ad); } catch (e) { PTIP[ad] = null; }
    }

    return PTIP[ad];
}

function par(w, ad, x, y, z, n, dx, dy, dz, hiz)
{
    var t = ptip(ad);

    if (t === null) return;

    try { w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, hiz); } catch (e) {}
}

function altin(w, x, y, z)
{
    par(w, "reddust", x, y, z, 0, 1.0, 0.8, 0.15, 1.0);
}

function efekt(hedef, tip)
{
    if (!A.efekt) return;

    try
    {
        var w = hedef.getWorld();
        var p = hedef.getPosition();
        var i;

        if (tip === "basla")
        {
            for (i = 0; i < 28; i++) altin(w, p.x + Math.cos(i * Math.PI / 14) * 0.9, p.y + 0.1, p.z + Math.sin(i * Math.PI / 14) * 0.9);

            par(w, "enchantmenttable", p.x, p.y + 1.9, p.z, 16, 0.4, 0.3, 0.4, 0.6);
            w.playSound("minecraft:block.enchantment_table.use", p.x, p.y, p.z, 0.6, 1.4);
        }
        else if (tip === "tut")
        {
            var t = new Date().getTime() / 500;

            for (i = 0; i < 10; i++) altin(w, p.x + Math.cos(t + i * Math.PI / 5) * 0.8, p.y + 0.08, p.z + Math.sin(t + i * Math.PI / 5) * 0.8);

            par(w, "enchantmenttable", p.x, p.y + 1.6, p.z, 3, 0.3, 0.2, 0.3, 0.4);
        }
        else if (tip === "kalk")
        {
            par(w, "happyVillager", p.x, p.y + 1, p.z, 10, 0.4, 0.5, 0.4, 0.0);

            for (i = 0; i < 20; i++) altin(w, p.x + Math.cos(i * Math.PI / 10) * 0.6, p.y + 0.1 + i * 0.09, p.z + Math.sin(i * Math.PI / 10) * 0.6);

            w.playSound("minecraft:entity.experience_orb.pickup", p.x, p.y, p.z, 0.5, 1.2);
        }
    }
    catch (e) {}
}

// ---------------------------------------------------
//  GOVDE EGME (morph pozu)
// ---------------------------------------------------

function morphNbt(m)
{
    try { return String(m.toNBT()); }
    catch (e) { return ""; }
}

// Oyuncunun mevcut morph'unu (veya yedegini) "egilme pozuna" gecirir.
// Eski morph state'e kaydedilir, boylece kalkarken aynen geri yuklenir.
function pozVer(hedef, states)
{
    if (!A.govde) return;

    try
    {
        var m = hedef.getMorph();
        var kayitli = Number(states.getNumber(K_MORPHVAR)) === 1;
        var tag;

        if (m !== null && m !== undefined)
        {
            var snbt = morphNbt(m);

            if (snbt.length === 0) return;

            // Orijinali sadece ilk seferde sakla (poz verilmis halini degil)
            if (!kayitli)
            {
                states.setString(K_MORPH, snbt);
                states.setNumber(K_MORPHVAR, 1);
            }

            tag = mappet.createCompound(snbt);
        }
        else
        {
            if (!YEDEK_MORPH_KULLAN) return;

            if (!kayitli)
            {
                states.setString(K_MORPH, "");
                states.setNumber(K_MORPHVAR, 1);
            }

            tag = mappet.createCompound(YEDEK_MORPH);
        }

        tag.setString("Pose", A.poz);
        hedef.setMorph(mappet.createMorph(tag));
    }
    catch (err) {}
}

// Govdeyi eski haline dondurur (kaydedilen morph'u geri yukler).
function pozKaldir(hedef, states)
{
    if (Number(states.getNumber(K_MORPHVAR)) !== 1) return;

    try
    {
        var eski = String(states.getString(K_MORPH));

        if (eski.length > 0) hedef.setMorph(mappet.createMorph(eski));
        else hedef.setMorph(null);
    }
    catch (err) {}

    states.setNumber(K_MORPHVAR, 0);
    states.setString(K_MORPH, "");
}

// Egik beklerken poz bozulduysa (morph degistiyse) yeniden uygular.
function pozKontrol(hedef, states)
{
    if (!A.govde || Number(states.getNumber(K_MORPHVAR)) !== 1) return;

    try
    {
        var m = hedef.getMorph();

        if (m === null || m === undefined || morphNbt(m).indexOf(A.poz) < 0) pozVer(hedef, states);
    }
    catch (err) {}
}

// Oyuncunun kafasini verilen pitch'e getirir (yatay yon ayni kalir).
// Hangisi calisirsa diye birkac yontem birlikte uygulanir.
function egdir(c, player, yaw, pitch)
{
    var st = player.getStates();
    var p = { x: Number(st.getNumber(K_PX)), y: Number(st.getNumber(K_PY)), z: Number(st.getNumber(K_PZ)) };
    var d = [];

    // Kayitli konum yoksa ya da kilit kapaliysa o anki konumu kullan
    if (!A.kilit || isNaN(p.x) || (p.x === 0 && p.y === 0 && p.z === 0)) p = player.getPosition();

    // 1) /tp ile ayni konuma, yeni pitch ile (istemciye de gider)
    try
    {
        var sonuc = c.executeCommand("tp " + player.getName() + " " + p.x.toFixed(3) + " " + p.y.toFixed(3) + " " + p.z.toFixed(3) + " " + yaw.toFixed(2) + " " + pitch.toFixed(2));

        d.push("tp:" + (sonuc >= 1 ? "ok" : "calismadi(" + sonuc + ")"));
    }
    catch (e1) { d.push("tp:HATA"); }

    // 1b) Konum kilidi: oyuncu yerinden kipirdayamasin
    if (A.kilit)
    {
        try
        {
            player.lockPosition(p.x, p.y, p.z);
            d.push("konum:ok");
        }
        catch (e0) { d.push("konum:HATA"); }

        try { player.setMotion(0, 0, 0); } catch (e00) {}
    }

    // 2) Mappet donus kilidi: oyuncu kafasini oynatamasin
    try
    {
        player.lockRotation(yaw, pitch, yaw);
        d.push("kilit:ok");
    }
    catch (e2) { d.push("kilit:HATA"); }

    // 3) Sunucu tarafi donus (yedek)
    try
    {
        player.setRotations(pitch, yaw, yaw);
        d.push("rot:ok");
    }
    catch (e3) { d.push("rot:HATA"); }

    DURUM = d.join(" ") + " | pitch " + pitch.toFixed(0);
}

// Yumusak gecis egrisi (basta ve sonda yavas, ortada hizli)
function yumusat(t)
{
    t = Math.max(0, Math.min(1, t));

    return t * t * (3 - 2 * t);
}

// ---------------------------------------------------
//  ESAS ISLEM: baktigin oyuncuyu egdir / kaldir
//  Dondurur: { hata: "...", ad: "...", egik: true/false }
// ---------------------------------------------------
function bakilaniDegistir(c, player)
{
    var sonuc = player.rayTrace(A.menzil);

    if (!sonuc.isEntity()) return { hata: "Bir oyuncuya bakmal\u0131s\u0131n! (en fazla " + A.menzil + " blok)" };

    var hedef = sonuc.getEntity();

    if (hedef === null || hedef === undefined || !hedef.isPlayer()) return { hata: "Bakt\u0131\u011f\u0131n \u015fey bir oyuncu de\u011fil!" };

    return hedefDegistir(c, player, hedef);
}

function hedefDegistir(c, sahip, hedef)
{
    var states = hedef.getStates();
    var simdiMs = simdi();

    if (simdiMs - Number(states.getNumber(K_SON)) < BEKLEME_MS) return { hata: "", sessiz: true };

    states.setNumber(K_SON, simdiMs);
    states.add(K_LOOP, 1);

    var liste = kayitOku(c);
    var ad = String(hedef.getName());
    var e = liste[lc(ad)] || { n: ad, by: String(sahip.getName()), t00: simdiMs, t0: simdiMs, faz: "egil", adim: 0, bp: 0, pk: simdiMs, ef: 0 };
    var egikti = Number(states.getNumber(K_AKTIF)) === 1;

    if (egikti)
    {
        // Zaten egikti -> KALK (govde de eski haline doner)
        e.faz = "kalk";
        e.adim = 0;
        e.bp = Number(states.getNumber(K_PITCH));

        pozKaldir(hedef, states);
    }
    else
    {
        // Egik degildi -> EGIL (bakis yonunu ve eski pitch'i hatirla)
        states.setNumber(K_AKTIF, 1);
        states.setNumber(K_YAW, Number(hedef.getYaw()));
        states.setNumber(K_PX, Number(hedef.getPosition().x));
        states.setNumber(K_PY, Number(hedef.getPosition().y));
        states.setNumber(K_PZ, Number(hedef.getPosition().z));
        states.setNumber(K_PITCH0, Number(hedef.getPitch()));
        states.setNumber(K_PITCH, Number(hedef.getPitch()));

        e.faz = "egil";
        e.adim = 0;
        e.bp = Number(hedef.getPitch());
        e.by = String(sahip.getName());
        e.t00 = simdiMs;
        e.t0 = simdiMs;

        efekt(hedef, "basla");

        if (A.bildir)
        {
            try { hedef.sendTitleDurations(5, 40, 15); hedef.sendTitle(SS + "6" + SS + "l\u0130TAAT"); } catch (err) {}
        }

        // Kafa inerken govde de egilsin
        pozVer(hedef, states);
    }

    liste[lc(ad)] = e;
    kayitYaz(c, liste);
    loopBaslat(c);

    return { hata: "", ad: ad, egik: !egikti };
}

// Kayitli birini kaldir (panel)
function kisiKaldir(c, lad)
{
    var liste = kayitOku(c);
    var e = liste[lad];

    if (!e) return false;

    var h = null;

    try { h = c.getServer().getPlayer(e.n); } catch (err) { h = null; }

    if (h === null || h === undefined) { delete liste[lad]; kayitYaz(c, liste); return true; }

    var states = h.getStates();

    if (e.faz === "kalk") return true;

    e.faz = "kalk";
    e.adim = 0;
    e.bp = Number(states.getNumber(K_PITCH));
    pozKaldir(h, states);
    liste[lad] = e;
    kayitYaz(c, liste);
    loopBaslat(c);

    return true;
}

function hepsiniKaldir(c)
{
    var liste = kayitOku(c);
    var n = 0;

    for (var k in liste)
    {
        if (liste.hasOwnProperty(k) && kisiKaldir(c, k)) n++;
    }

    return n;
}

// ---------------------------------------------------
//  ANA GIRIS
// ---------------------------------------------------
function main(c)
{
    A = ayarOku(c);

    var player = c.getSubject();

    if (!yetkiliMi(player))
    {
        player.send(SS + "c[HATA] Bu scripti sadece OyuncuAdi kullanabilir!");

        return;
    }

    // SHIFT ile paneli ac
    if (SHIFT_PANEL && sneaking(player))
    {
        panelAc(c, player, { tab: "panel" });

        return;
    }

    var r = bakilaniDegistir(c, player);

    if (r.hata && r.hata.length > 0) player.send(SS + "c" + r.hata);
}

// Sadece paneli acar (esyaya ayri baglamak istersen)
function panel(c)
{
    A = ayarOku(c);

    var player = c.getSubject();

    if (!yetkiliMi(player))
    {
        player.send(SS + "c[HATA] Bu scripti sadece OyuncuAdi kullanabilir!");

        return;
    }

    panelAc(c, player, { tab: "panel" });
}

// ---------------------------------------------------
//  MERKEZI DONGU: tum egik oyuncular tek yerden yonetilir
// ---------------------------------------------------
function loopBaslat(c)
{
    var st = srv(c);

    if (simdi() - sn(st, "itaat.hb", 0) < 3000) return;

    st.setNumber("itaat.hb", simdi());

    try { c.scheduleScript("animTick", 1); } catch (e) {}
}

function animTick(c)
{
    var sonraki = 1;

    try { sonraki = dongu(c); }
    catch (err)
    {
        try { c.getSubject().send(SS + "c[Itaat hatas\u0131] " + SS + "f" + String(err && err.message ? err.message : err)); } catch (e2) {}

        sonraki = 6;
    }

    if (sonraki > 0)
    {
        try { c.scheduleScript("animTick", sonraki); } catch (e3) {}
    }
}

function dongu(c)
{
    A = ayarOku(c);

    var liste = kayitOku(c);
    var st = srv(c);
    var hizli = false;
    var now = simdi();
    var anahtarlar = Object.keys(liste);
    var i;

    if (anahtarlar.length === 0)
    {
        st.setNumber("itaat.hb", 0);

        return 0;
    }

    st.setNumber("itaat.hb", now);

    for (i = 0; i < anahtarlar.length; i++)
    {
        var k = anahtarlar[i];
        var e = liste[k];
        var hedef = null;

        try { hedef = c.getServer().getPlayer(String(e.n)); } catch (err) { hedef = null; }

        // cevrimdisi: kaydi birak (giriste itaatGiris temizler)
        if (hedef === null || hedef === undefined) { delete liste[k]; continue; }

        if (hedefAdimi(c, hedef, e, now)) { if (e.faz !== "tut") hizli = true; }
        else delete liste[k];
    }

    kayitYaz(c, liste);

    return sayiAnahtar(liste) > 0 ? (hizli ? 1 : TUTMA_ARALIK) : 0;
}

// Bir oyuncunun bir animasyon adimi. false = bitti (kaydi sil)
function hedefAdimi(c, player, e, now)
{
    var states = player.getStates();
    var yaw = Number(states.getNumber(K_YAW));
    var p0 = Number(states.getNumber(K_PITCH0));
    var pitch = A.pitch;

    if (e.faz === "egil")
    {
        pitch = e.bp + (A.pitch - e.bp) * yumusat((e.adim + 1) / A.egilme);

        if (e.adim + 1 >= A.egilme)
        {
            e.faz = "tut";
            e.adim = 0;
            e.t0 = now;
            e.pk = now;
            pitch = A.pitch;
        }
        else e.adim++;
    }
    else if (e.faz === "tut")
    {
        // Script tekrar calistirilana kadar kafa egik sabit kalir
        pitch = A.pitch;

        // Govde pozu zaman zaman kontrol edilir (morph degistiyse yeniden uygulanir)
        if (now - e.pk >= POZ_KONTROL_TICK * 50)
        {
            pozKontrol(player, states);
            e.pk = now;
        }

        if (A.efekt && now - e.ef >= 900) { efekt(player, "tut"); e.ef = now; }

        // otomatik kalkma
        if (A.oto > 0 && now - e.t0 >= A.oto * 1000)
        {
            e.faz = "kalk";
            e.adim = 0;
            e.bp = A.pitch;
            pozKaldir(player, states);
        }
    }
    else
    {
        // "kalk": eski yuksekliye yumusakca don
        pitch = e.bp + (p0 - e.bp) * yumusat((e.adim + 1) / A.kalkma);

        if (e.adim + 1 >= A.kalkma)
        {
            states.setNumber(K_AKTIF, 0);
            pozKaldir(player, states);
            egdir(c, player, yaw, p0);

            try { player.unlockRotation(); } catch (err) {}
            try { player.unlockPosition(); } catch (err) {}

            efekt(player, "kalk");

            return false;
        }

        e.adim++;
    }

    egdir(c, player, yaw, pitch);
    states.setNumber(K_PITCH, pitch);
    e.pit = pitch;

    if (HATA_AYIKLA && !e.dbg)
    {
        try { c.getSubject().send(SS + "7[test] " + DURUM); } catch (err) {}

        e.dbg = 1;
    }

    return true;
}

// ---------------------------------------------------
//  GIRIS / ACIL DURUM
// ---------------------------------------------------
function temizOyuncu(c, p)
{
    var states = p.getStates();

    try { p.unlockRotation(); } catch (e1) {}
    try { p.unlockPosition(); } catch (e2) {}

    A = ayarOku(c);
    pozKaldir(p, states);
    states.setNumber(K_AKTIF, 0);
}

// Oyuncu girisi tetikleyicisi: egik kalmis olani duzeltir
function itaatGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (Number(p.getStates().getNumber(K_AKTIF)) === 1)
        {
            temizOyuncu(c, p);

            var liste = kayitOku(c);

            delete liste[lc(p.getName())];
            kayitYaz(c, liste);
        }

        if (sayiAnahtar(kayitOku(c)) > 0) loopBaslat(c);
    }
    catch (err) {}
}

// Yonetici acil durum: herkesi hemen kaldirir
function itaatAcil(c)
{
    try
    {
        var ps = c.getServer().getAllPlayers();
        var n = 0;

        for (var i = 0; i < ps.size(); i++)
        {
            var p = ps.get(i);

            if (Number(p.getStates().getNumber(K_AKTIF)) === 1) { temizOyuncu(c, p); n++; }
        }

        kayitYaz(c, {});
        srv(c).setNumber("itaat.hb", 0);
        c.getSubject().send(SS + "a[Itaat] " + n + " oyuncu an\u0131nda serbest b\u0131rak\u0131ld\u0131.");
    }
    catch (err) {}
}

// ---------------------------------------------------
//  ARAYUZ (PANEL)
// ---------------------------------------------------
var W = 480, H = 336;

var TH = {
    bg: 0x07050d, panel: 0x0f0a1a, card: 0x181028, card2: 0x261a3c, border: 0x5a4220,
    gold: 0xf0c050, light: 0xfff0b0, deep: 0x8a6418, violet: 0x8a4cff, crimson: 0xc0204a, green: 0x69f0ae, orange: 0xffa94d,
    text: 0xf8f0e0, dim: 0xbcab88, faint: 0x6e6048
};

var BTN = {
    primary: { top: 0xffdc6a, bot: 0xb8860b, fg: 0x1a1200 },
    danger: { top: 0xe0405a, bot: 0x8a1230, fg: 0xffffff },
    success: { top: 0x69f0ae, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x4a3a6e, bot: 0x30244e, fg: 0xf8f0e0 },
    ghost: { top: 0x261a3c, bot: 0x181028, fg: 0xd0c0a0 },
    disabled: { top: 0x1c1428, bot: 0x140e1c, fg: 0x6e6048 }
};

function C(a, rgb) { return (a << 24) | rgb; }
function tw(s) { return Math.round(String(s).length * 5.5); }

function mixc(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

function Pen(g) { this.g = g; }

Pen.prototype.rect = function (x, y, w, h, rgb, a) { this.g.rect(x, y, w, h, C(a === undefined ? 0xff : a, rgb)); };

Pen.prototype.grad = function (x, y, w, h, top, bot, a)
{
    var al = a === undefined ? 0xff : a;

    this.g.gradient(x, y, w, h, C(al, top), C(al, bot));
};

Pen.prototype.text = function (s, x, y, rgb, ax) { this.g.text(String(s), x, y, rgb === undefined ? TH.text : rgb, ax === undefined ? 0 : ax, 0); };

Pen.prototype.card = function (x, y, w, h, accent)
{
    this.rect(x - 1, y - 1, w + 2, h + 2, TH.border);
    this.grad(x, y, w, h, TH.card2, TH.card);

    if (accent !== undefined) this.rect(x, y, 3, h, accent);
};

Pen.prototype.pill = function (x, y, label, rgb, ax)
{
    var w = tw(label) + 12;
    var px = ax === 1 ? x - w : x;

    this.rect(px, y, w, 12, rgb, 0x44);
    this.rect(px, y, w, 1, rgb, 0xaa);
    this.text(label, px + w / 2, y + 2, rgb, 0.5);

    return w;
};

Pen.prototype.face = function (label, x, y, w, h, style, disabled)
{
    var st = disabled ? BTN.disabled : BTN[style || "secondary"];

    this.rect(x, y + h, w, 1, 0x000000, 0x90);
    this.grad(x, y, w, h, st.top, st.bot);
    this.rect(x, y, w, 1, 0xffffff, 0x50);
    this.text(label, x + w / 2, y + Math.floor((h - 8) / 2), st.fg, 0.5);
};

Pen.prototype.circle = function (cx, cy, r, rgb, a)
{
    for (var dy = -r; dy <= r; dy++)
    {
        var w = Math.floor(Math.sqrt(r * r - dy * dy));

        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
    }
};

// OyuncuAdi: ayakta, tacli, altin isikli
Pen.prototype.ayakta = function (hx, gy)
{
    var i;

    // altin isinlar
    for (i = 0; i < 14; i++)
    {
        var an = -Math.PI / 2 + (i - 6.5) * 0.22;

        for (var r = 22; r < 50; r += 3) this.rect(Math.round(hx + Math.cos(an) * r), Math.round(gy - 72 + Math.sin(an) * r), 2, 2, TH.gold, 0x50 - Math.round(r));
    }

    this.circle(hx, gy - 66, 24, TH.gold, 0x14);

    // bacaklar + govde
    this.rect(hx - 9, gy - 30, 8, 30, 0x2a1a0a);
    this.rect(hx + 1, gy - 30, 8, 30, 0x2a1a0a);
    this.rect(hx - 10, gy - 4, 10, 4, 0x120a04);
    this.rect(hx, gy - 4, 10, 4, 0x120a04);
    this.grad(hx - 10, gy - 58, 20, 30, 0x5a1a8a, 0x2a0a4a);
    this.rect(hx - 10, gy - 58, 20, 3, TH.gold);
    this.rect(hx - 2, gy - 58, 4, 30, TH.gold, 0xa0);

    // kollar
    this.rect(hx - 15, gy - 56, 5, 24, 0x4a1a7a);
    this.rect(hx + 10, gy - 56, 5, 24, 0x4a1a7a);
    this.rect(hx - 15, gy - 34, 5, 4, 0xe0b090);
    this.rect(hx + 10, gy - 34, 5, 4, 0xe0b090);

    // kafa + tac
    this.circle(hx, gy - 66, 8, 0xe0b090);
    this.rect(hx - 8, gy - 74, 16, 5, 0x2a1a0a);
    this.rect(hx - 3, gy - 67, 2, 2, 0x1a1008);
    this.rect(hx + 2, gy - 67, 2, 2, 0x1a1008);

    // tac
    this.rect(hx - 8, gy - 80, 16, 5, TH.gold);
    this.rect(hx - 8, gy - 86, 3, 6, TH.gold);
    this.rect(hx - 1, gy - 88, 3, 8, TH.gold);
    this.rect(hx + 5, gy - 86, 3, 6, TH.gold);
    this.rect(hx - 1, gy - 78, 3, 2, TH.crimson);
};

// Egilen: govde bel noktasindan egilir (derece ayarla degisir)
Pen.prototype.egilen = function (hx, gy, aci, aktif)
{
    var th = clamp(aci, 0, 90) * Math.PI / 180 * 0.95;
    var sx = -Math.sin(th), sy = -Math.cos(th);
    var hipY = gy - 30;
    var i;

    // yerdeki altin halka
    if (aktif)
    {
        for (i = 0; i < 36; i++)
        {
            var a = i * Math.PI / 18;

            this.rect(Math.round(hx + Math.cos(a) * 26), Math.round(gy + 1 + Math.sin(a) * 4), 2, 1, TH.gold, 0xc0);
        }

        this.circle(hx, gy, 22, TH.gold, 0x14);
    }

    // bacaklar
    this.rect(hx - 8, hipY, 7, 30, 0x1a2244);
    this.rect(hx + 1, hipY, 7, 30, 0x1a2244);
    this.rect(hx - 9, gy - 4, 9, 4, 0x0a0e22);
    this.rect(hx, gy - 4, 9, 4, 0x0a0e22);

    // govde (yuvarlak firca ile bukulur)
    for (i = 0; i <= 28; i += 2) this.circle(Math.round(hx + sx * i), Math.round(hipY + sy * i), 8, mixc(0x2a3a6a, 0x1a2650, i / 28));

    // kollar sarkar
    var shx = Math.round(hx + sx * 24), shy = Math.round(hipY + sy * 24);

    for (i = 0; i < 24; i += 2) this.circle(shx + 1, shy + i, 3, 0x2a3a6a);

    this.circle(shx + 1, shy + 25, 3, 0xe0b090);

    // kafa (biraz daha fazla egilir)
    var th2 = th * 1.12;
    var hx2 = Math.round(hx - Math.sin(th2) * 38), hy2 = Math.round(hipY - Math.cos(th2) * 38);

    this.circle(hx2, hy2, 8, 0xe0b090);
    this.circle(hx2 - 2, hy2 - 3, 8, 0x2a1a0a, 0xff);
    this.circle(hx2, hy2 + 1, 7, 0xe0b090);
    this.rect(hx2 - 4, hy2 + 1, 2, 2, 0x1a1008);
};

function Shell(c, p, nav)
{
    this.c = c;
    this.p = p;
    this.nav = nav;
    this.ui = mappet.createUI(c, "handler").background();
    this.ui.paused(false);
    this.bg = new Pen(this.ui.graphics().id("bg").rxy(0.5, 0.5).wh(W, H).anchor(0.5));
    this.g = this.ui.graphics().id("ct").rxy(0.5, 0.5).wh(W, H).anchor(0.5);
}

Shell.prototype = Object.create(Pen.prototype);
Shell.prototype.constructor = Shell;

Shell.prototype.click = function (id, x, y, w, h, tip)
{
    var k = this.ui.click().id(id);

    k.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);

    if (tip) k.tooltip(tip);
};

Shell.prototype.button = function (id, label, x, y, w, h, style, tip, disabled)
{
    this.face(label, x, y, w, h, style, disabled);

    if (!disabled && id) this.click(id, x, y, w, h, tip);
};

Shell.prototype.chips = function (prefix, opts, x, y, w, gap, cur)
{
    var n = opts.length;
    var cw = Math.floor((w - gap * (n - 1)) / n);

    for (var i = 0; i < n; i++)
    {
        var cx = x + i * (cw + gap);
        var on = (String(cur) === String(opts[i].v));

        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.gold : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x8a6418 : TH.card2, on ? 0x5a410c : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};

Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x2f7a58 : TH.card2, on ? 0x1f5a40 : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};

var TABLAR = [{ id: "panel", label: "Panel" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];

function getNav(p)
{
    var raw = mappet.get("itaat.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "panel" };

    return nav;
}

function saveNav(p, nav) { mappet.set("itaat.nav." + lc(p.getName()), JSON.stringify(nav)); }

function toast(nav, t, c) { nav.toast = { t: t, c: c === undefined ? TH.green : c, ts: simdi() }; }

function mmss(ms)
{
    var s = Math.max(0, Math.floor(ms / 1000));

    return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2);
}

function panelAc(c, p, nav)
{
    var ayar = A;
    var liste = kayitOku(c);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var adet = sayiAnahtar(liste);
    var i;

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x3a2306, 0x0d0708);
    g.grad(0, 36, W / 2, 2, TH.deep, TH.gold);
    g.grad(W / 2, 36, W / 2, 2, TH.gold, TH.light);

    // tac logosu
    g.rect(10, 18, 24, 6, TH.gold);
    g.rect(10, 11, 4, 8, TH.gold);
    g.rect(20, 8, 4, 12, TH.gold);
    g.rect(30, 11, 4, 8, TH.gold);
    g.rect(21, 20, 2, 2, TH.crimson);

    g.text("\u0130TAAT", 44, 9, TH.gold, 0);
    g.text("OyuncuAdi'ya \u00d6zel Sayg\u0131 G\u00fcc\u00fc", 44, 22, TH.dim, 0);
    g.pill(W - 14, 13, adet > 0 ? adet + " K\u0130\u015e\u0130 E\u011e\u0130K" : "HAZIR", adet > 0 ? TH.gold : TH.green, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0a060f);
        g.rect(x, 40, w, 1, on ? TH.gold : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.gold);

        g.text(t.label, x + w / 2, 45, on ? TH.gold : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x08050c);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v2.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat  \u2022  SHIFT + kullan = bu panel", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranPanel(S, c, p, ayar, liste, now);

    p.openUI(S.ui);
}

function ekranPanel(S, c, p, ayar, liste, now)
{
    var i;
    var anahtar = Object.keys(liste);

    // ---- sol: sahne
    S.card(10, 64, 236, 256, TH.gold);

    for (i = 0; i < 26; i++) S.rect(16 + ((i * 53 + 9) % 224), 68 + ((i * 29 + 5) % 150), 1, 1, 0xffffff, 0x20 + (i % 4) * 0x10);

    S.text(SS + "lSAYGI SAHNES\u0130", 128, 70, TH.gold, 0.5);

    var gy = 214;

    S.rect(18, gy, 220, 2, TH.deep);
    S.rect(18, gy + 2, 220, 8, 0x140c20);
    S.ayakta(76, gy);
    S.egilen(180, gy, ayar.pitch, anahtar.length > 0);
    S.text(ayar.pitch + "\u00b0", 180, gy - 100, TH.gold, 0.5);
    S.text("e\u011filme", 180, gy - 90, TH.faint, 0.5);

    // ---- bakilan hedef
    var hd = null;

    try
    {
        var r = p.rayTrace(ayar.menzil);

        if (r.isEntity() && r.getEntity() !== null && r.getEntity() !== undefined && r.getEntity().isPlayer()) hd = r.getEntity();
    }
    catch (err) { hd = null; }

    S.rect(18, 232, 220, 26, TH.card);
    S.rect(18, 232, 3, 26, hd ? TH.gold : TH.border);

    if (hd)
    {
        var egikMi = liste[lc(hd.getName())] !== undefined;

        S.text(SS + "l" + trunc(String(hd.getName()), 16), 28, 237, TH.text, 0);
        S.text(egikMi ? "E\u011e\u0130K \u2014 kald\u0131r\u0131lacak" : "Ayakta \u2014 e\u011fdirilecek", 28, 248, egikMi ? TH.gold : TH.dim, 0);
    }
    else
    {
        S.text("Bir oyuncuya bakarak paneli a\u00e7", 128, 241, TH.faint, 0.5);
    }

    S.button("do:bak", hd ? (liste[lc(hd.getName())] !== undefined ? "\u21c8 BAKTI\u011eINI KALDIR" : "\u21ca BAKTI\u011eINI E\u011eD\u0130R") : "\u21ca BAKTI\u011eINI E\u011eD\u0130R", 18, 264, 220, 24, "primary", "Men\u00fc a\u00e7\u0131lmadan \u00f6nce bakt\u0131\u011f\u0131n oyuncuyu e\u011fdir / kald\u0131r", !hd);
    S.button("do:hepsi", "Hepsini Kald\u0131r", 18, 292, 220, 20, "secondary", "T\u00fcm e\u011fik oyuncular\u0131 serbest b\u0131rak", anahtar.length === 0);

    // ---- sag: egik listesi
    S.card(256, 64, 214, 256, TH.violet);
    S.text(SS + "lE\u011e\u0130K OYUNCULAR (" + anahtar.length + ")", 268, 70, TH.text);

    if (anahtar.length === 0)
    {
        S.text("\u2726", 363, 160, TH.faint, 0.5);
        S.text("\u015eu an kimse e\u011fik de\u011fil.", 363, 176, TH.faint, 0.5);
    }

    for (i = 0; i < Math.min(8, anahtar.length); i++)
    {
        var e = liste[anahtar[i]];
        var y = 86 + i * 28;
        var fazAd = e.faz === "egil" ? "E\u011e\u0130L\u0130YOR" : (e.faz === "kalk" ? "KALKIYOR" : "E\u011e\u0130K");
        var fr = e.faz === "tut" ? TH.gold : (e.faz === "egil" ? TH.orange : TH.green);

        S.rect(264, y, 198, 25, TH.card);
        S.rect(264, y, 3, 25, fr);
        S.text(trunc(e.n, 12), 272, y + 4, TH.text, 0);
        S.text(mmss(now - e.t00), 272, y + 15, TH.faint, 0);
        S.pill(334, y + 6, fazAd, fr);
        S.button("kal:" + lc(e.n), "\u2716", 440, y + 4, 20, 17, "ghost", e.n + " kald\u0131r", e.faz === "kalk");
    }

    if (anahtar.length > 8) S.text("+" + (anahtar.length - 8) + " ki\u015fi daha", 363, 312, TH.faint, 0.5);
}

function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 256, TH.gold);

    S.text(SS + "lE\u011filme derinli\u011fi  " + SS + "7(kafa a\u00e7\u0131s\u0131)", 24, 72, TH.text);
    S.chips("set:pitch", [60, 70, 80, 90].map(function (v) { return { v: v, label: v + "\u00b0" }; }), 24, 86, 432, 4, ayar.pitch);

    S.text(SS + "lE\u011filme h\u0131z\u0131", 24, 112, TH.text);
    S.chips("set:hiz", [{ v: 8, label: "H\u0131zl\u0131" }, { v: 14, label: "Normal" }, { v: 28, label: "Yava\u015f" }, { v: 44, label: "\u00c7ok yava\u015f" }], 24, 126, 432, 4, ayar.egilme);

    S.text(SS + "lG\u00f6vde pozu  " + SS + "7(Blockbuster pose ad\u0131)", 24, 152, TH.text);
    S.chips("set:poz", [{ v: 0, label: "sneaking" }, { v: 1, label: "kneeling" }, { v: 2, label: "crouching" }], 24, 166, 432, 4, ayar.pozIdx);

    S.text(SS + "lOtomatik kalkma", 24, 192, TH.text);
    S.chips("set:oto", [{ v: 0, label: "Ben kald\u0131r\u0131nca" }, { v: 30, label: "30 sn" }, { v: 60, label: "1 dk" }, { v: 300, label: "5 dk" }], 24, 206, 432, 4, ayar.oto);

    S.toggle("tg:govde", "G\u00f6vde de e\u011filsin", 24, 236, 210, ayar.govde, "Kafayla birlikte g\u00f6vde pozu uygulan\u0131r");
    S.toggle("tg:kilit", "Yerinden k\u0131p\u0131rdayamas\u0131n", 246, 236, 210, ayar.kilit, "Y\u00fcr\u00fcme ve z\u0131plama kilidi");
    S.toggle("tg:efekt", "Alt\u0131n halka efekti", 24, 262, 210, ayar.efekt, "G\u00f6rsel par\u00e7ac\u0131k ve sesler");
    S.toggle("tg:bildir", "Hedefe ba\u015fl\u0131k g\u00f6ster", 246, 262, 210, ayar.bildir, "Varsay\u0131lan: kapal\u0131 (hi\u00e7bir yaz\u0131 yok)");
    S.text("Menzil: " + ayar.menzil + " blok", 24, 292, TH.faint, 0);
    S.chips("set:menzil", [{ v: 15, label: "15" }, { v: 30, label: "30" }, { v: 50, label: "50" }], 346, 288, 110, 3, ayar.menzil);
}

function ekranRehber(S)
{
    S.card(10, 64, 460, 256, TH.gold);

    var satir = [
        [TH.gold, "KULLANIM", "Bir oyuncuya bak ve scripti \u00e7al\u0131\u015ft\u0131r: kafas\u0131 e\u011filir, g\u00f6vde pozu uygulan\u0131r."],
        [TH.gold, "KALDIRMA", "Ayn\u0131 oyuncuya bak\u0131p tekrar \u00e7al\u0131\u015ft\u0131r: kafa kalkar, g\u00f6vde eski haline d\u00f6ner."],
        [TH.violet, "PANEL", "SHIFT basarak \u00e7al\u0131\u015ft\u0131r (ya da \u201cpanel\u201d): e\u011fik oyuncular, s\u00fcreler, tek t\u0131kla kald\u0131rma."],
        [TH.green, "G\u00dcVENL\u0130K", "Oyuncu \u00e7\u0131k\u0131p girse bile e\u011fik kalmaz (itaatGiris). Acil durumda itaatAcil herkesi kald\u0131r\u0131r."]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(SS + "l" + satir[i][1], 24, 74 + i * 32, satir[i][0], 0);
        S.text(satir[i][2], 24, 87 + i * 32, TH.dim, 0);
    }

    S.rect(24, 206, 432, 1, TH.border);
    S.text(SS + "lBa\u011flant\u0131lar", 24, 214, TH.text);
    S.text("main \u2192 e\u015fya sa\u011f t\u0131k (SHIFT = panel)     panel \u2192 sadece panel", 24, 228, TH.gold, 0);
    S.text("itaatGiris \u2192 oyuncu giri\u015fi tetikleyicisi     itaatAcil \u2192 y\u00f6netici", 24, 242, TH.gold, 0);
    S.text("Bu script sadece \u201cOyuncuAdi\u201d ad\u0131ndaki oyuncu taraf\u0131ndan kullan\u0131labilir.", 24, 262, TH.faint, 0);
    S.text("Poz ad\u0131 modelinde farkl\u0131ysa Ayarlar'dan se\u00e7 ya da POZLAR listesine ekle.", 24, 276, TH.faint, 0);
}

function handler(c)
{
    try
    {
        A = ayarOku(c);

        var p = c.getSubject();

        if (!p) return;

        if (!yetkiliMi(p)) return;

        var ctx = p.getUIContext();

        if (!ctx || ctx.isClosed()) return;

        var id = String(ctx.getLast());

        if (id === "" || id === "null" || id === "undefined") return;

        var st = srv(c);
        var nav = getNav(p);
        var parts = id.split(":");

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "set") st.setNumber("itaat.s." + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "itaat.s." + parts[1];
            var def = parts[1] === "govde" ? (GOVDE_EGIL ? 1 : 0) : (parts[1] === "kilit" ? (HAREKET_KILIDI ? 1 : 0) : (parts[1] === "efekt" ? (EFEKTLER ? 1 : 0) : (HEDEFE_BILDIR ? 1 : 0)));

            st.setNumber(key, sn(st, key, def) === 1 ? 0 : 1);
        }
        else if (parts[0] === "do")
        {
            if (parts[1] === "bak")
            {
                var r = bakilaniDegistir(c, p);

                if (r.hata && r.hata.length > 0) toast(nav, r.hata, TH.red);
                else if (r.sessiz) toast(nav, "\u00c7ok h\u0131zl\u0131 bast\u0131n.", TH.orange);
                else toast(nav, r.ad + (r.egik ? " e\u011fdirildi." : " kald\u0131r\u0131l\u0131yor."));
            }
            else if (parts[1] === "hepsi")
            {
                var n = hepsiniKaldir(c);

                toast(nav, n + " ki\u015fi kald\u0131r\u0131l\u0131yor.");
            }
        }
        else if (parts[0] === "kal")
        {
            kisiKaldir(c, parts[1]);
            toast(nav, "Kald\u0131r\u0131l\u0131yor.");
        }

        saveNav(p, nav);
        A = ayarOku(c);
        panelAc(c, p, nav);
    }
    catch (err)
    {
        try { c.getSubject().send(SS + "c[Itaat panel hatas\u0131] " + SS + "f" + String(err && err.message ? err.message : err)); } catch (e2) {}
    }
}