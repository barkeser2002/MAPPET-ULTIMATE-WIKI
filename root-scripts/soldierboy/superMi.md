# soldierboy.js — superMi() (satır 353)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  SUPER / BILESIK V
// ---------------------------------------------------------------------
function superMi(h)
{
    try
    {
        if (!h.isPlayer()) return false;

        var s = h.getStates();

        if (s.has("cv_yok") && Number(s.getNumber("cv_yok")) === 1) return false;
        if (s.has("cv_v") && Number(s.getNumber("cv_v")) === 1) return true;

        for (var i = 0; i < AYAR.gucAnahtarlari.length; i++) if (s.has(AYAR.gucAnahtarlari[i])) return true;
    }
    catch (err) { }

    return false;
}
```
