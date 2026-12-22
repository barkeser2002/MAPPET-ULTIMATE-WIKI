# KaranlikPortalPolat.js — spinFrame() (satır 604)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function spinFrame(c, ad, x, y, z, tick, komut, sure, dunya, url)
{
    if (tick >= sure) return;

    // Portala değdi mi? (sadece komutlu portalda)
    if (komut)
    {
        var p = c.getServer().getPlayer(ad);

        if (!p) return;

        if (temasVar(p, x, y, z))
        {
            p.send("§a[Portal] Portala değdin, ışınlanıyorsun...");

            // Işınlanmadan ÖNCEKİ konum ve boyut (varış portalı için karşılaştırılır)
            var once = p.getPosition();
            var oncekiBoyut = boyutAl(p);

            try
            {
                var basarili = komutuCalistir(c, p, komut);

                if (VARIS_PORTALI && basarili !== false) varisPortaliBekle(c, ad, once.x, once.y, once.z, oncekiBoyut, 0);
            }
            catch (err)
            {
                mappet.getLogger().error("portal komut hatası (" + komut + "): " + err);
                p.send("§c[Portal] Komut çalıştırılamadı (sunucu loguna bakın).");
            }

            return; // portal bir kez kullanılır, kapanır
        }
    }

    var world = dunya ? dunya : c.getWorld();
    var spin = ((tick / FRAME_TICKS) * SPIN_PER_FRAME) % 360;
    var ry = 0, rz = 0;

    if (DONUS_EKSENI === "z") rz = spin;
    else                      ry = spin;

    world.displayMorph(buildMorph(YATIKLIK, ry, rz, url), FRAME_TICKS + 2, x, y, z, YAW_FIX, 0, RANGE, null);

    c.scheduleScript(FRAME_TICKS, function (ctx) {
        spinFrame(ctx, ad, x, y, z, tick + FRAME_TICKS, komut, sure, dunya, url);
    });
}
```
