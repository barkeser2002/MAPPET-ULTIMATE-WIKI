# BasEgdir.js — hedefBul() (satır 100)

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefBul(c, p, x, y, z)
{
    var liste = null;

    try
    {
        liste = p.getWorld().getEntities(x, y, z, YARICAP);
    }
    catch (e1)
    {
        liste = null;
    }

    if (!liste)
    {
        try
        {
            liste = c.getServer().getEntities("@e[x=" + Math.floor(x) + ",y=" + Math.floor(y) + ",z=" + Math.floor(z) + ",r=" + YARICAP + "]");
        }
        catch (e2)
        {
            liste = null;
        }
    }

    if (!liste)
    {
        hata(p, "Hedefler bulunamadi (getEntities calismadi).");
        return [];
    }

    var out = [];
    var say = (liste.length !== undefined) ? liste.length : liste.size();

    for (var i = 0; i < say; i++)
    {
        out.push((liste.length !== undefined) ? liste[i] : liste.get(i));
    }

    return out;
}
```
