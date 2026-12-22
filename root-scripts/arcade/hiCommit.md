# arcade.js — hiCommit() (satır 85)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
function hiCommit(p, key, score)
{
    var st = p.getStates();

    if (score > st.getNumber(key)) st.setNumber(key, score);
}
```
