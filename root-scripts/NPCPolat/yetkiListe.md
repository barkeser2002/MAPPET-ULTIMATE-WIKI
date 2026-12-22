# NPCPolat.js — yetkiListe() (satır 64)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiListe(c)
{
    var raw = String(c.getServer().getStates().getString(KEY_YETKI));
    var out = [];

    if (raw.length > 0)
    {
        var p = raw.split(";");

        for (var i = 0; i < p.length; i++)
        {
            if (p[i].length > 0) out.push(p[i]);
        }
    }

    return out;
}
```
