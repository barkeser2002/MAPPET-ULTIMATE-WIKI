# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 12/26 · [önceki](_ust-seviye-11.md) · [sonraki](_ust-seviye-13.md)

```javascript
    portal_gecis: [["entity.endermen.teleport", 0.5, 1.6]],
    bolt:         [["entity.shulker.shoot", 0.45, 1.7]],
    lanet:        [["entity.evocation_illager.prepare_attack", 1.0, 0.7], ["entity.elder_guardian.curse", 0.5, 1.2]],
    isin_bas:     [["entity.enderdragon.growl", 0.5, 1.7], ["entity.guardian.attack", 1.0, 0.6]],
    ulti_bas:     [["entity.wither.spawn", 0.5, 0.6], ["entity.evocation_illager.prepare_wololo", 0.9, 0.6]],
    ulti_vurus:   [["entity.lightning.thunder", 2.0, 0.7], ["entity.generic.explode", 1.5, 0.6]]
};
// Paketteki butun ses dosyalari (sunucuya bir kez onceden yuklenir)
var SES_DOSYA = ["mod_ac", "mod_kapa", "ucus_ac", "ucus_kapa", "ucus_dongu", "blink", "shock", "blast_sarj", "blast_atis",
    "patlama", "kalkan_ac", "kalkan_dongu", "kalkan_vurus", "kalkan_kir", "tk_ac", "tk_dongu", "tk_firlat", "bot_cagir",
    "lazer", "portal_ac", "portal_kapa", "portal_gecis", "bolt", "lanet", "isin_bas", "isin_dongu", "ulti_bas", "ulti_vurus"];
var SES_DURUM = { yok: false, yuklendi: false };
// Yere yatik duzlem
var YATAY_U = { x: 1, y: 0, z: 0 };
var YATAY_V = { x: 0, y: 0, z: 1 };
var YUKARI  = { x: 0, y: 1, z: 0 };
// ============================================================================
//  YETKI, DURUM, ENERJI
// ============================================================================
// ============================================================================
//  HUD
// ============================================================================
// Minecraft varsayilan yazi tipinde dar harfler (digerleri 6 piksel ilerler)
var DAR = { "i": 2, "l": 3, "t": 4, "I": 4, "f": 5, "k": 5, " ": 4, ".": 2, ",": 2, ":": 2, "!": 2, "|": 2,
            "'": 3, "(": 5, ")": 5, "<": 5, ">": 5, "*": 5 };
```
