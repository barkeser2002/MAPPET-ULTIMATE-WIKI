# teknolojiamasyali.js — analiz

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kapı, lamba, piston, dağıtıcı gibi bloklar ve golem benzeri varlıklar taranır. Ele geçirilen cihazlar uzaktan açılır ya da aşırı yüklenir, robotlar takip eder ve saldırır.

## Giriş noktaları
- [main()](main.md): terminal panelini açar.
- [panel()](panel.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [tick()](tick.md): tarama, ele geçirme ve robot döngüsü.

## Ayarlar
- `SCAN_MAX` (`14`): tarama yarıçapı sınırı (blok)
- `SKILL_FACTOR` (`[1.0, 0.7, 0.45]`): hack gücüne göre süre çarpanı
- `glitches` (`[]`): parazit / alarm işleri
- `empLocks` (`[]`): EMP ile kapatılan robotlar

## Dikkat
- Panelde `tech_dominance` adıyla kayıtlı olmalıdır.
- Cihazlar, yanlarına geçici kırmızıtaş bloğu konarak çalıştırılır; kapatılınca kaldırılır.

## İlgili rehberler
- [Tuş atama: keybind ve getHotkey](../../rehberler/grafik/tus-atama.md)
