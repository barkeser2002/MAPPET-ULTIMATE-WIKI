// =====================================================
//  ARKAYA GEÇME - Mappet Script (v3, tetikleyicisiz)
//
//  Bir oyuncu sana VURABİLECEK konuma gelip sana nişan aldığı AN
//  (daha tıklayıp vurmadan ÖNCE) onun tam arkasına ışınlanırsın.
//
//  YENİ (v3) - MERMİDEN KAÇMA: Sana doğru gelen ok ya da atılan herhangi bir
//  şey (ok, kar topu, yumurta, ender incisi, iksir, ateş topu, büyü mermisi...)
//  seni vuracak gibiyse, vurmadan ÖNCE otomatik olarak YANA kaçarsın.
//  Mermi her tick yörüngesinden hesaplanır: sana yaklaşıp isabet edecekse
//  mermiye dik yönde MERMI_MESAFE blok yana ışınlanırsın (duvarın içine
//  ya da boşluğa kaçmaz, boş taraf yoksa kaçmaz).
//
//  YENİ (v4) - SEN VURURSUN, O VURAMAZ: Birinin arkasına geçince KORUMA_SURE_TICK
//  boyunca hasar almazsın (Direnç V = %100 hasar engeli). Bu sürede O sana vuramaz
//  ama SEN ona vurmaya devam edersin; süre bitince koruma kalkar.
//
//  Kurulum: Scripti çalıştır (fonksiyon "main") -> özellik açılır.
//  Tekrar çalıştırırsan kapanır. Başka bir şey bağlamana gerek yok.
//
//  NASIL ALGILIYOR: Mappet'te "vuruş gerçekleşmeden önce" çalışan bir olay
//  doğrulanamadığı için, her tick sana yakın oyuncuların bakış yönüne
//  bakılır. Biri ERISIM mesafesi içinde seni nişan alırsa (yani vurabilecek
//  hâle gelirse) arkasına geçilir. Bu, vuruştan öncedir ama kişi sadece sana
//  bakıyorsa da tetiklenir; art arda ışınlanmayı BEKLEME_MS engeller.
// =====================================================

var ERISIM = 4.0;          // Bu mesafe içinde seni nişan alan oyuncunun arkasına geçilir (survival vuruş menzili ~3, creative ~5)
var MESAFE = 1.5;          // Saldırganın kaç blok arkasına geçilsin
var BEKLEME_MS = 1000;     // Art arda ışınlanma arasındaki en kısa süre (ms)
var DEBUG = false;         // true: ne olduğunu sohbete yazar (sorun giderme)

// --- KORUMA: arkasına geçince sen vurursun, o vuramaz ---
var KORUMA_ARKAYA = true;     // true: birinin arkasına geçince kısa süre hasar almazsın (sen vurmaya devam edersin)
var KORUMA_MERMI = false;     // true: mermiden yana kaçınca da aynı koruma verilir
var KORUMA_SURE_TICK = 60;    // koruma kaç tick sürsün (20 tick = 1 sn; 60 = 3 sn)
var KORUMA_SEVIYE = 4;        // Direnç seviyesi (amplifier): 4 = Direnç V = %100 hasar engeli. Daha düşük = kısmi koruma

// --- MERMİDEN KAÇMA ---
var MERMI_KAC = true;         // true: sana doğru gelen ok / atılan şeyden otomatik yana kaçar
var MERMI_MESAFE = 2.0;       // yana kaç blok kaçsın
var MERMI_ISABET = 1.2;       // mermi seni bu kadar yaklaşarak geçecekse "isabet edecek" sayılır (blok)
var MERMI_UFUK_TICK = 8;      // mermi en fazla kaç tick içinde sana ulaşacaksa kaçılsın
var MERMI_TARAMA = 24;        // mermiler bu yarıçapta (blok) taranır; ok saniyede ~60 blok gider, geniş tut
var MERMI_MIN_HIZ = 0.4;      // bundan yavaş giden şeyler mermi sayılmaz (blok/tick)
var MERMI_BEKLEME_MS = 250;   // art arda kaçmalar arasındaki en kısa süre (ms)
var MERMI_EFEKT = true;       // true: kaçarken eski ve yeni yerinde küçük duman efekti
// Mermi sayılmayacak varlıkların kimliğinde geçen kelimeler (araçlar, düşen blok, eşya vb.)
var MERMI_YOK_SAY = ["minecart", "boat", "falling_block", "xp_orb", "item", "painting", "frame", "armor_stand", "crystal", "lightning", "area_effect", "fishing", "leash", "tnt"];

