# Rehber: NPC davranışını ayarlama

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](npc-davranis-2.md)

NPC'nin panodaki ayarlarının çoğu scriptten de değiştirilir. En çok kullanılanlar:

```javascript
npc.setAIEnabled(true);          // yapay zekâyı aç ya da kapat
npc.setWander(false);            // boşta dolaşmasın
npc.setLookAtPlayer(false);      // oyunculara dönüp bakmasın
npc.setLookAround(false);        // etrafa bakınmasın
npc.setNpcSpeed(1.2);            // yürüme hızı
npc.setDamage(8);                // vuruş hasarı
npc.setPathDistance(32);         // hedefi ne kadar uzaktan izlesin
npc.setKillable(true);           // öldürülebilir
npc.setInvincible(false);        // hasar alır
```

Hemen işlemeyenler var: `setWander`, `setLookAtPlayer`, `setLookAround`, `setCanSwim`, `setNpcSpeed`, `setPathDistance`, `setDamageDelay`, `setXpValue` ve `canGetBurned(...)` değeri kaydeder, ama yüklü NPC eski davranışıyla sürer; NPC yeniden yüklenince (chunk ya da sunucu) geçerli olur. Anında değişmesi için şablonda ayrı bir durum hazırla ve `setNpcState` ile geç. `canPickUpLoot(...)` ise hiçbir şeyi değiştirmez; eşya toplama şablondan ayarlanır.

Saldırı ve takip:

```javascript
npc.setTarget(dusman);           // bu varlığa saldır
npc.setTarget(null);             // saldırıyı bırak
npc.follow("OyuncuAdi");         // bu oyuncuyu takip et ("@r" rastgele oyuncu)
npc.follow("");                  // takibi bırak
```

Mappet 1.3.21 ve üstünde `follow` yüklü NPC'de hemen işler. Eski sürümlerde yalnız şablonunda takip zaten ayarlı NPC'de hemen hedef değiştirir; ötekiler takibe yeniden yüklenince başlar. Orada hemen başlatmanın yolu [follow](../../api/IScriptNpc/follow.md) sayfasında.

Devriye: NPC verilen noktalar arasında yürür.
