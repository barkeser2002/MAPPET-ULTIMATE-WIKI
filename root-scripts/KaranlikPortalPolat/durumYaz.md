# KaranlikPortalPolat.js — durumYaz() (satır 350)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumYaz(ctx, mesaj, basarili)
{
    var d = ctx.get("durum");

    d.label(mesaj);
    d.color(basarili ? 0x55ff55 : 0xff5555);
}
```
