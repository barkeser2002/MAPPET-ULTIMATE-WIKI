# zamantasi.js — analiz

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Varlıkların konumu ve canı kaydedilir, geri sarınca eski değerler uygulanır. Kaydedilen bölgenin blokları da onarılabilir. Döngü gücü hedefi ayarlanan aralıkla (3-12 saniye) başlangıç noktasına ve o andaki canına döndürür; en çok 10 tekrardan sonra biter.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [panel()](panel.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [tick()](tick.md): kayıt, dondurma ve geri sarma döngüsü.

## Ayarlar
Dosyada açıklamalı 17 ayar var; ilk 14 tanesi:
- `REGEN` (`0.08`): tick başına enerji (~1.6/sn)
- `RADIUS_CAP` (`[6, 9, 12]`): güç seviyesine göre en büyük yarıçap
- `DUR_CAP` (`[8, 12, 20]`): dondurma/yavaşlatma süresi sınırı (sn)
- `REWIND_CAP` (`[8, 12, 15]`): geri sarma süresi sınırı (sn)
- `SLOW_FACTOR` (`0.2`): yavaşlatma alanında mermi hızı çarpanı
- `REC_EVERY` (`4`): geçmiş kayıt aralığı (tick)
- `REC_RANGE` (`32`): kayıt menzili
- `MAX_SAMPLES` (`75`): 75 örnek x 4 tick = 15 sn
- `PER_TICK` (`70`): tick başına en fazla blok işlemi
- `hist` (`{}`): uniqueId -> { e, name, player, samples[], seen }
- `freezes` (`[]`): donmuş bölgeler
- `domes` (`[]`): yavaşlatma alanları
- `rewinds` (`[]`): oynatılan geri sarmalar
- `loops` (`[]`): Dormammu döngüleri

## Dikkat
- Dosya başlığı script adı olarak `time_stone` önerir; kod bu adı kullanmaz, başka adla da çalışır.
- Panel açıkken kamera sabittir; nişan gerektiren güçler paneli açtığınız andaki bakışı kullanır.

## İlgili rehberler
- [Tuş atama: keybind ve getHotkey](../../rehberler/grafik/tus-atama.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)
- [Nabız kontrolü: ölen döngüyü yeniden başlatma](../../rehberler/zamanlama/nabiz-kontrolu.md)
