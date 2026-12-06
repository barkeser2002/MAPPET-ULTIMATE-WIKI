# codemanbilgisayar.js — oyuncu() (satır 415)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------- oyuncu ----------
function oyuncu(c, ad) {
    try { var pl = (SERVER || c.getServer()).getPlayer(String(ad)); return pl ? pl : null; } catch (e) { return null; }
}
```
