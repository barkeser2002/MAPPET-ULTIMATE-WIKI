/*
 * eskort-gorevi.js
 * Oyuncuyu takip eden NPC'yi pusulardan geçirip hedefe ulaştırma görevi.
 *
 * Bağlama (kervancı NPC'sinin tetikleyicileri):
 *   NPC etkileşim tetikleyicisi -> fonksiyon "basla"
 *   NPC tik tetikleyicisi       -> fonksiyon "tik", Sıklık 10
 *   NPC ölüm tetikleyicisi      -> fonksiyon "oldu"
 * NPC'nin iki durumu olmalı: "default" (yerinde bekler) ve "takip" (Hedefi takip et: @p).
 * Tetikleyiciler durumun içinde saklanır: "takip" durumunu bitmiş "default" durumunun kopyasından yap.
 * Ölünce geri gelmesi için panelde Yeniden doğma açık olmalı.
 */

var AD = "Kervancı Yusuf";
var BASLANGIC = { x: 100.5, y: 64, z: 0.5 };            // kervancının beklediği yer
var HEDEF = { x: 300, y: 64, z: -120, r: 5 };
var KOPMA = 24;                         // oyuncu bu kadar uzaklaşırsa geri sayım başlar
var KOPMA_SN = 10;
var SURE_DK = 10;
var ODUL = { esya: "minecraft:gold_ingot", adet: 8 };

// Kervancı bu noktalardan geçerken bir kez tetiklenir
var PUSULAR = [
    { x: 180, z: -40, r: 8, npc: "haydut", adet: 2, soz: "Çalıların arkasında biri var!" },
    { x: 245, z: -90, r: 8, npc: "haydut", adet: 3, soz: "Yine mi bunlar! Beni koru!" }
];

function basla(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var veri = npc.getEntityData();
    var yolcu = String(veri.getString("eskort"));

    if (yolcu)
    {
        soyle(p, yolcu === String(p.getName()) ? "Yola devam, arkandayım." : "Bana zaten " + yolcu + " eşlik ediyor.");
        return;
    }

    // Bir yere itilmiş ya da iple çekilmişse önce yerine döner: hedefin dibinde başlatılamaz
    npc.setPosition(BASLANGIC.x, BASLANGIC.y, BASLANGIC.z);
    veri.setString("eskort", p.getName());
    veri.setString("haydutlar", "[]");
    veri.setInt("pusu", 0);
    veri.setInt("kopuk", 0);
    veri.setDouble("bitis", Date.now() + SURE_DK * 60000);

    npc.setNpcState("takip");
    npc.follow(p.getName());
    soyle(p, "Tamam, sen önden yürü. Uzaklaşma, tek başıma kalırsam geri dönerim.");
}

function tik(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC()) return;

    var veri = npc.getEntityData();
    var ad = String(veri.getString("eskort"));

    if (!ad)
    {
        // Eskort sırasında ölüp yeniden doğan kervancı "takip" durumunda gelir: yerine gönder
        if (String(npc.getNpcState()) === "takip") yerineDon(npc);
        return;
    }

    var sunucu = c.getServer();
    var p = sunucu.isOnline(ad) ? sunucu.getPlayer(ad) : null;

    if (Date.now() > veri.getDouble("bitis")) { bitir(c, npc, p, false, "Hava karardı, bugün olmayacak."); return; }

    var yakin = p && p.getHp() > 0 && p.getDimension() === npc.getDimension() && p.isEntityInRadius(npc, KOPMA);

    if (!yakin)
    {
        var kopuk = veri.getInt("kopuk") + 1;               // tik saniyede 2 kez çalışır

        veri.setInt("kopuk", kopuk);

        if (p) p.sendActionBar("§cKervancıdan uzaklaştın! " + Math.max(0, KOPMA_SN - Math.floor(kopuk / 2)));
        if (kopuk >= KOPMA_SN * 2) bitir(c, npc, p, false, "Tek başıma gidemem, geri dönüyorum!");
        return;
    }

    veri.setInt("kopuk", 0);

    var y = npc.getPosition();
    var kalan = uzaklik(y, HEDEF);

    if (kalan <= HEDEF.r) { bitir(c, npc, p, true, "Vardık! Sensiz bu yolu aşamazdım."); return; }

    p.sendActionBar("§e" + AD + " §c" + Math.ceil(npc.getHp()) + "❤ §7| §f" + Math.round(kalan) + " m");
    pusuKur(c, npc, p, veri, y);
}

function pusuKur(c, npc, p, veri, y)
{
    var sira = veri.getInt("pusu");
    var pusu = PUSULAR[sira];

    if (!pusu || uzaklik(y, pusu) > pusu.r) return;

    veri.setInt("pusu", sira + 1);
    soyle(p, pusu.soz);
    p.playStaticSound("minecraft:entity.vindication_illager.ambient", 1, 0.8);

    var haydutlar = JSON.parse(String(veri.getString("haydutlar")) || "[]");

    for (var i = 0; i < pusu.adet; i++)
    {
        var aci = Math.PI * 2 * i / pusu.adet;
        var dusman = c.getWorld().spawnNpc(pusu.npc, y.x + Math.cos(aci) * 7, y.y + 1, y.z + Math.sin(aci) * 7);

        if (!dusman) continue;

        haydutlar.push(String(dusman.getUniqueId()));
        dusman.setTarget(i % 2 === 0 ? p : npc);
    }

    veri.setString("haydutlar", JSON.stringify(haydutlar));
}

function oldu(c)
{
    var npc = c.getSubject();
    var ad = npc ? String(npc.getEntityData().getString("eskort")) : "";

    if (ad) haydutlariSil(c, npc);
    if (!ad || !c.getServer().isOnline(ad)) return;

    var p = c.getServer().getPlayer(ad);

    p.sendTitle("§cGörev başarısız");
    p.sendSubtitle("§7" + AD + " öldü");
}

function yerineDon(npc)
{
    npc.setTarget(null);
    npc.setNpcState("default");
    npc.setHp(npc.getMaxHp());
    npc.setPosition(BASLANGIC.x, BASLANGIC.y, BASLANGIC.z);
}

// Pusudan sağ kalanlar yolda birikmesin
function haydutlariSil(c, npc)
{
    var liste = JSON.parse(String(npc.getEntityData().getString("haydutlar")) || "[]");

    for (var i = 0; i < liste.length; i++)
    {
        var h = c.getServer().getEntity(liste[i]);

        if (h) h.remove();
    }
}

// Her çıkış yolu buradan geçer
function bitir(c, npc, p, basarili, soz)
{
    haydutlariSil(c, npc);
    npc.getEntityData().setString("eskort", "");
    yerineDon(npc);

    if (!p) return;

    soyle(p, soz);

    if (!basarili) { p.sendActionBar("§cEskort başarısız"); return; }

    p.getStates().add("eskort.kervanci", 1);                // Mappet görevinde: state("eskort.kervanci", subject) >= 1
    p.giveItem(mappet.createItem(ODUL.esya, ODUL.adet), true, true);
    p.sendTitle("§aEskort tamamlandı");
    p.playStaticSound("minecraft:ui.toast.challenge_complete", 0.7, 1);
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dz * dz);
}

function soyle(p, metin)
{
    p.send("§6[" + AD + "] §f" + metin);
}
