# zamankontrol.js — zamaniAc() (satır 823)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function zamaniAc(c, sahip, sessiz)
{
    var D = depo();
    var n = 0;
    var ks = anahtarlar(D.get("dondu"));

    for (var i = 0; i < ks.length; i++)
    {
        var e = varlikBul(c, ks[i]);

        if (e) { try { entityCoz(c, e, ks[i]); n++; } catch (err) {} }
    }

    D.get("dondu").clear();
    D.get("ai").clear();

    // bellek boşsa (sunucu yeniden başlamış olabilir) çevreyi tarayıp kilitleri kaldır
    if (ks.length === 0 && sahip)
    {
        var yakin = etraftakiler(c, sahip.getWorld(), sahip.getPosition(), yaricapOku(sahip), String(sahip.getName()), kendimiEtkile(sahip), true);

        for (var j = 0; j < yakin.length; j++)
        {
            try
            {
                var e2 = yakin[j];

                e2.unlockPosition();
                e2.unlockRotation();
                paralizAl(c, e2);

                if (e2.isPlayer()) { efektAl(e2, "mining_fatigue"); efektAl(e2, "weakness"); }
                else e2.setAIEnabled(true);

                n++;
            }
            catch (e3) {}
        }
    }

    ctlSet("dondu_aktif", false);

    if (sahip && !sessiz)
    {
        var dunya = sahip.getWorld();
        var pos = sahip.getPosition();

        sureliSesCal(c, dunya, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.8, 1.2);
        baslikGoster(c, sahip, dunya, pos, yaricapOku(sahip), "m_ac");
    }

    return n;
}
```
