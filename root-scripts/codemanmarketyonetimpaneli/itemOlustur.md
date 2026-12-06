# codemanmarketyonetimpaneli.js — itemOlustur() (satır 132)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function itemOlustur(s) {
    if (!s || !s.dolu || !s.id) return null;
    var it = null;
    if (s.snbt) {
        try { it = mappet.createItemNBT(s.snbt); } catch (e0) { it = null; }
        if (it && !it.isEmpty()) { it.setCount(Math.max(1, s.adet)); return it; }
    }
    try { it = mappet.createItem(s.id, Math.max(1, s.adet), Math.max(0, s.meta)); } catch (e1) { return null; }
    if (!it || it.isEmpty()) return null;
    if (s.nbt) { try { var js = JSON.parse(s.nbt); if (js) it.setData(mappet.createCompoundFromJS(js)); } catch (e2) {} }
    return it;
}
```
