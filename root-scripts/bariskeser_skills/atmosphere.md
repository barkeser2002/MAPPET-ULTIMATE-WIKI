# bariskeser_skills.js — atmosphere() (satır 2229)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function atmosphere(c, center, range, skyUrl, rgb) {
    if (!bkSky()) return false;
    var pls = nearbyPlayers(c, center, range);
    for (var i = 0; i < pls.length; i++) {
        try { skyTo(pls[i], skyUrl || BK_SKY_URL); if (rgb) fogTo(pls[i], rgb[0], rgb[1], rgb[2], true); } catch (e) {}
    }
    return true;
}
```
