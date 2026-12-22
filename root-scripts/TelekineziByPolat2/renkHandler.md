# TelekineziByPolat2.js — renkHandler() (satır 584)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function renkHandler(c)
{
    try
    {
        var p = c.getSubject();

        if (!p) return;

        var ctx = p.getUIContext();
        var son = String(ctx.getLast());
        var aktif = aktifYuva(p);

        if (son === "kapat")
        {
            p.closeUI();

            return;
        }

        if (son === "yuva1" || son === "yuva2")
        {
            p.getStates().setNumber("tk_yuva", son === "yuva1" ? 1 : 2);
            renkMenusuAc(c, p, "");

            return;
        }

        if (son.indexOf("pal_") === 0)
        {
            var idx = parseInt(son.substring(4), 10);

            if (idx >= 0 && idx < PALET.length)
            {
                renkKaydet(p, aktif, PALET[idx][1]);
                renkMenusuAc(c, p, "§aRenk " + aktif + ": " + PALET[idx][0]);
            }

            return;
        }

        if (son === "hex_uygula")
        {
            var ham = String(ctx.getData().getString("hex")).replace("#", "").trim();

            if (!/^[0-9a-fA-F]{6}$/.test(ham))
            {
                renkMenusuAc(c, p, "§cGecersiz kod! Ornek: FF8800");

                return;
            }

            renkKaydet(p, aktif, parseInt(ham, 16));
            renkMenusuAc(c, p, "§aRenk " + aktif + ": #" + ham.toUpperCase());

            return;
        }

        if (son === "sifirla")
        {
            renkKaydet(p, 1, VARSAYILAN_RENK);
            renkKaydet(p, 2, VARSAYILAN_RENK);
            renkMenusuAc(c, p, "§eRenkler beyaza sifirlandi");

            return;
        }
    }
    catch (err)
    {
        try { c.getSubject().send("§c[Telekinezi menu hatasi] §f" + err); } catch (e) {}
    }
}
```
