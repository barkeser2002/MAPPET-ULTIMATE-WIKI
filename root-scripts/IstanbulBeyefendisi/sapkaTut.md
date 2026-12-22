# IstanbulBeyefendisi.js — sapkaTut() (satır 387)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir eliyle sapkasini tutar, diger eli arkada kalir
function sapkaTut(P, sag)
{
    P.ka = 0.25;

    if (sag)
    {
        kolArkada(P, false, true);
        P.rax = 148;
        P.raz = 6;
    }
    else
    {
        kolArkada(P, true, false);
        P.lax = 148;
        P.laz = 6;
    }
}
```
