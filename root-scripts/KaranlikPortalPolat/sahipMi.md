# KaranlikPortalPolat.js — sahipMi() (satır 225)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Asıl sahip mi? (Yetkileri sadece sahip verip alabilir)
function sahipMi(c, p)
{
    var ad = String(p.getName());

    if (SAHIP_ADI !== "") return ad.toLowerCase() === SAHIP_ADI.toLowerCase();

    var kayitli = String(c.getServer().getStates().getString(K_SAHIP));

    return kayitli === "" || kayitli === "null" || kayitli === ad;
}
```
