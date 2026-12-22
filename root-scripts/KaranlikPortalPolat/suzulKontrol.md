# KaranlikPortalPolat.js — suzulKontrol() (satır 573)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Her SUZUL_KONTROL tick'te: bulut efekti çıkar, yere indiyse levitation'ı kaldır
function suzulKontrol(c, ad, tick)
{
    c.scheduleScript(SUZUL_KONTROL, function (ctx) {
        var q = ctx.getServer().getPlayer(ad);

        if (!q) return;

        var gecen = tick + SUZUL_KONTROL;
        var pp = q.getPosition();

        if (SUZUL_PARCACIK)
        {
            ctx.executeCommand("particle cloud " + pp.x.toFixed(2) + " " + pp.y.toFixed(2) + " " + pp.z.toFixed(2) + " 0.3 0.1 0.3 0.01 6");
        }

        var yerde = false;

        try { yerde = !!q.getMinecraftEntity().field_70122_E; } catch (err) {}

        // İlk tick'lerde henüz havadayken yanlış "yerde" okumasın
        if ((yerde && gecen >= 10) || gecen >= SUZUL_SURE * 20)
        {
            ctx.executeCommand("effect " + ad + " minecraft:levitation 0");

            return;
        }

        suzulKontrol(ctx, ad, gecen);
    });
}
```
