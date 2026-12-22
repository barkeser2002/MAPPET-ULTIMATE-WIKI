# Örnek: Parçacık yazısı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](parcacik-yazi-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [parcacik-yazi.js](../../raw/ornekler/guc-efekt/parcacik-yazi.js) (136 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Önüne, sana dönük olarak bir yazı çizer. Yazı harf harf belirir, 6 saniye kalır. Metni `CustomData` ile verirsin; vermezsen kendi adını yazar.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `parcacik-yazi.js` yaz.
- Bloğun `CustomData` alanına `{yazi:"HOS GELDIN"}` yaz. Türkçe harfler noktasız karşılığıyla çizilir.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `aralik` | Noktalar arası uzaklık (blok); büyüdükçe yazı büyür |
| `uzak` | Yazının oyuncuya uzaklığı |
| `sure` | Yazı tamamlandıktan sonra kalma süresi (tick) |
| `enCok` | En uzun metin (harf) |
| `renk1`, `renk2` | Yazının solundan sağına renk geçişi |

## Kod

```javascript
var AYAR = { aralik: 0.14, uzak: 5, sure: 120, enCok: 14, renk1: [1, 0.35, 0.05], renk2: [1, 0.95, 0.2] };
```
