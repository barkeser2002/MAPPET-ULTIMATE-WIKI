# enerjikalkanibypolat.js — _tick() (satır 203)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_tick.md) · [sonraki](_tick-3.md)

```javascript
    // Kenar şeritleri (içeri girmeye çalışanı anında geri atar)
    var sec = function (x, y, z, dx, dy2, dz) {
        return "@e[x=" + x + ",y=" + y + ",z=" + z + ",dx=" + dx + ",dy=" + dy2 + ",dz=" + dz + "," + taban + "]";
    };
    var it = function (secici, komut) {
        cmd(c, "execute " + secici + " ~ ~ ~ tp @s " + komut);
    };
    it(sec(cx + R - 1, y0, cz - R, 1, dy, 2 * R), "~3 ~ ~");     // doğu
    it(sec(cx - R - 1, y0, cz - R, 1, dy, 2 * R), "~-3 ~ ~");    // batı
    it(sec(cx - R, y0, cz + R - 1, 2 * R, dy, 1), "~ ~ ~3");     // güney
    it(sec(cx - R, y0, cz - R - 1, 2 * R, dy, 1), "~ ~ ~-3");    // kuzey

    // İç alan: içeride kalan/ışınlanan birini dışarı at
    if (sayac % 4 == 0) {
        var d = R + 2;
        it(sec(cx, y0, cz - R, R, dy, 2 * R), "~" + d + " ~ ~");
        it(sec(cx - R, y0, cz - R, R - 1, dy, 2 * R), "~-" + d + " ~ ~");
        it(sec(cx - R, y0, cz, 2 * R, dy, R), "~ ~ ~" + d);
        it(sec(cx - R, y0, cz - R, 2 * R, dy, R - 1), "~ ~ ~-" + d);
    }

    // --- Görsel: yeşil/gri enerji küpü ---
    var x0 = cx - R, x1 = cx + R + 1;
    var yA = cy - ALT, yB = cy + UST + 1;
    var z0 = cz - R, z1 = cz + R + 1;

    var nokta = function (x, y, z, renk) {
        cmd(c, "particle reddust " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2) + " " + renk + " 1 0");
    };
    var YESIL = "0.001 1 0.001", KOYU = "0.001 0.6 0.2", GRI = "0.5 0.5 0.5";
```
