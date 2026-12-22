# Kopya kâğıdı: Varlık adları (1.12.2)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](varlik-adlari-2.md)

Kimlik `minecraft:` önekiyle yazılır: `c.getWorld().spawnEntity("minecraft:zombie", x, y, z)`. `getEntityId()` aynı biçimde döner. Komuttaki `@e[type=zombie]` aynı adları kullanır.

## Çağırırken

- Ad yanlışsa ya da oradaki bölge yüklü değilse `spawnEntity` hata vermez, `null` döner. Sonucu sına.
- `spawnEntity` ile gelen iskelet yaysız, zombi domuz adam kılıçsız doğar; doğal doğuş donanımı verilmez. Donanımı `setMainItem` ile ya da NBT ile ver.
- Yıldırım bu listede yoktur. Komutla çağır: `c.executeCommand("summon lightning_bolt " + x + " " + y + " " + z)`.
- Oyuncuda `getEntityId()` boş yazı verir. Oyuncuyu `isPlayer()` ile, Mappet NPC'sini (`mappet:npc`) `isNPC()` ile ayır.

## Adı farklı olanlar

| Varlık | 1.12.2 adı | Yeni sürümdeki ad (burada yok) |
| --- | --- | --- |
| Zombi domuz adam | `zombie_pigman` | `zombified_piglin` |
| Demir golem | `villager_golem` | `iron_golem` |
| Kar golemi | `snowman` | `snow_golem` |
| Büyücü (evoker) | `evocation_illager` | `evoker` |
| Baltalı (vindicator) | `vindication_illager` | `vindicator` |
| İllüzyoncu | `illusion_illager` | `illusioner` |
| Yerden çıkan dişler | `evocation_fangs` | `evoker_fangs` |
| Deneyim küresi | `xp_orb` | `experience_orb` |
| Deneyim şişesi (atılan) | `xp_bottle` | `experience_bottle` |
| Havai fişek | `fireworks_rocket` | `firework_rocket` |
| Ender kristali | `ender_crystal` | `end_crystal` |
| Ender gözü (atılan) | `eye_of_ender_signal` | `eye_of_ender` |

1.10 ve öncesinin adları da (`PigZombie`, `LavaSlime`, `VillagerGolem`, `PrimedTnt`) geçmez.
