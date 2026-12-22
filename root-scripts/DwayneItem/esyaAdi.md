# DwayneItem.js — esyaAdi() (satır 83)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
function esyaAdi(item)
{
    try
    {
        var ad = String(item.getDisplayName());

        return ad + (item.getCount() > 1 ? " x" + item.getCount() : "");
    }
    catch (err)
    {
        return "eşya";
    }
}
```
