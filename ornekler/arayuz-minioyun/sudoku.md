# Örnek: Sudoku

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](sudoku-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`

**Tam dosya:** [sudoku.js](../../raw/ornekler/arayuz-minioyun/sudoku.js) (190 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Kareyi fareyle seç, rakamı düğmeyle ya da klavyeyle yaz. Seçili rakamın aynıları vurgulanır, çakışanlar kırmızı olur.

![Sudoku taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/sudoku.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `BOS` | Boş kare: 32 kolay, 42 orta, 52 zor |
| `KARE` | Kare boyu |

## Nasıl çalışır

- Geçerli bir tahtanın satır, sütun ve rakamları karıştırılır; sonra kareler boşaltılır.
- Bulmacanın birden çok çözümü olabilir. Kayıtlı çözüme değil kurallara bakıldığı için hepsi kabul edilir.
- Tahta tek `graphics` ve onun üstündeki tek `click` alanıdır; 81 düğme yoktur.

## Kod

```javascript
// SUDOKU - Her açılışta yeni bulmaca, çakışan rakamlar kırmızı, yarım kalan oyun saklanır.
// Kurulum: main fonksiyonunu bir tuşa bağla. Fareyle kare seç, 1-9 tuşlarıyla yaz, geri silme tuşuyla sil.

var BOS = 42;                                // boşaltılan kare: 32 kolay, 42 orta, 52 zor
var KARE = 20;
var T = KARE * 9, W = T + 76, H = T + 16;

// Oyuncu durumunda saklanır: sunucu yeniden başlasa da kalır
function oku(p)
{
    var ham = String(p.getStates().getString("sudoku_oyun") || "");

    return ham === "" ? null : JSON.parse(ham);
}

function yaz(p, s) { p.getStates().setString("sudoku_oyun", JSON.stringify(s)); }
```
