# doom.js — dongu() (satır 550)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncuyu izleyen ozel ses (dongu = true: durdurulana kadar tekrarlar). Yalnizca ozel ses calabiliyorsa calar.
function dongu(p, r, ad, siddet, tekrar)
{
    if (!CFG.ses || !CFG.ozelSes || SES_DURUM.yok) return false;

    donguDur(p, r, ad, 0);

    try
    {
        var h = p.playAudio(CFG.sesKlasor + ad, CFG.sesMenzil, tekrar !== false,
            sinirla(CFG.sesSiddet * (siddet === undefined ? 1 : siddet), 0, 1), 1);

        if (!h) return false;

        r.sesler[ad] = String(h);

        return true;
    }
    catch (err) { SES_DURUM.yok = true; }

    return false;
}
```
