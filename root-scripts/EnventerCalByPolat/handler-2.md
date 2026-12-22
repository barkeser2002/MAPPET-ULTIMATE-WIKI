# EnventerCalByPolat.js — handler() (satır 164)

[← EnventerCalByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
        if (secilen < 0)
        {
            hirsiz.send("§e[Envanter] Önce bir item seç.");
            return;
        }

        if (!hedef)
        {
            hirsiz.send("§c[Envanter] " + hedefAdi + " çevrimdışı.");
            return;
        }

        try
        {
            var envanter = hedef.getInventory();
            var mevcut = envanter.getStack(secilen);

            if (!mevcut || mevcut.isEmpty())
            {
                hirsiz.send("§c[Envanter] Bu slot artık boş.");
                return;
            }

            var alinan = envanter.removeStack(secilen);

            // sesli, envanter doluysa yere düşür
            hirsiz.giveItem(alinan, true, true);

            hirsiz.send("§a[Envanter] " + esyaAdi(alinan) + " çalındı!");

            // UI'dan kalemi kaldır
            ctx.get("i" + secilen).visible(false);
            ctx.get("s" + secilen).visible(false);
            ctx.get("secili").label("Seçili: -");

            try
            {
                ctx.get("vurgu").removeAll();
            }
            catch (err2) { /* yoksay */ }

            durum.setNumber("envcal_slot", -1);
        }
        catch (err3)
        {
            mappet.getLogger().error("envanter_cal cal hata: " + err3);
            hirsiz.send("§c[Envanter] Çalma sırasında hata oluştu (sunucu loguna bakın).");
        }
    }
}
```
