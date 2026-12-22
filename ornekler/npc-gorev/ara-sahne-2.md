# Örnek: Ara sahne

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](ara-sahne.md) · [sonraki](ara-sahne-3.md)

## Kod (devamı)

```javascript
// t: sahne başından bu yana geçen tik (20 = 1 sn). Küçükten büyüğe sırala.
var ADIMLAR = [
    { t: 0,   kamera: { x: 204.5, y: 72, z: 298.5, yaw: -90, pitch: 15 } },
    { t: 5,   baslik: "§6Taht Odası", alt: "§7Aynı gece" },
    { t: 50,  yuru: { kim: "casus", x: 210.5, y: 70, z: 301.5, sure: 50 } },
    { t: 105, soz: "§eKral: §fGeç kaldın. Ne öğrendin?", sure: 60 },
    { t: 165, kamera: { x: 212.5, y: 71, z: 303.5, yaw: 150, pitch: 5 } },
    { t: 170, soz: "§8Casus: §fSarayda bir hain var majesteleri.", sure: 60 },
    { t: 230, ses: "minecraft:entity.lightning.thunder" },
    { t: 235, soz: "§eKral: §f...Adını söyle.", sure: 50 },
    { t: 290, efekt: { tur: "largesmoke", x: 210.5, y: 71, z: 301.5, adet: 40 } },
    { t: 292, kaldir: "casus" },
    { t: 300, soz: "§eKral: §fMUHAFIZLAR!", sure: 40 }
];
var BITIS = 350;
var AKTOR_TIKI = 10;                                    // kamera gidip sahne bölgesi yüklendikten sonra çağrılırlar
var STATE = "sahne.taht_odasi";                         // izleyen oyuncuda 1 olur

function basla(c)
{
    var p = c.getPlayer();

    if (!p || oku(p.getName())) return;                 // zaten izliyor

    var y = p.getPosition();

    // Geri dönüş bilgisi state'e yazılır: sahnenin ortasında çıkan oyuncu girişte eski hâline döner
    p.getStates().setString("sahne.geri", JSON.stringify({ x: y.x, y: y.y, z: y.z, yaw: p.getYaw(), pitch: p.getPitch(), mod: p.getGameMode() }));
    p.setGameMode(3);
    yaz(p.getName(), { t: 0, sira: 0, soz: "", sozBitis: 0, aktor: {} });
    dongu(c);
}
```
