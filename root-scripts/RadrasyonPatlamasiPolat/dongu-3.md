# RadrasyonPatlamasiPolat.js — dongu() (satır 378)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](dongu-2.md)

```javascript
        // ---- 3) Süre doldu: blokları geri koy ----
        if (t > SURE_SN * 20 && faz === "bekle")
        {
            c.setValue("faz", "yap");
            c.setValue("katman", DERINLIK - 1); // en alttaki katmandan başla
            faz = "yap";
        }

        if (faz === "yap")
        {
            var kat = Number(c.getValue("katman"));
            var xs2 = c.getValue("xs");
            var ys2 = c.getValue("ys");
            var zs2 = c.getValue("zs");
            var ids2 = c.getValue("ids");
            var meta2 = c.getValue("metalar");
            var ls2 = c.getValue("ls");

            for (var i2 = 0; i2 < ls2.length; i2++)
            {
                if (Number(ls2[i2]) === kat)
                {
                    w.setBlock(mappet.createBlockState(ids2[i2], meta2[i2]), xs2[i2], ys2[i2], zs2[i2]);
                }
            }

            // Bu katman geri geldi: içinde kalan MUAF oyuncuyu yukarı çıkar
            muafCikar(c, w, r, cx, cz);

            kat--;
            c.setValue("katman", kat);

            if (kat < -YUKSEK_UST)
            {
                c.setValue("faz", "bitti");

                muafCikar(c, w, r, cx, cz);

                var sahip = c.getServer().getPlayer(String(c.getValue("ad")));

                if (sahip !== null && sahip !== undefined) sahip.send("§a§lPatlama bitti! §7Bloklar eski haline döndü.");

                return;
            }
        }

        c.scheduleScript("dongu", ADIM_TICK);
    }
    catch (err)
    {
        hata(c, "dongu", err);
    }
}
```
