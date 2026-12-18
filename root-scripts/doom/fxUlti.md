# doom.js — fxUlti() (satır 1779)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Judgment: hedefin ustunde dort buyu cemberi ve zincirler, yerde buyuyen dev cember, oyuncuda aura
function fxUlti(p, r, w, k, m, gecen)
{
    if (gecen % 4 === 0)
    {
        var acik = Math.min(1, gecen / 20);

        for (var i = 0; i < 4; i++)
        {
            var a = i * 1.5708 + 0.7854;
            var c0 = nokta(k.x + Math.cos(a) * 4, k.y + 3.2, k.z + Math.sin(a) * 4);

            fxYer(w, fxResim("fx_rune.png", FXR.yesil, { s: 2.2, don: gecen * 6 }), 5, c0);

            if (gecen % 8 === 0) fxCizgi(w, c0, nokta(ara(c0.x, m.x, acik), ara(c0.y, m.y, acik), ara(c0.z, m.z, acik)), FXR.turkuaz, 0.22, 9, 0.9);
        }

        fxVarlik(p, fxResim("fx_kure.png", FXR.yesil, { s: 2.6, alfa: 0.35 }), 5, 0, 1, 0, false);
    }

    if (gecen >= 40 && gecen % 4 === 0)
    {
        var yr = Math.max(0.5, CFG.ultiAlan * Math.min(1, (gecen - 40) / 40));

        fxCember(w, nokta(k.x, k.y + 0.08, k.z), yr, FXR.yesil, gecen * 3, 5);
        fxCember(w, nokta(k.x, k.y + 0.1, k.z), yr * 1.1, FXR.koyu, -gecen * 2, 5, "fx_halka.png");
    }

    if (gecen % 10 === 0) fxIsik(w, m, 14, 11);
}
```
