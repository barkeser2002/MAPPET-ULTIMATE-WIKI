# EnventerCalByPolat.js — main() (satır 65)

[← EnventerCalByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    for (var j = 0; j < n; j++)
    {
        var st2 = envanter.getStack(j);

        if (!st2 || st2.isEmpty())
        {
            continue;
        }

        var k2 = slotKonum(j);
        var tik = ui.click().id("s" + j);

        tik.rx(0.5, k2.x).ry(0.5, k2.y).wh(SLOT_BOYUT, SLOT_BOYUT);
        tik.tooltip(esyaAdi(st2));
    }

    var secili = ui.label("Seçili: -").id("secili");
    secili.rx(0.5, IZGARA_X).ry(0.5, IZGARA_Y + 4 * SLOT_ARALIK + 16 + SLOT_ARALIK + 8).wh(9 * SLOT_ARALIK, 20);
    secili.labelAnchor(0.5, 0.5);

    var cal = ui.button("Çal!").id("cal");
    cal.rx(0.5, -60).ry(0.5, IZGARA_Y + 4 * SLOT_ARALIK + 16 + SLOT_ARALIK + 34).wh(120, 20);

    // Hedefi ve seçimi hırsızın state'ine kaydet (handler buradan okuyacak)
    var durum = hirsiz.getStates();

    durum.setString("envcal_hedef", hedef.getName());
    durum.setNumber("envcal_slot", -1);

    hirsiz.openUI(ui);
}
```
