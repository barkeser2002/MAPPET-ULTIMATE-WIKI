# animasyonamasyali.js — poz_ucus() (satır 527)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Uçuş: hıza göre öne yatma, kollar geride, virajda yana yatma
function poz_ucus(d)
{
    var P = bosPoz();
    var k = sinirla(d.vs / 0.55, 0, 1);
    var lean = 10 + 32 * k + sinirla(-d.vy * 70, -12, 12);

    P.arx = lean;
    P.kom = 0.35;
    P.hx = -lean * 0.8;
    P.rax = -(12 + 14 * k);
    P.lax = -(12 + 14 * k);
    P.raz = 10 + 6 * k;
    P.laz = 10 + 6 * k;
    P.rlx = -2 + 3 * sn(d.t * 0.25);
    P.llx = -2 - 3 * sn(d.t * 0.25);
    P.rlz = 2;
    P.llz = 2;
    P.ay = 0.4 * sn(d.t * 0.1);
    P.arz = sinirla(d.dyaw * 3.0, -35, 35) * (0.4 + 0.6 * k) * SGN_BANK;

    return P;
}
```
