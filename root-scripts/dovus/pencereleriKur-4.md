# dovus.js — pencereleriKur() (satır 742)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](pencereleriKur-3.md) · [sonraki](pencereleriKur-5.md)

```javascript
    // Havaya fırlayan hedef izi
    pen(222, 234, function (S, c, t) {
        var f = merkez(S.T);
        fx(S.w, "crit", f.x, f.y, f.z, 5, 0.3, 0.3, 0.3, 0.2);
        fx(S.w, "cloud", f.x, f.y, f.z, 3, 0.2, 0.2, 0.2, 0.02);
        fx(S.w, "flame", f.x, f.y, f.z, 2, 0.2, 0.2, 0.2, 0.02);
        if (t % 3 === 0) halkaY(S.w, "crit", f.x, f.y, f.z, 0.7, 10, t);
    });
    // Ezoic'in spin kick dönüş izi
    pen(229, 236, function (S, c, t) {
        var f = merkez(S.E);
        halkaY(S.w, "sweepAttack", f.x, f.y, f.z, 1.2, 4, t * 1.3);
        halkaY(S.w, "crit", f.x, f.y, f.z, 1.4, 14, t * 0.9);
        toz(S.w, f.x, f.y, f.z, 1.0, 0.3, 0.1, 2);
    });
    // Spin kick şok küresi
    pen(234, 243, function (S, c, t) {
        var f = merkez(S.T), r = 1 + (t - 234) * 0.7;
        kureFx(S.w, "cloud", S.O.x + S.u.x * -1.8 * S.kB, S.E.pos.y + 2.6, S.O.z + S.u.z * -1.8 * S.kB, r, 36);
        kureFx(S.w, "explode", S.O.x + S.u.x * -1.8 * S.kB, S.E.pos.y + 2.6, S.O.z + S.u.z * -1.8 * S.kB, r * 0.8, 6);
    });
    // Yere çakılan hedefin savrulma izi
    pen(236, 246, function (S, c, t) {
        var f = merkez(S.T);
        fx(S.w, "largesmoke", f.x, f.y, f.z, 4, 0.3, 0.3, 0.3, 0.03);
        fx(S.w, "crit", f.x, f.y, f.z, 6, 0.4, 0.4, 0.4, 0.2);
        fx(S.w, "flame", f.x, f.y, f.z, 3, 0.3, 0.3, 0.3, 0.03);
    });
```
