# KaranlikPortalPolat.js — gecerliIsim() (satır 323)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecerliIsim(isim)
{
    return /^[A-Za-z0-9_]{1,16}$/.test(String(isim));
}
```
