# Örnek: Ses tahtası

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ses-tahtasi.md) · [sonraki](ses-tahtasi-3.md)

## Kod

```javascript
// SES TAHTASI - Ses adlarını arar, seviye ve perdeyle dener, kod satırını sohbete yazar.
// Kurulum: main fonksiyonunu bir tuşa bağla. Script yazarken doğru sesi bulmak içindir.

var SESLER = [
    "block.note.harp", "block.note.pling", "block.note.bass", "block.note.hat", "block.note.chime",
    "block.anvil.land", "block.glass.break", "block.end_portal.spawn", "block.portal.travel",
    "block.portal.trigger", "block.enchantment_table.use", "block.fire.extinguish", "block.chest.open",
    "entity.player.levelup", "entity.experience_orb.pickup", "entity.item.pickup", "entity.item.break",
    "entity.generic.explode", "entity.lightning.thunder", "entity.firework.launch", "entity.firework.blast",
    "entity.endermen.teleport", "entity.enderdragon.growl", "entity.wither.spawn", "entity.blaze.shoot",
    "entity.villager.yes", "entity.villager.no", "entity.arrow.hit_player", "ui.button.click",
    "ui.toast.challenge_complete"
];
var W = 300, H = 196;

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function suz(arama)
{
    var q = String(arama).toLowerCase().trim();
    var s = SESLER.filter(function (ad) { return q === "" || ad.indexOf(q) >= 0; });

    return s.length > 0 ? s : ["(yok)"];
}
```
