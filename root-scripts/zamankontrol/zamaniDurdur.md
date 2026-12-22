# zamankontrol.js — zamaniDurdur() (satır 783)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// sureSn = 0: süresiz. Dondurulan varlık sayısını döndürür.
function zamaniDurdur(c, sahip, sureSn)
{
    var dunya = sahip.getWorld();
    var pos = sahip.getPosition();
    var yar = yaricapOku(sahip);
    var hedefler = etraftakiler(c, dunya, pos, yar, String(sahip.getName()), kendimiEtkile(sahip), false);
    var n = 0;

    ctlSet("dondu_aktif", true);
    ctlSet("dondu_sahip", String(sahip.getName()));
    ctlSet("dondu_x", pos.x);
    ctlSet("dondu_y", pos.y);
    ctlSet("dondu_z", pos.z);
    ctlSet("dondu_yar", yar);
    ctlSet("dondu_bitis", sureSn > 0 ? simdi() + sureSn * 1000 : 0);
    ctlSet("dondu_son_sn", -1);
    ctlSet("dondu_dim", Number(sahip.getDimension()));

    for (var i = 0; i < hedefler.length; i++)
    {
        var e = hedefler[i];

        if (!e.isLivingBase() && !hareketli(e)) continue;

        if (entityDondur(c, e)) n++;
    }

    sureliSesCal(c, dunya, "minecraft:block.portal.trigger", pos.x, pos.y, pos.z, 0.8, 0.5);
    baslikGoster(c, sahip, dunya, pos, yar, "m_durdur");

    if (ctlGet("dondu_dongu", false) !== true || simdi() - ctlGet("dondu_dongu_son", 0) > 3000)
    {
        ctlSet("dondu_dongu", true);
        ctlSet("dondu_dongu_son", simdi());
        c.scheduleScript("zsDonduDongu", DONDU_DONGU_TICK);
    }

    return n;
}
```
