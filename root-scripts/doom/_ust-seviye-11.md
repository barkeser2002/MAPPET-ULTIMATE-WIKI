# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 11/19 · [önceki](_ust-seviye-10.md) · [sonraki](_ust-seviye-12.md)

```javascript
    kalkan_ac:    [["block.end_portal_frame.fill", 0.9, 0.6], ["item.shield.block", 0.5, 0.6]],
    kalkan_vurus: [["block.glass.hit", 0.7, 1.6]],
    kalkan_kir:   [["block.glass.break", 1.2, 0.7]],
    tk_ac:        [["entity.illusion_illager.cast_spell", 0.9, 1.2]],
    tk_firlat:    [["entity.wither.shoot", 0.7, 1.4]],
    bot_cagir:    [["block.anvil.place", 0.7, 0.6], ["entity.zombie_villager.converted", 0.6, 1.4]],
    lazer:        [["entity.shulker.shoot", 0.5, 1.7]],
    portal_ac:    [["block.end_portal.spawn", 0.35, 1.6], ["block.portal.trigger", 0.4, 1.8]],
    portal_kapa:  [["block.fire.extinguish", 0.6, 1.4]],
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
```
