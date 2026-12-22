# lokipaket.js — poz_hover() (satır 489)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Havada duragan (suzulme): dik, hafifce inip cikar, kollar yana yarim acik, bacaklar rahat sarkar.
// HOVER_ANIM = false ise karakterin kendi pozu kullanilir
function poz_hover(d)
{
    var P = bosPoz();

    if (!HOVER_ANIM)
    {
        P.tb = 1;

        return P;
    }

    var a = sn(d.t * 0.12);          // yavas yukari-asagi dalga
    var b = sn(d.t * 0.12 + 1.6);    // ona gore gecikmeli ikinci dalga

    P.ay = 0.7 * a;
    P.arx = 3 + 1.5 * b;
    P.hx = -3 + 2 * b;
    P.hy = 2.5 * sn(d.t * 0.07);
    P.by = 1.5 * sn(d.t * 0.09);
    P.rax = -6 + 3 * b;
    P.lax = -6 + 3 * b;
    P.raz = 16 + 4 * a;
    P.laz = 16 + 4 * a;
    P.kom = 0;
    P.rlx = 7 + 4 * b;
    P.llx = 4 - 4 * b;
    P.rlz = 4;
    P.llz = 4;

    return P;
}
```
