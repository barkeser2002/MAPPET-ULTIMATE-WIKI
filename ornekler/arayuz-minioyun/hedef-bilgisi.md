# Örnek: Hedef bilgisi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](hedef-bilgisi-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`

**Tam dosya:** [hedef-bilgisi.js](../../raw/ornekler/arayuz-minioyun/hedef-bilgisi.js) (54 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Bir yaratığa ya da oyuncuya bakınca adı, can çubuğu ve can sayısı aksiyon çubuğunda çıkar. Bakış ayrılınca yazı kısa süre daha kalır.

![Hedef bilgisi taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/hedef-bilgisi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla (aç/kapa).

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `MENZIL` | Kaç blok uzağa bakılsın |
| `UZUNLUK` | Çubuktaki çizgi sayısı |
| `BEKLET` | Bakış ayrılınca kaç tur daha gösterilsin |

## Nasıl çalışır

- `rayTrace` her turda yeniden çalışır; menzili gereksiz büyütme.
- Yazı bittiğinde bir kez temizlenir, sonra boşuna paket gitmez.

## Kod

```javascript
// HEDEF BİLGİSİ - Baktığın varlığın adını ve can çubuğunu aksiyon çubuğunda gösterir.
// Kurulum: main fonksiyonunu bir tuşa bağla (aç/kapa).

var MENZIL = 24;                             // blok
var ARALIK = 4;                              // tick
var UZUNLUK = 20;                            // can çubuğundaki çizgi sayısı
var BEKLET = 5;                              // bakış ayrılınca kaç tur daha gösterilsin
```
