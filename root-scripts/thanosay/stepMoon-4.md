# thanosay.js — stepMoon() (satır 509)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](stepMoon-3.md)

```javascript
    if (M.ph === "boom")
    {
        M.bt++;

        var rr = 2 + M.bt * 1.1;

        ring(w, M.px, M.py + 0.4, M.pz, rr, 40, "explode");

        if (M.bt % 3 === 0) ring(w, M.px, M.py + 0.2, M.pz, rr * 0.7, 28, "cloud");

        return rr < cf.brad + 3;
    }

    return false;
}
```
