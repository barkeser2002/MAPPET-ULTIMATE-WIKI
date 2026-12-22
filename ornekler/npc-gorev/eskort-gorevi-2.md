# Örnek: Eskort görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](eskort-gorevi.md) · [sonraki](eskort-gorevi-3.md)

## Kod (devamı)

```javascript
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
```
