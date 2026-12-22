# amasyalimentalhistory.js — bagla() (satır 926)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bagla.md)

```javascript
    try
    {
        h.sendTitle("§5§lZİHNİN OKUNUYOR");
        h.sendSubtitle("§7Bir makineye bağlandın...");
        h.send("§5[Hafıza Makinesi] §7Zihnine bir şey giriyor. Hareket edemiyorsun...");
    }
    catch (e1) {}

    var po = op.getPosition();

    try
    {
        c.getWorld().playSound("minecraft:block.portal.trigger", po.x, po.y, po.z, 0.5, 1.6);
    }
    catch (e2) {}

    denetimEkle(c, op.getName(), ad, "Bağlandı (" + AYAR.derinlikler[di][0] + " tarama)");
    olayEkle(c, ad, "rp", "Bir hafıza makinesine bağlandı, zihni okundu.", konumAl(h));
    c.scheduleScript("mhBagTick", 10);

    return "";
}
```
