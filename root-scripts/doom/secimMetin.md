# doom.js — secimMetin() (satır 2468)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Secim HUD'u (hotbar'in ustunde: onceki / SECILI / sonraki, bedel ve durum) ---
function secimMetin(p, r)
{
    var on = cubukBilgi(CUBUK[cubukSira(r.cubukSec - 1)]), y = cubukBilgi(CUBUK[r.cubukSec]), son = cubukBilgi(CUBUK[cubukSira(r.cubukSec + 1)]);
    var kalan = cubukKalan(r, y.id), durum;

    if (y.id === "ucus") durum = r.ucus ? "\u00a7aacik \u00a77hiz " + (r.ucusKademe + 1) + "/3" : "\u00a77kapali";
    else if (yetAktif(r, y.id) && (y.acKapa || y.surekli)) durum = "\u00a7aaktif";
    else if (kalan > 0) durum = "\u00a7c" + sureYaz(kalan);
    else durum = yeter(r, y.tur, y.bedel) ? "\u00a7ahazir" : "\u00a7cenerji yetersiz";

    return "\u00a78" + on.kisa + "   " + turRenk(y.tur) + "\u00a7l" + y.ad + "\u00a7r   \u00a78" + son.kisa + "\n" +
        turRenk(y.tur) + y.bedel + " " + turAdi(y.tur) + "  \u00a78|  " + durum;
}
```
