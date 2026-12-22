# Hipnoz.js

[← Master](../../wiki.md) · Ham kod: [Hipnoz.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Hipnoz.js)

Oyuncunun bir blok önünde, ona bakan bir insan figürü belirir. Oyuncunun bakışı figüre çevrilip kilitlenir; 10 tick (yarım saniye) sonra figür kaybolur, kilit açılır.

**Çalıştırma:** Etkilenecek oyuncuyu hedef ver: `/mp script exec <oyuncu> Hipnoz`.

**Ayarlar:**

- `skin`: figürün skin adresi
- `mp morph add world 10`: figürün süresi (tick)
- `scheduleScript(10, ...)`: kilidin süresi (tick)

**Dikkat:**

- Skin dış bir adresten yüklenir; adres kapanırsa figür skinsiz kalabilir.

## Parçalar
- [calculateLookRotation()](calculateLookRotation.md)
- [main()](main.md)
