# PolatCiftPortal.js — resimGecerli() (satır 173)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function resimGecerli(u)
{
    return /^https?:\/\/[^\s"'\\]{4,200}$/.test(String(u));
}
```
