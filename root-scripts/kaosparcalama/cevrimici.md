# kaosparcalama.js — cevrimici() (satır 133)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function cevrimici(c, ad)
{
    try { return c.getServer().getPlayer(String(ad)); } catch (err) { return null; }
}
```
