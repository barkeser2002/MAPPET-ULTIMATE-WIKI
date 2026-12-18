# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 10/19 · [önceki](_ust-seviye-9.md) · [sonraki](_ust-seviye-11.md)

```javascript
            if (YET[i].fn === fn && !YET[i].harf) YET[i].harf = typeof t === "number" ? "#" + t : String(t).toUpperCase();
        }
    }
})();
// Renkler (reddust icin 0-1; kirmizi asla tam 0 olmaz)
var RENK = {
    yesil:   [0.05, 1.0, 0.45],
    acik:    [0.55, 1.0, 0.8],
    turkuaz: [0.01, 0.9, 0.85],
    mavi:    [0.15, 0.6, 1.0],
    beyaz:   [1.0, 1.0, 1.0],
    koyu:    [0.02, 0.4, 0.2],
    gri:     [0.55, 0.6, 0.6]
};
// Anlik durum: uuid -> nesne. Sunucu kapaninca silinir (enerji dolu baslar).
var RT = {};
var PT = {};
// ============================================================================
//  KUCUK YARDIMCILAR
// ============================================================================
// ============================================================================
//  PARCACIK ve SES
// ============================================================================
// ----------------------------------------------------------------------------
//  OZEL SESLER  (Mappet ses sistemi: playAudio; dosyalar world/mappet/sounds/doom/<ad>.ogg)
// ----------------------------------------------------------------------------
// ad -> ozel ses calmazsa yerine calan Minecraft sesleri [ses, siddet, perde]
var SES = {
    mod_ac:       [["block.enchantment_table.use", 1.0, 0.7], ["entity.illusion_illager.prepare_mirror", 0.7, 1.3]],
    mod_kapa:     [["block.piston.contract", 0.8, 0.6], ["block.fire.extinguish", 0.5, 0.7]],
    ucus_ac:      [["entity.firework.launch", 0.8, 0.7]],
    ucus_kapa:    [["block.piston.contract", 0.6, 1.5]],
    blink:        [["entity.endermen.teleport", 0.9, 1.4]],
    shock:        [["entity.lightning.impact", 0.7, 1.7]],
    blast_atis:   [["entity.blaze.shoot", 0.9, 0.9]],
    patlama:      [["entity.generic.explode", 1.2, 1.0]],
```
