// =====================================================
//  ZEHİRLİ PATLAMA - Mappet Script (v2)
//  Giriş fonksiyonu: main
//
//  1) Scripti çalıştırınca GUI açılır: patlama yarıçapını yaz (en fazla 50) -> "Patlat"
//  2) Bulunduğun yerde o yarıçapta DAİRE biçiminde çukur açılır: zeminden aşağı ~5 blok
//     (kenarlar rastgele daha sığ), zeminin ÜSTÜNDEKİ bloklar da (8 blok) patlar.
//     Gür bir TNT patlama sesi çalar
//  3) Patlama (yıkım) BİTTİKTEN sonra, KIRILAN YERDEN (çukurun içinden) küçük YEŞİL parçacıklar
//     yükselir (oyuncuların üzerinde/etrafında parçacık ÇIKMAZ)
//  4) HASAR (v2): script çalıştığı AN, alandaki oyunculara BİR KEZ hasar verilir
//     (30 blok ve altı = 500, 50 blok = 800, arası orantılı). Saniye saniye tekrar ETMEZ.
//     Alandakiler süre boyunca ZEHİR efekti de yer.
//  5) 15 saniye bitince yok olan bloklar ALTTAN YUKARI KATMAN KATMAN eski haline döner
//
//  MUAF listesindeki oyuncular (OyuncuAdi) HİÇBİR ŞEYDEN ETKİLENMEZ:
//     * hasar, zehir, ekran yazısı, olay komutu ve patlama sesi uygulanmaz
//     * (v2) patlama süresince DİRENÇ V (hasar bağışıklığı) ve düşme hasarı sıfırlama alır:
//       çukura düşse de, blok geri gelirken sıkışsa da hasar ALMAZ
//     * (v2) bloklar geri gelirken içinde kalırsa otomatik olarak yukarıdaki boş yere çıkarılır
//
//  NOT: Sandık, fırın, tabela gibi içi/yazısı olan bloklara (tile entity) DOKUNULMAZ,
//  çünkü içeriklerini geri koymak mümkün değil. Bedrock da kırılmaz.
// =====================================================

var YETKILILER = [];             // Boş = HERKES kullanabilir. Sınırlamak için isim ekle: ["oyuncuadi"] (küçük harf)
var MUAF = ["OyuncuAdi"];             // Bu isimdekilere HİÇBİR ETKİ OLMAZ: hasar, zehir, yazı, olay komutu, ses (büyük/küçük harf fark etmez)
var MAX_YARICAP = 50;
var VARSAYILAN_YARICAP = 30;
var SURE_SN = 15;                // Etki süresi (saniye)
var HASAR_30 = 500;              // 30 blok (ve altı) yarıçapta alınan hasar
var HASAR_50 = 800;              // 50 blok yarıçapta alınan hasar (arası orantılı artar)
var HASAR_ARALIK_SN = 0;         // 0 = hasar SADECE patlama anında BİR KEZ | 1 = her saniye tekrar (eski davranış) | 2 = 2 sn'de bir ...
var SAHIBE_HASAR = true;         // true: patlatan kişi de alandaysa hasar/zehir alır
var DERINLIK = 5;                // Çukur derinliği: merkezde ~5, kenarlarda rastgele daha sığ
var YUKSEK_UST = 8;              // Zeminin kaç blok YUKARISI da patlasın (ağaç, bina, tepe...)
var SES_HACIM = 10;              // TNT sesi şiddeti (1 = normal, 10 = çok uzaktan duyulur)
var PARCACIK_YUKSEK = 4;         // Yeşil parçacıkların yerden yüksekliği (blok)
var OLAY_KOMUTU = "mp event trigger @s Bayiltma3"; // Bölgedeki herkes için çalışır (op gerekmez, script çalıştırır)
var EKRAN_YAZI = "RADYASYON BASLATILDI";
var ZEHIR_SEVIYE = 0;            // 0 = Zehir I
var ADIM_TICK = 2;               // Döngü sıklığı (tick)
var TARAMA_BUTCESI = 1500;       // Her döngüde taranacak/geri konacak blok sayısı (lag için)
var PARCACIK_ALAN = 28;          // Her döngüde alana saçılan yeşil parçacık sayısı
var PARCACIK_OYUNCU = 10;        // Her döngüde oyuncuların etrafında çıkan parçacık sayısı
var KORUMA_SURE_TICK = 60;       // MUAF oyunculara verilen Direnç V her döngüde bu kadar tick'e yenilenir

