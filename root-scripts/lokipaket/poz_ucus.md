# lokipaket.js — poz_ucus() (satır 602)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ucus: elytra gibi. Hiz arttikca vucut yataya yatar; kollar kanat gibi acilir;
// saga/sola donerken ve yana giderken o yone yatar; yukari/asagi gidince egim degisir
function poz_ucus(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - HOVER_ESIK) / (HIZLI_ESIK - HOVER_ESIK), 0, 1);
    var lean = 30 + 50 * k + sinirla(-d.vy * 100, -25, 40);
    var tit = sn(d.t * 1.7) * k;
    var bank = sinirla(d.dyaw * 3.4 + d.vlat * 140, -45, 45) * (0.5 + 0.5 * k);

    P.arx = lean;
    P.kom = 0;
    P.hx = -lean * 0.9;
    P.by = 1.0 * tit;
    P.bz = 0.8 * sn(d.t * 2.1) * k;
    P.arz = bank;

    if (HIZLI_KOLLAR === "ileri")
    {
        P.rax = 168;
        P.lax = 168;
        P.raz = 6;
        P.laz = 6;
    }
    else
    {
        P.rax = -10 - 6 * k;
        P.lax = -10 - 6 * k;
        P.raz = 20 + 12 * k + 2 * tit;
        P.laz = 20 + 12 * k - 2 * tit;
    }

    P.rlx = -5 + 2 * sn(d.t * 0.6);
    P.llx = -5 - 2 * sn(d.t * 0.6);
    P.rlz = -2;
    P.llz = -2;
    P.ay = 0.3 * sn(d.t * 0.1);

    return P;
}
```
