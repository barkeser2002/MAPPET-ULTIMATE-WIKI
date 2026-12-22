# kaosparcalama.js — konumKilit() (satır 726)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function konumKilit(h, x, y, z)
{
    try { h.lockPosition(x, y, z); if (!h.isPlayer()) h.setPosition(x, y, z); } catch (err) { }
}
```
