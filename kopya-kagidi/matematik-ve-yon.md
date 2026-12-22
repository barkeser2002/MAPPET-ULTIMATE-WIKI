# Kopya kâğıdı: Matematik ve yön

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](matematik-ve-yon-2.md)

`sinirla`, `rastgele`, `sec` ve `mesafe` hazır duruyor: [hazır küçük fonksiyonlar](hazir-fonksiyonlar.md). Yön formüllerinin anlatımı: [yön hesapları](../rehberler/hedefleme/yon-hesaplama.md).

## Sayı

| İş | Yazım | Not |
| --- | --- | --- |
| Aşağı yuvarla | `Math.floor(-2.3)` | -3. Blok koordinatı için hep bu. |
| En yakına, yukarı | `Math.round(2.5)`, `Math.ceil(2.1)` | 3 ve 3 |
| Bir ondalık | `Math.round(n * 10) / 10` | Yazdırırken `n.toFixed(1)`; sonucu yazıdır. |
| Yazıdan sayı | `parseInt(s, 10)`, `parseFloat(s)` | Olmazsa `NaN`; `isNaN(n)` ile sına. |
| Kalan | `17 % 5` | 2. Eksi sayıda sonuç eksidir: `-1 % 5` = -1 |
| Her 5 turda bir | `tur % 5 === 0` | |
| Yüzde 30 şans | `Math.random() < 0.3` | |
| İki değer arası ondalık | `mappet.random(1.5, 3)` | |
| Artı ya da eksi | `Math.random() < 0.5 ? -1 : 1` | |
| Dereceden radyana | `d * Math.PI / 180` | `Math.sin` ve `Math.cos` radyan ister. |
| Büyüğü, küçüğü | `Math.max(a, b)`, `Math.min(a, b)` | |

```javascript
// Eksi sayıda da 0 ile m-1 arasında kalan: mod(-1, 5) -> 4
function mod(n, m) { return ((n % m) + m) % m; }

// a'dan b'ye t oranında yol: t 0 ise a, 1 ise b
function ara(a, b, t) { return a + (b - a) * t; }
```

## Uzaklık

| İş | Yazım |
| --- | --- |
| Yarıçapın içinde mi (en ucuz) | `dx * dx + dy * dy + dz * dz < r * r` |
| Yalnızca yatayda | `dx * dx + dz * dz < r * r` |
| İki varlık | `a.isEntityInRadius(b, 10)` |
| Kutunun içinde mi | `e.isInArea(x1, y1, z1, x2, y2, z2)`; kutuya değmesi yeter |
| Bir noktaya birim yön | Farkları uzunluğa böl: `dx / uz`, `dy / uz`, `dz / uz`. Uzunluk 0 ise bölme. |

Çok varlık karşılaştırırken karekök alma; kareleri karşılaştırmak aynı sonucu verir.
