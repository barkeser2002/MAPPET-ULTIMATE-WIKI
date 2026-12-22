# soldierboy.js — radOku() (satır 318)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// bosta yavasca dolar (tavana kadar)
function radOku(st)
{
    var r = num(st, "sb_rad", 0);

    if (!dongudeMi(st) && r < AYAR.pasifTavan)
    {
        r = Math.min(AYAR.pasifTavan, r + (simdi() - num(st, "sb_rt", simdi())) / 1000 * AYAR.pasifSarj);
    }

    return r;
}
```
