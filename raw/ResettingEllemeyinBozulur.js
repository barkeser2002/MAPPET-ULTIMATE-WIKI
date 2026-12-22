// =====================================================
//  MORPH KAYIT VE TAKİP - Script 1/2 (Mappet 1.12.2)  [v4 - GLOBAL + SADECE SAHIBI]
//  Giriş fonksiyonu: main
//
//  * SADECE SAHIP ("OyuncuAdi") açıp kapatabilir. Başkası scripti çalıştırırsa HİÇBİR ŞEY olmaz:
//    ne kayıt değişir, ne mesaj gider (script var mı yok mu anlamaz).
//  * Scripti SADECE OyuncuAdi bir kez çalıştırır -> kayıt BAŞLAR ve ARTIK ASLA KAPANMAZ (kapatma yok).
//    Tekrar çalıştırmak hiçbir şey yapmaz. Sunucu kapanıp açılsa bile kayıt KENDİLİĞİNDEN yeniden başlar:
//    bunun için Mappet editöründe (Ayarlar > Global tetikleyiciler / Event triggers) şunları bağla:
//      - "Server Load"  (varsa) -> bu script, fonksiyon: sunucuAcildi
//      - "Player Login"         -> bu script, fonksiyon: oyuncuGirdi   (yedek: ilk giren oyuncuyla kayıt yeniden başlar)
//  * Kayıt SUNUCU GENELİNDE çalışır: tüm oyuncuların morph değişimleri kaydedilir (menzil yok).
//    Scripti açan oyundan çıksa bile kayıt devam eder.
//  * Kapatınca herkesin morph state'leri (mh_*) silinir.
//  * Ayrıca her SILME_DAKIKA (25) dakikada bir tüm geçmişler kendiliğinden silinir, kayıt sıfırdan sürer.
//  * Oyundan çıkıp sonradan giren oyuncunun eski state'i de bir sonraki silmede/başlatmada temizlenir.
//  * Geçmiş her oyuncunun kendi state'inde (mh_*) tutulur; "Morph Geri Al" (Script 2) bunları okur.
//
//  GÜVENLİK: Yetki isimle kontrol edilir. Sunucun "cracked/offline" ise biri sana benzer isimle
//  girebilir; bunu tamamen engellemek için SAHIP_UUID'yi doldur (aşağıda anlatıldı).
//
//  Not: Sunucu yeniden başlayınca döngü durur; yukarıdaki tetikleyiciler bağlıysa otomatik yeniden başlar.
// =====================================================

var SAHIP = "OyuncuAdi";             // SADECE bu kişi açıp kapatabilir (büyük/küçük harf fark etmez). Boş bırakırsan KİMSE açamaz.
var SAHIP_UUID = "";             // ÖNERİLİR: OyuncuAdi'ın UUID'si (örn. "069a79f4-44e9-4726-a5be-fca90e38aaf5").
                                 // Doluysa, ismi aynı olsa bile UUID'si farklı biri AÇAMAZ/KAPATAMAZ.
                                 // Boşsa: scripti ilk açtığında sohbette UUID'ni yazar, onu buraya yapıştır.
var KONTROL_TICK = 4;            // Kaç tick'te bir kontrol edilsin (4 = saniyede 5 kez)
var MAKS_GECMIS = 20;            // Bir oyuncu için tutulacak en fazla morph kaydı
var SILME_DAKIKA = 60;           // Kaç dakikada bir tüm geçmişler otomatik silinsin (0 = kapalı)
var NABIZ_ASIMI_MS = 10000;      // Döngü bu kadar süredir yazmıyorsa "kapalı" sayılır (sunucu çok kasarsa kapatma açma sanılmasın diye 10 sn)

var MORPH_YOK = "__yok__";       // Script 2 ile AYNI olmalı

// Sunucu geneli state anahtarları
var K_AKTIF = "mh_g_aktif";
var K_KIMLIK = "mh_g_kimlik";
var K_NABIZ = "mh_g_nabiz";
var K_SILME = "mh_g_silme";      // son silme zamanı (ms)
var K_SAHIP = "mh_g_sahip";      // kaydi acan oyuncu (otomatik silme bildirimi ona gider)
var K_KALICI = "mh_g_kalici";    // 1 = bir kez acildi, ARTIK ASLA KAPANMAZ (sunucu yeniden baslasa da tekrar baslar)
var K_HABER = "mh_g_haber";      // 1 = otomatik yeniden baslatildi, sahibe haber verilecek
var K_EPOCH = "mh_g_epoch";      // her silmede artar; oyuncudaki eski kayıtları ayırt eder

