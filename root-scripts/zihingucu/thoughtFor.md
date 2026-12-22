# zihingucu.js — thoughtFor() (satır 758)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function thoughtFor(a, hpFrac, n)
{
    var arr = (hpFrac < 0.3) ? THOUGHTS.yarali : (THOUGHTS[a.id] || THOUGHTS.dusun);

    return arr[n % arr.length];
}
```
