# guctasi.js — boot() (satır 921)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function boot(c)
{
    if (mget(NS + "pl", []).length > 0 || mget(NS + "fx", []).length > 0) ensureTick(c);
}
```
