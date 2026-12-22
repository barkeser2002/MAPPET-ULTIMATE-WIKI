# ceo_poster.js — baslik() (satır 110)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function baslik(c, pl, ust, alt)
{
    var n = pl.getName();
    komut(c, "title " + n + " times 3 40 10");
    if (alt) komut(c, "title " + n + " subtitle " + JSON.stringify({ text: alt }));
    komut(c, "title " + n + " title " + JSON.stringify({ text: ust }));
}
```
