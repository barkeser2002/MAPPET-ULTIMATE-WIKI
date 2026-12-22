# PolatCiftPortal.js — sayi() (satır 154)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function sayi(st, anahtar)
{
    var n = Number(st.getNumber(anahtar));

    return isNaN(n) ? 0 : n;
}
```
