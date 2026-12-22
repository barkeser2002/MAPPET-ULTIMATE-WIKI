# Örnek: Kombo dövüşü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](kombo-dovusu-2.md)

**Düzey:** orta · **Tetikleyici:** `AttackEntity` · **Fonksiyon:** `main`

**Tam dosya:** [kombo-dovusu.js](../../raw/ornekler/guc-efekt/kombo-dovusu.js) (190 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Aynı canlıya art arda vurdukça her vuruş farklı bir hareket olur: birincisi sersemletir, ikincisi iter, üçüncüsü havaya kaldırır, dördüncüsü yere çakar ve çevreye dalga yayar. Hedef değiştirirsen ya da 1.5 saniye ara verirsen kombo baştan başlar.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Bir kılıcın ya da boş el gibi duran bir eşyanın `AttackEntity` tetikleyicisine script bloğu ekle, `Script` alanına `kombo-dovusu.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `ara` | İki vuruş arası en uzun süre (milisaniye) |
| `ADIMLAR` | Kombonun adımları; sırasını, sayısını ve işlevlerini değiştirebilirsin |

## Kod

```javascript
var AYAR = { ara: 1500, bitirisHasar: 6 };

var ADIMLAR = [
    { ad: "§fSersemletme", yap: sersemlet },
    { ad: "§eİtme", yap: it },
    { ad: "§6Kaldırma", yap: kaldir },
    { ad: "§c§lÇAKMA", yap: cak }
];

var KOMBO = {};         // vuran adı -> { hedef, adim, zaman }
var ICERIDE = false;
```
