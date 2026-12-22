# animasyonamasyali.js — poz_hizli() (satır 551)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hızlı uçuş: füze duruşu
function poz_hizli(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - 0.5) / 0.8, 0, 1);

    P.arx = 74 + 5 * k;
    P.kom = 0;
    P.hx = -54;
    P.by = 1.0 * sn(d.t * 1.9);
    P.bz = 0.8 * sn(d.t * 2.3);

    if (HIZLI_KOLLAR === "ileri")
    {
        P.rax = 165;
        P.lax = 165;
        P.raz = 5;
        P.laz = 5;
    }
    else
    {
        P.rax = -6;
        P.lax = -6;
        P.raz = 8;
        P.laz = 8;
    }

    P.rlx = -3 + 2 * sn(d.t * 0.7);
    P.llx = -3 - 2 * sn(d.t * 0.7);
    P.rlz = 1;
    P.llz = 1;
    P.arz = sinirla(d.dyaw * 3.4, -40, 40) * SGN_BANK;

    return P;
}
```
