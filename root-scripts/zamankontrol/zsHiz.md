# zamankontrol.js — zsHiz() (satır 1420)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function zsHiz(c)
{
    try { hizAdimi(c); } catch (err) { ctlSet("hiz_dongu", false); hataGoster(c, "hiz", err); }
}
```
