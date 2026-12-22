# amasyalimentalhistory.js — mhCikis() (satır 471)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhCikis(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var ad = String(p.getName());
        var m = metaOku(c, ad);
        var bas = Number(PS(p).getNumber("mh_oturum"));

        if (bas > 0) m.sure += simdi() - bas;

        metaYaz(c, ad, m);
        PS(p).setNumber("mh_oturum", 0);
        olayEkle(c, ad, "cikis", "Sunucudan ayrıldı.", konumAl(p));

        if (metin(PS(p).getString("mh_hedef")) !== "") kes(c, p, "");
    }
    catch (err) { hataGoster(c, "cikis", err); }
}
```
