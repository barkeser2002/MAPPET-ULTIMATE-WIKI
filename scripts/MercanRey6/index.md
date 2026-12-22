# MercanRey6.js

[← Master](../../wiki.md) · Ham kod: [MercanRey6.js](../../raw/SUNUCU-SKR%C4%B0PTLER/MercanRey6.js)

"El Juez": [MercanRey2](../MercanRey2/index.md) ile toplanan profilleri yorumlar. Hedefin şu anki eğilimini, yapabileceği hamleleri, bağlı kişileri ve oyundaysa canlı konumunu sohbete yazar.

**Çalıştırma:** Profili olan birine bakıp `/mp script exec @p MercanRey6`. Bakılan yoksa kayıtlı bütün profilleri dener, güven puanı en yüksek 5 tanesini yazar.

**Ayarlar:**

- `RANGE` = 44: bakış menzili (blok)
- `main` içindeki 5: yazılan en çok profil

**Dikkat:**

- Hedef uzakta ya da başka boyutta olsa da koordinatını gösterir; komutu herkese açma.
- Profiller bellekte durur, sunucu kapanınca silinir.

Mappet API: `get`, `set`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [requirePlayer()](requirePlayer.md)
- [getKnowledgeDb()](getKnowledgeDb.md)
- [getTarget()](getTarget.md)
- [listSize()](listSize.md)
- [listGet()](listGet.md)
- [hasTag()](hasTag.md)
- [listToText()](listToText.md)
- [splitContact()](splitContact.md)
- [findKnownConnections()](findKnownConnections.md)
- [getGameMode()](getGameMode.md)
- [isFlying()](isFlying.md)
- [classifyCurrentAction()](classifyCurrentAction.md)
- [confidenceFor()](confidenceFor.md)
- [possibleMoves()](possibleMoves.md)
- [estimateProfile()](estimateProfile.md)
- [connectionText()](connectionText.md)
- [sendEstimate()](sendEstimate.md)
- [main()](main.md)
