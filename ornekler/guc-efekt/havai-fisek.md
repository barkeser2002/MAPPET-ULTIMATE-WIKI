# Örnek: Parçacık havai fişeği

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](havai-fisek-2.md)

**Düzey:** başlangıç · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [havai-fisek.js](../../raw/ornekler/guc-efekt/havai-fisek.js) (136 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Bulunduğun yerden bir fişek yükselir, tepede rastgele renk ve biçimle açılır. Hasar vermez, blok kırmaz; kutlama, etkinlik ve sahne için hazırdır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `havai-fisek.js` yaz.
- Komut bloğundan da çalışır: `/mp script exec @p havai-fisek.js`
- Birden çok fişek için script bloğunun `CustomData` alanına `{adet:5}` yaz; komutta: `/mp script exec @p havai-fisek.js main {adet:5}`

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `yukseklik` | Kaç blok yükselsin |
| `yaricap` | Açıldığında kaç blok yayılsın |
| `nokta` | Patlamadaki nokta sayısı |

## Kod

```javascript
var AYAR = { yukseklik: 14, yaricap: 5, nokta: 70 };

var RENKLER = [[1, 0.15, 0.1], [0.2, 0.6, 1], [1, 0.8, 0.1], [0.3, 1, 0.3], [0.9, 0.3, 1], [1, 1, 1]];
var BICIMLER = [kure, tekHalka, ciftHalka];

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var adet = Math.max(1, Math.min(10, Math.floor(Number(c.getValue("adet")) || 1)));

    for (var i = 0; i < adet; i++) firlat(c, p.getPosition(), i * 8);
}

function firlat(c, pos, gecikme)
{
    var bas = { x: pos.x + (Math.random() - 0.5) * 4, y: pos.y + 1, z: pos.z + (Math.random() - 0.5) * 4 };

    c.scheduleScript(1 + gecikme, function (ctx)
    {
        ses(ctx.getWorld(), "entity.firework.launch", bas, 2, 1);
        yuksel(ctx, bas, 0);
    });
}
```
