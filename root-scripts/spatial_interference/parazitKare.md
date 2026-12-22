# spatial_interference.js — parazitKare() (satır 874)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](parazitKare-2.md)

```javascript
function parazitKare(ui, tur, i, n, tohum, L, hafif)
{
    var r = rng(tohum + i * 977);
    var a = hafif ? 0.6 : 1;
    var renkler = [0x00F5FF, 0xFF2BD6, 0xB8C4D0, 0x3BFF8A, 0xFF3B3B];
    var k, g, l;

    // hafif karartı + tarama çizgileri
    tamGrafik(ui).rect(argb(0x34 * a, 0x000000));

    if (!hafif || i % 2 === 0)
    {
        var sc = tamGrafik(ui);

        for (k = 0; k < 600; k += 4) sc.rect(0, k, 2400, 1, argb(0x26 * a, 0x000000));
    }

    if (tur === "statik")
    {
        var adet = 24 + Math.round(L * 6);

        for (k = 0; k < adet; k++)
        {
            g = ui.graphics();
            g.rx(r()).ry(r()).wh(6 + Math.floor(r() * 54), 1 + Math.floor(r() * 4));
            g.rect(argb((0x50 + Math.floor(r() * 0x60)) * a, renkler[Math.floor(r() * renkler.length)]));
        }
    }
    else if (tur === "bant")
    {
        var bant = 3 + Math.round(L);

        for (k = 0; k < bant; k++)
        {
            g = ui.graphics();
            g.rx(0).ry(r()).rw(1).h(2 + Math.floor(r() * 12));
            g.rect(argb((0x40 + Math.floor(r() * 0x50)) * a, renkler[Math.floor(r() * 3)]));
        }

        g = ui.graphics();
        g.rx(r() * 0.3).ry(r()).rw(0.5 + r() * 0.4).h(10 + Math.floor(r() * 20));
        g.rect(argb(0x30 * a, 0x00F5FF));
    }
    else if (tur === "terminal")
    {
        var sayiSatir = Math.min(9, 3 + i * 2 + Math.round(L));
        var satirlar = kodSatirlariR(rng(tohum), sayiSatir);
        var pw = 310, ph = 16 + sayiSatir * 11;
```