var K_AKTIF = "arka_aktif";
var K_LOOP = "arka_loop";
var K_NABIZ = "arka_nabiz";   // döngünün son çalışma zamanı (oyuncu çıkarsa takılı kalmasın diye)
var K_SON = "arka_son";       // son ışınlanma zamanı
var K_MERMI_SON = "arka_mermi_son";   // son mermi kaçışı zamanı
var K_MERMI_YON = "arka_mermi_yon";   // ortadan gelen mermilerde sağ/sol dönüşümlü

function hataYaz(yer, err)
{
    mappet.getLogger().error("arkaya_gecme " + yer + ": " + err);
}

// ---------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer())
    {
        return;
    }

    var st = p.getStates();
    var canli = st.getNumber(K_AKTIF) === 1 && (Date.now() - st.getNumber(K_NABIZ)) < 3000;

    if (canli)
    {
        st.setNumber(K_AKTIF, 0);
        st.add(K_LOOP, 1);
        p.send("§eArkaya geçme kapatıldı.");

        return;
    }

    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);
    st.setNumber(K_NABIZ, Date.now());

    var kimlik = st.getNumber(K_LOOP);
    var ad = String(p.getName());

    c.scheduleScript(1, function (ctx)
    {
        tick(ctx, ad, kimlik);
    });

    p.send("§aArkaya geçme açık: biri sana nişan alıp vurabilecek hâle gelince arkasına ışınlanacaksın."
        + (MERMI_KAC ? " Sana gelen ok ve atılan şeylerden de otomatik yana kaçacaksın." : "")
        + " Kapatmak için scripti tekrar çalıştır.");
}

// ---------------------------------------------------
//  HER TICK KONTROL
// ---------------------------------------------------
function tick(c, ad, kimlik)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return; // oyuncu çıktı, döngü biter
    }

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_LOOP) !== kimlik)
    {
        return; // kapatıldı ya da yeni bir döngü başladı
    }

    st.setNumber(K_NABIZ, Date.now());

    try
    {
        kontrol(c, p, st);
    }
    catch (err)
    {
        hataYaz("tick", err);
    }

    c.scheduleScript(1, function (c2)
    {
        tick(c2, ad, kimlik);
    });
}

// Yakındaki oyunculardan biri beni nişan alıyor mu?
function kontrol(c, p, st)
{
    // Önce mermiden kaçmayı dene (en acil olan bu)
    if (MERMI_KAC)
    {
        try
        {
            if (mermidenKac(c, p, st))
            {
                return;
            }
        }
        catch (err)
        {
            hataYaz("mermi", err);
        }
    }

    var simdi = Date.now();

    if (simdi - st.getNumber(K_SON) < BEKLEME_MS)
    {
        return;
    }

    var liste = c.getServer().getAllPlayers();
    var pp = p.getPosition();
    var limit = (ERISIM + 1) * (ERISIM + 1);

    for (var i = 0; i < liste.size(); i++)
    {
        var o = liste.get(i);

        if (o.isSame(p) || o.getDimension() !== p.getDimension() || o.getGameMode() === 3)
        {
            continue;
        }

        var op = o.getPosition();
        var dx = op.x - pp.x;
        var dy = op.y - pp.y;
        var dz = op.z - pp.z;

        if (dx * dx + dy * dy + dz * dz > limit)
        {
            continue; // çok uzak, ray hesabına gerek yok
        }

        var ray = o.rayTrace(ERISIM);

        if (ray && ray.isEntity() && ray.getEntity().isSame(p))
        {
            if (DEBUG)
            {
                p.send("§8[arka] " + o.getName() + " sana nişan aldı, arkasına geçiliyor");
            }

            if (arkayaGec(c, p, o))
            {
                st.setNumber(K_SON, simdi);

                if (KORUMA_ARKAYA)
                {
                    korumaVer(p);
                }

                return;
            }
            else if (DEBUG)
            {
                p.send("§8[arka] " + o.getName() + " kişisinin arkasında boş yer bulunamadı");
            }
        }
    }
}

