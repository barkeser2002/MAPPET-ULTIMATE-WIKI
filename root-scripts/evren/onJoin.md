# evren.js — onJoin() (satır 2573)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// (İsteğe bağlı) Oyuncu girişi tetikleyicisine bağla: haberleri teslim eder.
function onJoin(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    deliverMessages(c, p);
}
```
