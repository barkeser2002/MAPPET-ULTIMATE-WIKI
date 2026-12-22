# ResettingSword1.js — morphMetni() (satır 45)

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphMetni(p)
{
    var m = p.getMorph();

    return m ? String(mappet.toNBT(m).stringify()) : MORPH_YOK;
}
```
