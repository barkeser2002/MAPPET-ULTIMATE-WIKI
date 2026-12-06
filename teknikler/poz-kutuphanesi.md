# Poz kütüphanesi ve modülatörler

[← Teknikler](index.md) · [← Master](../wiki.md)

Pozları tek tek NBT olarak yazmak yerine küçük bir parametre kümesiyle tanımlayıp adla çağırmak için.

## Parametreler
Hepsi varsayılan 0, yalnızca `tb` 1.

| Ad | Anlamı |
|---|---|
| `tb` | Morph'un kendi dönüşünün ne kadarı korunur (1 = tamamı) |
| `ay` | `anchor` yüksekliği (negatif = çök, yat) |
| `arx` `ary` `arz` | Tüm gövdenin dönüşü (`arx: -90` sırtüstü) |
| `bx` `by` `bz` | Gövde: öne eğilme, belden dönme |
| `hx` `hy` `hz` | Baş |
| `rax` `ray` `raz`, `lax` `lay` `laz` | Sağ ve sol kol (`x`: öne-yukarı) |
| `rlx` `rly` `rlz`, `llx` `lly` `llz` | Sağ ve sol bacak (`x`: öne) |

Sol uzuvlarda `z` işareti çevrilir; aynı sayı iki tarafta simetrik sonuç verir ([uzuvDonusum()](../root-scripts/dovus/uzuvDonusum.md)).

## Kütüphane ve modülatör
```javascript
var POSE = { guard: { ay: -1.6, bx: 7, hx: 7, by: -20, hy: 16, rax: 78, raz: -14, lax: 88, laz: -10, rlx: -16, llx: 16 } };
var MOD  = { guard: function (P, t) { var s = Math.sin(t * 0.3); P.ay += s * 0.25; P.bx += s * 0.8; } };
```
- `POSE[ad]` yalnızca sıfırdan farklı parametreleri yazar.
- `MOD[ad](P, t)` poza tick'e bağlı küçük salınım ekler (nefes, titreme, yürüme adımı); poz donuk durmaz.
- [pozUret()](../root-scripts/dovus/pozUret.md) ikisini birleştirir, [pozKarisim()](../root-scripts/dovus/pozKarisim.md) iki pozu oranla karıştırır.

Örnek: dovus.js [üst seviye](../root-scripts/dovus/_ust-seviye-3.md) (45 poz), [üst seviye](../root-scripts/dovus/_ust-seviye-6.md) (20 modülatör).
