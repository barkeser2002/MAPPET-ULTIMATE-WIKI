# Rehber: Bakılan bloğu ve boş noktayı bulma

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bakilan-blok.md)

- `onceki`: ışının bloğa girmeden önceki son boş hücresi. Blok koyarken hedef budur; hangi yüze bakıldığını ayrıca hesaplamak gerekmez.
- Hiçbir şeye bakılmıyorsa `vurulan` boş kalır; `sentry_madde.js` o durumda bloğu 6 blok ileriye koyar.

Elle tarama, hazır yöntemin vermediği şeyleri verir: yol üstündeki bütün hücreler (ışın boyunca parçacık çizmek için), belirli blokları yok sayma (cam, su, kendi koyduğun efekt bloğu) ve önceki boş hücre.

Zemini bulma: bir noktadan aşağı inerek ilk dolu bloğu ara. `ezo10.js` içindeki `yuzeyY` ve `sasara.js` içindeki `findSurfaceY` bunu yapar; patlamanın ve çukurun yere oturması için kullanılır.

```javascript
function yuzeyY(w, x, y, z)
{
    for (var yy = Math.floor(y); yy > 0; yy--)
    {
        if (!w.getBlock(Math.floor(x), yy, Math.floor(z)).isAir()) return yy + 1;
    }

    return Math.floor(y);
}
```

Kaynak scriptler: `sandikbypolat.js`, `sentry_madde.js`, `mahouasa.js`, `cekim_kuyusu.js`
