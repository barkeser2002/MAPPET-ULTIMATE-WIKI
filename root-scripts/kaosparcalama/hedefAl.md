# kaosparcalama.js — hedefAl() (satır 387)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefAl(p, menzil)
{
    var r;

    try { r = p.rayTrace(menzil); } catch (err) { return { h: null, err: "Hedef al\u0131namad\u0131." }; }

    if (!r.isEntity()) return { h: null, err: "Bir canl\u0131ya bak (menzil " + menzil + " blok)." };

    var h = r.getEntity();

    if (h === null || h === undefined || h.isSame(p)) return { h: null, err: "Ge\u00e7erli bir hedef yok." };

    try { if (!h.isLivingBase()) return { h: null, err: "Bu hedef par\u00e7alanamaz." }; } catch (e2) { return { h: null, err: "Ge\u00e7ersiz hedef." }; }

    if (h.isPlayer())
    {
        if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) return { h: h, err: "Bu oyuncu korunuyor." };
        if (num(h.getStates(), "zk_on", 0) === 1) return { h: h, err: "Hedef zaten kaos b\u00fcy\u00fcs\u00fcnde." };

        if (!AYAR.yaratici)
        {
            try { var gm = h.getGameMode(); if (gm === 1 || gm === 3) return { h: h, err: "Bu oyuncu etkilenemez (creative/spectator)." }; } catch (e3) { }
        }
    }

    return { h: h, err: "" };
}
```
