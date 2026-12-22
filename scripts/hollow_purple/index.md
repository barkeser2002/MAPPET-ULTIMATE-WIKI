# hollow_purple.js

[← Master](../../wiki.md) · Ham kod: [hollow_purple.js](../../raw/SUNUCU-SKR%C4%B0PTLER/hollow_purple.js)

4,5 saniye şarj olup 140 blok ilerleyen dev mor küre. 11 blok içindekini öldürür, 18 bloğa kadar 500 hasar verir. 4 blokluk tünel açar, 20 blokta bir 9 blokluk krater ve 26 blokluk ölümcül patlama yapar. Yol bitince 4 saniye sonra bloklar 250'şer geri gelir. [Kök kopyayla](../../root-scripts/hollow_purple/index.md) aynı kod; yalnız girinti boşlukları farklı.

**Çalıştırma:** Eşyanın sağ tık, varlığa tıklama ya da saldırı olayına bağlanır; elle: `/mp script exec @p hollow_purple`.

**Ayarlar:**

- `MAX_DIST` = 140: menzil
- `EXPLODE_EVERY` = 20: patlama aralığı
- `CRATER_RADIUS` = 9: krater yarıçapı

**Dikkat:**

- İlk patlama 1430 iş zamanlar; yeni Mappet'te `scripts.max_scheduled` sınırı (1024) aşılır, küre durur ve açılan tünel geri gelmez.
- Bekleme süresi yok. Sandık içeriği geri gelmez.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `createMorph`, `createBlockState`, `getParticleType`, `spawnParticles`, `displayMorph`, `getBlock`, `setBlock`, `playSound`, `getEntities`, `getPotion`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md) (15 parça)
