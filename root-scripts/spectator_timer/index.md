# spectator_timer.js

[← Master](../../wiki.md) · Ham kod: [spectator_timer.js](../../raw/spectator_timer.js)

[spectator-auto20s.js](../../scripts/spectator-auto20s/index.md) ile birebir aynı dosya. Oyuncuyu 5-120 saniye (başta 20) seyirci kipine alır, geri sayar ve süre bitince hayatta kalma kipine geçirir.

**Çalıştırma:** Özel eşyanın sağ tıkına `main`'i bağla. Sağ tık hemen başlatır, eğilerek sağ tık süre menüsünü açar. Seçilen süre oyuncunun state'inde saklanır.

**Ayarlar:**

- `MIN_DUR`, `MAX_DUR` = 5, 120: süre sınırı (sn)
- `DEFAULT_DUR` = 20: başlangıç süresi (sn)

**Dikkat:**

- Dosyanın başındaki açıklama iki tıkı ters yazar.
- Eski kipe dönmez: yaratıcı kipteki oyuncu da hayatta kalmaya geçer.
- Süre dolmadan oyundan çıkan oyuncu seyirci kipinde kalabilir.

Mappet API: `getParticleType`, `spawnParticles`, `createUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [spawnFx()](spawnFx.md)
- [getSavedDur()](getSavedDur.md)
- [durLabel()](durLabel.md)
- [main()](main.md)
- [openUI()](openUI.md) (2 parça)
- [uiHandler()](uiHandler.md)
- [beginEffect()](beginEffect.md) (3 parça)
