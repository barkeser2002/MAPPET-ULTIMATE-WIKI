# Rehber: Gökkuşağı ve renk geçişi

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](gokkusagi-renk-2.md)

`reddust` parçacığı istenen renge boyanabilir. Adet 0 verilir, yayılım yerine 0 ile 1 arasında kırmızı, yeşil, mavi değerleri yazılır, hız 1 olur:

```javascript
var toz = mappet.getParticleType("reddust");

world.spawnParticles(toz, true, x, y, z, 0, 0.2, 0.6, 1.0, 1);   // açık mavi
```

Renk geçişi için renk tonunu (0 ile 1 arası bir sayı) RGB'ye çeviren işlev kullanılır (`bifrost.js`):

```javascript
function hsbToRgb(h, s, v)
{
    var i = Math.floor(h * 6);
    var f = h * 6 - i;
    var p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
    var r, g, b;

    switch (i % 6)
    {
        case 0: r = v; g = t; b = p; break;
        case 1: r = q; g = v; b = p; break;
        case 2: r = p; g = v; b = t; break;
        case 3: r = p; g = q; b = v; break;
        case 4: r = t; g = p; b = v; break;
        case 5: r = v; g = p; b = q; break;
    }

    return { r: Math.max(0.02, r), g: Math.max(0.02, g), b: Math.max(0.02, b) };
}
```

Alt sınırın 0.02 olmasının nedeni: kırmızı değeri tam 0 verilirse toz varsayılan kırmızı rengine dönebilir. Siyaha yakın renk isterken de 0 yerine çok küçük bir sayı yaz.

Dönen gökkuşağı halkası: ton, noktanın halkadaki yerine ve zamana bağlanır.

```javascript
function halka(world, toz, cx, cy, cz, r, nokta, tick)
{
    var taban = (tick * 0.01) % 1.0;

    for (var i = 0; i < nokta; i++)
    {
        var a = i / nokta * Math.PI * 2;
        var renk = hsbToRgb((i / nokta + taban) % 1.0, 1.0, 1.0);

        world.spawnParticles(toz, true, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r,
            0, renk.r, renk.g, renk.b, 1);
    }
}
```
