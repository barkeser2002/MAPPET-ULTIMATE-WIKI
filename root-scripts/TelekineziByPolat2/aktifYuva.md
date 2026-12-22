# TelekineziByPolat2.js — aktifYuva() (satır 457)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function aktifYuva(p)
{
    try
    {
        var s = p.getStates();

        if (s.has("tk_yuva") && Number(s.getNumber("tk_yuva")) === 2) return 2;
    }
    catch (e) {}

    return 1;
}
```
