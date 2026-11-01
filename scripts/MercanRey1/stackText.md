# MercanRey1.js — stackText() (satır 298)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function stackText(stack)
{
    if (stack == null || stack.isEmpty())
    {
        return "";
    }

    var parts = [];

    try
    {
        parts.push(stack.getItem().getId());
    }
    catch (e)
    {}

    try
    {
        parts.push(stack.getDisplayName());
    }
    catch (e2)
    {}

    try
    {
        var lore = stack.getLoreList();
        var size = listSize(lore);

        for (var i = 0; i < size; i++)
        {
            parts.push(String(listGet(lore, i)));
        }
    }
    catch (e3)
    {}

    return lower(parts.join(" "));
}
```
