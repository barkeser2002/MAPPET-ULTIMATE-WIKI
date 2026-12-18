# doom.js — yBlink() (satır 3980)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yBlink(c, p, r, y, asagi)
{
    if (!asagi || !hazir(p, r, y)) return;

    var w = p.getWorld();
    var g = gozKonum(p), l = bakis(p);
    var eski = govde(p);
    var menzil = CFG.blinkMenzil;
    var pg = portalGecis(r, g, l, menzil);
    var bt = blokIz(w, g, l, pg ? pg.t : menzil);
    var hedef = null;
    var portaldan = false;

    if (pg && !bt)
    {
        // Portala bakiyor: diger portalin onune cik
        var ck = pg.cikis;

        hedef = nokta(ck.x + ck.nx * 1.2, ck.y - 0.9, ck.z + ck.nz * 1.2);
        portaldan = true;
    }
    else
    {
        var t = bt ? Math.max(0, bt.t - 0.7) : menzil;

        hedef = nokta(g.x + l.x * t, g.y + l.y * t, g.z + l.z * t);

        // Nisan noktasi goz hizasi sayilir: altinda yer yoksa ayaklari 1.5 blok asagi al
        for (var i = 0; i < 3; i++)
        {
            if (dolu(w, hedef.x, hedef.y - 0.5, hedef.z)) break;

            hedef.y -= 0.5;
        }
    }

    hedef = yerAyarla(w, hedef);

    harca(r, y.tur, y.bedel);
    bekle(r, y);

    par(w, "portal", eski.x, eski.y, eski.z, 30, 0.3, 0.6, 0.3, 0.4);
    kure(w, RENK.yesil, eski, 0.7, 12);
    efekt(w, "blink", eski, 0.9, 0.9);

    p.setPosition(hedef.x, hedef.y, hedef.z);
    p.setFallDistance(0);
    r.dusme = Math.max(r.dusme, 60);

    if (portaldan)
    {
        r.bagisik[r.id] = r.t + CFG.portalBagisik;

        try { var yw = yawAl(pg.cikis.nx, pg.cikis.nz); p.setRotations(Number(p.getPitch()), yw, yw); } catch (err) {}
    }
    else
    {
        cizgi(w, RENK.turkuaz, eski, nokta(hedef.x, hedef.y + 0.9, hedef.z), 1.2, 24);
    }

    var yeni = nokta(hedef.x, hedef.y + 0.9, hedef.z);

    fxBlink(p, r, w, eski, yeni);
    kure(w, RENK.acik, yeni, 0.8, 14);
    par(w, "portal", yeni.x, yeni.y, yeni.z, 30, 0.3, 0.6, 0.3, 0.4);
    efekt(w, "blink", yeni, 1.0, 1.15);
}
```
