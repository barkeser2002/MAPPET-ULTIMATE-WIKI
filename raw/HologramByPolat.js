// ==========================================
// Kendi Hologramim - Ayarlı Sürüm
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// * Scripti NORMAL çalıştırınca: kayıtlı ayarlarla tek seferlik hologram belirir.
// * Scripti SHIFT BASILI TUTARAK çalıştırınca: AYAR EKRANI açılır.
//   Ayarlar her oyuncuya ayrı kaydedilir.
//
// * Hologram oluşunca sen otomatik GM3 (izleyici) olursun; hologram süresi (ayarlardaki "Süre")
//   dolunca ESKİ oyun moduna dönersin. Ayar ekranından kapatılabilir.
//
// Hologram, oluşturulduğu ANDAKİ gerçek kafa yönünü (yawHead + pitch) alır.
// Tick döngüsü YOKTUR, sadece tek bir displayMorph çağrısıdır; süre dolunca kendiliğinden kaybolur.

// ---- Varsayılan ayarlar (ekrandan değiştirilebilir) ----
var VARSAYILAN_SURE = 15;        // saniye
var VARSAYILAN_Y = 0;            // hologramın oyuncunun ne kadar üstünde olacağı (blok)
var VARSAYILAN_ILERI = 0;        // baktığın yöne doğru kaç blok önde (negatif = arkada)
var VARSAYILAN_MENZIL = 64;      // kaç blok uzaktaki oyunculara gösterilsin
var VARSAYILAN_SADECE_BEN = false;   // true: hologramı sadece sen görürsün
var VARSAYILAN_KENDI_SKIN = false;   // true: morph yerine hesap skinini kullan
var VARSAYILAN_KAFA = true;          // true: kafa yönünü, false: gövde yönünü kullan
var VARSAYILAN_GM3 = true;           // true: hologram boyunca GM3 olursun, sonra eski moduna dönersin

// ---- Girilebilecek sınırlar ----
var MIN_SURE = 1;
var MAX_SURE = 600;
var MIN_Y = -5;
var MAX_Y = 10;
var MIN_ILERI = -10;
var MAX_ILERI = 10;
var MIN_MENZIL = 8;
var MAX_MENZIL = 256;

// ---- Oyuncu state anahtarları ----
var K_SURE = "holo_sure";
var K_Y = "holo_y";
var K_ILERI = "holo_ileri";
var K_MENZIL = "holo_menzil";
var K_SADECE = "holo_sadece";
var K_SKIN = "holo_skin";
var K_KAFA = "holo_kafa";
var K_GM3 = "holo_gm3";
var K_ESKI_MOD = "holo_eski_mod"; // GM3 öncesi oyun modu
var K_GM3_AKTIF = "holo_gm3_aktif"; // 1: GM3 sayacı çalışıyor
var K_GM3_TOK = "holo_gm3_tok";   // sayaç kimliği (yeniden oluşturulursa eskisi iptal olur)

function sinirla(v, mn, mx)
{
    return Math.max(mn, Math.min(mx, v));
}

function sayiOku(metin, varsayilan)
{
    var v = parseFloat(String(metin).replace(",", ".").trim());

    return isNaN(v) ? varsayilan : v;
}

// Kayıtlı ayarları okur (kayıt yoksa varsayılanı verir)
function ayarOku(oyuncu)
{
    var st = oyuncu.getStates();

    return {
        sure: st.has(K_SURE) ? st.getNumber(K_SURE) : VARSAYILAN_SURE,
        y: st.has(K_Y) ? st.getNumber(K_Y) : VARSAYILAN_Y,
        ileri: st.has(K_ILERI) ? st.getNumber(K_ILERI) : VARSAYILAN_ILERI,
        menzil: st.has(K_MENZIL) ? st.getNumber(K_MENZIL) : VARSAYILAN_MENZIL,
        sadeceBen: st.has(K_SADECE) ? st.getNumber(K_SADECE) === 1 : VARSAYILAN_SADECE_BEN,
        kendiSkin: st.has(K_SKIN) ? st.getNumber(K_SKIN) === 1 : VARSAYILAN_KENDI_SKIN,
        kafa: st.has(K_KAFA) ? st.getNumber(K_KAFA) === 1 : VARSAYILAN_KAFA,
        gm3: st.has(K_GM3) ? st.getNumber(K_GM3) === 1 : VARSAYILAN_GM3
    };
}

function ayarYaz(oyuncu, a)
{
    var st = oyuncu.getStates();

    st.setNumber(K_SURE, a.sure);
    st.setNumber(K_Y, a.y);
    st.setNumber(K_ILERI, a.ileri);
    st.setNumber(K_MENZIL, a.menzil);
    st.setNumber(K_SADECE, a.sadeceBen ? 1 : 0);
    st.setNumber(K_SKIN, a.kendiSkin ? 1 : 0);
    st.setNumber(K_KAFA, a.kafa ? 1 : 0);
    st.setNumber(K_GM3, a.gm3 ? 1 : 0);
}

