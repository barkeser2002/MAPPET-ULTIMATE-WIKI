# Örnek: Dört taş

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](dort-tas-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`

**Tam dosya:** [dort-tas.js](../../raw/ornekler/arayuz-minioyun/dort-tas.js) (217 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Bilgisayara karşı dört taş (Connect Four). Rakip alfa-beta aramasıyla en iyi sütunu seçer.

![Dört taş taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/dort-tas.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da NPC'nin tıklama tetikleyicisine bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `DERINLIK` | Rakibin baktığı hamle: 2 kolay, 4 orta, 5 zor |
| `EN`, `BOY`, `KARE` | Tahtanın ölçüsü ve kare boyu |

## Nasıl çalışır

- Dört karelik bütün diziler bir kez hazırlanır, tahta bu dizilere bakılarak puanlanır.
- Arama önce orta sütunları dener; iyi hamleyi erken bulunca kötü dalları atlar.
- `DERINLIK` artınca düşünme süresi hızla büyür ve sunucu o sırada bekler. 5'in üstüne çıkma.

## Kod

```javascript
// DÖRT TAŞ - Sütuna pul at, dört pulunu yan yana getir. Rakip birkaç hamle ilerisini düşünür.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla.

var EN = 7, BOY = 6, KARE = 26;
var DERINLIK = 4;                            // rakibin baktığı hamle sayısı: 2 kolay, 4 orta, 5 zor (daha yavaş)
var SIRA = [3, 2, 4, 1, 5, 0, 6];            // önce orta sütunlar: arama daha çabuk biter
var W = EN * KARE + 16, H = BOY * KARE + 66;

function oku(ad) { return JSON.parse(String(mappet.get("dorttas." + ad))); }

function yaz(ad, s) { mappet.set("dorttas." + ad, JSON.stringify(s)); }
```
