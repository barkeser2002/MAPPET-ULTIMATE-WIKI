# IstanbulBeyefendisi.js — kolArkada() (satır 369)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ka azaldiginda, arkada kalmasi istenen kolu yerinde tutar
function kolArkada(P, sag, sol)
{
    var e = 1 - P.ka;

    if (sag)
    {
        P.rax -= KOL_ARKA_X * e;
        P.ray -= KOL_ARKA_Y * e;
    }

    if (sol)
    {
        P.lax -= KOL_ARKA_X * e;
        P.lay += KOL_ARKA_Y * e;
    }
}
```
