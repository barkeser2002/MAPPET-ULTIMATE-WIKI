# Kopya kâğıdı: NPC

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](npc.md) · [sonraki](npc-3.md)

## Ayarlar ne zaman işler

| Hemen işleyenler | Değer |
| --- | --- |
| `setDamage(8)` | Vuruş hasarı (varsayılan 2) |
| `setInvincible(true)` | Hasar almaz; yaratıcı kipteki oyuncu yine vurur |
| `setKillable(false)` | Hasar alır, canı bitmez |
| `canFallDamage(false)` | Düşünce hasar almaz |
| `setImmovable(true)` | Üstüne yürüyen itemez |

`setNpcSpeed`, `setDamageDelay`, `setPathDistance`, `setWander`, `setLookAround`, `setLookAtPlayer`, `setCanSwim`, `canGetBurned` ve `setXpValue` ise yapay zekâ kurulurken okunur. Scriptten değiştirince değer saklanır ama ayaktaki NPC eski haliyle sürebilir. Sağlam yol: bu ayarları panoda ayrı bir durum olarak hazırla, scriptte `setNpcState` ile o duruma geç. `canPickUpLoot(...)` ise etkisizdir; eşya toplama paneldeki seçenekten ayarlanır ([ayrıntı](../api/IScriptNpc/canPickUpLoot.md)).

Hedef arama uzaklığı `setPathDistance` değeridir (varsayılan 32).

## Devriye

```javascript
npc.clearEntityPatrols();
npc.addEntityPatrol(100, 64, 200, 1.0, true, "");
npc.addEntityPatrol(110, 64, 210, 1.0, true, "");
```

- Değerler: konum, hız, sona gelince başa dönsün mü, varınca çalışacak komut. Hız ilk noktada verilendir.
- Hedefi olan NPC devriyeyi bırakır, hedef kalkınca sürdürür.
- Bu noktalar kaydedilmez: bölge boşalıp yeniden yüklenince ya da sunucu kapanınca silinir. Kalıcı devriyeyi panoda tanımla; onu `clearPatrolPoints()` siler, `clearEntityPatrols()` silmez.
