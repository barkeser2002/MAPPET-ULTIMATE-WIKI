# MercanRey2.js

[← Master](../../wiki.md) · Ham kod: [MercanRey2.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanRey2.js)

"Ladron de Informacion": hedefi yaklaşık 2,5 saniye izler; eşya, birlik, hız, can ve yakınındaki oyuncu ve NPC'lerden sınıf, alışkanlık, zayıflık ve bağ profili çıkarır. Her okuma bilgiyi 50 artırır (sınır 100).

**Çalıştırma:** Hedefe bakıp `/mp script exec @p MercanRey2`; `stop` keser. Profili [MercanRey4](../MercanRey4/index.md) ve [MercanRey6](../MercanRey6/index.md) kullanır.

**Ayarlar:**

- `RANGE` = 32: bakış menzili (blok)
- `OBSERVE_TICKS` = 40: izleme süresi (tick)
- `LORE`, `ITEM_RULES`: sınıf ve eşya notları

**Dikkat:**

- Profiller bellekte durur, sunucu kapanınca silinir.
- Kelimeler parça olarak aranır: `pc` araması `npc` içinde de tutar.
- Aynı anda tek gözlem yürür; yenisi eskisini durdurur.

Mappet API: `get`, `getTotalTime`, `set`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (7 parça)
- [requirePlayer()](requirePlayer.md)
- [lower()](lower.md)
- [hasAny()](hasAny.md)
- [pushUnique()](pushUnique.md)
- [mergeUnique()](mergeUnique.md)
- [listSize()](listSize.md)
- [listGet()](listGet.md)
- [distanceSq()](distanceSq.md)
- [getTarget()](getTarget.md)
- [stackText()](stackText.md)
- [entityText()](entityText.md)
- [getMotionSpeed()](getMotionSpeed.md)
- [getGameMode()](getGameMode.md)
- [isFlying()](isFlying.md)
- [addContact()](addContact.md)
- [collectContacts()](collectContacts.md)
- [makeContactList()](makeContactList.md)
- [detectLore()](detectLore.md)
- [detectItemRules()](detectItemRules.md)
- [addKeywordTags()](addKeywordTags.md)
- [threatSentence()](threatSentence.md)
- [habitSentence()](habitSentence.md)
- [fearSentence()](fearSentence.md)
- [decisionSentence()](decisionSentence.md)
- [createEmptyState()](createEmptyState.md)
- [sampleState()](sampleState.md)
- [getKnowledgeDb()](getKnowledgeDb.md)

[sonraki → index-2](index-2.md)
