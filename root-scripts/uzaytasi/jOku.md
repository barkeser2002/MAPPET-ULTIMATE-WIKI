# uzaytasi.js — jOku() (satır 147)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function jOku(p, k, varsayilan)
{
    try
    {
        var s = ayarMetin(p, k);

        return s === "" ? varsayilan : JSON.parse(s);
    }
    catch (err) { return varsayilan; }
}
```
