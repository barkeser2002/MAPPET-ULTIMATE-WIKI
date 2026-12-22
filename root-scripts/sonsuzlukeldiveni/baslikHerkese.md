# sonsuzlukeldiveni.js — baslikHerkese() (satır 199)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function baslikHerkese(ps, baslik, alt, giris, kal, cik)
{
    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            ps[i].sendTitleDurations(giris, kal, cik);
            ps[i].sendTitle(baslik);
            ps[i].sendSubtitle(alt);
        }
        catch (err) { }
    }
}
```
