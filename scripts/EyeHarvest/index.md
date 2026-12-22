# EyeHarvest.js

[← Master](../../wiki.md) · Ham kod: [EyeHarvest.js](../../raw/SUNUCU-SKR%C4%B0PTLER/EyeHarvest.js)

Oyuncunun üstündeki morph'un ayarlarındaki can değerini (`Settings.HP`) her çalıştırmada 200 artırır, 2000'de durur. Morph yoksa ya da değer 2000'e ulaştıysa bir şey yapmaz.

**Çalıştırma:** Morph giyiliyken çalıştır: `/mp script exec @p EyeHarvest`. Bir eşya ya da olay tetikleyicisine de bağlanabilir.

**Ayarlar:**

- `mevcutHP + 200`: her seferde eklenen can
- `2000`: üst sınır (kodda üç kez yazılı)

**Dikkat:**

- Morph verisinde `Settings` bölümü yoksa yazılan değer kaybolur, can artmaz.
- Oyuncuya mesaj göndermez.

Mappet API: `toNBT`, `createMorph`

## Parçalar
- [main()](main.md)
