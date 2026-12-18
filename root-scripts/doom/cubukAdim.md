# doom.js — cubukAdim() (satır 2429)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Her tick: tekerlek / 1-9 ile secim, saniyede bir bekleme sayilari, yarim saniyede bir denetim
function cubukAdim(c, p, r, w)
{
    if (!CFG.cubuk || !r.cubukAcik) return;

    // Telekinezi acikken tekerlek tutulan nesnenin mesafesini ayarlar (tkAdim)
    if (!r.tk)
    {
        var idx = CUBUK_ORTA;

        try { idx = Number(p.getHotbarIndex()); } catch (err) { idx = CUBUK_ORTA; }

        if (idx !== CUBUK_ORTA && idx >= 0 && idx < 9)
        {
            r.cubukSec = cubukSira(r.cubukSec + idx - CUBUK_ORTA);

            try { p.setHotbarIndex(CUBUK_ORTA); } catch (e2) {}

            cubukKur(p, r, false);
            ses(w, "ui.button.click", konum(p), 0.25, 1.8);
            secimHudGuncelle(p, r, true);
        }
    }

    if (r.t % 20 === 0) cubukKur(p, r, false);
    if (r.t % 10 === 3) cubukDenetle(p, r);
    if (r.t % 5 === 0) secimHudGuncelle(p, r, false);
}
```
