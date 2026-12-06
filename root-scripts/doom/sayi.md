# doom.js — sayi() (satır 196)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayi(v, yedek)
{
    var n = Number(v);

    return isNaN(n) ? (yedek === undefined ? 0 : yedek) : n;
}
```
