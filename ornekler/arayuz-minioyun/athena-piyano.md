# Örnek: Athena piyano

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](athena-piyano-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-piyano.js](../../raw/ornekler/arayuz-minioyun/athena-piyano.js) (125 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Do'dan do'ya bir oktav. Çevredekiler de duyar. “Kaydet” ile 80 notaya kadar kayıt alınır, “Çal” aynı aralıklarla çalar.

![Athena piyano taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-piyano.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da nota bloğunun tıklama tetikleyicisine bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `CALGI` | Çalgı sesi |
| `DUYULMA` | `false` ise yalnızca çalan duyar |
| `EN_COK_NOTA` | Kayıt sınırı |

## Nasıl çalışır

- Perde `2^((n - 6) / 12)` ile bulunur; bir oktav iki kat frekanstır.
- Kayıt, notanın sırasını ve tick zamanını tutar. Çalarken her nota yalnızca bir sonrakini zamanlar.
- Athena UI on saniyede 120 olay kabul eder, çok hızlı basışlar düşebilir.

## Kod

```javascript
// ATHENA PİYANO - On üç tuş, kayıt ve geri çalma.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa ya da nota bloğuna bağla.

var CALGI = "minecraft:block.note.harp";     // block.note.pling, .bass, .chime, .bell, .flute de olur
var DUYULMA = true;                          // true: çevredekiler de duyar
var EN_COK_NOTA = 80;                        // kayıt sınırı
```
