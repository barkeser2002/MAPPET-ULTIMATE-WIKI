# KaranlikPortalPolat.js — resimUrl() (satır 205)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun portal resmi (kendi ayarladığı, yoksa varsayılan)
function resimUrl(p)
{
    try
    {
        var r = String(p.getStates().getString(K_RESIM)).trim();

        if (resimGecerli(r)) return r;
    }
    catch (err) {}

    return IMG_URL;
}
```
