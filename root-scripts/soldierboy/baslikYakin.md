# soldierboy.js — baslikYakin() (satır 228)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function baslikYakin(ps, x, z, menzil, baslik, alt, giris, kal, cik)
{
    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            var pos = ps[i].getPosition();

            if (Math.sqrt(Math.pow(pos.x - x, 2) + Math.pow(pos.z - z, 2)) <= menzil)
            {
                ps[i].sendTitleDurations(giris, kal, cik);
                ps[i].sendTitle(baslik);
                ps[i].sendSubtitle(alt);
            }
        }
        catch (err) { }
    }
}
```
