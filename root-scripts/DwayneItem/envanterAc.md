# DwayneItem.js — envanterAc() (satır 247)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](envanterAc-2.md)

```javascript
function envanterAc(c, p, hedef)
{
    var envanter = hedef.getInventory();
    var ad = String(hedef.getName());
    var ui = mappet.createUI(c, "handler").background();

    p.getStates().setString(K_BAKILAN, ad);

    var baslik = ui.label("Bir Eşya Seç");

    baslik.rx(0.5, -150).ry(0.5, -112).wh(300, 20);
    baslik.labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var alt = ui.label(ad + " oyuncusunun envanteri");

    alt.rx(0.5, -150).ry(0.5, -90).wh(300, 14);
    alt.labelAnchor(0.5, 0.5);
    alt.color(0xaaaaaa);

    var sol = -((9 * SLOT_ARALIK) - (SLOT_ARALIK - SLOT_BOYUT)) / 2;   // ızgaranın sol kenarı (ortalı)
    var boyut = envanter.size();

    function oku(idx)
    {
        if (idx >= boyut) return null;

        var s = envanter.getStack(idx);

        return (s && !s.isEmpty()) ? s : null;
    }

    // Üst sıra: kask, göğüslük, pantolon, bot (sol 4 slot) ve sol el (sağ uç)
    var zirh = [39, 38, 37, 36];
    var yUst = -68;

    for (var i = 0; i < zirh.length; i++)
    {
        slotKoy(ui, oku(zirh[i]), zirh[i], sol + i * SLOT_ARALIK, yUst);
    }

    slotKoy(ui, oku(40), 40, sol + 8 * SLOT_ARALIK, yUst);

    // Ana envanter: 3 sıra x 9 slot (9..35)
    for (var r = 0; r < 3; r++)
    {
        for (var k = 0; k < 9; k++)
        {
            var idx = 9 + r * 9 + k;

            slotKoy(ui, oku(idx), idx, sol + k * SLOT_ARALIK, -40 + r * SLOT_ARALIK);
        }
    }

    // Hotbar: 9 slot (0..8), biraz aşağıda
    for (var h = 0; h < 9; h++)
    {
        slotKoy(ui, oku(h), h, sol + h * SLOT_ARALIK, 30);
    }
```
