# teknolojiamasyali.js — nodeOnline() (satır 591)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function nodeOnline(w, node)
{
    return devKey(normId(w.getBlock(node.x, node.y, node.z).getBlockId())) !== null;
}
```
