# doom.js — ucusKapat() (satır 3909)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function ucusKapat(p, r)
{
    var gm = 0;

    r.ucus = false;
    r.ucusKademe = 0;
    donguDur(p, r, "ucus_dongu", 10);

    try { gm = Number(p.getGameMode()); } catch (err) {}
    try { p.resetFlySpeed(); } catch (e2) {}
    try { p.getStates().setNumber("doom_ucus", 0); } catch (e4) {}

    // Yaratici ve izleyici modda vanilla ucusa dokunma
    if (gm === 1 || gm === 3) return;

    ucusBayrak(p, false);

    try { p.setFlyingEnabled(false); } catch (e3) {}

    r.dusme = 100;      // 5 saniye dusme hasari yok
}
```
