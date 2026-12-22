# eldrixkorku.js — alanBul() (satır 2894)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function alanBul(sp)
{
    var ax = CX + (sp.lw > 0 ? sp.lw + 6 : 0);

    return { ax: ax, aw: (W - 8) - ax };
}
```
