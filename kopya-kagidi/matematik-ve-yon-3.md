# Kopya kâğıdı: Matematik ve yön

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](matematik-ve-yon-2.md) · [sonraki](matematik-ve-yon-4.md)

```javascript
// Yatay çember, n nokta
function cember(m, r, n)
{
    var t = [];

    for (var i = 0; i < n; i++)
    {
        var a = i / n * Math.PI * 2;

        t.push({ x: m.x + Math.cos(a) * r, y: m.y, z: m.z + Math.sin(a) * r });
    }

    return t;
}

// Küre yüzeyine eşit dağılmış n nokta
function kure(m, r, n)
{
    var t = [], altin = Math.PI * (3 - Math.sqrt(5));

    for (var i = 0; i < n; i++)
    {
        var y = 1 - 2 * (i + 0.5) / n, k = Math.sqrt(1 - y * y), a = i * altin;

        t.push({ x: m.x + Math.cos(a) * k * r, y: m.y + y * r, z: m.z + Math.sin(a) * k * r });
    }

    return t;
}

// a'dan b'ye, aralarında en çok "adim" blok olan noktalar
function cizgi(a, b, adim)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    var n = Math.max(1, Math.ceil(Math.sqrt(dx * dx + dy * dy + dz * dz) / adim)), t = [];

    for (var i = 0; i <= n; i++)
    {
        t.push({ x: a.x + dx * i / n, y: a.y + dy * i / n, z: a.z + dz * i / n });
    }

    return t;
}
```

| Şekil | Nasıl |
| --- | --- |
| Büyüyen halka | `cember` yarıçapını her tick artır |
| Sarmal | `cember` noktalarında `y` değerini `i` ile yükselt |
| Dolu daire içinde rastgele nokta | Açı rastgele, uzaklık `r * Math.sqrt(Math.random())` |
| Dönen halka | Açıya `tick * hiz` ekle |

Çevre ya da yüzey büyüdükçe nokta sayısını da artır: çemberde blok başına iki nokta yeter, yani `Math.ceil(r * 12)`.

## Yumuşatma

`t` 0'dan 1'e giden ilerlemedir (`gecenTick / toplamTick`). Sonucu `ara(a, b, ...)` içine ver.
