# IstanbulBeyefendisi.js — kare() (satır 1144)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](kare.md) · [sonraki](kare-3.md)

```javascript
        if (d.testT >= TEST_SURE)
        {
            d.testT = 0;
            d.testIdx = (d.testIdx + 1) % TEST_LISTESI.length;

            try { p.sendActionBar("\u00a76[Beyefendi Testi] \u00a7f" + DURUM_ADLARI[TEST_LISTESI[d.testIdx][0]] + " \u00a77(" + (d.testIdx + 1) + "/" + TEST_LISTESI.length + ")"); }
            catch (e1) {}
        }
    }
    else
    {
        g = gercekGirdi(p);

        if (g.ucuyor) d.ucusSure += dt;
        else d.ucusSure = 0;

        if (d.inisKalan > 0) d.inisKalan = Math.max(0, d.inisKalan - dt);
        if (d.slamKalan > 0) d.slamKalan = Math.max(0, d.slamKalan - dt);

        // Yakin gecmisteki en hizli asagi hiz (zamanla sonumlenir)
        d.minVy = Math.min(d.vy, d.minVy * Math.pow(0.9, dt));

        var yerdeMi = g.yerde && !g.ucuyor && !g.su;

        if (yerdeMi && d.havada)
        {
            var yukselmisti = (d.t - d.sonYukselis) < 400;

            if (d.minVy <= -SLAM_ESIK && (!SLAM_YUKSELIS_GEREK || yukselmisti)) slamBaslat(c, p, d);
            else if (d.minVy <= -0.12 || d.onceUcuyordu) d.inisKalan = INIS_TICK;

            d.minVy = 0;
        }

        d.havada = !yerdeMi;
        d.onceUcuyordu = g.ucuyor;

        // Ucmaya baslarsa selam animasyonu iptal
        if (g.ucuyor) d.slamKalan = 0;
    }

    // --- durum (iki kare ust uste ayni aday cikinca gecilir) ---
    var aday = d.test ? TEST_LISTESI[d.testIdx][0] : durumSec(g, d);

    if (aday !== d.durum)
    {
        if (aday === d.aday) d.adayN++;
        else
        {
            d.aday = aday;
            d.adayN = 1;
        }
```
