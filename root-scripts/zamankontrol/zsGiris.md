# zamankontrol.js — zsGiris() (satır 2273)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncu girişi: sunucu yeniden başlamışsa takılı kalmış hız / kilidi temizler
function zsGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (!p || !p.isPlayer()) return;

        if (hizKademesi() === 0) { p.resetWalkSpeed(); p.resetFlySpeed(); }

        if (!donduMu())
        {
            try { if (p.isPositionLocked()) { p.unlockPosition(); p.unlockRotation(); } } catch (err0) {}
        }
    }
    catch (err) { hataGoster(c, "zsGiris", err); }
}
```
