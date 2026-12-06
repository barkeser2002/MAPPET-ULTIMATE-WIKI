# doom.js — harca() (satır 514)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function harca(r, tur, miktar)
{
    if (tur === "T" || tur === "TM")
    {
        r.tech = Math.max(0, r.tech - miktar);
        r.sonT = r.t;
    }

    if (tur === "M" || tur === "TM")
    {
        r.magic = Math.max(0, r.magic - miktar);
        r.sonM = r.t;
    }
}
```
