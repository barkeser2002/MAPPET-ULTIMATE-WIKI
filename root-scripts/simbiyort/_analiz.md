# simbiyort.js — analiz

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
BAĞ modunda konak kendi karakterini kullanır ve aura kazanır. KONTROL modunda simbiyot izleyici olarak uçar, konak onu takip eder. Karanlık dalga, öfke ve fısıldama yetenekleri vardır.

## Giriş noktaları
- [main()](main.md): kontrol panelini açar.
- [panel()](panel.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [tick()](tick.md): aura, kontrol ve yetenek döngüsü.

## Ayarlar
Dosyada açıklamalı 15 ayar var; ilk 14 tanesi:
- `QUALITY` (`2`): 1 = hafif (düşük TPS/çok oyuncu), 2 = normal, 3 = ağır görsel
- `RANGE` (`8`): bağ kurma menzili (blok)
- `LEASH` (`14`): kontrol modunda simbiyot en fazla bu kadar uzaklaşabilir
- `TICK` (`1`): döngü aralığı (tick)
- `INTRO` (`60`): sızma animasyonu (tick)
- `NORMAL_MODE` (`"survival"`): bırakınca simbiyotun döneceği oyun modu
- `WAVE_RANGE` (`6`): karanlık dalga menzili
- `CD_WAVE` (`200`): dalga bekleme süresi (tick, 200 = 10 sn)
- `RAGE_TIME` (`300`): öfke süresi (tick, 300 = 15 sn)
- `CD_RAGE` (`1200`): öfke bekleme süresi (tick, 1200 = 60 sn)
- `WHISPERS_ON` (`true`): konak arada rastgele fısıltı duysun mu
- `C_DARK` (`[0.05, 0.0, 0.10]`): siyaha yakın
- `C_HOT` (`[0.80, 0.02, 0.10]`): kızıl (kontrol / öfke)
- `C_EYE` (`[0.90, 0.65, 1.00]`): gözler

## Dikkat
- Panelde `symbiote` adıyla kayıtlı olmalıdır.

## İlgili rehberler
- [Hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)
