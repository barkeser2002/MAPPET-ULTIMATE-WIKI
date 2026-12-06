# Renkli toz ve parçacık türleri

[← Teknikler](index.md) · [← Master](../wiki.md)

## Renkli toz
`reddust` parçacığında `adet = 0` verilirse `dx, dy, dz` yayılma yerine renk (kırmızı, yeşil, mavi; 0–1) olarak kullanılır, hız 1 verilir:

```javascript
function toz(w, x, y, z, r, g, b, n) {
    var t = mappet.getParticleType("reddust");
    if (t) for (var i = 0; i < n; i++)
        w.spawnParticles(t, true, x, y, z, 0, Math.max(r, 0.001), g, b, 1.0);
}
```
- Her çağrı tek nokta üretir; yoğunluk döngüyle sağlanır.
- Kırmızıya tam 0 verilmez; script 0.001 alt sınırı koyar.
- Renk zamanla değiştirilebilir: şarj sırasında `(1.0, 0.2 + k * 0.7, 0.1 + k * 0.8)` kırmızıdan beyaza kayar.

## dovus.js'te kullanılan türler (1.12.2 adları)
| Amaç | Türler |
|---|---|
| Vuruş | `crit`, `magicCrit`, `sweepAttack`, `damageIndicator` |
| Toz ve duman | `cloud`, `smoke`, `largesmoke` |
| Patlama | `explode`, `largeexplode`, `hugeexplosion` |
| Ateş | `flame`, `lava` |
| Işık ve kıvılcım | `fireworksSpark`, `endRod`, `enchantmenttable`, `totem` |
| Diğer | `note` (baygınlık), `reddust` (renkli) |

Script `getParticleType` sonucunu kullanmadan önce boş mu diye sınar.

Örnek: dovus.js [toz()](../root-scripts/dovus/toz.md), [fx()](../root-scripts/dovus/fx.md). Şekiller: [parçacık şekilleri](parcacik-sekilleri.md).
