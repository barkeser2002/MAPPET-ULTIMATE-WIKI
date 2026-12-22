# ezoic_viltrumite.js

[← Master](../../wiki.md) · Ham kod: [ezoic_viltrumite.js](../../raw/SUNUCU-SKR%C4%B0PTLER/ezoic_viltrumite.js)

Yedi yakın dövüş gücü: yumruk (6 blok, 25 hasar), alkış dalgası (10 blok, 18), kafa atma (ileri atılma, çarptığına 35), yere vurma (10 blok, 20), 12 blok içindeki en çok 6 hedefe ışınlanıp vurma (15), 15 saniyelik öfke iksirleri, savrulmama. Kırılan bloklar 3 saniyede döner.

**Çalıştırma:** Her güç ayrı fonksiyondur: `punch`, `thunderclap`, `headbutt`, `seismicstomp`, `speedblitz`, `rage`, `antiknockback`. Örnek: `/mp script exec @p ezoic_viltrumite rage`. `main` yumruk atar.

**Ayarlar:**

- `EZOIC_NAME`: güçleri kullanabilen tek oyuncu
- `RESTORE_TICKS` = 60: blokların dönüş süresi

**Dikkat:**

- Bekleme süresi işlemez: `onCooldown` hep `false` döner, `CD` tablosu etkisizdir.
- Kafa atma ve yere vurma, [ezoic_fly](../ezoic_fly/index.md) ile aynı `ezoicfly3` olayını tetikler.

Mappet API: `getParticleType`, `spawnParticles`, `createCompound`, `createBlockState`, `playSound`, `getPotion`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [antiknockback()](antiknockback.md)
- [thunderclap()](thunderclap.md)
- [headbutt()](headbutt.md)
- [rage()](rage.md)
- [seismicstomp()](seismicstomp.md)
- [punch()](punch.md)
- [speedblitz()](speedblitz.md)
- [main()](main.md)
- [spawnFx()](spawnFx.md)
- [isEzoic()](isEzoic.md)
- [nowMs()](nowMs.md)
- [onCooldown()](onCooldown.md)
- [setCooldown()](setCooldown.md)
- [onlyEzoic()](onlyEzoic.md)
- [scheduleRestore()](scheduleRestore.md)
- [spawnSafeFB()](spawnSafeFB.md)
- [destroyCrater()](destroyCrater.md)
- [breakAndRestore()](breakAndRestore.md)
- [toggleAntiKB()](toggleAntiKB.md) (2 parça)
- [doPunch()](doPunch.md) (2 parça)
- [doThunderclap()](doThunderclap.md) (3 parça)
- [doHeadbutt()](doHeadbutt.md) (5 parça)
- [doRage()](doRage.md) (2 parça)

[sonraki → index-2](index-2.md)
