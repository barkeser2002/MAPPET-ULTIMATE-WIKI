# doom.js — cubukKur() (satır 2324)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Cubugu (yeniden) dizer: yalnizca degisen yuvalar gonderilir
function cubukKur(p, r, zorla)
{
    var inv = p.getInventory();

    if (!r.cubukImza || zorla) r.cubukImza = [];

    for (var s = 0; s < 9; s++)
    {
        var id = CUBUK[cubukSira(r.cubukSec + s - CUBUK_ORTA)];
        var kalan = cubukKalan(r, id);
        var adet = kalan > 0 ? Math.ceil(kalan / 20) : 1;
        var imza = id + ":" + adet + ":" + (s === CUBUK_ORTA ? 1 : 0);

        if (r.cubukImza[s] === imza) continue;

        var x = inv.getStack(s);

        // Oyuncu yuvaya kendi esyasini koyduysa kaybolmasin: envantere geri ver
        if (x && !x.isEmpty() && !esyaYet(x)) p.giveItem(x.copy(), false, true);

        inv.setStack(s, mappet.createItemNBT(yetEsyaNbt(id, adet, kalan)));
        r.cubukImza[s] = imza;
    }
}
```
