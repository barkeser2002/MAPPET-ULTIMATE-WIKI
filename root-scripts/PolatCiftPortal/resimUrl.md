# PolatCiftPortal.js — resimUrl() (satır 178)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function resimUrl(p)
{
    if (KULLANICI_RESMI)
    {
        try
        {
            var r = String(p.getStates().getString(K_RESIM)).trim();

            if (resimGecerli(r)) return r;
        }
        catch (err) {}
    }

    return IMG_URL;
}
```
