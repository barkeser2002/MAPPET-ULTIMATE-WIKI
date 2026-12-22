# kilik.js — main() (satır 501)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    sayfaGoster(c, p, 0);
}
```
