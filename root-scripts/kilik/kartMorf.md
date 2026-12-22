# kilik.js — kartMorf() (satır 340)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function kartMorf(ui, morfNbt, x, y)
{
    if (morfNbt === "__yok__")
    {
        var yok = ui.label("Morf yok");

        yer(yok, x, y + 40, KART_W, 14);
        yok.color(0x8888AA);
        yok.labelAnchor(0.5, 0.5);

        return;
    }

    try
    {
        var m = mappet.createMorph(morfNbt);

        if (m)
        {
            var pv = ui.morph(m);

            pv.position(0, 0.9, 0).rotation(-5, 24).distance(3.2).fov(40);
            yer(pv, x + 4, y + 16, KART_W - 8, 50);
        }
    }
    catch (e)
    {
        var hata = ui.label("Önizleme yok");

        yer(hata, x, y + 40, KART_W, 14);
        hata.color(0x8888AA);
        hata.labelAnchor(0.5, 0.5);
    }
}
```
