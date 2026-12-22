# lokipaket.js — poz_yavasucus() (satır 523)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yavas ucus: hizla birlikte egim ve kanat acikligi artar, bacaklar yavasca salinir,
// donerken / yana giderken hafifce yatar
function poz_yavasucus(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - HOVER_ESIK) / (YAVAS_ESIK - HOVER_ESIK), 0, 1);
    var lean = 10 + 22 * k + sinirla(-d.vy * 60, -12, 20);
    var bank = sinirla(d.dyaw * 2.2 + d.vlat * 90, -28, 28) * (0.4 + 0.6 * k);
    var a = sn(d.t * 0.2);

    P.ay = 0.4 * sn(d.t * 0.12);
    P.arx = lean;
    P.kom = 0.2;
    P.hx = -lean * 0.8;
    P.hy = 1.5 * sn(d.t * 0.07);
    P.by = 1.2 * a * k;
    P.arz = bank;
    P.rax = -8 - 4 * k;
    P.lax = -8 - 4 * k;
    P.raz = 14 + 8 * k + 2 * a;
    P.laz = 14 + 8 * k - 2 * a;
    P.rlx = 5 + 8 * a * (0.4 + k);
    P.llx = 5 - 8 * a * (0.4 + k);
    P.rlz = 3;
    P.llz = 3;

    return P;
}
```
