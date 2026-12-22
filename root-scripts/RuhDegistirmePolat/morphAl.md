# RuhDegistirmePolat.js — morphAl() (satır 567)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphAl(p)
{
    try
    {
        var m = p.getMorph();

        if (m === null || m === undefined) return "";

        return String(mappet.toNBT(m).stringify());
    }
    catch (err)
    {
        return "";
    }
}
```
