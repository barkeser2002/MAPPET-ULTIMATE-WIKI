# BasEgdir.js — kapat() (satır 50)

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
function kapat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== IZINLI_OYUNCU) { return; }

    p.getStates().setNumber("be_aktif", 0);
    p.send("[Bas] Durduruldu.");
}
```
