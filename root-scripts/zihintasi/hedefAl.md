# zihintasi.js — hedefAl() (satır 231)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  HEDEF
// ---------------------------------------------------------------------
// { h, err }: bak\u0131lan ge\u00e7erli hedef
function hedefAl(p, menzil, ayarlar)
{
    var r;

    try { r = p.rayTrace(menzil); } catch (err) { return { h: null, err: "Hedef al\u0131namad\u0131." }; }

    if (!r.isEntity()) return { h: null, err: "Bir canl\u0131ya bak (menzil " + menzil + " blok)." };

    var h = r.getEntity();

    if (h === null || h === undefined || h.isSame(p)) return { h: null, err: "Ge\u00e7erli bir hedef yok." };

    try { if (!h.isLivingBase()) return { h: null, err: "Bu hedefin bir zihni yok." }; } catch (e2) { return { h: null, err: "Ge\u00e7ersiz hedef." }; }

    if (h.isPlayer())
    {
        if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) return { h: h, err: "Bu oyuncunun zihni korunuyor." };
        if (kalkanVar(h.getStates())) return { h: h, err: "Hedefin zihni bir kalkanla korunuyor!" };

        if (!AYAR.yaratici)
        {
            try { var gm = h.getGameMode(); if (gm === 1 || gm === 3) return { h: h, err: "Bu oyuncu etkilenemez (creative/spectator)." }; } catch (e3) { }
        }
    }

    return { h: h, err: "" };
}
```
