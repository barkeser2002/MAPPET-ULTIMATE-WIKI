// =====================================================
//  MORPH GERİ AL (ROLLBACK) - Script 2/2 (Mappet 1.12.2)
//  Giriş fonksiyonu: main
//
//  "Morph Kayıt ve Takip" (Script 1) ile kaydedilen geçmişi GERİYE SARAR.
//  Geçmiş: [1, 2, 3, 4]  (4 = şu anki morph). Script çalışınca oyuncular
//  sırayla  4 -> 3 -> 2 -> 1  morph'larına döner (her adım ADIM_TICK kadar sürer).
//  Her adımda o oyuncunun son kaydı geçmişten silinir, böylece geçmiş de geri sarılır.
//
//  * GERI_MODU = "otomatik": (eski davranış) tek tetiklemede en başa (1) kadar adım adım sarar.
//  * GERI_MODU = "tek"      : her çalıştırışta SADECE BİR adım geri gider (4->3, tekrar çalıştır 3->2 ...).
//  * Geçmişi 2'den az olan (geri gidecek yeri olmayan) oyunculara dokunulmaz.
//  * Sarma sırasında Script 1 o oyuncuları kaydetmez (geçmiş karışmaz).
//
//  * Script SADECE onu çalıştıran oyuncunun morph'unu geri alır, yakındaki/diğer oyunculara dokunmaz.
//
//  Script 1'in state anahtarlarını (mh_*) ve MORPH_YOK değerini kullanır, ikisi AYNI kalmalı.
// =====================================================

var YETKILILER = [];             // Boş = HERKES kullanabilir. Kısıtlamak için isim ekle: ["oyuncuadi"] (küçük harf)
var GERI_MODU = "tek";            // "tek" = her çalıştırışta SADECE 1 morph geri (varsayılan) | "otomatik" = en başa kadar adım adım
var ADIM_TICK = 10;              // Otomatik modda iki adım arası bekleme (tick). 10 = 0.5 sn, 20 = 1 sn
var BILDIR = false;              // (kullanilmiyor) hicbir yazi gonderilmez
var OYUNCUYA_BILDIR = false;     // (kullanilmiyor) hicbir yazi gonderilmez

var MORPH_YOK = "__yok__";       // Script 1 ile AYNI olmalı

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function yetkiliMi(p)
{
    if (YETKILILER.length === 0) return true;

    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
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

// Kayıtlı metni oyuncunun morph'u yapar. Başarılıysa true.
function morphUygula(p, metin)
{
    try
    {
        if (metin === MORPH_YOK)
        {
            p.setMorph(null);   // morph'u kaldır
        }
        else
        {
            p.setMorph(mappet.createMorph(metin));
        }

        return true;
    }
    catch (err)
    {
        mappet.getLogger().error("morph_geri_al: morph uygulanamadı: " + err);

        return false;
    }
}

// ---------------------------------------------------
//  TEK ADIM: bir oyuncuyu bir kayıt geriye alır. Sarma sürsün mü (true/false) döndürür.
// ---------------------------------------------------
function adimAt(c, p, tetikAd)
{
    var st = p.getStates();
    var n = sayi(st, "mh_n");

    // Geri gidecek yer yok (ya da kayıt silinmiş): bitir
    if (n < 2)
    {
        st.setNumber("mh_geri", 0);

        return false;
    }

    var onceki = String(st.getString("mh_" + (n - 2)));

    morphUygula(p, onceki);

    // Son kaydı geçmişten çıkar
    st.reset("mh_" + (n - 1));
    st.setNumber("mh_n", n - 1);

    // Gerçek (normalize edilmiş) morph metnini "son" yap: Script 1 bunu yeni değişim sanmasın
    try { st.setString("mh_son", morphMetni(p)); } catch (e) { st.setString("mh_son", onceki); }

    if (BILDIR)
    {
        try
        {
            var t = c.getServer().getPlayer(tetikAd);

        }
        catch (e2) {}
    }

    if (OYUNCUYA_BILDIR)
    {
    }

    if (n - 1 < 2)
    {
        // En başa ulaşıldı
        st.setNumber("mh_geri", 0);

        return false;
    }

    return true;
}

// ---------------------------------------------------
//  ANA GİRİŞ
// ---------------------------------------------------
function main(c)
{
    var tetik = c.getSubject();

    if (!tetik || !tetik.isPlayer()) return;

    if (!yetkiliMi(tetik))
    {

        return;
    }

    var tetikAd = String(tetik.getName());
    var server = c.getServer();
    var tum = [tetik];   // SADECE scripti çalıştıran oyuncu etkilenir (yanındakiler değil)
    var adlar = [];
    var kaydi = 0;

    for (var i = 0; i < tum.length; i++)
    {
        try
        {
            var st = tum[i].getStates();

            if (sayi(st, "mh_n") < 2) continue;      // geri gidecek kaydı yok

            kaydi++;

            if (sayi(st, "mh_geri") === 1) continue; // zaten sarılıyor

            if (GERI_MODU === "tek")
            {
                // Tek adım: hemen uygula (sarma bayrağına gerek yok)
                st.setNumber("mh_geri", 1);
                adimAt(c, tum[i], tetikAd);
                st.setNumber("mh_geri", 0);
                adlar.push(String(tum[i].getName()));
            }
            else
            {
                st.setNumber("mh_geri", 1);
                adlar.push(String(tum[i].getName()));
            }
        }
        catch (e) {}
    }

    if (kaydi === 0)
    {

        return;
    }

    if (adlar.length === 0)
    {

        return;
    }

    if (GERI_MODU === "tek")
    {

        return;
    }


    // İlk adım hemen, sonrakiler ADIM_TICK aralıkla
    dongu(c, adlar, tetikAd);
}

// ---------------------------------------------------
//  OTOMATİK SARMA DÖNGÜSÜ
// ---------------------------------------------------
function dongu(c, adlar, tetikAd)
{
    var server = c.getServer();
    var kalan = [];

    for (var i = 0; i < adlar.length; i++)
    {
        var p = server.getPlayer(adlar[i]);

        if (!p) continue;   // oyundan çıktı

        try
        {
            if (adimAt(c, p, tetikAd)) kalan.push(adlar[i]);
        }
        catch (e)
        {
            try { p.getStates().setNumber("mh_geri", 0); } catch (e2) {}
        }
    }

    if (kalan.length > 0)
    {
        c.scheduleScript(ADIM_TICK, function (ctx)
        {
            dongu(ctx, kalan, tetikAd);
        });
    }
    else
    {
        try
        {
            var t = server.getPlayer(tetikAd);

        }
        catch (e3) {}
    }
}