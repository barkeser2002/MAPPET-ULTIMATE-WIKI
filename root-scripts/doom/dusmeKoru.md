# doom.js — dusmeKoru() (satır 1737)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Dongu disinda dusme korumasi: yere inene kadar (en cok "kalan" tick) dusme mesafesini sifirlar
function dusmeKoru(c, p, kalan)
{
    try
    {
        p.setFallDistance(0);

        if (kalan <= 0 || p.isOnGround() || Number(p.getHp()) <= 0) return;
    }
    catch (err) { return; }

    c.scheduleScript(1, function (ctx) { dusmeKoru(ctx, p, kalan - 1); });
}
```
