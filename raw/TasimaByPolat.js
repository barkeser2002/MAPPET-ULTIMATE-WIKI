/*
 * MORPH AKTAR - Mappet 1.12.2
 * Script adı: morph_aktar
 *
 * Scripti çalıştırınca (1. çalıştırma - BAŞLAT):
 *   - Sana en yakın oyuncu bulunur.
 *   - O oyuncunun morphu, üzerindeki morphun "anchor" limbine YENİ bir body part olarak eklenir.
 *     (Morphunda zaten anchor'a bağlı parçalar varsa onlara dokunulmaz.)
 *     (Hedefin morphu yoksa parça eklenmez; gamemode ve teleport yine uygulanır.)
 *   - O oyuncu otomatik olarak gamemode 3'e (spectator) alınır.
 *   - O oyuncu, her 5 tickte bir sana teleport edilir.
 *   - Eski morphun kaydedilir.
 *
 * Scripti tekrar çalıştırınca (2. çalıştırma - DURDUR):
 *   - O oyuncu gamemode 0'a (survival) alınır.
 *   - Teleport döngüsü durur.
 *   - Senin morphun eski haline döner.
 *
 * anchorTemizle: Anchor limbindeki SON body part'ı (en son eklenen) kaldırır.
 */

var MENZIL = 3;               // (bakilanVarlik yardımcısı için) bakma menzili
var MAKS_MESAFE = 3;          // en yakın oyuncu en fazla kaç blok uzakta aranır (0 = sınırsız)
var TP_ARALIK = 5;             // kaç tickte bir teleport
var BASLAT_GM = 3;             // başlatınca hedefin gamemode'u (3 = spectator)
var DURDUR_GM = 0;             // durdurunca hedefin gamemode'u (0 = survival)

// Oyuncunun state'lerinde tutulan değerler
var STATE_AKTIF = "ma_aktif";
var STATE_HEDEF = "ma_hedef";
var STATE_ESKI_MORPH = "ma_eski_morph";
var STATE_DONGU = "ma_dongu";   // teleport döngüsünün kimliği (eski döngüleri durdurmak için)
var ANCHOR_LIMB = "anchor";    // hedef morphun takılacağı limb

// Eklenecek yeni anchor parçasının dönüşü (R) ve konumu (T)
var YENI_PARCA_NBT = '{R:[57.000008f,180.0f,0.0f],T:[0.31755114f,-0.44712448f,1.9816611f],Limb:"anchor"}';

// Anchor'a bağlı morpha uygulanacak poz (kolların açık durması vb.).
// Hedefin morphunun kendi pozu yerine bu poz kullanılır.
var ANCHOR_POZU_UYGULA = true;
var ANCHOR_POZU_NBT = '{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[30.0f,0.0f,-15.0f]},left_leg:{P:[2.0f,-12.0f,0.0f],R:[-15.0f,15.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f],R:[30.0f,0.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f],R:[63.0f,0.0f,0.0f]},left_arm:{P:[5.5f,-2.0f,0.0f],R:[30.0f,0.0f,15.0f]},right_leg:{P:[-2.0f,-12.0f,0.0f],R:[-15.0f,-15.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,15.96875f,-1.25f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}}';

// SENİN morphuna uygulanacak poz (el/kol duruşu, anchor eğimi).
// true iken morphunun kendi CustomPose'u bu pozla değiştirilir.
var OYUNCU_POZU_UYGULA = true;
var OYUNCU_POZU_NBT = '{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[15.0f,0.0f,0.0f]},left_leg:{P:[2.0f,-12.0f,0.0f],R:[30.0f,0.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f]},left_arm:{P:[5.5f,-2.5082335f,-0.50823295f],R:[45.0f,0.0f,0.0f],F:1b},right_leg:{P:[-2.0f,-12.0f,0.0f],R:[15.0f,0.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,15.03125f,0.0f],R:[-18.000002f,0.0f,1.2E-5f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}}';

