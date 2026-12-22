# zamankontrol.js — zsKayit() (satır 552)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function zsKayit(c)
{
    try { kayitAdimi(c); } catch (err) { ctlSet("kayit_dongu", false); hataGoster(c, "kayit", err); }
}
```
