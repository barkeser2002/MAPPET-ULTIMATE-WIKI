# Sahne ekseni ve alana göre ölçekleme

[← Teknikler](index.md) · [← Master](../wiki.md)

Koreografi dünyanın neresinde ve hangi yöne bakarak başlarsa başlasın aynı oynasın diye hareketler dünya koordinatıyla değil, iki varlık arasındaki eksene göre yazılır.

```javascript
var u = { x: dx / L, z: dz / L };                 // A'dan B'ye birim vektör
var s = { x: -u.z, z: u.x };                      // yan eksen
var O = { x: (ax + bx) / 2, z: (az + bz) / 2 };   // orta nokta
// sahne koordinatı (a, b) → dünya
x = O.x + u.x * a + s.x * b;   z = O.z + u.z * a + s.z * b;
```
İkisi üst üsteyse (`L < 0.3`) eksen başlatanın bakış yönünden alınır.

## Boş alan ölçümü
- Eksen boyunca ileri ve geri blok blok ilerlenir; ayak ya da baş hizasında katı blok görülünce durulur.
- Oran = bulunan boş mesafe / koreografinin istediği mesafe (en çok 1).
- Oran eşiğin altındaysa sahne başlamaz; değilse `a` değerleri oranla çarpılır ve dar yerde sahne küçülerek oynar.

## Zemin
Her tick, hesaplanan `x, z` için başlangıç yüksekliğinin 3 üstünden 4 altına kadar taranır: altı katı, kendisi boş olan ilk blok zemindir. Eğimli arazide havada kalınmaz.

Katı blok testi: `getBlock` sonucu `isAir()` değilse `hasCollision(world, x, y, z)`.

Örnek: dovus.js [dovusBaslat()](../root-scripts/dovus/dovusBaslat.md), [alanOlc()](../root-scripts/dovus/alanOlc.md), [zeminBul()](../root-scripts/dovus/zeminBul.md), [blokKati()](../root-scripts/dovus/blokKati.md). API: [`IScriptWorld.getBlock`](../api/IScriptWorld/getBlock.md), [`IScriptBlockState.hasCollision`](../api/IScriptBlockState/hasCollision.md).
