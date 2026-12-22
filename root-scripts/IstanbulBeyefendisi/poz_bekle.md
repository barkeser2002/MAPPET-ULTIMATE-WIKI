# IstanbulBeyefendisi.js — poz_bekle() (satır 412)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Vakur durus: dik, eller arkada; arada cep saati, sapka selami ve yana bakis
function poz_bekle(d)
{
    var P = bosPoz();
    var s = sn(d.t * 0.03);
    var saat = darbe(d.t * 0.012, 12);
    var sapka = darbe(d.t * 0.007 + 2.0, 14);
    var bak = darbe(d.t * 0.010 + 1.0, 12);

    P.ay = 0.12 * s;
    P.arx = -1.2;
    P.kom = 1;
    P.hx = -3 + 0.8 * s;
    P.hy = 8 * sn(d.t * 0.011) + 14 * bak;
    P.hz = 1.5 * s;
    P.by = 1.2 * sn(d.t * 0.015);
    P.rlx = -2;
    P.llx = 2;
    P.rlz = 3;
    P.llz = 3;

    if (TABAN_IDLE)
    {
        P.tb = 1;
        return P;
    }

    P.ka = 1;

    if (saat >= sapka && saat > 0.01)
    {
        // Sol elle cep saatine bakar, bas hafifce asagi
        P.ka = 1 - 0.85 * saat;
        kolArkada(P, true, false);
        P.lax = 70 * saat;
        P.laz = 3 * saat;
        P.hx += 16 * saat;
    }
    else if (sapka > 0.01)
    {
        // Sag elle sapkasini hafifce kaldirip selam verir
        P.ka = 1 - 0.85 * sapka;
        kolArkada(P, false, true);
        P.rax = 140 * sapka;
        P.raz = 6 * sapka;
        P.hx += 6 * sapka;
        P.hz += 4 * sapka;
    }

    return P;
}
```
