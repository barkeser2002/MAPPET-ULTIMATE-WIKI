# Örnek: İki kişilik XOX

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](iki-kisilik-xox-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`

**Tam dosya:** [iki-kisilik-xox.js](../../raw/ornekler/arayuz-minioyun/iki-kisilik-xox.js) (222 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Oyuncu seç, davet gönder, kabul edilince ikinizde de aynı tahta açılır. İki oyunculu her menü için iskelet olarak kullanılabilir.

![İki kişilik XOX taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/iki-kisilik-xox.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `DAVET_SN` | Davetin geçerlilik süresi (saniye) |

## Nasıl çalışır

- Tahta tek bir “oda” kaydında durur, oyuncularda yalnızca oda numarası vardır.
- Her hamleden sonra `herkeseCiz` iki ekranı da günceller. Karşı tarafın ekranı `sendToPlayer` ister.
- Biri menüyü kapatınca oda silinir ve öteki oyuncuya haber verilir.

## Kod

```javascript
// İKİ KİŞİLİK XOX - Çevrimiçi bir oyuncuyu davet et, aynı tahtada iki ekrandan oynayın.
// Kurulum: main fonksiyonunu bir tuşa bağla. İki oyunculu her menü için örnek iskelettir.

var CIZGI = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
var DAVET_SN = 30;

function odaOku(no)
{
    var ham = no ? mappet.get("xox2.oda." + no) : null;

    return ham ? JSON.parse(String(ham)) : null;
}

function odaYaz(o) { mappet.set("xox2.oda." + o.no, JSON.stringify(o)); }
```
