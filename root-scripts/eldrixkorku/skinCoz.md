# eldrixkorku.js — skinCoz() (satır 818)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Girdiyi gerçek skin dizgesine çevirir ("" = skin yok / varsayılan)
function skinCoz(c, h, girdi, derin)
{
    girdi = kirp(girdi);

    if (girdi === "") return "";

    var kut = skinKutuphanesi(c);
    var gl = kucuk(girdi);

    for (var k in kut)
    {
        if (kucuk(k) === gl)
        {
            return derin === true ? skinTemizle(kut[k]) : skinCoz(c, h, kut[k], true);
        }
    }

    if (gl === "@hedef") return h !== null && h !== undefined ? oyuncuSkin(h) : "";

    if (gl === "@ben")
    {
        var ben = c.getSubject();

        return (ben !== null && ben !== undefined) ? oyuncuSkin(ben) : "";
    }

    var o = oyuncuBul(c, girdi);

    if (o !== null)
    {
        var s = oyuncuSkin(o);

        if (s !== "") return s;
    }

    return skinTemizle(girdi);
}
```