// true yaparsan script önce seni aşağıdaki morpha dönüştürür, sonra anchor'a hedefi ekler.
// false iken (varsayılan) üzerindeki morph kullanılır ve morphun değişmez.
var KENDINI_BU_MORPHA_DONUSTUR = false;

var OYUNCU_MORPHU_NBT = '{Animation:{Interp:11,Animates:1b},CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[15.0f,0.0f,0.0f]},left_leg:{P:[2.0f,-12.0f,0.0f],R:[30.0f,0.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f]},left_arm:{P:[5.5f,-2.5082335f,-0.50823295f],R:[45.0f,0.0f,0.0f],F:1b},right_leg:{P:[-2.0f,-12.0f,0.0f],R:[15.0f,0.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,15.03125f,0.0f],R:[-18.000002f,0.0f,1.2E-5f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},BodyParts:[{R:[57.000008f,180.0f,0.0f],T:[0.31755114f,-0.44712448f,1.9816611f],Limb:"anchor",Morph:{Animation:{Interp:11,Animates:1b},CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-5.5f,-2.0f,0.0f],R:[30.0f,0.0f,-15.0f]},left_leg:{P:[2.0f,-12.0f,0.0f],R:[-15.0f,15.0f,0.0f]},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f],R:[30.0f,0.0f,0.0f]},bodywear:{P:[0.0f,-6.0f,0.0f]},head:{P:[0.0f,8.0f,0.0f],R:[63.0f,0.0f,0.0f]},left_arm:{P:[5.5f,-2.0f,0.0f],R:[30.0f,0.0f,15.0f]},right_leg:{P:[-2.0f,-12.0f,0.0f],R:[-15.0f,-15.0f,0.0f]},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,15.96875f,-1.25f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,Abilities:["fly","night_vision"],Updates:1b,HP:500,Attack:"null",Hostile:1b},Name:"blockbuster.eyes/alex",ForcedSettings:1b}}],Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,Abilities:["fly","night_vision"],Updates:1b,HP:500,Attack:"null",Hostile:1b},Name:"blockbuster.eyes/alex",ForcedSettings:1b}';

function main(c) {
    var player = oyuncuyuBul(c);

    if (player == null || !player.isPlayer()) {
        return;
    }

    var states = player.getStates();

    // Zaten aktifse: durdur, değilse: başlat
    if (states.has(STATE_AKTIF) && states.getNumber(STATE_AKTIF) == 1) {
        durdur(c, player, states);
    } else {
        baslat(c, player, states);
    }
}

