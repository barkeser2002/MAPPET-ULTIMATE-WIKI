# doom.js — ozel() (satır 1064)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function ozel(c, p, ne)
{
    var r = hazirla(c, p, true);

    if (!r) return;

    try
    {
        if (ne === "ucus") ucusTus(p, r);
        else hizTus(p, r);
    }
    catch (err) { hataYaz(ne, err); }
}
```
