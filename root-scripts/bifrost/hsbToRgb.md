# bifrost.js — hsbToRgb() (satır 135)

[← bifrost.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// HSB (HUE/SAT/BRIGHT) -> RGB (0.0 - 1.0 araliginda, reddust icin)
// ============================================================================
function hsbToRgb(h, s, v) {
    var i = Math.floor(h * 6);
    var f = h * 6 - i;
    var p = v * (1 - s);
    var q = v * (1 - f * s);
    var t = v * (1 - (1 - f) * s);

    var r, g, b;
    switch (i % 6) {
        case 0: r = v; g = t; b = p; break;
        case 1: r = q; g = v; b = p; break;
        case 2: r = p; g = v; b = t; break;
        case 3: r = p; g = q; b = v; break;
        case 4: r = t; g = p; b = v; break;
        case 5: r = v; g = p; b = q; break;
    }

    // reddust'ta 0.0 renk siyaha degil "varsayilan kirmiziya" denk gelebilir,
    // bu yuzden alt siniri cok dusuk tutmuyoruz (min ~0.02)
    return {
        r: Math.max(0.02, r),
        g: Math.max(0.02, g),
        b: Math.max(0.02, b)
    };
}
```
