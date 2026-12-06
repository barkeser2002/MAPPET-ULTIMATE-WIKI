# doom.js — hudIstek() (satır 499)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudIstek(p)
{
    try
    {
        var s = p.getStates();

        return !s.has("doom_hud") || Number(s.getNumber("doom_hud")) === 1;
    }
    catch (err) { return true; }
}
```
