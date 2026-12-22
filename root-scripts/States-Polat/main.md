# States-Polat.js — main() (satır 16)

[← States-Polat.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    menuAc(c, oyuncu);
}
```
