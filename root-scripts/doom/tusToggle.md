# doom.js — tusToggle() (satır 2687)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Basili tutulan (surekli) yeteneklerin tusu birakilinca da cagrilmali: toggle
function tusToggle(fn)
{
    for (var i = 0; i < YET.length; i++)
    {
        if (YET[i].fn === fn) return !!YET[i].surekli;
    }

    return false;
}
```