// ---------------------------------------------------
//  YETKİ: sadece SAHIP (ve SAHIP_UUID doluysa o UUID)
// ---------------------------------------------------
function yetkiliMi(p)
{
    try
    {
        if (!p || !p.isPlayer()) return false;                       // NPC / oyuncu olmayan varlıklar asla

        var sahip = String(SAHIP).trim().toLowerCase();

        if (sahip === "") return false;                              // sahip tanımlı değilse kimse açamaz

        if (String(p.getName()).toLowerCase() !== sahip) return false;

        var uuid = String(SAHIP_UUID).trim().toLowerCase();

        if (uuid !== "" && String(p.getUniqueId()).toLowerCase() !== uuid) return false;   // isim taklidi

        return true;
    }
    catch (err)
    {
        return false;
    }
}

function sayi(st, anahtar)
{
    var n = Number(st.getNumber(anahtar));

    return isNaN(n) ? 0 : n;
}

function morphMetni(p)
{
    var m = p.getMorph();

    return m ? String(mappet.toNBT(m).stringify()) : MORPH_YOK;
}

// ---------------------------------------------------
//  GEÇMİŞ LİSTESİ (oyuncunun kendi state'inde)
//    mh_n, mh_0.., mh_son, mh_geri, mh_ep (hangi silme döneminde kaydedildi)
// ---------------------------------------------------
function gecmisEkle(st, metin)
{
    var n = sayi(st, "mh_n");

    if (n >= MAKS_GECMIS)
    {
        for (var i = 0; i < n - 1; i++)
        {
            st.setString("mh_" + i, st.getString("mh_" + (i + 1)));
        }

        st.reset("mh_" + (n - 1));
        n = n - 1;
    }

    st.setString("mh_" + n, metin);
    st.setNumber("mh_n", n + 1);
    st.setString("mh_son", metin);
}

function gecmisiTemizle(st)
{
    var n = sayi(st, "mh_n");

    for (var i = 0; i < n; i++)
    {
        st.reset("mh_" + i);
    }

    st.reset("mh_n");
    st.reset("mh_son");
    st.reset("mh_geri");
    st.reset("mh_ax");
    st.reset("mh_ay");
    st.reset("mh_az");
    st.reset("mh_ab");
}

// Yeni dönem başlat: online herkes anında, offline olanlar girince temizlenir
function herkesiTemizle(c)
{
    var gs = c.getServer().getStates();

    gs.setNumber(K_EPOCH, sayi(gs, K_EPOCH) + 1);
    gs.setNumber(K_SILME, Date.now());

    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.length; i++)
    {
        try
        {
            var st = liste[i].getStates();

            gecmisiTemizle(st);
            st.setNumber("mh_ep", sayi(gs, K_EPOCH));
        }
        catch (e) {}
    }
}

// ---------------------------------------------------
//  KAYIT AÇ  (SADECE SAHIP, bir kez; KAPATMA YOK)
// ---------------------------------------------------
function calisiyorMu(gs)
{
    return sayi(gs, K_AKTIF) === 1 && (Date.now() - sayi(gs, K_NABIZ)) < NABIZ_ASIMI_MS;
}

// Kayit calismiyorsa baslatir (ilk acilista ya da sunucu yeniden basladiktan sonra)
function baslat(c, otomatik)
{
    var gs = c.getServer().getStates();

    if (calisiyorMu(gs)) return false;

    var kimlik = sayi(gs, K_KIMLIK) + 1;

    gs.setNumber(K_AKTIF, 1);
    gs.setNumber(K_KIMLIK, kimlik);
    gs.setNumber(K_NABIZ, Date.now());
    gs.setNumber(K_KALICI, 1);

    if (otomatik === true) gs.setNumber(K_HABER, 1);   // sahip online olunca "yeniden basladi" haberi gider

    herkesiTemizle(c);   // temiz baslangic (eski artiklari siler)

    dongu(c, kimlik);

    return true;
}

function main(c)
{
    var p = c.getSubject();

    // Yetkisiz kisi: sessizce hicbir sey degistirmez (sadece kalici kayit olu kalmissa onu canlandirir)
    if (!yetkiliMi(p))
    {
        try { gerekirseBaslat(c); } catch (e) {}

        return;
    }

    var gs = c.getServer().getStates();

    gs.setString(K_SAHIP, String(p.getName()));

    if (baslat(c, false))
    {
        p.send("§a[Morph Kayıt] Açıldı ve ARTIK KAPATILAMAZ. Tüm oyuncular kaydediliyor" + (SILME_DAKIKA > 0 ? " (her " + SILME_DAKIKA + " dk'da bir otomatik silinir)." : "."));

        // Sadece sana: UUID henüz scripte yazılmadıysa hatırlat (isim taklidine karşı)
        if (String(SAHIP_UUID).trim() === "")
        {
            p.send("§7[Güvenlik] Biri ismini taklit edip scripti açamasın diye bu UUID'yi scriptin başındaki SAHIP_UUID'ye yaz: §f" + String(p.getUniqueId()));
        }
    }
    else
    {
        // Zaten acik: tekrar calistirmak kapatmaz, sadece sana durumu bildirir
        p.send("§e[Morph Kayıt] Zaten açık ve KAPATILAMAZ. Kayıt çalışıyor, tüm oyuncular kaydediliyor.");
    }
}

