# zamankontrol.js — hizAdimi() (satır 1425)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hizAdimi-2.md)

```javascript
function hizAdimi(c)
{
    var kademe = hizKademesi();

    if (kademe <= 0 || ctlGet("hiz_aktif", false) !== true) { ctlSet("hiz_dongu", false); return; }

    var D = depo();
    var tier = HIZ_KADEMELERI[kademe];
    var yavas = kademe < 3;
    var sahipAd = String(ctlGet("hiz_sahip", ""));
    var sahip = c.getServer().getPlayer(sahipAd);

    ctlSet("hiz_dongu_son", simdi());

    if (sahip === null || sahip === undefined)
    {
        hizDurdur(c, null);
        ctlSet("hiz_dongu", false);

        return;
    }

    var w = sahip.getWorld();
    var merkez = sahip.getPosition();
    var yar = yaricapOku(sahip);
    var sayac = ctlGet("hiz_say", 0) + 1;
    var hedefler = etraftakiler(c, w, merkez, yar, sahipAd, kendimiEtkile(sahip), false);
    var maksDikey = yavas ? MAKS_DIKEY_YAVAS : MAKS_DIKEY_HIZLI;
    var maksYatay = yavas ? MAKS_YATAY_YAVAS : MAKS_YATAY_HIZLI;

    ctlSet("hiz_say", sayac);

    for (var i = 0; i < hedefler.length; i++)
    {
        var e = hedefler[i];
        var uuid = String(e.getUniqueId());

        D.get("hiz").put(uuid, sayac);

        if (e.isPlayer())
        {
            e.setWalkSpeed(tier.walk);
            e.setFlySpeed(tier.fly);

            var m = e.getMotion();
            var hedefY = sinirla(m.y * tier.motion, maksDikey);

            e.addMotion(0, hedefY - m.y, 0);
```
