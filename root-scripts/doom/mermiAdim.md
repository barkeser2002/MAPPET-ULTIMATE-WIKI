# doom.js — mermiAdim() (satır 4176)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ucan enerji toplari
function mermiAdim(c, p, r, w)
{
    for (var i = r.mermiler.length - 1; i >= 0; i--)
    {
        var m = r.mermiler[i];
        var iz = izSur(p, r, w, m.q, m.d, m.hiz, false, 0.35 + m.guc * 0.3);

        m.q = iz.son;
        m.d = iz.yon;
        m.omur--;

        for (var j = 0; j < iz.parcalar.length; j++) cizgi(w, RENK.turkuaz, iz.parcalar[j][0], iz.parcalar[j][1], 0.5, 4);

        kure(w, RENK.yesil, m.q, 0.2 + m.guc * 0.3, 5 + Math.round(m.guc * 6));
        fxMermi(w, m.q, m.guc);
        par(w, "endRod", m.q.x, m.q.y, m.q.z, 1, 0.05, 0.05, 0.05, 0.01);

        if (iz.neden !== "menzil" || m.omur <= 0)
        {
            r.mermiler.splice(i, 1);
            patlat(p, r, w, m.q, m.guc);
        }
    }
}
```
