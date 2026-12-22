# PolatCiftPortal.js — main() (satır 565)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](main-2.md)

```javascript
        // 2) Garanti olsun diye aynı konuma script ile de taşı
        try
        {
            hedef.setPosition(S.x, hy, S.z);
            hiziSifirla(hedef);
        }
        catch (err2)
        {
            mappet.getLogger().error("cift_portal_dongu havaya cikarma hatasi: " + err2);
            p.send("§c[Portal] Havaya çıkarılamadı (sunucu loguna bakın).");
        }

        // Portallar ışınlandığı (havaya çıktığı) noktaya göre açılır
        S.y0 = hy;

        if (DEBUG) p.send("§e[portal] havaya cikarildi -> y=" + hy.toFixed(2));
    }
    else
    {
        // Zaten yüksekte: portallar şu anki konumuna göre açılır
        S.y0 = pos.y;
    }

    // Yavaş süzülme efekti (yere inince alt portaldan geçiş yapılır)
    c.executeCommand("effect " + hedefAd + " minecraft:levitation " + SUZUL_SURE + " " + SUZUL_SEVIYE + " true");

    // Asıl döngü, havaya çıkma tamamlandıktan sonra başlar
    var kimlik0 = hst.getNumber(K_LOOP);
    var url0 = resimUrl(hedef);

    // Yakalanma sarmalı: oyuncunun etrafında daralan spiral (v3)
    c.scheduleScript(1, function (ctx)
    {
        yakalamaKare(ctx, hedefAd, kimlik0, S, 0, dunya);
    });

    c.scheduleScript(LIFT_BEKLE, function (ctx)
    {
        kare(ctx, hedefAd, kimlik0, S, 0, dunya, url0);
    });
}
```
