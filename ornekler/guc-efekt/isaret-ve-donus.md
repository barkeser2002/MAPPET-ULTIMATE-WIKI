# Örnek: İşaret ve dönüş

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](isaret-ve-donus-2.md)

**Düzey:** başlangıç · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [isaret-ve-donus.js](../../raw/ornekler/guc-efekt/isaret-ve-donus.js) (178 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Eğilerek sağ tık bulunduğun yeri işaretler. Normal sağ tık seni işarete döndürür: 2 saniye kıpırdamadan durman gerekir, hareket edersen ya da hasar alırsan dönüş bozulur.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `isaret-ve-donus.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `hazirlik` | Dönüşten önce beklenecek süre (tick) |
| `bekleme` | İki dönüş arası süre (saniye) |
| `kipirdama` | Hazırlıkta izin verilen hareket (blok) |

## Kod

```javascript
var AYAR = { hazirlik: 40, bekleme: 30, kipirdama: 0.4 };
var MOR = [0.6, 0.2, 1];

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    if (p.isSneaking())
    {
        isaretle(c, p);
        return;
    }

    var ham = p.getStates().getString("isaret_yer");

    if (!ham)
    {
        p.sendActionBar("§cÖnce eğilerek sağ tıkla ve bir yer işaretle");
        return;
    }

    var yer = JSON.parse(ham);

    if (yer.boyut !== p.getDimension())
    {
        p.sendActionBar("§cİşaret başka bir boyutta");
        return;
    }

    if (hazirMi(p, "isaret_bekleme", AYAR.bekleme)) hazirlan(c, String(p.getName()), yer, p.getPosition(), p.getHp(), 0);
}
```
