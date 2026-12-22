# soldierboy.js — patlama() (satır 552)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function patlama(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p !== null) patlamaBaslat(c, p);
    }
    catch (err) { hataGoster(c, "patlama", err); }
}
```