// ---------- BAŞLAT ----------
function baslat(c, player, states) {
    // 1) Üzerindeki morph
    var benimMorph = player.getMorph();

    if (benimMorph == null && !KENDINI_BU_MORPHA_DONUSTUR) {
        return;
    }

    // 2) En yakın oyuncu
    var hedef = enYakinOyuncu(c, player);

    if (hedef == null) {
        return;
    }

    // Hedefin morphu olmayabilir (düz oyuncu). Bu durumda anchor'a parça eklenmez,
    // ama gamemode ve teleport işlemleri yine de yapılır.
    var hedefMorph = hedef.getMorph();

    // 3) Eski morphunu kaydet (durdurunca geri yüklenecek). Morph yoksa boş metin.
    var eskiMorph = benimMorph != null ? "" + benimMorph.toNBT().toString() : "";

    // 4) NBT'leri hazırla
    var kokMetni = KENDINI_BU_MORPHA_DONUSTUR ? OYUNCU_MORPHU_NBT : eskiMorph;
    var kok = mappet.createCompound(kokMetni);
    var hedefNbt = hedefMorph != null ? mappet.createCompound("" + hedefMorph.toNBT().toString()) : null;

    if (kok == null || (hedefMorph != null && hedefNbt == null)) {
        return;
    }

    // Senin morphuna poz uygula
    if (OYUNCU_POZU_UYGULA) {
        kok.setCompound("CustomPose", mappet.createCompound(OYUNCU_POZU_NBT));
    }

    // Hedefin morphuna sabit anchor pozunu uygula
    if (ANCHOR_POZU_UYGULA && hedefNbt != null) {
        hedefNbt.setCompound("CustomPose", mappet.createCompound(ANCHOR_POZU_NBT));
    }

    // 5) Mevcut body part'ları AYNEN koru, sonuna yeni bir anchor parçası ekle
    var parcaMetinleri = [];

    if (kok.has("BodyParts")) {
        var parcalar = kok.getList("BodyParts");

        for (var i = 0; i < parcalar.size(); i++) {
            parcaMetinleri.push("" + parcalar.getCompound(i).stringify());
        }
    }

    if (hedefNbt != null) {
        var yeni = mappet.createCompound(YENI_PARCA_NBT);
        yeni.setCompound("Morph", hedefNbt);
        parcaMetinleri.push("" + yeni.stringify());
    }

    if (parcaMetinleri.length > 0) {
        kok.setList("BodyParts", listeOlustur(parcaMetinleri));
    }

    // 6) Durumu kaydet
    var hedefAd = "" + hedef.getName();

    states.setNumber(STATE_AKTIF, 1);
    states.setString(STATE_HEDEF, hedefAd);
    states.setString(STATE_ESKI_MORPH, eskiMorph);

    // 7) Morphu uygula, hedefi spectator yap, teleport döngüsünü başlat
    player.setMorph(mappet.createMorph(kok));

    c.executeCommand("gamemode " + BASLAT_GM + " " + hedefAd);

    // Teleport döngüsü: hemen bir kez ışınla, sonra her TP_ARALIK tickte tekrarla
    var donguId = Math.floor(Math.random() * 1000000) + 1;
    states.setNumber(STATE_DONGU, donguId);

    c.executeCommand(tpKomutu(hedefAd, player.getName()));
    tpDongusu(c, player, hedefAd, donguId);

}

// ---------- DURDUR ----------
function durdur(c, player, states) {
    var hedefAd = states.getString(STATE_HEDEF);
    var eskiMorph = states.getString(STATE_ESKI_MORPH);

    // Teleport döngüsünü durdur (döngü, state sıfırlanınca kendiliğinden biter).
    // Eski sürümden kalmış tekrarlı komut varsa onu da temizle.
    player.removeRepeatingCommand(tpKomutu(hedefAd, player.getName()));

    // Hedefi survival'a al
    if (hedefAd != "") {
        c.executeCommand("gamemode " + DURDUR_GM + " " + hedefAd);
    }

    // Eski morphunu geri yükle (kayıt boşsa morphsuz haline dön)
    if (eskiMorph == "") {
        player.setMorph(null);
    } else {
        player.setMorph(mappet.createMorph(mappet.createCompound(eskiMorph)));
    }

    // Durumu temizle
    states.reset(STATE_AKTIF);
    states.reset(STATE_HEDEF);
    states.reset(STATE_ESKI_MORPH);
    states.reset(STATE_DONGU);

}

/*
 * "Ben" kim? Saldırı (on attack) gibi tetikleyicilerde iki taraf vardır:
 *   subject = olaydaki birinci varlık, object = ikinci varlık.
 * Senin tetikleyicinde vurulan kişi "subject" olarak geldiği için, vuran sen "object" oluyorsun.
 * Başka bir tetikleyicide (komut, tuş vb.) sen subject isen BEN_KIM = "subject" yap.
 */
var BEN_KIM = "object";

function oyuncuyuBul(c) {
    var birinci = BEN_KIM == "object" ? c.getObject() : c.getSubject();
    var ikinci = BEN_KIM == "object" ? c.getSubject() : c.getObject();

    if (birinci != null && birinci.isPlayer()) {
        return birinci;
    }

    // Seçilen taraf oyuncu değilse (ör. object yok), diğer taraf oyuncuysa onu kullan
    if (ikinci != null && ikinci.isPlayer()) {
        return ikinci;
    }

    return null;
}

