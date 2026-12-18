# doom.js — dokuHazir() (satır 1009)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Resimler sunucunun doku kutuphanesinde hazir mi (eski Mappet'te hep false)
function dokuHazir()
{
    try { return !!mappet.isTextureReady(CFG.doku + "hud_plaka.png"); } catch (err) { return false; }
}
```
