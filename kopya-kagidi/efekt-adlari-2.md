# Kopya kâğıdı: Efekt adları (1.12.2)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](efekt-adlari.md) · [sonraki](efekt-adlari-3.md)

| Ad | Ne zaman |
| --- | --- |
| `entity.generic.explode` | Patlama. Arşivde en çok kullanılan ses (14 script). |
| `entity.player.levelup` | Başarı, ödül, seviye atlama |
| `entity.experience_orb.pickup` | Küçük onay, sayaç artışı |
| `block.note.pling`, `block.note.bass` | Menü onayı, hata uyarısı |
| `entity.villager.no`, `entity.villager.yes` | Reddetme, kabul |
| `ui.button.click` | Menü tıklaması |
| `entity.endermen.teleport` | Işınlanma, atılma |
| `block.portal.ambient`, `block.portal.travel` | Uğultu, geçiş |
| `entity.lightning.thunder` | Gök gürültüsü |
| `entity.wither.spawn`, `entity.enderdragon.growl` | Büyük olay, tehdit |
| `item.shield.block` | Darbeyi engelleme |
| `block.anvil.land`, `block.glass.break` | Ağır çarpma, kırılma |
| `entity.firework.launch`, `entity.firework.blast` | Fırlatma, patlama |

Çalma yolları: [ses çalma](../rehberler/efektler/ses-calma.md).

## İksir etkileri

`mappet.getPotion("ad")` ile alınır; yanlış ad `null` verir.

| Ad | Etki | Ad | Etki |
| --- | --- | --- | --- |
| `speed` | Hız | `slowness` | Yavaşlık |
| `strength` | Güç | `weakness` | Zayıflık |
| `jump_boost` | Zıplama | `levitation` | Havaya yükselme |
| `regeneration` | Can yenileme | `poison` | Zehir |
| `resistance` | Hasar direnci | `wither` | Soldurma |
| `fire_resistance` | Ateş direnci | `blindness` | Körlük |
| `night_vision` | Gece görüşü | `nausea` | Bulantı |
| `invisibility` | Görünmezlik | `glowing` | Parlama |
| `haste` | Kazma hızı | `mining_fatigue` | Kazma yorgunluğu |
| `absorption` | Ek kalp | `hunger` | Açlık |
| `water_breathing` | Suda nefes | `instant_health`, `instant_damage` | Anlık can, anlık hasar |
