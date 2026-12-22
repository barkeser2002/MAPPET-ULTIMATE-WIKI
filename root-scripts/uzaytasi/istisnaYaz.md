# uzaytasi.js — istisnaYaz() (satır 418)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function istisnaYaz(c, adlar)
{
    var t = [];

    for (var i = 0; i < adlar.length; i++)
    {
        var a = temiz(adlar[i], 32);

        if (a !== "" && t.indexOf(a) < 0) t.push(a);
    }

    c.getServer().getStates().setString("uz_istisna", t.join(", "));

    return t;
}
```
