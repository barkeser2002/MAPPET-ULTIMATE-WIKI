# lokianimasyon.js — poz_ucus() (satır 562)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// S\u00fcz\u00fcl\u00fc\u015f: pelerin gibi geriye a\u00e7\u0131lan kollar, h\u0131za g\u00f6re yatma, virajda yana yatma
function poz_ucus(d)
{
    var P = bosPoz();
    var k = sinirla(d.vs / 0.55, 0, 1);
    var lean = 10 + 32 * k + sinirla(-d.vy * 70, -12, 12);

    P.arx = lean;
    P.kom = 0.35;
    P.hx = -lean * 0.8;
    P.rax = -(10 + 18 * k);
    P.lax = -(10 + 18 * k);
    P.raz = 22 + 10 * k;
    P.laz = 22 + 10 * k;
    P.rlx = -3 + 3 * sn(d.t * 0.22);
    P.llx = -3 - 3 * sn(d.t * 0.22);
    P.rlz = 2;
    P.llz = 2;
    P.ay = 0.45 * sn(d.t * 0.1);
    P.by = 2 * sn(d.t * 0.07);
    P.arz = sinirla(d.dyaw * 3.0, -35, 35) * (0.4 + 0.6 * k) * SGN_BANK;

    return P;
}
```
