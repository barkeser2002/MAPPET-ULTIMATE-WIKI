# gojo_skills.js

[← Master](../../wiki.md) · Ham kod: [gojo_skills.js](../../raw/SUNUCU-SKR%C4%B0PTLER/gojo_skills.js)

Menüden seçilen beş teknik: Blue (çeker, 5 sn bekleme), Red (20 blok gider, iter), Purple (140 blok, 20 blokta bir patlar), Domain (9 blok, yaklaşık 12 sn dondurur), Infinity (Direnç etkisiyle hasarı keser). Yalnız Purple blok bozar; bitince 4 saniye sonra geri koyar. [Kök kopyayla](../../root-scripts/gojo_skills/index.md) aynı.

**Çalıştırma:** Eşyanın sağ tık olayına `main` bağlanır ya da elle açılır: `/mp script exec @p gojo_skills`.

**Ayarlar:**

- `CD_MS`: bekleme süreleri (ms)
- `MAX_DIST` = 140: Purple menzili

**Dikkat:**

- Purple'ın ilk patlaması 1430 iş zamanlar; yeni Mappet'te `scripts.max_scheduled` sınırı (1024) aşılır, küre durur ve tünel geri gelmez.
- Infinity `effect` komutunu oyuncunun yetkisiyle çalıştırır.
- Küre resimleri dış web adresinden, Purple sesleri `projectjjk` modundan gelir.
- Döngü kendini `1` ile zamanladığı için her adım 2 tick sürer; süreler kodda yazanın iki katı çıkar. Yazan hız için [döngüdeki `1` değerini `0` yap](../../ornekler/guc-efekt/dongu-suresi.md).

Mappet API: `createUI`, `getParticleType`, `spawnParticles`, `createMorph`, `displayMorph`, `playSound`, `createBlockState`, `getBlock`, `setBlock`, `getEntities`, `getPotion`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (4 parça)
- [main()](main.md) (2 parça)
- [infinityLabel()](infinityLabel.md)
- [menuHandler()](menuHandler.md)
- [nowMs()](nowMs.md)
- [onCooldown()](onCooldown.md)
- [setCooldown()](setCooldown.md)
- [spawnFx()](spawnFx.md)
- [orbMorph()](orbMorph.md)
- [lookBasis()](lookBasis.md)
- [shockRing()](shockRing.md)
- [domeShell()](domeShell.md)
- [flatRing()](flatRing.md)
- [cast_blue()](cast_blue.md) (3 parça)
- [cast_red()](cast_red.md) (3 parça)
- [cast_purple()](cast_purple.md) (14 parça)

[sonraki → index-2](index-2.md)
