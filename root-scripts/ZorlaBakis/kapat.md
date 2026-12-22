# ZorlaBakis.js — kapat() (satır 111)

[← ZorlaBakis.js](index.md) · [← Master](../../wiki.md)

```javascript
function kapat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) { return; }

    p.getStates().setNumber(K_AKTIF, 0);
    p.send("[Bakis] Kilit kaldirildi.");
}
```
