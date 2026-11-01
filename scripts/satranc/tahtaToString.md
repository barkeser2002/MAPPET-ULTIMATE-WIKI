# satranc.js — tahtaToString() (satır 66)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function tahtaToString(t)
{
    var s = "";
    for (var i = 0; i < 64; i++)
    {
        s += (t[i] === "" ? "." : t[i]);
        if (i < 63) s += ",";
    }
    return s;
}
```
