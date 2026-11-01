# Ae.js — morphNbtText() (satır 742)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphNbtText(entity)
{
    try
    {
        var morph = entity.getMorph();
        if (!morph) return "";

        return String(mappet.toNBT(morph));
    }
    catch (e) {}

    return "";
}
```
