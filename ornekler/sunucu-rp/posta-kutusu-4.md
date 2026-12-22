# Örnek: Posta kutusu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](posta-kutusu-3.md) · [sonraki](posta-kutusu-5.md)

## Kod (devam)

```javascript
function menuAc(c, p, sira)
{
    var l = kutu(c, p.getUniqueId()), m = l[sira], ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lPOSTA KUTUSU §7" + (l.length ? (sira + 1) + "/" + l.length : "boş")).rx(0.5, -120).ry(0.5, -80).wh(240, 14);
    p.getStates().setNumber("rp_posta_sira", sira);

    if (m)
    {
        ui.text("§7Gönderen: §f" + m.kim + "\n§f" + m.yazi).rx(0.5, -120).ry(0.5, -58).wh(240, 70);
        ui.button("<").id("onceki").enabled(sira > 0).rx(0.5, -120).ry(0.5, 20).wh(30, 20);
        ui.button(m.para > 0 ? "§a" + m.para + " TL al ve sil" : "Sil").id("sil_" + m.an).rx(0.5, -80).ry(0.5, 20).wh(160, 20);
        ui.button(">").id("sonraki").enabled(sira < l.length - 1).rx(0.5, 90).ry(0.5, 20).wh(30, 20);

        if (!m.okundu) { m.okundu = true; kutuYaz(c, p.getUniqueId(), l); }
    }

    p.openUI(ui);
}
```
