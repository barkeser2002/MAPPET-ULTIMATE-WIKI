# Noctir22.js

[← Master](../../wiki.md) · Ham kod: [Noctir22.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Noctir22.js)

Oyuncunun ayak hizasından yukarı 9x9 blokluk, 100 blok yüksekliğinde bir boşluk açar. 4 saniye sonra silinen blokları geri koyar; iki aşamada da sohbete yazar.

**Çalıştırma:** Boşluğun açılacağı yerde dur ve çalıştır: `/mp script exec @p Noctir22`.

**Ayarlar:**

- `-4` ile `4`: genişlik
- `y < 100`: yükseklik
- `scheduleScript(80, ...)`: geri yükleme gecikmesi (tick)

**Dikkat:**

- Yalnız blok türü saklanır; sandık gibi blokların içeriği geri gelmez.
- Yedek bellekte durur; sunucu bu 4 saniyede kapanırsa alan boş kalır.
- Bedrock'a dokunmaz.

Mappet API: `createBlockState`, `getBlock`, `setBlock`

## Parçalar
- [main()](main.md)
