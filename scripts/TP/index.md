# TP.js

[← Master](../../wiki.md) · Ham kod: [TP.js](../../raw/SUNUCU-SKR%C4%B0PTLER/TP.js)

Işınlanma menüsü. Yazılan çevrimiçi oyuncunun yanına götürür, son 5 hedefi düğme olarak gösterir, bir düğmeyle önceki konuma döndürür.

**Çalıştırma:** `/mp script exec @p TP`; eşya tetikleyicisine de bağlanabilir. Düğmeleri `tpHandler` işler.

**Ayarlar:**

- `MAX_HISTORY` = 5: geçmiş sayısı

**Dikkat:**

- Yetki denetimi yok; menüyü açabilen herkes ışınlanır.
- Beşinci geçmiş düğmesi KAPAT düğmesiyle üst üste gelir.
- Önceki konumda boyut saklanmaz. Ses adları eski (`note.bass` gibi); 1.12.2'de duyulmaz.

Mappet API: `createUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md) (2 parça)
- [parseHistory()](parseHistory.md)
- [pushHistory()](pushHistory.md)
- [findOnlinePlayer()](findOnlinePlayer.md)
- [savePos()](savePos.md)
- [tpHandler()](tpHandler.md) (2 parça)
- [playSound()](playSound.md)
