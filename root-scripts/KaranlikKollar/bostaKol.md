# KaranlikKollar.js — bostaKol() (satır 422)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Boştaki kol: omuzdan dışa açılıp yukarı kıvrılan zarif kuğu boynu eğrisi, arkada dalgalanır
function bostaKol(S, y, s, adim)
{
    var faz = (s > 0) ? 0 : 2.4;
    var sallan = Math.sin(adim * 0.12 + faz) * 0.25;
    var sallan2 = Math.cos(adim * 0.09 + faz) * 0.2;
    var E = {
        x: S.x + y.yanX * (BOSTA_YAN * s + sallan2 * s) - y.onX * BOSTA_ARKA,
        y: S.y + BOSTA_YUKARI + sallan,
        z: S.z + y.yanZ * (BOSTA_YAN * s + sallan2 * s) - y.onZ * BOSTA_ARKA
    };

    return {
        E: E,
        // 1. kontrol: önce dışa açılır, 2. kontrol: ucun üstünden yay çizer
        px: [S.x, S.x + y.yanX * 0.9 * s - y.onX * 0.1, E.x - y.yanX * 0.25 * s, E.x],
        py: [S.y, S.y + 0.35, E.y + 0.9, E.y],
        pz: [S.z, S.z + y.yanZ * 0.9 * s - y.onZ * 0.1, E.z - y.yanZ * 0.25 * s, E.z]
    };
}
```
