# eldrixkorku.js — oyuncuSkin() (satır 774)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuSkin(o)
{
    try
    {
        var s = String(o.getSkin());

        if (s === "" || s === "null" || s === "undefined") return "";

        return skinTemizle(s);
    }
    catch (err)
    {
        return "";
    }
}
```
