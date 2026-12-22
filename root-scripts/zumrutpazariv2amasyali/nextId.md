# zumrutpazariv2amasyali.js — nextId() (satır 420)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function nextId(st)
{
    var id = Math.floor(st.getNumber("market.next"));

    if (id < 1) id = 1;

    st.setNumber("market.next", id + 1);

    return id;
}
```
