# KaranlikPortalPolat.js — yetkiYaz() (satır 250)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiYaz(c, liste)
{
    c.getServer().getStates().setString(K_YETKI, JSON.stringify(liste));
}
```
