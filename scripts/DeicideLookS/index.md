# DeicideLookS.js

[← Master](../../wiki.md) · Ham kod: [DeicideLookS.js](../../raw/SUNUCU-SKR%C4%B0PTLER/DeicideLookS.js)

[DeicideLook](../DeicideLook/index.md) scriptinin nişansız sürümü: çalıştırılan oyuncuyu, kodda adı yazılı tek bir oyuncuya çevirir, bakışını ve konumunu kilitler.

**Çalıştırma:** Kilitlenecek oyuncuyu hedef ver: `/mp script exec <oyuncu> DeicideLookS`. Kilidi [DeicideUnlookS](../DeicideUnlookS/index.md) açar.

**Ayarlar:**

- `getPlayer(...)`: bakılacak oyuncunun adı

**Dikkat:**

- Kodda yazılı oyuncu çevrimiçi değilse denetim olmadığı için script hata verir.

## Parçalar
- [calculateLookRotation()](calculateLookRotation.md)
- [main()](main.md)
