# amasyalihile.js — num() (satır 17)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
function num(st, k, d)
{
    var key = "hx." + k;
    return st.has(key) ? st.getNumber(key) : d;
}
```
