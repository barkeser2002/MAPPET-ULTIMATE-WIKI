# TelekineziByPolat2.js — renkInt() (satır 43)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function renkInt(oyuncu, yuva)
{
    try
    {
        var s = oyuncu.getStates();

        if (s.has("tk_c" + yuva)) return Math.floor(Number(s.getNumber("tk_c" + yuva))) & 0xffffff;
    }
    catch (err) {}

    return VARSAYILAN_RENK;
}
```