// Bu bloklara dokunulmaz (içerik/veri tutanlar)
var KORUNANLAR = ["bedrock", "barrier", "chest", "furnace", "hopper", "dispenser", "dropper", "shulker",
    "command_block", "sign", "banner", "skull", "bed", "beacon", "brewing_stand", "jukebox", "enchanting_table",
    "ender_chest", "anvil", "flower_pot", "end_portal", "end_gateway", "mob_spawner", "structure_block",
    "daylight_detector", "noteblock", "piston_head", "piston_extension", "lit_furnace", "trapped_chest"];

function yetkiliMi(p)
{
    if (YETKILILER.length === 0) return true;

    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

// Yarıçapa göre hasar: <=30 blok: 500, 50 blok: 800, arası doğrusal artar
function hasarHesapla(r)
{
    if (r <= 30) return HASAR_30;

    if (r >= 50) return HASAR_50;

    return Math.round(HASAR_30 + (HASAR_50 - HASAR_30) * (r - 30) / 20);
}

function muafMi(ad)
{
    var k = String(ad).toLowerCase();

    for (var i = 0; i < MUAF.length; i++)
    {
        if (String(MUAF[i]).toLowerCase() === k) return true;
    }

    return false;
}

// Seçiciye eklenecek "muaf olanları hariç tut" parçası: ,name=!OyuncuAdi
function muafSecici()
{
    var s = "";

    for (var i = 0; i < MUAF.length; i++)
    {
        s += ",name=!" + MUAF[i];
    }

    return s;
}

function korunuyorMu(id)
{
    var k = String(id).toLowerCase();

    for (var i = 0; i < KORUNANLAR.length; i++)
    {
        if (k.indexOf(KORUNANLAR[i]) >= 0) return true;
    }

    return false;
}

function hata(c, yeri, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Patlama hatası @" + yeri + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e) {}
}

// ---------------------------------------------------
//  MUAF OYUNCULARI KORU (v2)
// ---------------------------------------------------

// MUAF oyunculara Direnç V (neredeyse her hasar türünü sıfırlar: düşme, boğulma, patlama...)
// ve düşme mesafesi sıfırlama. Her döngüde yenilenir; script bitince kendiliğinden söner.
function muafKoru(c)
{
    var direnc = null;

    try { direnc = mappet.getPotion("resistance"); } catch (e0) {}

    for each (var o in c.getServer().getAllPlayers())
    {
        try
        {
            if (!muafMi(o.getName())) continue;

            if (direnc !== null) o.applyPotion(direnc, KORUMA_SURE_TICK, 4, true);

            try { o.getMinecraftEntity().field_70143_c = 0; } catch (e1) {}   // fallDistance = 0
        }
        catch (e2) {}
    }
}

// Bloklar geri gelirken MUAF bir oyuncu bloğun içinde kalırsa, üstündeki ilk boş yere çıkarır
function muafCikar(c, w, r, cx, cz)
{
    for each (var o in c.getServer().getAllPlayers())
    {
        try
        {
            if (!muafMi(o.getName())) continue;

            var pos = o.getPosition();
            var dx = pos.x - cx;
            var dz = pos.z - cz;

            if (dx * dx + dz * dz > (r + 1) * (r + 1)) continue;

            var bx = Math.floor(pos.x);
            var bz = Math.floor(pos.z);
            var by = Math.floor(pos.y);

            // Ayağı ve kafası boşsa sorun yok
            if (w.getBlock(bx, by, bz).isAir() && w.getBlock(bx, by + 1, bz).isAir()) continue;

            for (var k = 1; k <= 40; k++)
            {
                var yy = by + k;

                if (yy > 250) break;

                if (w.getBlock(bx, yy, bz).isAir() && w.getBlock(bx, yy + 1, bz).isAir())
                {
                    o.setPosition(pos.x, yy, pos.z);

                    break;
                }
            }
        }
        catch (e) {}
    }
}

// ---------------------------------------------------
//  GUI
// ---------------------------------------------------
function main(c)
{
    try
    {
        var oyuncu = c.getSubject();

        if (!oyuncu || !oyuncu.isPlayer()) return;

        if (!yetkiliMi(oyuncu))
        {
            oyuncu.send("§c[HATA] Bu scripti kullanma yetkin yok!");

            return;
        }

        guiAc(c, oyuncu, "");
    }
    catch (err) { hata(c, "main", err); }
}

function ortala(b, x, y, w, h)
{
    b.rxy(0.5, 0.5).rx(0.5, x).ry(0.5, y).wh(w, h).anchor(0.5, 0.5);

    return b;
}

function guiAc(c, oyuncu, mesaj)
{
    var ui = mappet.createUI(c, "guiHandler").background();

    // Çerçeve + zemin
    ortala(ui.label(""), 0, 0, 244, 164).background(0xffc0303a);
    ortala(ui.label(""), 0, 0, 240, 160).background(0xf0121218);

    // Başlık şeridi
    ortala(ui.label(""), 0, -62, 240, 32).background(0xff4e0e15);
    var t = ortala(ui.label("§a§lZEHİRLİ PATLAMA"), 0, -68, 240, 14);
    t.labelAnchor(0.5, 0.5);
    var t2 = ortala(ui.label("§7Alan, bloklar ve oyuncular etkilenir"), 0, -54, 240, 12);
    t2.labelAnchor(0.5, 0.5);

    var e = ortala(ui.label("§7Patlama boyutu (1 - " + MAX_YARICAP + " blok)"), 0, -28, 220, 14);
    e.labelAnchor(0.5, 0.5);

    var kutu = ui.textbox(String(VARSAYILAN_YARICAP), 3).id("yaricap");
    ortala(kutu, 0, -8, 200, 20);
    kutu.tooltip("Yarıçap, en fazla " + MAX_YARICAP, 0);

    var d = ortala(ui.label(mesaj).id("durum"), 0, 16, 220, 14);
    d.labelAnchor(0.5, 0.5);

    var patlat = ui.button("§lPatlat").id("patlat");
    ortala(patlat, 0, 42, 200, 24);
    patlat.background(0x2e9e4f);

    var kapat = ui.button("Kapat").id("kapat");
    ortala(kapat, 0, 68, 200, 18);
    kapat.background(0x1e1e2c);

    oyuncu.openUI(ui, true);
}

function guiHandler(c)
{
    try
    {
        var oyuncu = c.getSubject();
        var ctx = oyuncu.getUIContext();
        var son = String(ctx.getLast());

        if (!yetkiliMi(oyuncu)) return;

        if (son === "kapat")
        {
            oyuncu.closeUI();

            return;
        }

        if (son !== "patlat") return;

        var ham = String(ctx.getData().getString("yaricap")).replace(",", ".").trim();
        var r = Math.floor(parseFloat(ham));

        if (isNaN(r) || r < 1)
        {
            guiAc(c, oyuncu, "§c● Geçerli bir sayı yaz!");

            return;
        }

        if (r > MAX_YARICAP) r = MAX_YARICAP;

        oyuncu.closeUI();
        baslat(c, oyuncu, r);
    }
    catch (err) { hata(c, "gui", err); }
}

// ---------------------------------------------------
//  PATLAMA
// ---------------------------------------------------
function baslat(c, oyuncu, r)
{
    var p = oyuncu.getPosition();
    var cx = Math.floor(p.x);
    var cy = Math.floor(p.y);
    var cz = Math.floor(p.z);

    c.setValue("ad", String(oyuncu.getName()));
    c.setValue("r", r);
    c.setValue("cx", cx);
    c.setValue("cy", cy);
    c.setValue("cz", cz);
    c.setValue("t", 0);
    c.setValue("faz", "yik");        // yik -> bekle -> yap -> bitti
    c.setValue("idx", 0);
    c.setValue("xs", []);
    c.setValue("ys", []);
    c.setValue("zs", []);
    c.setValue("ids", []);
    c.setValue("metalar", []);
    c.setValue("ls", []);

    // MUAF oyuncular patlamadan ÖNCE korumayı alır (çukura düşerse bile hasar yemez)
    muafKoru(c);

    // Gür TNT patlama sesi (hacim > 1 olunca çok uzaktan duyulur)
    try
    {
        var ses = "playsound minecraft:entity.generic.explode master @a[x=" + cx + ",y=" + cy + ",z=" + cz + ",r=" + (r + 120) + muafSecici() + "] " + cx + " " + cy + " " + cz + " " + SES_HACIM + " 0.7";

        c.executeCommand(ses);
        c.executeCommand(ses.replace(" 0.7", " 1.0"));
    }
    catch (e2) {}

    bolgeBildir(c, cx, cy, cz, r);

    // HASAR: script çalıştığı AN, alandaki herkese BİR KEZ (MUAF olanlar hariç)
    anlikHasar(c, r, cx, cy, cz);

    oyuncu.send("§a§lZehirli patlama! §7Yarıçap: §f" + r + " §7blok, hasar: §f" + hasarHesapla(r) + " §7(anında" + (HASAR_ARALIK_SN > 0 ? ", her " + HASAR_ARALIK_SN + " sn'de tekrar" : ", tek seferde") + ")§7, süre: §f" + SURE_SN + " sn");

    c.scheduleScript("dongu", ADIM_TICK);
}

// Patlama anında alandaki oyunculara bir kez hasar + zehir (MUAF olanlara hiçbir şey yok)
function anlikHasar(c, r, cx, cy, cz)
{
    var hasar = hasarHesapla(r);
    var sahipAd = String(c.getValue("ad")).toLowerCase();
    var zehir = null;

    try { zehir = mappet.getPotion("poison"); } catch (e0) {}

    for each (var o in c.getServer().getAllPlayers())
    {
        try
        {
            var pos = o.getPosition();
            var dx = pos.x - cx;
            var dy = pos.y - cy;
            var dz = pos.z - cz;

            if (dx * dx + dz * dz > r * r) continue;
            if (dy < -8 || dy > PARCACIK_YUKSEK + 6) continue;

            if (muafMi(o.getName())) continue;   // muaf oyuncuya hasar/zehir yok

            if (!SAHIBE_HASAR && String(o.getName()).toLowerCase() === sahipAd) continue;

            o.damage(hasar);

            if (zehir !== null) o.applyPotion(zehir, 45, ZEHIR_SEVIYE, true);
        }
        catch (e1) {}
    }
}

// Sütun ızgarasındaki idx. hücrenin x/z konumu
function hucre(idx, n, r, cx, cz)
{
    var dzi = Math.floor(idx / n);
    var dxi = idx - dzi * n;

    return { x: cx + dxi - r, z: cz + dzi - r, dx: dxi - r, dz: dzi - r };
}

function dongu(c)
{
    try
    {
        var faz = String(c.getValue("faz"));

        if (faz === "bitti") return;

        var r = Number(c.getValue("r"));
        var cx = Number(c.getValue("cx"));
        var cy = Number(c.getValue("cy"));
        var cz = Number(c.getValue("cz"));
        var t = Number(c.getValue("t"));
        var n = 2 * r + 1;
        var toplam = n * n;
        var w = c.getWorld();

        // MUAF oyuncuların korumasını yenile (direnç + düşme sıfırlama)
        muafKoru(c);

        // ---- 1) Blokları yık (kaydederek) ----
        if (faz === "yik")
        {
            var idx = Number(c.getValue("idx"));
            var xs = c.getValue("xs");
            var ys = c.getValue("ys");
            var zs = c.getValue("zs");
            var ids = c.getValue("ids");
            var metalar = c.getValue("metalar");
            var katmanlar = c.getValue("ls");
            var hava = mappet.createBlockState("minecraft:air", 0);
            var bitis = Math.min(toplam, idx + TARAMA_BUTCESI);

            for (; idx < bitis; idx++)
            {
                var h = hucre(idx, n, r, cx, cz);
                var d2 = h.dx * h.dx + h.dz * h.dz;

                if (d2 > r * r) continue;

                // Rastgele derinlik: kenarlara yaklaştıkça sığlaşır
                var derin = DERINLIK;
                var yuksek = YUKSEK_UST;
                var rv = Math.random();

                if (d2 > r * r * 0.7)
                {
                    if (rv < 0.4) { derin = DERINLIK - 3; yuksek = Math.ceil(YUKSEK_UST * 0.4); }
                    else if (rv < 0.8) { derin = DERINLIK - 2; yuksek = Math.ceil(YUKSEK_UST * 0.7); }
                }
                else if (rv < 0.25)
                {
                    derin = DERINLIK - 1;
                }

                if (derin < 1) derin = 1;

                // k < 0: zeminin üstü, k >= 0: zeminin altı
                for (var k = -yuksek; k < derin; k++)
                {
                    var by = cy - 1 - k; // cy-1 = ayağının altındaki zemin, daha küçük k = daha yukarı

                    if (by < 1 || by > 255) continue;

                    var b = w.getBlock(h.x, by, h.z);

                    if (b.isAir()) continue;

                    var id = String(b.getBlockId());

                    if (korunuyorMu(id)) continue;

                    xs.push(h.x);
                    ys.push(by);
                    zs.push(h.z);
                    ids.push(id);
                    metalar.push(Number(b.getMeta()));
                    katmanlar.push(k);

                    w.setBlock(hava, h.x, by, h.z);
                }
            }

            c.setValue("idx", idx);

            if (idx >= toplam) c.setValue("faz", "bekle");
        }

        // ---- 2) Etki: parçacık, zehir, (isteğe bağlı tekrar eden hasar) ----
        if (t <= SURE_SN * 20)
        {
            etki(c, w, t, r, cx, cy, cz);
        }

        t += ADIM_TICK;
        c.setValue("t", t);

        faz = String(c.getValue("faz"));

        // ---- 3) Süre doldu: blokları geri koy ----
        if (t > SURE_SN * 20 && faz === "bekle")
        {
            c.setValue("faz", "yap");
            c.setValue("katman", DERINLIK - 1); // en alttaki katmandan başla
            faz = "yap";
        }

        if (faz === "yap")
        {
            var kat = Number(c.getValue("katman"));
            var xs2 = c.getValue("xs");
            var ys2 = c.getValue("ys");
            var zs2 = c.getValue("zs");
            var ids2 = c.getValue("ids");
            var meta2 = c.getValue("metalar");
            var ls2 = c.getValue("ls");

            for (var i2 = 0; i2 < ls2.length; i2++)
            {
                if (Number(ls2[i2]) === kat)
                {
                    w.setBlock(mappet.createBlockState(ids2[i2], meta2[i2]), xs2[i2], ys2[i2], zs2[i2]);
                }
            }

            // Bu katman geri geldi: içinde kalan MUAF oyuncuyu yukarı çıkar
            muafCikar(c, w, r, cx, cz);

            kat--;
            c.setValue("katman", kat);

            if (kat < -YUKSEK_UST)
            {
                c.setValue("faz", "bitti");

                muafCikar(c, w, r, cx, cz);

                var sahip = c.getServer().getPlayer(String(c.getValue("ad")));

                if (sahip !== null && sahip !== undefined) sahip.send("§a§lPatlama bitti! §7Bloklar eski haline döndü.");

                return;
            }
        }

        c.scheduleScript("dongu", ADIM_TICK);
    }
    catch (err)
    {
        hata(c, "dongu", err);
    }
}

// Patlama bölgesindeki HER oyuncuya: ekranda yeşil kalın yazı + olay komutu (op'si olmasa bile)
function bolgeBildir(c, cx, cy, cz, r)
{
    var json = '{"text":"' + EKRAN_YAZI + '","color":"green","bold":true}';

    for each (var o in c.getServer().getAllPlayers())
    {
        try
        {
            var pos = o.getPosition();
            var dx = pos.x - cx;
            var dy = pos.y - cy;
            var dz = pos.z - cz;

            if (dx * dx + dz * dz > r * r) continue;
            if (dy < -8 || dy > PARCACIK_YUKSEK + 6) continue;

            var ad = String(o.getName());

            if (muafMi(ad)) continue; // muaf oyuncuya hiçbir şey yapılmaz

            c.executeCommand("title " + ad + " times 5 50 15");
            c.executeCommand("title " + ad + " title " + json);

            // Komutu OYUNCU adına, script yetkisiyle çalıştır (oyuncunun op'u olması gerekmez)
            if (c.executeCommand("execute " + ad + " ~ ~ ~ " + OLAY_KOMUTU) < 1)
            {
                o.executeCommand(OLAY_KOMUTU); // yedek: oyuncunun kendi yetkisiyle
            }
        }
        catch (e) {}
    }
}

function parcacikTuru()
{
    var isimler = ["happyVillager", "villagerHappy", "VILLAGER_HAPPY"];

    for (var i = 0; i < isimler.length; i++)
    {
        try
        {
            var p = mappet.getParticleType(isimler[i]);

            if (p !== null && p !== undefined) return p;
        }
        catch (e) {}
    }

    return null;
}

function etki(c, w, t, r, cx, cy, cz)
{
    var tur = parcacikTuru();

    // Parçacıklar sadece yıkım bittikten sonra çıkar (patlama sürerken çıkmaz)
    if (String(c.getValue("faz")) === "yik") tur = null;

    // Yeşil parçacıklar KIRILAN YERDEN (çukurun içinden) yükselir
    if (tur !== null)
    {
        var xs = c.getValue("xs");
        var ys = c.getValue("ys");
        var zs = c.getValue("zs");
        var ls = c.getValue("ls");
        var toplamBlok = xs.length;

        for (var i = 0; i < PARCACIK_ALAN && toplamBlok > 0; i++)
        {
            var j = Math.floor(Math.random() * toplamBlok);

            // Mümkünse çukurun zemin kısmını (zeminin altındaki kırık bloklar) seç
            for (var deneme = 0; deneme < 4 && Number(ls[j]) < 0; deneme++)
            {
                j = Math.floor(Math.random() * toplamBlok);
            }

            w.spawnParticles(tur, true, Number(xs[j]) + 0.5, Number(ys[j]) + 1.0, Number(zs[j]) + 0.5, 1, 0.3, 0.4, 0.3, 0.02);
        }
    }

    var sahipAd = String(c.getValue("ad")).toLowerCase();
    var saniyeMi = (t % 20 === 0) && t >= 20;
    var kalan = Math.max(0, SURE_SN - Math.floor(t / 20));

    // Tekrar eden hasar (sadece HASAR_ARALIK_SN > 0 ise; varsayılan 0 = kapalı, hasar patlama anında bir kez verilir)
    var tekrarHasar = HASAR_ARALIK_SN > 0 && t >= HASAR_ARALIK_SN * 20 && (t % (HASAR_ARALIK_SN * 20) === 0);

    var zehir = null;

    try { zehir = mappet.getPotion("poison"); } catch (e1) {}

    for each (var o in c.getServer().getAllPlayers())
    {
        var pos = o.getPosition();
        var dx = pos.x - cx;
        var dy = pos.y - cy;
        var dz = pos.z - cz;

        if (dx * dx + dz * dz > r * r) continue;
        if (dy < -8 || dy > PARCACIK_YUKSEK + 6) continue;

        if (muafMi(o.getName())) continue; // muaf oyuncuya hasar/zehir/yazı yok

        if (!SAHIBE_HASAR && String(o.getName()).toLowerCase() === sahipAd) continue;

        if (tekrarHasar) o.damage(hasarHesapla(r));

        if (saniyeMi)
        {
            // Zehir: her saniye yenilenir, süre bitince kendiliğinden söner
            if (zehir !== null) o.applyPotion(zehir, 45, ZEHIR_SEVIYE, true);

            try
            {
                c.executeCommand("title " + o.getName() + " actionbar {\"text\":\"Zehirli alan! Kalan: " + kalan + " sn\",\"color\":\"green\"}");
            }
            catch (e2) {}
        }
    }
}