# Çalışma B6: Baktığın bloğu söyle

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](baktigin-blok-2.md)

**Düzey:** başlangıç · **Süre:** 15 dk · **Önce oku:** [bakılan blok](../../rehberler/hedefleme/bakilan-blok.md), [blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)

## Görev

Oyuncunun baktığı bloğu söyleyen bir script yaz:

- 8 blok içinde bir bloğa bakıyorsa kimliğini, koordinatını ve uzaklığını yazsın: `minecraft:stone (12, 64, -3), 4.2 blok`.
- Hiçbir bloğa bakmıyorsa "Boşluğa bakıyorsun" desin.

## İpuçları

- `p.rayTraceBlock(mesafe)` bakış yönüne ışın atar ve varlıkları yok sayar. Sonuçta `isBlock()` doğruysa `getBlock()` bloğun tam sayı koordinatını verir.
- Koordinattan bloğun kendisine `c.getWorld().getBlock(x, y, z)` ile gidilir.
- Uzaklık için çarpma noktası (`getHitPosition()`) ile göz konumu arasındaki fark alınır.

## Çözüm

```javascript
var MENZIL = 8;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var isin = p.rayTraceBlock(MENZIL);

    if (!isin || !isin.isBlock())
    {
        p.send("§7Boşluğa bakıyorsun.");

        return;
    }

    var b = isin.getBlock();
    var x = Math.floor(b.x), y = Math.floor(b.y), z = Math.floor(b.z);
    var blok = c.getWorld().getBlock(x, y, z);

    var goz = p.getPosition();
    var nokta = isin.getHitPosition();
    var dx = nokta.x - goz.x, dy = nokta.y - (goz.y + p.getEyeHeight()), dz = nokta.z - goz.z;
    var uzaklik = Math.sqrt(dx * dx + dy * dy + dz * dz);

    p.send("§e" + blok.getBlockId() + " §7(" + x + ", " + y + ", " + z + "), §f"
        + uzaklik.toFixed(1) + " blok");
}
```
