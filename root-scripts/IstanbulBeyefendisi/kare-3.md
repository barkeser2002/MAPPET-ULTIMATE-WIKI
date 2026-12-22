# IstanbulBeyefendisi.js — kare() (satır 1144)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](kare-2.md) · [sonraki](kare-4.md)

```javascript
        if (d.adayN >= (d.test ? 1 : 2) || aday === "kalkis" || aday === "inis" || aday === "slam")
        {
            gecisEfekti(p, d.durum, aday);

            if (DEBUG) { try { p.sendActionBar("\u00a78[anim] " + d.durum + " -> " + aday); } catch (e2) {} }

            d.gecBas = d.son;
            d.gecT = 0;
            d.durum = aday;
            d.adayN = 0;
        }
    }
    else
    {
        d.adayN = 0;
    }

    if (d.durum === "yukselis") d.sonYukselis = d.t;

    if (HIZ_GOSTER && !d.test && d.sayac % 4 === 0)
    {
        try { p.sendActionBar("\u00a77yatay \u00a7f" + d.vs.toFixed(2) + " \u00a77dikey \u00a7f" + d.vy.toFixed(2) + " \u00a77min \u00a7f" + d.minVy.toFixed(2) + " \u00a78[" + d.durum + "]"); }
        catch (e5) {}
    }

    // --- faz (adim ritmi hiza bagli) ---
    if (d.durum === "yuru") d.faz += d.vs * 1.45 * dt;
    else if (d.durum === "kosu") d.faz += Math.max(d.vs, 0.2) * 1.4 * dt;
    else if (d.durum === "egil_yuru") d.faz += Math.max(d.vs, 0.05) * 2.2 * dt;
    else if (d.durum === "yuz") d.faz += 0.2 * dt;

    // --- poz ---
    var hedef = pozUret(d.durum, d);
    var cikis = hedef;

    if (d.gecBas !== null)
    {
        d.gecT += dt;

        var k = sinirla(d.gecT / GECIS_TICK, 0, 1);

        cikis = pozKarisim(d.gecBas, hedef, yumusat(k));

        if (k >= 1) d.gecBas = null;
    }

    d.son = cikis;

    // --- efektler ---
    surekliEfekt(p, d.durum, d);

    // --- morph'u disaridan degistirildi mi? (her 10 karede bir kontrol) ---
    if (d.sayac % 10 === 0)
    {
        var cur = morphMetni(p);
```
