# zihingucu.js — focusOf() (satır 766)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// hedefin su an baktigi canli (varsa)
function focusOf(t)
{
    try
    {
        var ray = t.rayTrace(24);

        if (ray && ray.isEntity()) return String(ray.getEntity().getName());
    }
    catch (err) {}

    return "bo\u015fluk";
}
```
