# ezoic_fly.js

[← Master](../../wiki.md) · Ham kod: [ezoic_fly.js](../../raw/SUNUCU-SKR%C4%B0PTLER/ezoic_fly.js)

Süper kahraman uçuşu: uçuşu açar, yavaşken süzülme, hızlıyken iz efektleri oynatır. Uçuş havada kapatılıp yere düşülünce 3 blokluk krater açılır, çevredekiler itilir; bloklar 3 saniyede geri gelir.

**Çalıştırma:** `/mp script exec @p ezoic_fly` ilk çalıştırmada açar, ikincide kapatır. Pozlar için `ezoicfly`, `ezoicfly2`, `ezoicfly3` olayları ayrıca hazırlanır.

**Ayarlar:**

- `PLAYER_NAME`: kullanabilen tek oyuncu
- `HOVER_THRESHOLD` = 0.85: hızlı uçuş sınırı (blok/tick)
- `CRATER_RADIUS` = 3: krater yarıçapı
- `LANDING_DAMAGE` = 0: iniş hasarı

**Dikkat:**

- Kapatmak uçuş iznini geri almaz.
- Olayları oyuncunun kendi yetkisiyle tetikler; yetkisiz oyuncuda çalışmaz.
- `FAST_THRESHOLD` kodda okunmuyor.

Mappet API: `createCompound`, `createBlockState`, `getParticleType`, `spawnParticles`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [scheduleRestore()](scheduleRestore.md)
- [spawnSafeFallingBlock()](spawnSafeFallingBlock.md)
- [destroyCrater()](destroyCrater.md) (2 parça)
- [main()](main.md) (9 parça)
- [spawnFx()](spawnFx.md)
