# eldrixkorku.js — bozukla() (satır 1447)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EFEKT: MESAJ
// ---------------------------------------------------
function bozukla(s)
{
    var k = String(s).split(" ");

    for (var i = 0; i < k.length; i++)
    {
        if (Math.random() < 0.4) k[i] = S + "k" + k[i] + S + "r";
    }

    return k.join(" ");
}
```
