# Kopya kâğıdı: Dünya ve blok

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](dunya-ve-blok.md) · [sonraki](dunya-ve-blok-3.md)

Blok durumunda ([IScriptBlockState](../api/IScriptBlockState/index.md)):

| Çağrı | Verdiği |
| --- | --- |
| `b.getBlockId()`, `b.getMeta()` | `"minecraft:wool"`, `14` |
| `b.isAir()` | Hava mı. Su ve çimen hava değildir. |
| `b.isSame(b2)`, `b.isSameBlock(b2)` | Meta dahil aynı mı; yalnızca türü aynı mı. |
| `b.isOpaque()` | Işık geçirmeyen tam blok mu. |
| `b.hasCollision(dunya, x, y, z)` | İçinden geçilemez mi. Uzun çimen için `false`. |

- `setBlock` komşu bloklara haber vermez: altını boşalttığın kum düşmez, yanındaki su akmaya başlamaz. Tepki isteniyorsa silerken `removeBlock` kullan.
- Sandığın üstüne `setBlock` yazmak içindekileri yok eder.

## Işın

| Çağrı | Neye çarpar |
| --- | --- |
| `p.rayTrace(32)` | Baktığı yöndeki ilk varlık ya da blok |
| `p.rayTraceBlock(32)` | Yalnızca blok, varlıkların içinden geçer |
| `dunya.rayTrace(x1, y1, z1, x2, y2, z2)` | İki nokta arasında varlık ya da blok |
| `dunya.rayTraceBlock(x1, y1, z1, x2, y2, z2)` | İki nokta arasında blok: "görüş açık mı" |

Sonuçta: `isMissed()`, `isBlock()`, `isEntity()`, `getBlock()` (blok konumu), `getEntity()`, `getHitPosition()` (tam değdiği nokta). Bloğu okumak için konumu dünyaya sor:

```javascript
function bakilanBlok(p, menzil)
{
    var iz = p.rayTraceBlock(menzil);

    if (!iz.isBlock()) return null;

    var k = iz.getBlock();

    return { x: k.x, y: k.y, z: k.z, durum: p.getWorld().getBlock(k.x, k.y, k.z) };
}
```
