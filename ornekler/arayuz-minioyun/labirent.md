# Örnek: Labirent

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](labirent-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`

**Tam dosya:** [labirent.js](../../raw/ornekler/arayuz-minioyun/labirent.js) (157 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Ok tuşlarıyla yeşil çıkışa ulaş. Koridorda tek basış ilk yol ayrımına kadar götürür. En iyi süre oyuncuda kalır.

![Labirent taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/labirent.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `EN`, `BOY` | Labirentin ölçüsü, tek sayı olmalı |
| `SIS` | Görüş uzaklığı; 0 ise sis yok |
| `KARE` | Kare boyu |

## Nasıl çalışır

- Yol, derinlik öncelikli kazmayla açılır. Her iki nokta arasında tam bir yol vardır, çıkışa her zaman ulaşılır.
- Aynı türden komşu kareler tek dikdörtgende çizilir.

## Kod

```javascript
// LABİRENT - Her seferinde yeni bir labirent. Ok tuşlarıyla çıkışa ulaş; sis açıksa yalnızca çevreni görürsün.
// Kurulum: main fonksiyonunu bir tuşa bağla.

var EN = 29, BOY = 17;                       // tek sayı olmalı (duvarlar da kare sayılır)
var KARE = 11;
var SIS = 4;                                 // görüş uzaklığı, 0: sis yok
var TUS = [[200, 0, -1], [17, 0, -1], [208, 0, 1], [31, 0, 1], [203, -1, 0], [30, -1, 0], [205, 1, 0], [32, 1, 0]];

function oku(ad)
{
    var ham = mappet.get("labirent." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("labirent." + ad, JSON.stringify(s)); }
```
