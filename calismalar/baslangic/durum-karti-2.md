# Çalışma B10: Durum kartı: can ve açlık çubuğu

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](durum-karti.md)

## Neden böyle

- `enCok > 0 ? ... : 0` kısa bir `if`'tir: koşul doğruysa ilk, değilse ikinci değer. Sıfıra bölmeyi önler.
- `Math.max(0, Math.min(1, oran))` oranı 0 ile 1 arasına sıkıştırır. Ek kalpler ya da hatalı bir değer çubuğu taşıramaz.
- Renk kodu yalnızca iki yerde yazılıyor: başta ve boş karelerin başladığı yerde. Her kareye renk eklemek mesajı gereksiz uzatır.
- `s += "■"` ile `s = s + "■"` aynıdır.

## Kendini sına

1. Rengi değere göre seç: can yüzde 30'un altındaysa çubuk yanıp sönen koyu kırmızı değil, düz koyu kırmızı (`§4`) olsun. Bu kararı `cubuk` içinde mi, dışında mı verirsin?
2. Kartı bakılan oyuncu için göster (`p.rayTrace(16)`, [bakılan varlık](../../rehberler/hedefleme/bakilan-varlik.md)).
3. Can çubuğunu her saniye aksiyon çubuğunda yenileyen aç/kapa sürümünü yaz ([B3](ac-kapa-bayragi.md), [B5](geri-sayim.md)).
