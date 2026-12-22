# Ae.js

[← Master](../../wiki.md) · Ham kod: [Ae.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Ae.js)

Kodda yazılı tek bir oyuncu, baktığı kişiyle 9 blok yarıçaplı bir sorgu alanı açar. Hedef çıkamaz, izleyici moduna geçemez; açan kişi hasar almaz. Sorunun cevabı sohbette gizlenir, yalnız sorana gider.

**Çalıştırma:** Oyuncu sohbeti ve hasar tetikleyicilerine `main` bağla. Komutlar: `Sorgula!` açar, `Cevap!` soru sorar, `Degisim!` morph kilitler, `Cagir!` yakındakini bir tarafa çeker, `Yok!` gizler, `!Bag isim` ve `!OzelBag` ileti yollar, `Kiril!` kapatır.

**Ayarlar:**

- `RADIUS` = 9: alan
- `RAY_RANGE` = 40: hedef seçme
- `CALL_RANGE` = 15: çağırma (blok)

**Dikkat:**

- Taraflardan biri çıkarsa alan kapanır ama hedefe basılan morph geri alınmaz.
- `Yok!` yedek yolda yansıma kullanıyor, o yol kapalı: [güvenlik](../../guvenlik/index-3.md).

Mappet API: `get`, `set`, `toNBT`, `createMorph`, `getParticleType`, `spawnParticles`, `createCompound`, `getPotion`, `playSound`, `createUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [defaultState()](defaultState.md)
- [loadState()](loadState.md)
- [saveState()](saveState.md)
- [trim()](trim.md)
- [normalize()](normalize.md)
- [commandKey()](commandKey.md)
- [commandText()](commandText.md)
- [commandWord()](commandWord.md)
- [commandArgs()](commandArgs.md)
- [isOwner()](isOwner.md)
- [ownerName()](ownerName.md)
- [nowMillis()](nowMillis.md)
- [safeCancel()](safeCancel.md)
- [getPlayer()](getPlayer.md)
- [readMessage()](readMessage.md)
- [listSize()](listSize.md)
- [listGet()](listGet.md)
- [findPlayer()](findPlayer.md)
- [hasName()](hasName.md)
- [addName()](addName.md)
- [removeName()](removeName.md)
- [isAllyName()](isAllyName.md)
- [isEnemyName()](isEnemyName.md)
- [isProtectedSideName()](isProtectedSideName.md)
- [isTargetSideName()](isTargetSideName.md)
- [vanishJavaType()](vanishJavaType.md)

[sonraki → index-2](index-2.md)
