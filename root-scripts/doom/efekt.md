# doom.js — efekt() (satır 506)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir noktada ozel ses calar; calamazsa (dosya yok, eski Mappet) SES tablosundaki Minecraft seslerini calar.
// siddet ve perde istege bagli carpanlardir (1 = dosyadaki gibi). Donus: calma kimligi ya da null.
function efekt(w, ad, q, siddet, perde)
{
    if (!CFG.ses || !w || !q) return null;

    var sd = siddet === undefined ? 1 : siddet;
    var pd = perde === undefined ? 1 : perde;

    if (CFG.ozelSes && !SES_DURUM.yok)
    {
        try
        {
            var h = w.playAudio(CFG.sesKlasor + ad, q.x, q.y, q.z, CFG.sesMenzil, false,
                sinirla(CFG.sesSiddet * sd, 0, 1), sinirla(pd, 0.5, 2));

            if (h) return String(h);
        }
        catch (err) { SES_DURUM.yok = true; }
    }

    var Y = SES[ad] || [];

    for (var i = 0; i < Y.length; i++) ses(w, Y[i][0], q, Y[i][1] * sd, Y[i][2] * pd);

    return null;
}
```
