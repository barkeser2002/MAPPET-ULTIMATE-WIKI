# KaranlikPortalPolat.js — resimGecerli() (satır 219)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Resim adresi güvenli mi? (NBT'yi bozacak tırnak/ters bölü/boşluk olmasın)
function resimGecerli(u)
{
    return /^https?:\/\/[^\s"'\\]{4,200}$/.test(String(u));
}
```
