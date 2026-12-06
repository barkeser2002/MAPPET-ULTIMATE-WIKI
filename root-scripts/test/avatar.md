# test.js — avatar() (satır 1304)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function avatar(G, x, y, s, name, t) {
    var h = hashStr(name);
    var tenler = [0xfff1c27d, 0xffe0ac69, 0xffc68642, 0xff8d5524, 0xff5c3a21];
    var saclar = [0xff2b1b12, 0xff5a3825, 0xffd6b25e, 0xff1a1a1a, 0xff8b2e2e];
    var ten = tenler[h % tenler.length];
    var sac = saclar[(h >>> 3) % saclar.length];
    var u = s / 24;

    G.rect(x, y, s, s, t.cam2);
    G.rect(x + 1, y + 1, s - 2, s - 2, renkKarart(t.cam2, 0.75));

    function R(px, py, pw, ph, col) {
        G.rect(x + px * u, y + py * u, pw * u, ph * u, col);
    }

    R(4, 2, 16, 14, ten);
    R(3, 1, 18, 5, sac);
    R(3, 5, 3, 7, sac);
    R(18, 5, 3, 7, sac);
    R(7, 8, 2, 2, 0xff1a1a1a);
    R(15, 8, 2, 2, 0xff1a1a1a);
    R(10, 12, 4, 1, 0xff7a3b2e);
    R(5, 16, 14, 8, 0xff2f6fe0);
    R(11, 16, 2, 8, 0xffe8f1ff);
}
```
