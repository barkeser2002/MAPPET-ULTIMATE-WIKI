# BasEgdir.js — izle() (satır 196)

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
function izle(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== IZINLI_OYUNCU) { return; }

    var d = p.getStates();

    if (d.getNumber("be_aktif") !== 1) { return; }

    var n = d.getNumber("be_n");
    var pos = p.getPosition();
    var ax = pos.x, az = pos.z;

    // Bas yavas yavas egilir
    var pitch = Math.min(BAS_ACI, n * ARTIS);

    if (n === 0)
    {
        ses(p, "entity.wither.spawn", pos.x, pos.y, pos.z, 6, 0.5);
        ses(p, "block.portal.trigger", pos.x, pos.y, pos.z, 4, 0.5);
    }

    var hedefler = hedefBul(c, p, pos.x, pos.y, pos.z);
    var sayac = 0;

    for (var i = 0; i < hedefler.length; i++)
    {
        var e = hedefler[i];

        if (!gecerliMi(p, e)) { continue; }

        var ep = e.getPosition();
        var dx = ax - ep.x;
        var dz = az - ep.z;
        var yaw = Math.atan2(-dx, dz) * 180 / Math.PI;

        cevir(p, e, yaw, pitch);
        sayac++;
    }

    if (DEBUG === 1 && n === 1)
    {
        p.send("\u00a77[Bas] " + sayac + " hedef bulundu.");
    }

    // Gorsel: etrafinda donen mor-siyah halka
    if (n % GORUNUM_ARALIK === 0)
    {
        for (var k = 0; k < 8; k++)
        {
            var a = k * Math.PI / 4 + n * 0.2;
            nokta(p, pos.x + Math.cos(a) * 1.4, pos.y + 1.0, pos.z + Math.sin(a) * 1.4, (k % 2 === 0) ? "0.001 0.001 0.001" : "0.5 0.001 0.8");
        }
    }

    if (SURE > 0 && n >= SURE)
    {
        d.setNumber("be_aktif", 0);
        p.send("\u00a77[Bas] Bitti.");
        return;
    }

    d.setNumber("be_n", n + 1);
    c.scheduleScript(SCRIPT_ADI, "izle", 1);
}
```
