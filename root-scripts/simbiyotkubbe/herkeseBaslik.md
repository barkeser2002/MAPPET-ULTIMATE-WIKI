# simbiyotkubbe.js — herkeseBaslik() (satır 248)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function herkeseBaslik(c, baslik, alt, mesajSatiri, sesId, ton)
{
    var ps = oyuncular(c);

    for (var i = 0; i < ps.length; i++)
    {
        try
        {
            ps[i].sendTitleDurations(10, 70, 25);
            ps[i].sendTitle(baslik);
            ps[i].sendSubtitle(alt);
            ps[i].send(mesajSatiri);
            ses(ps[i], sesId, 1.0, ton);
        }
        catch (err) { }
    }
}
```