// ---------------------------------------------------
//  GİRİŞ: Shift basılıysa ayar ekranı, değilse hologram
// ---------------------------------------------------
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    if (oyuncu.isSneaking())
    {
        ayarEkraniAc(c, oyuncu);

        return;
    }

    hologramOlustur(c, oyuncu, ayarOku(oyuncu));
}

// ---------------------------------------------------
//  HOLOGRAM (tek displayMorph çağrısı)
// ---------------------------------------------------
function hologramOlustur(c, oyuncu, a)
{
    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations(); // {x: pitch, y: gövde yaw, z: gerçek kafa yaw'ı}

    var yaw = a.kafa ? rot.z : rot.y;
    var rad = yaw * Math.PI / 180;

    // Baktığın yöne doğru "ileri" kadar kaydır (Minecraft: yön = (-sin, cos))
    var hx = pos.x - Math.sin(rad) * a.ileri;
    var hy = pos.y + a.y;
    var hz = pos.z + Math.cos(rad) * a.ileri;

    var morph = hazirlaMorph(oyuncu, a.kendiSkin);

    world.displayMorph(morph, Math.round(a.sure * 20), hx, hy, hz, yaw, rot.x, Math.round(a.menzil), a.sadeceBen ? oyuncu : null);

    // Hologram oluştu: GM3 ol, hologram süresi bitince eski moda dön
    if (a.gm3)
    {
        gm3Baslat(c, oyuncu, a.sure);
    }
}

// Oyuncuyu GM3 yapar, süre sonunda eski moduna döndürecek sayacı başlatır
function gm3Baslat(c, oyuncu, sureSn)
{
    var st = oyuncu.getStates();

    // Sayaç zaten çalışıyorsa EN BAŞTAKİ modu koru (GM3'ü "eski mod" sanma)
    if (Number(st.getNumber(K_GM3_AKTIF)) !== 1)
    {
        st.setNumber(K_ESKI_MOD, Number(oyuncu.getGameMode()));
        st.setNumber(K_GM3_AKTIF, 1);
    }

    var tok = Number(st.getNumber(K_GM3_TOK)) + 1;

    st.setNumber(K_GM3_TOK, tok);
    oyuncu.setGameMode(3);

    c.setValue("gmAd", String(oyuncu.getName()));
    c.setValue("gmTok", tok);
    c.scheduleScript("gm3Bitir", Math.round(sureSn * 20));
}

// Süre doldu: eski oyun moduna dön
function gm3Bitir(c)
{
    var oyuncu = c.getServer().getPlayer(String(c.getValue("gmAd")));

    if (oyuncu === null || oyuncu === undefined) return;

    var st = oyuncu.getStates();

    // Bu arada yeniden oluşturulduysa bu sayaç iptal, yenisi bitirecek
    if (Number(c.getValue("gmTok")) !== Number(st.getNumber(K_GM3_TOK))) return;
    if (Number(st.getNumber(K_GM3_AKTIF)) !== 1) return;

    oyuncu.setGameMode(Number(st.getNumber(K_ESKI_MOD)));
    st.setNumber(K_GM3_AKTIF, 0);
}

// Oyuncunun şu anki morph'unu sabit bir kopya olarak döndürür (değişince hologram etkilenmesin).
// Özel morph'u yoksa ya da "kendi skinim" seçiliyse hesap skiniyle "blockbuster.player" morph'una düşer.
function hazirlaMorph(oyuncu, kendiSkin)
{
    var mevcutMorph = kendiSkin ? null : oyuncu.getMorph();

    if (mevcutMorph)
    {
        var nbtMetni = mappet.toNBT(mevcutMorph).stringify();

        return mappet.createMorph(nbtMetni);
    }

    return mappet.createMorph('{Skin:"' + oyuncu.getName() + '",Name:"blockbuster.player"}');
}

