# test.js — cizDuvarKagit() (satır 1349)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizDuvarKagit-2.md)

```javascript
// =====================================================================
//  ARKAPLAN / UST BAR / GOREV CUBUGU
// =====================================================================
function cizDuvarKagit(G, st, x, y, w, h) {
    var d = st.duvar;
    G.grad(x, y, w, h, d.a, d.b);

    for (var n = 0; n < 6; n++) {
        var nx = x + ((n * 197 + 71) % w);
        var ny = y + ((n * 113 + 41) % Math.floor(h * 0.7));
        var nw = 120 + (n % 3) * 70;
        var nh = 40 + (n % 4) * 16;
        G.grad(nx, ny, nw, nh, renkAlpha(d.c, 0x1c), renkAlpha(d.c, 0x00));
    }

    for (var i = 0; i < 96; i++) {
        var sx = x + ((i * 137 + 53) % w);
        var sy = y + ((i * 89 + 31) % Math.floor(h * 0.82));
        if (i % 11 === 0) {
            G.rect(sx, sy, 2, 1, 0xccffffff);
            G.rect(sx, sy - 1, 1, 3, 0x88ffffff);
        } else {
            G.rect(sx, sy, 1, 1, i % 3 === 0 ? 0x99ffffff : 0x55ffffff);
        }
    }

    var tur = d.tur === undefined ? 0 : d.tur;

    if (tur === 1) {
        G.grad(x, y + h - 170, w, 170, 0x00000000, renkAlpha(0xffb347, 0x2a));
        var daglar = [[0, 54], [70, 92], [150, 66], [230, 108], [320, 72], [410, 96], [500, 64], [590, 88], [670, 58]];
        for (var m = 0; m < daglar.length; m++) {
            var mx = x + daglar[m][0] - 40;
            var mh = daglar[m][1];
            G.rect(mx, y + h - mh, 120, mh, 0xff120608);
        }
        G.rect(x, y + h - 24, w, 24, 0xff0c0305);
    } else if (tur === 2) {
        for (var a = 0; a < 7; a++) {
            var ay = y + 40 + a * 18;
            G.grad(x + 60 + a * 40, ay, w - 160, 26, renkAlpha(0xff3fe08a, 0x22), renkAlpha(0xff3fe08a, 0x00));
        }
        for (var t2 = 0; t2 < 40; t2++) {
            G.rect(x + ((t2 * 173 + 19) % w), y + 30 + ((t2 * 61) % 180), 1, 2, 0x66b6ffd8);
```
