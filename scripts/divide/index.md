# divide.js

[← Master](../../wiki.md) · Ham kod: [divide.js](../../raw/SUNUCU-SKR%C4%B0PTLER/divide.js)

Bakılan ya da adı yazılan oyuncuya, yalnız onun göreceği “gücün yarıya indi” anlamında mavi bir mesaj gönderir. Can ya da güç gerçekten değişmez.

**Çalıştırma:** `/mp script exec @p divide` ya da Mappet sohbet tetikleyicisi: `!divide` veya `!divide <oyuncu>`.

**Ayarlar:**

- `CHAT_KOMUT`: sohbet sözcüğü
- `MENZIL` = 64: menzil
- `YETKILILER`: izinli adlar; boşsa herkes
- `MSG_HEDEF`: gönderilen metin

**Dikkat:**

- Yedek arama `koniIleBul` sonuç vermez: `getEntities` 50 bloktan büyük yarıçapta boş liste döndürür. `MENZIL` 50 ya da altı olursa işler.

Mappet API: `getEntities`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [yetkiliMi()](yetkiliMi.md)
- [isimleBul()](isimleBul.md)
- [nisanIleBul()](nisanIleBul.md)
- [koniIleBul()](koniIleBul.md)
- [main()](main.md)
