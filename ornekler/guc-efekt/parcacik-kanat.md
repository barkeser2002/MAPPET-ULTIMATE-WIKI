# Örnek: Parçacık kanat

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](parcacik-kanat-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [parcacik-kanat.js](../../raw/ornekler/guc-efekt/parcacik-kanat.js) (141 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Sırtında renkli noktalardan oluşan bir çift kanat belirir, sen döndükçe döner ve çırpar. Kanadın biçimi scriptin başındaki küçük bir resimdir; harfleri değiştirerek kendi kanadını çizersin.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `parcacik-kanat.js` yaz. İlk tıklama açar, ikincisi kapatır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `DESEN` | Sağ kanadın resmi. Her harf bir renk, nokta boşluk; sol sütun sırta yakın |
| `RENKLER` | Desendeki harflerin renkleri |
| `aralik` | Noktalar arası uzaklık (blok) |
| `tur` | Kaç tick'te bir çizilsin |

## Kod

```javascript
var AYAR = { aralik: 0.2, tur: 3, omuz: 1.75, sirt: 0.35 };

var DESEN = [
    "...aab..",
    "..aaabb.",
    ".aaabbbb",
    "aaabbbcc",
    "aabbbcc.",
    ".abbcc..",
    "..bcc...",
    "..cc....",
    "..c....."
];

var RENKLER = { a: [1, 1, 1], b: [0.55, 0.85, 1], c: [0.15, 0.4, 1] };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Kanat");

    if (no) dongu(c, String(p.getName()), no, 0);
}

function dongu(c, ad, no, tick)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;
    if (p.getHp() > 0 && p.getGameMode() !== 3) kanat(p, tick);

    c.scheduleScript(AYAR.tur - 1, function (ctx) { dongu(ctx, ad, no, tick + AYAR.tur); });
}
```
