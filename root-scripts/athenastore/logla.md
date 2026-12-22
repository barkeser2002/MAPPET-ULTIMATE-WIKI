# athenastore.js — logla() (satır 241)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function logla(metin)
{
    if (!LOG) return;

    try { mappet.getLogger().info("[AthenaStore] " + metin); }
    catch (err) {}
}
```
