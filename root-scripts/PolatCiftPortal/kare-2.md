# PolatCiftPortal.js — kare() (satır 799)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kare.md)

```javascript
        try { yerde = !!q.getMinecraftEntity().field_70122_E; } catch (e2) {}

        var py = q.getPosition().y;

        // Alt portala girdi mi? (ayağı alt portalın yüksekliğine indi) ya da başka bir şeye çarpıp yere indiyse
        if ((py <= S.y0 + ALT_Y + PORTAL_GIRIS && gecen >= 4) || (yerde && gecen >= 20))
        {
            var sahipAd = metin(st, K_SAHIPADI);
            var sahip = sahipAd !== "" ? c.getServer().getPlayer(sahipAd) : null;

            if (!gecisYap(c, sahip, q, ad, S, tick))
            {
                durdur(c, ad, "oyuncu öldü");

                return;
            }
        }
    }
    catch (err)
    {
        mappet.getLogger().error("cift_portal_dongu kare hatası: " + err);
    }

    c.scheduleScript(FRAME_TICKS, function (ctx)
    {
        kare(ctx, ad, kimlik, S, tick + FRAME_TICKS, dunya, url);
    });
}
```
