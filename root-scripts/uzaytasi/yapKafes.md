# uzaytasi.js — yapKafes() (satır 1010)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yapKafes(c, p)
{
    var r = Math.max(3, Math.min(20, ayarSayi(p, "uz_kafes_r", 8)));
    var sn = Math.max(3, Math.min(60, ayarSayi(p, "uz_kafes_sn", 15)));
    var mod = ayarSayi(p, "uz_kafes_mod", 0);
    var b = bakisBlok(p, 40);
    var w = p.getWorld();
    var DA = Java.type("double[]");
    var d = new DA(8);
    var id = yeniId();
    var D = depo();

    d[0] = id; d[1] = Number(p.getDimension()); d[2] = b.x; d[3] = b.y + 1; d[4] = b.z; d[5] = r; d[6] = simdi() + sn * 1000; d[7] = mod;
    D.get("kf").put(String(id), d);
    D.get("kfo").put(String(id), String(p.getName()));

    var uye = 0;

    if (mod === 0)
    {
        var l = liste(w.getEntities(b.x, b.y + 1, b.z, r));

        for (var i = 0; i < l.length && uye < AYAR.kafesMaxKisi; i++)
        {
            var e = l[i];

            if (!e || !e.isLivingBase()) continue;
            if (e.isPlayer() && lc(e.getName()) === lc(p.getName())) continue;
            if (korumaliMi(c, e)) continue;

            D.get("kfu").put(id + ":" + e.getUniqueId(), true);
            uye++;
        }
    }

    donguBaslat(c);
    sahneEfekti(c, w, p, b.x, b.y, b.z, 2);
    sesCal(w, p, "minecraft:block.end_portal.spawn", b.x, b.y, b.z, 0.7, 0.6);

    return { ok: true, mesaj: "Uzay kafesi kuruldu (" + (mod === 0 ? uye + " kişi hapsedildi" : "kalkan modu") + ", " + sn + " sn)" };
}
```
