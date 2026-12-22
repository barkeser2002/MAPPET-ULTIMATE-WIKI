# mask.js — sig() (satır 965)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function sig(s)
{
    return s.getItem().getId() + ":" + s.getMeta() + ":" + (s.hasData() ? s.getData().stringify() : "");
}
```
