# lokipaket.js — kare() (satır 962)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](kare-2.md) · [sonraki](kare-4.md)

```javascript
            if (inisYap && !g.su)
            {
                d.inisKalan = INIS_TICK;
                d.selamKalan = 0;
            }

            d.havadaydi = false;
            d.havaSure = 0;
            d.ucustu = false;
        }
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

        if (d.adayN >= (d.test ? 1 : 2) || aday === "inis" || aday === "selam")
        {
            if (aday === "inis") inisEfekti(p);

            if (DEBUG) { try { p.sendActionBar("§8[anim] " + d.durum + " -> " + aday); } catch (e2) {} }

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

    if (HIZ_GOSTER && !d.test && d.sayac % 4 === 0)
    {
        try { p.sendActionBar("§7yatay §f" + d.vs.toFixed(2) + " §7dikey §f" + d.vy.toFixed(2) + " §7yan §f" + d.vlat.toFixed(2) + " §8[" + d.durum + "]"); }
        catch (e5) {}
    }

    // --- faz (adim ritmi hiza bagli) ---
    if (d.durum === "yuru") d.faz += d.vs * 1.55 * dt;
    else if (d.durum === "kosu") d.faz += Math.max(d.vs, 0.2) * 1.4 * dt;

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
```
