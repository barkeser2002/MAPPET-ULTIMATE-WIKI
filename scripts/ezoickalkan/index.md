# ezoickalkan.js

[← Master](../../wiki.md) · Ham kod: [ezoickalkan.js](../../raw/SUNUCU-SKR%C4%B0PTLER/ezoickalkan.js)

İki yetenek. `kalkan`: 2 blokluk parçacık küresi; yaklaşanı itmek, mermiyi ve hasarı geri çevirmek için yazılmış. `karadelik`: 50 bloğa kadar bakılan yerde 20 saniye durur, 10 blok içindeki varlıkları ve blokları çeker; blokları sonunda geri koyar.

**Çalıştırma:** `main` yok, fonksiyon adı gerekir: `/mp script exec @p ezoickalkan kalkan` (aç/kapat) ya da `karadelik`. Hasar yansıtma için `kalkan` hasar olayına da bağlanır.

**Ayarlar:**

- `kalkan_mermi_algilama` = 100: varlık arama yarıçapı
- `karadelik_sure_saniye` = 10

**Dikkat:**

- `getEntities` 50 bloktan büyük yarıçapta boş liste döndürür; 100 değeriyle kalkan kimseyi itmez, mermi çevirmez.
- Kara delik sandıkları da söker, geri koyduğu sandık boştur.
- Yetki denetimi yok.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `getParticleType`, `createCompound`, `createBlockState`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [kalkan()](kalkan.md)
- [kalkanLoop()](kalkanLoop.md) (2 parça)
- [spawnSafeFallingBlockAndSuck()](spawnSafeFallingBlockAndSuck.md)
- [karadelik()](karadelik.md) (5 parça)
