# Örnek: Simon

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](simon-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [simon.js](../../raw/ornekler/arayuz-minioyun/simon.js) (124 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Dört renkli düğme sırayla yanar, sen aynı sırayla basarsın. Her turda sıra bir uzar ve hızlanır.

![Simon taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/simon.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da bloğa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `RENK`, `PARLAK` | Düğmelerin sönük ve yanan rengi |
| `TON` | Her rengin sesi |
| `YANMA`, `ARA` | Yanma ve ara süresi (tick) |

## Nasıl çalışır

- Oyunun üç evresi vardır: `bos`, `izle`, `tekrar`. Gösterim sürerken basışlar sayılmaz.
- Gösterimin her adımı bir sonrakini zamanlar, menü kapanınca zincir kopar.

## Kod

```javascript
// SIMON - Yanan renk sırasını aklında tut ve tekrarla. Her turda sıra bir uzar.
// Kurulum: main fonksiyonunu bir tuşa ya da bloğa bağla.

var RENK = [0x8f2f2f, 0x2f6b3a, 0x2f4a8f, 0x8f7a2f];     // sönük
var PARLAK = [0xff5a50, 0x52e070, 0x5a8cff, 0xffe04a];   // yanınca
var TON = [0.7, 0.94, 1.18, 1.4];                        // her rengin kendi sesi
var YANMA = 8, ARA = 4;                                  // tick; tur ilerledikçe kısalır

function oku(ad)
{
    var ham = mappet.get("simon." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("simon." + ad, JSON.stringify(s)); }
```
