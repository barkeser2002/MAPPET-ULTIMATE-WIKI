# animasyonamasyali.js — pozKarisim() (satır 356)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozKarisim(a, b, k)
{
    var o = {};

    for (var i = 0; i < PARAMETRELER.length; i++)
    {
        var n = PARAMETRELER[i];

        o[n] = a[n] + (b[n] - a[n]) * k;
    }

    return o;
}
```
