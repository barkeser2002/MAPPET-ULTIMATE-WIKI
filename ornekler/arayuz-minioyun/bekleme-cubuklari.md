# Örnek: Bekleme çubukları

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](bekleme-cubuklari-2.md)

**Düzey:** orta · **Fonksiyon:** `hiz`, `kalkan`, `can`

**Tam dosya:** [bekleme-cubuklari.js](../../raw/ornekler/arayuz-minioyun/bekleme-cubuklari.js) (88 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Hız, kalkan ve şifa yeteneklerini üç tuşa bağlar. Bekleyen yeteneklerin çubukları aksiyon çubuğunda dolar, hepsi hazır olunca yazı kaybolur.

![Bekleme çubukları taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/bekleme-cubuklari.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `hiz`, `kalkan` ve `can` fonksiyonlarını üç ayrı tuşa ya da eşyaya bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `YETENEK` | Ad, renk, bekleme süresi (saniye) ve `yap` işi |
| `SIRA` | Ekrandaki sıra |
| `DILIM` | Çubuktaki parça sayısı |

## Nasıl çalışır

- Bitiş zamanları tek kayıtta tutulur, üç yetenek için tek döngü çalışır.
- Bekleyen yetenek kalmayınca döngü kendini kapatır.

## Kod

```javascript
// BEKLEME ÇUBUKLARI - Üç yeteneğin bekleme süresini tek satırda, dolan çubuklarla gösterir.
// Kurulum: hiz, kalkan ve can fonksiyonlarını üç ayrı tuşa ya da eşyaya bağla.

var ARALIK = 4;                              // tick
var DILIM = 6;                               // bir çubuktaki parça sayısı
```
