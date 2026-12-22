# havalinis.js — üst seviye kod

[← havalinis.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    // Code...
    var s = c.getSubject();
}// ============================================================================
// GUA - TOPRAK BUKME  (Mappet 1.12.2 / Nashorn)  -- Skill / Custom Item trigger
// Tetiklendiginde (ayagin altinda blok varsa): 10 blok yaricapta 5 TNT gucunde
// patlama, zeminde sig yarik, tum canlilara 100 hasar, 10 sn sonra yarik kapanir.
// BU SCRİPTİ OYUNCUADI DIŞINDA BAŞKASI KULLANIRSA 1 GÜN RP YASAĞI
// Kurulum : Mappet > Scripts > "gua-toprakbukme" olarak kaydet.
// Calistir: Skill menu / custom item trigger -> Script: gua-toprakbukme, Function: main
//           Test: /mp script exec <oyuncu> gua-toprakbukme
// ============================================================================
var CFG = {
    RADIUS: 6,               // etki yaricapi (blok)
    TNT_POWER: 1.0,           // patlama gucu
    DAMAGE: 20.0,            // canlilara hasar
    RESTORE_TICKS: 200,       // 10 saniye = 200 tick
    CRACK_DEPTH_MAX: 1,       // yarigin merkezdeki derinligi
    CRACK_BRANCHES: 2,        // merkezden cikan catlak kolu sayisi
    COOLDOWN_TICKS: 60,       // oyuncu basina bekleme (3 sn), 0 = kapali
    HURT_CASTER: false,       // kullanan oyuncu da hasar alsin mi
    // Kirilmayacak bloklar
    UNBREAKABLE: ["minecraft:bedrock", "minecraft:barrier", "minecraft:end_portal_frame",
                  "minecraft:command_block", "minecraft:chain_command_block",
                  "minecraft:repeating_command_block", "minecraft:structure_block"]
};
```
