# kilik.js — sayi() (satır 37)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayi(st, anahtar)
{
    var n = Number(st.getNumber(anahtar));

    return isNaN(n) ? 0 : n;
}
```
