# enerjikalkanibypolat.js — _tick() (satır 203)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](_tick-2.md)

```javascript
    // Rastgele yüzey noktaları
    for (var i = 0; i < 6; i++) {
        var yuz = Math.floor(Math.random() * 6);
        var rx = x0 + Math.random() * (x1 - x0);
        var ry = yA + Math.random() * (yB - yA);
        var rz = z0 + Math.random() * (z1 - z0);
        var renk = (Math.random() < 0.3) ? GRI : ((Math.random() < 0.5) ? YESIL : KOYU);
        if (yuz == 0) nokta(x0, ry, rz, renk);
        else if (yuz == 1) nokta(x1, ry, rz, renk);
        else if (yuz == 2) nokta(rx, ry, z0, renk);
        else if (yuz == 3) nokta(rx, ry, z1, renk);
        else if (yuz == 4) nokta(rx, yA, rz, renk);
        else nokta(rx, yB, rz, renk);
    }

    // Yukarı-aşağı gezen tarama halkası
    if (sayac % 2 == 0) {
        var yy = yA + ((sayac * 0.1) % (yB - yA));
        var w = x1 - x0, h = z1 - z0;
        var cevre = 2 * (w + h);
        for (var k = 0; k < 12; k++) {
            var s = (k / 12) * cevre;
            var px, pz;
            if (s < w) { px = x0 + s; pz = z0; }
            else if (s < w + h) { px = x1; pz = z0 + (s - w); }
            else if (s < 2 * w + h) { px = x1 - (s - w - h); pz = z1; }
            else { px = x0; pz = z1 - (s - 2 * w - h); }
            nokta(px, yy, pz, YESIL);
        }
    }

    if (ilk) return;   // ilk elle çağrı: planlama ac() içinde yapıldı

    // Döngüyü sürdür
    var ad = "" + st.getString("kalkan_script_" + id);
    if (!planla(c, ad)) {
        st.setNumber("kalkan_aktif_" + id, 0);
        player.send("§c[kalkan] Zamanlama koptu, kalkan kapandı.");
    }
}
```
