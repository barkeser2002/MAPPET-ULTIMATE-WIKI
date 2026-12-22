# itaatamasyali.js — hepsiniKaldir() (satır 445)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function hepsiniKaldir(c)
{
    var liste = kayitOku(c);
    var n = 0;

    for (var k in liste)
    {
        if (liste.hasOwnProperty(k) && kisiKaldir(c, k)) n++;
    }

    return n;
}
```
