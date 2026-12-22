# zumrutpazariv2amasyali.js — sig() (satır 117)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function sig(s)
{
    return s.getItem().getId() + ":" + s.getMeta() + ":" + (s.hasData() ? s.getData().stringify() : "");
}
```