// ---------------------------------------------------
//  AYAR EKRANI
// ---------------------------------------------------
function ayarEkraniAc(c, oyuncu)
{
    var a = ayarOku(oyuncu);
    var ui = mappet.createUI(c, "ayarHandler").background();

    var baslik = ui.label("Hologram Ayarları");
    baslik.rxy(0.5, 0.5).ry(0.5, -112).wh(240, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    // 1. satır: Süre | Menzil
    ekleAlan(ui, "Süre (saniye)", "sure", String(a.sure), -58, -90, "Hologram kaç saniye kalsın: " + MIN_SURE + " - " + MAX_SURE);
    ekleAlan(ui, "Menzil (blok)", "menzil", String(a.menzil), 58, -90, "Kaç blok uzaktakiler görsün: " + MIN_MENZIL + " - " + MAX_MENZIL);

    // 2. satır: Yükseklik | İleri
    ekleAlan(ui, "Yükseklik", "y", String(a.y), -58, -50, "Başının ne kadar üstünde: " + MIN_Y + " - " + MAX_Y + " blok");
    ekleAlan(ui, "İleri mesafe", "ileri", String(a.ileri), 58, -50, "Baktığın yönde kaç blok önde (negatif = arkada): " + MIN_ILERI + " - " + MAX_ILERI);

    // Seçenekler
    var t1 = ui.toggle("Sadece ben göreyim", a.sadeceBen).id("sadece");
    t1.rxy(0.5, 0.5).ry(0.5, -12).wh(240, 18).anchor(0.5, 0.5);

    var t2 = ui.toggle("Morph yerine hesap skinimi kullan", a.kendiSkin).id("skin");
    t2.rxy(0.5, 0.5).ry(0.5, 10).wh(240, 18).anchor(0.5, 0.5);

    var t3 = ui.toggle("Kafa yönünü kullan (kapalı: gövde yönü)", a.kafa).id("kafa");
    t3.rxy(0.5, 0.5).ry(0.5, 32).wh(240, 18).anchor(0.5, 0.5);

    var t4 = ui.toggle("Hologramken GM3 ol (sonra eski moda dön)", a.gm3).id("gm3");
    t4.rxy(0.5, 0.5).ry(0.5, 54).wh(240, 18).anchor(0.5, 0.5);

    // Durum satırı (yeşil/kırmızı)
    var durum = ui.label("").id("durum");
    durum.rxy(0.5, 0.5).ry(0.5, 76).wh(240, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var kaydet = ui.button("Kaydet").id("kaydet");
    kaydet.rxy(0.5, 0.5).rx(0.5, -58).ry(0.5, 98).wh(114, 20).anchor(0.5, 0.5);

    var olustur = ui.button("Kaydet ve Oluştur").id("olustur");
    olustur.rxy(0.5, 0.5).rx(0.5, 58).ry(0.5, 98).wh(114, 20).anchor(0.5, 0.5);

    var sifirla = ui.button("Varsayılana Dön").id("varsayilan");
    sifirla.rxy(0.5, 0.5).rx(0.5, -58).ry(0.5, 122).wh(114, 20).anchor(0.5, 0.5);

    var kapat = ui.button("Kapat").id("kapat");
    kapat.rxy(0.5, 0.5).rx(0.5, 58).ry(0.5, 122).wh(114, 20).anchor(0.5, 0.5);

    oyuncu.openUI(ui, true);
}

// Etiket + metin kutusu (sayı girişi) ekler. x: yatay kayma, y: etiketin dikey konumu
function ekleAlan(ui, etiket, id, deger, x, y, ipucu)
{
    var l = ui.label(etiket);
    l.rxy(0.5, 0.5).rx(0.5, x).ry(0.5, y).wh(112, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    l.color(0xffffff);

    var k = ui.textbox(deger, 8).id(id);
    k.rxy(0.5, 0.5).rx(0.5, x).ry(0.5, y + 18).wh(112, 20).anchor(0.5, 0.5);
    k.tooltip(ipucu, 0);
}

function durumYaz(uiContext, yazi, renk)
{
    try
    {
        var d = uiContext.get("durum");

        d.label(yazi);
        try { d.color(renk); } catch (err) {}
    }
    catch (err) {}
}

// Ekrandaki değerleri okur ve sınırlara göre düzeltir
function ekrandanOku(data, eski)
{
    return {
        sure: sinirla(sayiOku(data.getString("sure"), eski.sure), MIN_SURE, MAX_SURE),
        menzil: sinirla(sayiOku(data.getString("menzil"), eski.menzil), MIN_MENZIL, MAX_MENZIL),
        y: sinirla(sayiOku(data.getString("y"), eski.y), MIN_Y, MAX_Y),
        ileri: sinirla(sayiOku(data.getString("ileri"), eski.ileri), MIN_ILERI, MAX_ILERI),
        sadeceBen: data.getBoolean("sadece"),
        kendiSkin: data.getBoolean("skin"),
        kafa: data.getBoolean("kafa"),
        gm3: data.getBoolean("gm3")
    };
}

function ayarHandler(c)
{
    var oyuncu = c.getSubject();
    var uiContext = oyuncu.getUIContext();
    var son = uiContext.getLast();
    var data = uiContext.getData();

    if (son === "kapat")
    {
        oyuncu.closeUI();

        return;
    }

    if (son === "varsayilan")
    {
        var st = oyuncu.getStates();

        st.reset(K_SURE);
        st.reset(K_Y);
        st.reset(K_ILERI);
        st.reset(K_MENZIL);
        st.reset(K_SADECE);
        st.reset(K_SKIN);
        st.reset(K_KAFA);
        st.reset(K_GM3);

        // Ekranı varsayılan değerlerle yeniden aç
        ayarEkraniAc(c, oyuncu);

        return;
    }

    if (son !== "kaydet" && son !== "olustur") return;

    var yeni = ekrandanOku(data, ayarOku(oyuncu));

    ayarYaz(oyuncu, yeni);

    if (son === "olustur")
    {
        oyuncu.closeUI();
        hologramOlustur(c, oyuncu, yeni);

        return;
    }

    durumYaz(uiContext, "§a● Ayarlar kaydedildi!", 0x55ff55);
}