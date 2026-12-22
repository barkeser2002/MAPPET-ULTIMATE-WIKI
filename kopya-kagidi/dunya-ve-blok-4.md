# Kopya kâğıdı: Dünya ve blok

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 4/4 · [önceki](dunya-ve-blok-3.md)

## Kutu gezme

```javascript
// İki köşe arasındaki her blok için f(x, y, z) çağırır
function kutuGez(a, b, f)
{
    var x1 = Math.min(a.x, b.x), x2 = Math.max(a.x, b.x);
    var y1 = Math.min(a.y, b.y), y2 = Math.max(a.y, b.y);
    var z1 = Math.min(a.z, b.z), z2 = Math.max(a.z, b.z);

    for (var x = x1; x <= x2; x++)
    {
        for (var y = y1; y <= y2; y++)
        {
            for (var z = z1; z <= z2; z++) f(x, y, z);
        }
    }
}
```

Örnek: kutudaki sandıkları saymak için `kutuGez(a, b, function (x, y, z) { if (dunya.hasInventory(x, y, z)) n++; });`
