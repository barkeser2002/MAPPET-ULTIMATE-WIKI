# Örnek: Adam asmaca

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](adam-asmaca.md) · [sonraki](adam-asmaca-3.md)

## Kod

```javascript
// ADAM ASMACA - Türkçe harf tahtası, çizilen adam ve kendi kelime listen.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla.

var KELIME = [                               // [kelime (büyük harfle), ipucu]
    ["ELMAS KAZMA", "Madencinin hayali"], ["ZOMBİ", "Güneşi sevmez"], ["ENDER İNCİSİ", "Fırlat ve ışınlan"],
    ["KÜTÜPHANE", "Sessiz ol"], ["ÇİFTLİK", "Buğday burada yetişir"], ["YAĞMUR", "Enderman bundan kaçar"],
    ["GÜÇLENDİRİCİ", "Kızıltaşı uzağa taşır"], ["İSKELET", "Ok atar"], ["DEĞİRMEN", "Un burada olur"], ["ŞÖVALYE", "Zırhı parlar"]
];
var HARF = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ".split("");
var HAK = 7;                                 // çizimdeki parça sayısı
var W = 330, H = 190;

// Her yanlışta bir parça: [x, y, w, h]. Önce direk, sonra adam.
var PARCA = [
    [[8, 96, 60, 4], [14, 8, 4, 88], [14, 8, 44, 4]],
    [[54, 12, 3, 12]], [[47, 24, 17, 15]], [[53, 39, 4, 26]],
    [[39, 44, 14, 3]], [[57, 44, 14, 3]], [[47, 65, 6, 3], [47, 65, 3, 18], [57, 65, 6, 3], [60, 65, 3, 18]]
];

function oku(p) { return JSON.parse(String(mappet.get("adam." + p.getName()))); }

function yaz(p, s) { mappet.set("adam." + p.getName(), JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }
```
