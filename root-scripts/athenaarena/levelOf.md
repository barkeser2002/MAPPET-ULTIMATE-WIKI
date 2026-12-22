# athenaarena.js — levelOf() (satır 244)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function levelOf(pts)
{
    var l = 1;

    while (pts >= needPts(l + 1) && l < 50) l++;

    return l;
}
```
