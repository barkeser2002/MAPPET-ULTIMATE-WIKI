# doom.js — portalGecir() (satır 2982)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](portalGecir-2.md)

```javascript
// "giris" diskine degen varliklari "cikis" portalinin onune tasir
function portalGecir(p, r, w, giris, cikis)
{
    var yr = CFG.portalYaricap;
    var L = null;

    try { L = w.getEntities(giris.x, giris.y, giris.z, yr + 1.5); } catch (err) { return; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);
        var uygun = false;

        try { uygun = !!e.isLivingBase() || !!e.isItem(); } catch (e1) { uygun = false; }

        if (!uygun) continue;

        var id = kimlik(e);

        if (sayi(r.bagisik[id], 0) > r.t) continue;

        var q = govde(e);
        var vx = q.x - giris.x, vy = q.y - giris.y, vz = q.z - giris.z;

        if (Math.abs(vx * giris.nx + vz * giris.nz) > 0.55) continue;      // disk duzlemine uzaklik

        var yan = vx * giris.rx + vz * giris.rz;

        if (yan * yan + vy * vy > yr * yr) continue;

        // Ayni goreli konum (aynalanmis), cikis portalinin 0.9 blok onunde
        var yer = yerAyarla(w, nokta(cikis.x - yan * cikis.rx + cikis.nx * 0.9,
                                     cikis.y + vy - boy(e) * 0.5,
                                     cikis.z - yan * cikis.rz + cikis.nz * 0.9));

        try
        {
            // Bakis ve hiz yonu de portala gore doner
            var ya = Number(e.getYaw()) * Math.PI / 180;
            var bx = -Math.sin(ya), bz = Math.cos(ya);
            var dn = bx * giris.nx + bz * giris.nz, dr = bx * giris.rx + bz * giris.rz;
            var yeniYaw = yawAl(-dn * cikis.nx - dr * cikis.rx, -dn * cikis.nz - dr * cikis.rz);

            e.setPosition(yer.x, yer.y, yer.z);
            e.setRotations(Number(e.getPitch()), yeniYaw, yeniYaw);
            e.setFallDistance(0);

            if (!e.isPlayer())
            {
                var mv = e.getMotion();
```
