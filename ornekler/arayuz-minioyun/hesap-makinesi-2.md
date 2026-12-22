# Örnek: Hesap makinesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](hesap-makinesi.md) · [sonraki](hesap-makinesi-3.md)

## Kod

```javascript
// HESAP MAKİNESİ - Düğme ızgarası, klavye kısayolu ve canlı güncellenen ekran.
// Kurulum: main fonksiyonunu bir tuşa ya da eşyaya bağla.

var W = 132, H = 176;                       // panel boyutu
var TUSLAR = [
    "C", "±", "%", "/",
    "7", "8", "9", "x",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "<", "="
];
// Klavye kodu -> tuş (üst sıra ve sayısal tuş takımı)
var KLAVYE = [
    [2, "1"], [3, "2"], [4, "3"], [5, "4"], [6, "5"], [7, "6"], [8, "7"], [9, "8"], [10, "9"], [11, "0"],
    [79, "1"], [80, "2"], [81, "3"], [75, "4"], [76, "5"], [77, "6"], [71, "7"], [72, "8"], [73, "9"], [82, "0"],
    [78, "+"], [74, "-"], [55, "x"], [181, "/"], [83, "."], [28, "="], [156, "="], [14, "<"], [46, "C"]
];

function oku(ad)
{
    var ham = mappet.get("hesap." + ad);

    return ham ? JSON.parse(String(ham)) : { ekran: "0", sol: null, islem: "", yeni: true };
}

function yaz(ad, s) { mappet.set("hesap." + ad, JSON.stringify(s)); }
```
