# amasyalimentalhistory.js — aniSil() (satır 380)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function aniSil(c, ad, id)
{
    var l = anilar(c, ad);
    var y = [];

    for (var i = 0; i < l.length; i++) if (l[i].id !== id) y.push(l[i]);

    aniYaz(c, ad, y);

    return y.length !== l.length;
}
```