// Kısa süre hasar almamayı sağlar (Direnç): saldıran sana vuramaz, sen vurmaya devam edersin.
// Direnç sadece SANA gelen hasarı keser; senin verdiğin hasarı etkilemez.
function korumaVer(p)
{
    try
    {
        p.applyPotion(mappet.getPotion("resistance"), KORUMA_SURE_TICK, KORUMA_SEVIYE, false);

        if (DEBUG)
        {
            p.send("§8[arka] " + KORUMA_SURE_TICK + " tick hasar koruması verildi");
        }
    }
    catch (err)
    {
        hataYaz("koruma", err);
    }
}

// Bu noktada ayak ve kafa bloğu boş mu?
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

// Beni saldırganın arkasına ışınlar. Başarılıysa true döner.
function arkayaGec(c, kurban, saldirgan)
{
    var yaw = saldirgan.getYaw();
    var rad = yaw * Math.PI / 180;
    var ileriX = -Math.sin(rad);
    var ileriZ = Math.cos(rad);
    var sp = saldirgan.getPosition();
    var world = saldirgan.getWorld();
    var mesafeler = [MESAFE, MESAFE * 0.66, MESAFE * 0.33];

    for (var i = 0; i < mesafeler.length; i++)
    {
        var x = sp.x - ileriX * mesafeler[i];
        var z = sp.z - ileriZ * mesafeler[i];
        var y = sp.y;

        if (!bosMu(world, x, y, z))
        {
            continue;
        }

        // Saldırganla aynı yöne bakarak (onun sırtına bakarak) belir
        c.executeCommand("/tp " + kurban.getName() + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2) + " " + yaw.toFixed(1) + " 0");

        return true;
    }

    return false;
}

// ---------------------------------------------------
//  MERMİDEN KAÇMA
// ---------------------------------------------------

// Bu varlık mermi olabilir mi? (canlı değil, eşya değil, araç/düşen blok vb. değil)
function mermiAdayiMi(e)
{
    if (e.isLivingBase() || e.isItem())
    {
        return false;
    }

    var id = "";

    try { id = String(e.getEntityId()).toLowerCase(); } catch (err) {}

    for (var i = 0; i < MERMI_YOK_SAY.length; i++)
    {
        if (id.indexOf(MERMI_YOK_SAY[i]) >= 0)
        {
            return false;
        }
    }

    return true;
}

// Bu mermi beni vuracak mı? Vuracaksa mermiyle aramdaki en yakın geçiş bilgisini döndürür:
// { cx, cz: mermi yanımdan geçerken bana göre yatay konumu, mx, mz: mermi yatay hızı }
function mermiTehdidi(p, e)
{
    var m = e.getMotion();
    var v2 = m.x * m.x + m.y * m.y + m.z * m.z;

    if (v2 < MERMI_MIN_HIZ * MERMI_MIN_HIZ)
    {
        return null; // duruyor (saplanmış ok vb.) ya da çok yavaş
    }

    var ep = e.getPosition();
    var pp = p.getPosition();

    // Mermi - ben (vücut ortası) göreli konumu
    var rx = ep.x - pp.x;
    var ry = ep.y - (pp.y + 0.9);
    var rz = ep.z - pp.z;

    // En yakın geçiş anı (tick): negatifse mermi benden uzaklaşıyor
    var t = -(rx * m.x + ry * m.y + rz * m.z) / v2;

    if (t < 0 || t > MERMI_UFUK_TICK)
    {
        return null;
    }

    var cx = rx + m.x * t;
    var cy = ry + m.y * t;
    var cz = rz + m.z * t;

    if (Math.sqrt(cx * cx + cy * cy + cz * cz) > MERMI_ISABET)
    {
        return null; // yanımdan yeterince uzaktan geçecek
    }

    return { cx: cx, cz: cz, mx: m.x, mz: m.z };
}

// Ayağının altında zemin var mı? (boşluğa kaçmasın)
function zeminVarMi(world, x, y, z)
{
    try
    {
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);

        return !world.getBlock(bx, by - 1, bz).isAir() || !world.getBlock(bx, by - 2, bz).isAir();
    }
    catch (err)
    {
        return false;
    }
}

