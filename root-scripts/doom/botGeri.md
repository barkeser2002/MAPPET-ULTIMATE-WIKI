# doom.js — botGeri() (satır 3278)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sahadaki Doombot'lari geri cagirir
function botGeri(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c)) return;

    var r = hazirla(c, p, true);

    if (!r) return;

    try { botGeriCagir(p, r); animOynat(p, r, "botGeri"); } catch (err) { hataYaz("botGeri", err); }
}
```
