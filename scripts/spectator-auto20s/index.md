# spectator-auto20s.js

[← Master](../../wiki.md) · Ham kod: [spectator-auto20s.js](../../raw/SUNUCU-SKR%C4%B0PTLER/spectator-auto20s.js)

Oyuncuyu seçilen süre boyunca (5-120 saniye, başta 20) seyirci kipine alır. Duman, ses ve ekran yazısı çıkar, kalan süre eşya çubuğunun üstünde sayılır, süre bitince oyuncu hayatta kalma kipine geçer. [spectator_timer.js](../../root-scripts/spectator_timer/index.md) ile birebir aynı dosya.

**Çalıştırma:** Özel eşyanın sağ tıkına `main`'i bağla. Sağ tık hemen başlatır, eğilerek sağ tık süre menüsünü açar.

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
