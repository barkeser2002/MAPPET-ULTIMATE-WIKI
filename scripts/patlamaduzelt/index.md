# patlamaduzelt.js

[← Master](../../wiki.md) · Ham kod: [patlamaduzelt.js](../../raw/SUNUCU-SKR%C4%B0PTLER/patlamaduzelt.js)

Bölge yedekleme aracı. `save` 15 blok yarıçaplı küreyi sunucu verisine kaydeder (son 15 kayıt). `main` 60 blok içindeki en yakın kaydı, yoksa sonuncuyu katman katman geri koyar ve listeden siler.

**Çalıştırma:** Patlamadan önce `/mp script exec @p patlamaduzelt save`, sonra `/mp script exec @p patlamaduzelt`.

**Ayarlar:**

- `radius` = 15 (`save` içinde): kayıt yarıçapı
- `RESTORE_TICK_INTERVAL` = 2: katman arası (tick)

**Dikkat:**

- Kaydı yalnız kodda adı yazılı tek oyuncu alabilir. Ötekiler `last_crater_*` verisine bakar; arşivde bunu yazan script yok.
- Boyut saklanmaz: başka boyutta çalıştırılırsa bloklar oraya konur.
- Sandık içeriği kaydedilmez. `villagerHappy` geçersiz ad olduğu için yeşil parçacık çıkmaz.

Mappet API: `playSound`, `getBlock`, `getParticleType`, `spawnParticles`, `createBlockState`, `setBlock`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md) (3 parça)
- [save()](save.md) (3 parça)
- [restoreLayerStep()](restoreLayerStep.md) (2 parça)
