# eldrixkorku.js — kontrolBul() (satır 2884)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function kontrolBul(sp, k)
{
    for (var i = 0; i < sp.kont.length; i++)
    {
        if (sp.kont[i].k === k) return sp.kont[i];
    }

    return null;
}
```
