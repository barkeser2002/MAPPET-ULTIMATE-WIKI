# TelsizByPolat.js — csvYaz() (satır 84)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function csvYaz(c, anahtar, dizi)
{
    if (dizi.length === 0)
    {
        sunucuDurum(c).reset(anahtar);
    }
    else
    {
        sunucuDurum(c).setString(anahtar, dizi.join(","));
    }
}
```
