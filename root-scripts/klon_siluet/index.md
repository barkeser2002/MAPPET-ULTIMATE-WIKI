# klon_siluet.js

[← Master](../../wiki.md) · Ham kod: [klon_siluet.js](../../raw/klon_siluet.js)

Koşan oyuncunun arkasında kendi morph'unun siluetlerini bırakır. Hız arttıkça iz sıklaşır: varsayılan ayarda adım başına (2 tick) en çok 3 siluet, her biri en çok 11 tick. Yürürken iz çıkmaz.

**Çalıştırma:** Eşyanın sağ tıkına `main` bağlanır: düz sağ tık açar ya da kapatır, eğilip sağ tık ayar menüsünü açar. Elle: `/mp script exec @p klon_siluet menu`; `kapat` izi kapatır.

**Ayarlar:**

- Yoğunluk = 3 (1-10)
- İz ömrü = 11 tick (3-40)
- Saydamlık = %100 (10-100)
- Görüş = 64 blok (16-128)
- Tetik: koşma, hız eşiği ya da ikisi birden
- Kılık: menüden seçilen başka bir morph

**Dikkat:**

- Ayarlar oyuncunun state'lerinde durur; `CFG_VER` değişirse sıfırlanır.
- %100 altındaki saydamlıkta siluetlerin bir kısmı rastgele çizilmez.

Mappet API: `createUI`, `createMorph`, `toNBT`, `getParticleType`, `spawnParticles`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (5 parça)
- [main()](main.md)
- [menu()](menu.md)
- [kapat()](kapat.md)
- [toggle()](toggle.md)
- [stop()](stop.md)
- [openMenu()](openMenu.md) (3 parça)
- [menuHandler()](menuHandler.md) (3 parça)
- [toggleLabel()](toggleLabel.md)
- [flagLabel()](flagLabel.md)
- [partLabel()](partLabel.md)
- [modeLabel()](modeLabel.md)
- [modeTip()](modeTip.md)
- [modeIdx()](modeIdx.md)
- [optLabel()](optLabel.md)
- [dots()](dots.md)
- [presetTip()](presetTip.md)
- [refreshAll()](refreshAll.md)
- [push()](push.md)
- [click()](click.md)
- [sound()](sound.md)
- [ensureCfg()](ensureCfg.md)
- [findOpt()](findOpt.md)
- [findFlag()](findFlag.md)
- [getOpt()](getOpt.md)
- [setOpt()](setOpt.md)
- [round2()](round2.md)
- [fmt()](fmt.md)
- [clampIdx()](clampIdx.md)
- [startLoop()](startLoop.md) (4 parça)
- [ghostMorphOf()](ghostMorphOf.md)
- [customNbt()](customNbt.md)

[sonraki → index-2](index-2.md)
