# ResettingEllemeyinBozulur.js — morphMetni() (satır 80)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphMetni(p)
{
    var m = p.getMorph();

    return m ? String(mappet.toNBT(m).stringify()) : MORPH_YOK;
}
```
