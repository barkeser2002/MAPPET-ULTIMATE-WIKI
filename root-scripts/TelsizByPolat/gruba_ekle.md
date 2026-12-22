# TelsizByPolat.js — gruba_ekle() (satır 224)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function gruba_ekle(c, gid, isim)
{
    var uyeler = grupUyeleri(c, gid);
    var benim = gruplarim(c, isim);

    if (uyeler.indexOf(isim) === -1)
    {
        uyeler.push(isim);
        csvYaz(c, "wp_grup_" + gid + "_uyeler", uyeler);
    }

    if (benim.indexOf(String(gid)) === -1)
    {
        benim.push(String(gid));
        csvYaz(c, "wp_gruplarim_" + isim, benim);
    }
}
```
