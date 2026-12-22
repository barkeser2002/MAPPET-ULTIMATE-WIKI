# Örnek: Bumerang balta

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](bumerang-balta-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [bumerang-balta.js](../../raw/ornekler/guc-efekt/bumerang-balta.js) (259 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Balta dönerek ileri uçar, menzil bitince ya da duvara çarpınca sana geri gelir. Bir canlıya gidişte bir kez, dönüşte bir kez vurabilir. Dönene kadar yeniden atılamaz.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `bumerang-balta.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `hiz` | Uçuş hızı (blok/tick) |
| `menzil` | Kaç tick ileri gitsin |
| `hasar` | Her vuruşun hasarı |
| `kanama` | Dönüşte vurulana verilecek zayıflık süresi (saniye) |

## Kod

```javascript
var AYAR = { hiz: 1.1, menzil: 16, hasar: 6, kanama: 3 };
var CELIK = [0.75, 0.8, 0.85], KIZIL = [0.9, 0.15, 0.1];

var HAVADA = {};        // oyuncu adı -> true: balta henüz dönmedi

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var ad = String(p.getName());

    if (HAVADA[ad])
    {
        p.sendActionBar("§7Balta henüz dönmedi");
        return;
    }

    HAVADA[ad] = true;
    p.swingArm();
    ses(p.getWorld(), "entity.player.attack.sweep", goz(p), 1, 0.7);

    var yon = p.getLook();

    uc(c, ad, {
        m: ileri(goz(p), yon, 1),
        yon: { x: yon.x, y: yon.y, z: yon.z },
        donuyor: false, tick: 0, vurulan: {}
    });
}
```
