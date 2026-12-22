# eldrixkorku.js — secimMetni() (satır 2909)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function secimMetni(sp, kt, idx)
{
    var maks = Math.max(6, Math.floor(kolonGenislik(sp, kt) / 6) - kt.e.length - 2);

    return kt.e + ": " + kisalt(kt.o[idx], maks);
}
```