// Kalici kayit daha once acildiysa ve su an calismiyorsa (sunucu yeniden basladi) tekrar baslat
function gerekirseBaslat(c)
{
    var gs = c.getServer().getStates();

    if (sayi(gs, K_KALICI) === 1 && !calisiyorMu(gs)) baslat(c, true);
}

// Mappet tetikleyicileri: sunucu acilinca / bir oyuncu girince kayit kendiliginden yeniden baslar
function sunucuAcildi(c) { gerekirseBaslat(c); }

function oyuncuGirdi(c) { gerekirseBaslat(c); }

// Ek yedek tetikleyiciler (hangisini istersen ona bagla; hepsi dongu olduyse onu canlandirir)
function oyuncuCikti(c) { gerekirseBaslat(c); }
function oyuncuOlduDogdu(c) { gerekirseBaslat(c); }
function sohbet(c) { gerekirseBaslat(c); }

// ---------------------------------------------------
//  ANA DÖNGÜ (sahibi oyundan çıksa bile sürer)
// ---------------------------------------------------
function dongu(c, kimlik)
{
    var server = c.getServer();
    var gs = server.getStates();

    if (sayi(gs, K_AKTIF) !== 1 || sayi(gs, K_KIMLIK) !== kimlik) return;   // kapatıldı ya da yeni kayıt başladı

    gs.setNumber(K_NABIZ, Date.now());

    // ONCE bir sonraki turu planla: asagidaki kodda hata cikarsa bile dongu ASLA durmaz
    var planli = false;

    try
    {
        c.scheduleScript(KONTROL_TICK, function (ctx)
        {
            dongu(ctx, kimlik);
        });

        planli = true;
    }
    catch (ep)
    {
        mappet.getLogger().error("morph_kayit planlama hatasi: " + ep);
    }

    // Otomatik yeniden baslatma haberi: SADECE sahibe (online degilse girince gider)
    if (sayi(gs, K_HABER) === 1)
    {
        try
        {
            var kisi = server.getPlayer(String(SAHIP));

            if (kisi && yetkiliMi(kisi))
            {
                kisi.send("§a[Morph Kayıt] Kayıt kendiliğinden yeniden başladı (sunucu açıldı). Tüm oyuncular kaydediliyor.");
                gs.setNumber(K_HABER, 0);
            }
        }
        catch (eh) {}
    }

    try
    {
        // Otomatik periyodik silme
        if (SILME_DAKIKA > 0 && (Date.now() - sayi(gs, K_SILME)) >= SILME_DAKIKA * 60000)
        {
            herkesiTemizle(c);

            // Sadece kaydi acan kisiye haber (online ise)
            try
            {
                var sahip = server.getPlayer(String(gs.getString(K_SAHIP)));

                if (sahip) sahip.send("§e[Morph Kayıt] " + SILME_DAKIKA + " dakika doldu, tüm oyuncuların morph state'leri silindi. Kayıt sıfırdan devam ediyor.");
            }
            catch (e0) {}
        }

        var epoch = sayi(gs, K_EPOCH);
        var liste = server.getAllPlayers();

        for (var i = 0; i < liste.length; i++)
        {
            var o = liste[i];

            try
            {
                var st = o.getStates();

                // Eski dönemden kalan (ör. oyundan çıkmış oyuncunun) kaydı temizle
                if (sayi(st, "mh_ep") !== epoch)
                {
                    gecmisiTemizle(st);
                    st.setNumber("mh_ep", epoch);
                }

                // Script 2 şu an geri sarıyorsa bu oyuncuyu kaydetme
                if (sayi(st, "mh_geri") === 1) continue;

                var simdi = morphMetni(o);

                if (!st.has("mh_son") || String(st.getString("mh_son")) !== simdi)
                {
                    gecmisEkle(st, simdi);
                }
            }
            catch (e1) {}
        }
    }
    catch (err)
    {
        mappet.getLogger().error("morph_kayit hata: " + err);
    }

    // Planlama basarisiz olduysa (ornegin baglam gecersizse) tekrar dene: sunucu uzerinden yeni baglamla
    if (!planli)
    {
        try
        {
            mappet.getServer().scheduleScript(KONTROL_TICK, function (ctx)
            {
                dongu(ctx, kimlik);
            });
        }
        catch (e2) {}
    }
}