# amasyalimentalhistory.js — mhOlum() (satır 494)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhOlum(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var ad = String(p.getName());
        var kon = konumAl(p);
        var katil = null;

        try { katil = c.getObject(); } catch (e1) { katil = null; }

        var katilAd = (katil !== null && katil !== undefined) ? String(katil.getName()) : "";

        olayEkle(c, ad, "olum", "Hayatını kaybetti" + (katilAd !== "" ? " (" + katilAd + " tarafından)" : "") + " - " + bolgeAdi(c, kon.x, kon.z, kon.d) + ".", kon);

        if (katilAd !== "" && katil.isPlayer())
        {
            olayEkle(c, katilAd, "oldurme", ad + " adlı kişiyi öldürdü - " + bolgeAdi(c, kon.x, kon.z, kon.d) + ".", kon);
        }
    }
    catch (err) { hataGoster(c, "olum", err); }
}
```
