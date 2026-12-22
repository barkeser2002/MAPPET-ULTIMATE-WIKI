# trol.js — trolAdi() (satır 589)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  TROLLER
// ---------------------------------------------------
function trolAdi(k)
{
    for (var i = 0; i < TROLLER.length; i++)
    {
        if (TROLLER[i].k === k) return TROLLER[i].ad;
    }

    return k;
}
```
