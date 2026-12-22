# evren.js — tellFaction() (satır 416)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function tellFaction(c, f, text, except)
{
    if (!f) return;

    for (var i = 0; i < f.mb.length; i++)
    {
        if (except && lc(f.mb[i]) === lc(except)) continue;

        tell(c, f.mb[i], text);
    }
}
```