// Kaçış yönleri, öncelik sırasıyla: mermiden uzağa, olmazsa diğer taraf
function kacisYonleri(tehdit, ilkYon)
{
    var hl = Math.sqrt(tehdit.cx * tehdit.cx + tehdit.cz * tehdit.cz);

    if (hl > 0.2)
    {
        // Mermi bir yanımdan geçecek: karşı yana kaç
        return [[-tehdit.cx / hl, -tehdit.cz / hl], [tehdit.cx / hl, tehdit.cz / hl]];
    }

    // Tam üstüme geliyor: mermi yönüne dik kaç (sağ/sol dönüşümlü)
    var vl = Math.sqrt(tehdit.mx * tehdit.mx + tehdit.mz * tehdit.mz);
    var nx = 1, nz = 0;

    if (vl > 0.05)
    {
        nx = -tehdit.mz / vl;
        nz = tehdit.mx / vl;
    }

    return ilkYon > 0 ? [[nx, nz], [-nx, -nz]] : [[-nx, -nz], [nx, nz]];
}

function kacisEfekti(world, x, y, z)
{
    try
    {
        world.spawnParticles(mappet.getParticleType("cloud"), false, x, y + 1, z, 8, 0.2, 0.4, 0.2, 0.02);
    }
    catch (err) {}
}

// Sana gelen mermi var mı? Varsa yana kaçar ve true döner.
function mermidenKac(c, p, st)
{
    if (p.getGameMode() === 3)
    {
        return false; // izleyici
    }

    var simdi = Date.now();

    if (simdi - st.getNumber(K_MERMI_SON) < MERMI_BEKLEME_MS)
    {
        return false;
    }

    var pp = p.getPosition();
    var world = p.getWorld();
    var yakinlar = world.getEntities(pp.x, pp.y + 1, pp.z, MERMI_TARAMA);
    var tehdit = null;

    for (var i = 0; i < yakinlar.length; i++)
    {
        var e = yakinlar[i];

        if (!e || e.isSame(p) || !mermiAdayiMi(e))
        {
            continue;
        }

        var t = mermiTehdidi(p, e);

        if (t !== null)
        {
            tehdit = t;

            break;
        }
    }

    if (tehdit === null)
    {
        return false;
    }

    var ilkYon = st.getNumber(K_MERMI_YON) >= 0 ? 1 : -1;
    var yonler = kacisYonleri(tehdit, ilkYon);
    var mesafeler = [MERMI_MESAFE, MERMI_MESAFE * 0.6];

    for (var m = 0; m < mesafeler.length; m++)
    {
        for (var j = 0; j < yonler.length; j++)
        {
            var x = pp.x + yonler[j][0] * mesafeler[m];
            var z = pp.z + yonler[j][1] * mesafeler[m];
            var ortaX = pp.x + yonler[j][0] * mesafeler[m] * 0.5;
            var ortaZ = pp.z + yonler[j][1] * mesafeler[m] * 0.5;

            // Yol boş, varış boş ve altında zemin olmalı
            if (!bosMu(world, ortaX, pp.y, ortaZ) || !bosMu(world, x, pp.y, z) || !zeminVarMi(world, x, pp.y, z))
            {
                continue;
            }

            if (MERMI_EFEKT)
            {
                kacisEfekti(world, pp.x, pp.y, pp.z);
            }

            p.setPosition(x, pp.y, z);

            if (MERMI_EFEKT)
            {
                kacisEfekti(world, x, pp.y, z);
            }

            st.setNumber(K_MERMI_SON, simdi);

            if (KORUMA_MERMI)
            {
                korumaVer(p);
            }
            st.setNumber(K_MERMI_YON, ilkYon > 0 ? -1 : 1); // bir sonraki ortadan gelen mermide diğer tarafa kaç

            if (DEBUG)
            {
                p.send("§8[arka] mermiden yana kaçıldı");
            }

            return true;
        }
    }

    if (DEBUG)
    {
        p.send("§8[arka] mermi geliyor ama kaçacak boş yer yok");
    }

    return false;
}