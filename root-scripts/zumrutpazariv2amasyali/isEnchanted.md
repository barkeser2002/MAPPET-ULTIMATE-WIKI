# zumrutpazariv2amasyali.js — isEnchanted() (satır 159)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function isEnchanted(s)
{
    try
    {
        if (!s.hasData()) return false;

        var d = s.getData();

        return d.has("ench") || d.has("StoredEnchantments");
    }
    catch (e) { return false; }
}
```
