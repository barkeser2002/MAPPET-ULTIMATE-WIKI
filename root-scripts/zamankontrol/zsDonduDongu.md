# zamankontrol.js — zsDonduDongu() (satır 877)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function zsDonduDongu(c)
{
    try { donduAdimi(c); } catch (err) { ctlSet("dondu_dongu", false); hataGoster(c, "dondu", err); }
}
```
