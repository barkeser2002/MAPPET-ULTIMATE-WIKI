# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 11/26 · [önceki](_ust-seviye-10.md) · [sonraki](_ust-seviye-12.md)

```javascript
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
    kalkan_ac:    [["block.end_portal_frame.fill", 0.9, 0.6], ["item.shield.block", 0.5, 0.6]],
    kalkan_vurus: [["block.glass.hit", 0.7, 1.6]],
    kalkan_kir:   [["block.glass.break", 1.2, 0.7]],
    tk_ac:        [["entity.illusion_illager.cast_spell", 0.9, 1.2]],
    tk_firlat:    [["entity.wither.shoot", 0.7, 1.4]],
    bot_cagir:    [["block.anvil.place", 0.7, 0.6], ["entity.zombie_villager.converted", 0.6, 1.4]],
    lazer:        [["entity.shulker.shoot", 0.5, 1.7]],
    portal_ac:    [["block.end_portal.spawn", 0.35, 1.6], ["block.portal.trigger", 0.4, 1.8]],
    portal_kapa:  [["block.fire.extinguish", 0.6, 1.4]],
```
