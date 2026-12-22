# lokipaket.js — yamuk() (satır 642)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// 0..1 araliginda yumusak yukselis - tutma - alcalis
function yamuk(u, a, b)
{
    var w;

    if (u < a) w = u / a;
    else if (u < b) w = 1;
    else w = (1 - u) / (1 - b);

    return yumusat(w);
}
```