/*
 * Her TP_ARALIK tickte hedefi sana ışınlayan döngü. scheduleScript ile kendini yeniden
 * planlar. Script durdurulunca (state sıfırlanınca) ya da yeni bir döngü başlayınca biter.
 */
function tpDongusu(c, player, hedefAd, donguId) {
    c.scheduleScript(TP_ARALIK, function (ev) {
        var st = player.getStates();

        if (st.getNumber(STATE_AKTIF) != 1 || st.getNumber(STATE_DONGU) != donguId) {
            return;   // durduruldu ya da başka döngü devraldı
        }

        ev.executeCommand(tpKomutu(hedefAd, player.getName()));
        tpDongusu(ev, player, hedefAd, donguId);
    });
}

/* Hedefin sana ışınlanma komutu (başlatırken ve durdururken birebir aynı metin olmalı). */
function tpKomutu(hedefAd, benimAd) {
    return "tp " + hedefAd + " " + benimAd;
}

/* Aynı boyutta, senden başka en yakın oyuncuyu döndürür (yoksa null). */
function enYakinOyuncu(c, player) {
    var liste = null;

    try {
        liste = c.getServer().getAllPlayers();
    } catch (e) {
        return null;
    }

    if (liste == null) {
        return null;
    }

    var adet = (typeof liste.size === "function") ? liste.size() : liste.length;
    var benimPoz = player.getPosition();
    var enYakin = null;
    var enKisa = 0;

    for (var i = 0; i < adet; i++) {
        var aday = (typeof liste.get === "function") ? liste.get(i) : liste[i];

        if (aday == null || aday.isSame(player)) {
            continue;
        }

        if (aday.getDimension() != player.getDimension()) {
            continue;
        }

        var mesafe = benimPoz.subtract(aday.getPosition()).length();

        if (MAKS_MESAFE > 0 && mesafe > MAKS_MESAFE) {
            continue;
        }

        if (enYakin == null || mesafe < enKisa) {
            enYakin = aday;
            enKisa = mesafe;
        }
    }

    return enYakin;
}

/* Anchor limbindeki SON body part'ı (en son eklenen) kaldırır. */
function anchorTemizle(c) {
    var player = oyuncuyuBul(c);

    if (player == null || !player.isPlayer()) {
        return;
    }

    var benimMorph = player.getMorph();

    if (benimMorph == null) {
        return;
    }

    var kok = mappet.createCompound("" + benimMorph.toNBT().toString());

    if (kok == null || !kok.has("BodyParts")) {
        return;
    }

    var parcalar = kok.getList("BodyParts");

    // Sondan başa doğru ilk anchor parçasını bul
    var silinecek = -1;

    for (var i = parcalar.size() - 1; i >= 0; i--) {
        if (parcalar.getCompound(i).getString("Limb") == ANCHOR_LIMB) {
            silinecek = i;
            break;
        }
    }

    if (silinecek == -1) {
        return;
    }

    var kalan = [];

    for (var j = 0; j < parcalar.size(); j++) {
        if (j != silinecek) {
            kalan.push("" + parcalar.getCompound(j).stringify());
        }
    }

    kok.setList("BodyParts", listeOlustur(kalan));
    player.setMorph(mappet.createMorph(kok));
}

/* SNBT metinlerinden oluşan diziden INBTList üretir. */
function listeOlustur(metinler) {
    var gecici = mappet.createCompound("{L:[" + metinler.join(",") + "]}");
    return gecici.getList("L");
}

/* Oyuncunun baktığı varlığı döndürür, yoksa null. */
function bakilanVarlik(player) {
    var rt = player.rayTrace(MENZIL);

    if (rt != null && rt.isEntity()) {
        return rt.getEntity();
    }

    return null;
}