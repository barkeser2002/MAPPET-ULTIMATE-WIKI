# lokianimasyon.js — poz_hizli() (satır 587)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// H\u0131zl\u0131 u\u00e7u\u015f: ok gibi yatay duru\u015f, hafif burgu
function poz_hizli(d)
{
    var P = bosPoz();
    var k = sinirla((d.vs - 0.5) / 0.8, 0, 1);

    P.arx = 74 + 5 * k;
    P.kom = 0;
    P.hx = -54;
    P.by = 1.2 * sn(d.t * 1.7);
    P.bz = 1.0 * sn(d.t * 2.1);
    P.ary = 6 * sn(d.t * 0.12);

    if (HIZLI_KOLLAR === "ileri")
    {
        P.rax = 165;
        P.lax = 165;
        P.raz = 5;
        P.laz = 5;
    }
    else
    {
        P.rax = -8;
        P.lax = -8;
        P.raz = 10;
        P.laz = 10;
    }

    P.rlx = -4 + 2 * sn(d.t * 0.65);
    P.llx = -4 - 2 * sn(d.t * 0.65);
    P.rlz = 1;
    P.llz = 1;
    P.arz = sinirla(d.dyaw * 3.4, -40, 40) * SGN_BANK + 5 * sn(d.t * 0.1);

    return P;
}
```
