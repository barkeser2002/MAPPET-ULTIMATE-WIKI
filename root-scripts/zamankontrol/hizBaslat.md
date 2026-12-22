# zamankontrol.js — hizBaslat() (satır 1382)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function hizBaslat(c, sahip, kademe)
{
    if (kademe <= 0) { hizDurdur(c, sahip); return; }

    var w = sahip.getWorld();
    var tier = HIZ_KADEMELERI[kademe];

    if (ctlGet("hiz_mod", 0) === 0)
    {
        var orj = 3;

        try { orj = parseInt(String(w.getGameRule("randomTickSpeed")), 10); } catch (err) {}

        if (isNaN(orj)) orj = 3;

        ctlSet("rts_orj", orj);
    }

    ctlSet("hiz_mod", kademe);
    ctlSet("hiz_sahip", String(sahip.getName()));
    ctlSet("hiz_aktif", true);
    ctlSet("hiz_say", 0);

    try { w.setGameRule("randomTickSpeed", tier.rts); } catch (e1) {}

    var pos = sahip.getPosition();

    sureliSesCal(c, w, "minecraft:block.note.bass", pos.x, pos.y, pos.z, 1.0, kademe < 3 ? 0.5 : 1.8);
    baslikGoster(c, sahip, w, pos, yaricapOku(sahip), kademe < 3 ? "m_yavaslat" : "m_hizlandir");

    if (ctlGet("hiz_dongu", false) !== true || simdi() - ctlGet("hiz_dongu_son", 0) > 3000)
    {
        ctlSet("hiz_dongu", true);
        ctlSet("hiz_dongu_son", simdi());
        c.scheduleScript("zsHiz", 1);
    }
}
```
