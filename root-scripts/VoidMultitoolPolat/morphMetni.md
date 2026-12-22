# VoidMultitoolPolat.js — morphMetni() (satır 174)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphMetni(p)
{
    try
    {
        var m = p.getMorph();

        return m ? String(mappet.toNBT(m).stringify()) : MORPH_YOK;
    }
    catch (err)
    {
        return MORPH_YOK;
    }
}
```
