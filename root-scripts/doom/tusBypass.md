# doom.js — tusBypass() (satır 1147)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mappet'in tus bypass'i: acikken sunucu ayarlarindaki tus tetikleyicilerinin tuslari
// yalnizca tetikleyiciye gider (envanter, esya atma vb. calismaz). Eski Mappet'te metot yoktur, sessizce gecilir.
// Kapatma cagrisi CFG.tusBypass false olsa da gider: ayar sonradan kapatilirsa acik kalan bypass temizlenir.
function tusBypass(p, acik)
{
    if (!CFG.tusBypass && acik) return;

    try { p.setHotkeyOverride(acik); } catch (err) {}
}
```
