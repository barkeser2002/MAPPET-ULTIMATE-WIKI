# Örnek: Renk taşması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](renk-tasmasi-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [renk-tasmasi.js](../../raw/ornekler/arayuz-minioyun/renk-tasmasi.js) (116 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Sol üst köşedeki bölge seçtiğin renge döner ve aynı renkteki komşularını içine alır. Amaç hamleler bitmeden bütün tahtayı kaplamak.

![Renk taşması taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/renk-tasmasi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `N`, `KARE` | Tahtanın kenarı ve kare boyu |
| `HAK` | Hamle hakkı |
| `RENK` | Renkler; azaltmak oyunu kolaylaştırır |

## Nasıl çalışır

- Boyama yığınla yapılır (flood fill), fonksiyon kendini çağırmaz.
- Yan yana aynı renkler tek dikdörtgen çizilir, paket küçülür.

## Kod

```javascript
// RENK TAŞMASI - Sol üst köşeden başla, renk seçerek bütün tahtayı tek renge boya.
// Kurulum: main fonksiyonunu bir tuşa bağla.

var N = 12, KARE = 13;                       // tahta kenarı ve kare boyu
var HAK = 22;                                // 12x12 ve 6 renk için dengeli; azaltırsan zorlaşır
var RENK = [0xe5564f, 0x45c97a, 0x4f8cff, 0xf0b23c, 0xa56bff, 0x26c6da];
var W = N * KARE + 24, H = N * KARE + 78;

function oku(ad) { return JSON.parse(String(mappet.get("tasma." + ad))); }

function yaz(ad, s) { mappet.set("tasma." + ad, JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }
```
