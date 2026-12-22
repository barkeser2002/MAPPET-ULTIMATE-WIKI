# BasEgdir.js — komut() (satır 78)

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
function komut(p, k)
{
    try
    {
        p.executeCommand(k);
    }
    catch (e)
    {
        hata(p, "Komut hatasi: " + e);
    }
}
```
