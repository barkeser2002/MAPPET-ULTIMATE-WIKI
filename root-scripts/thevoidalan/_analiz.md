# thevoidalan.js — analiz

[← thevoidalan.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Bölgedeki oyuncuların morph'ları saklanır, körlük benzeri etkiler ve ürkütücü sesler gönderilir. Süre sınırı yoktur.

## Giriş noktaları
- [main()](main.md): gücü açar; açıkken tekrar çalıştırınca kapatır.

## Ayarlar
- `YARICAP` (`20`): etki alanı (blok)
- `KARANLIK` (`true`): bölgedekilere Blindness verilsin mi
- `KULLANANA_DA_VER` (`false`): kullanan kişiye de Blindness verilsin mi
- `EFEKT_SURESI` (`1000000`): saniye (pratikte sınırsız)
- `SES_ACIK` (`true`): güç açılınca korkunç ses çalsın mı

## Dikkat
- Güç açıkken sunucu yeniden başlarsa morph'ların geri dönüp dönmediğini denetleyin.

## İlgili rehberler
- [Süreli etki ve geri alma](../../rehberler/zamanlama/sureli-etki.md)
