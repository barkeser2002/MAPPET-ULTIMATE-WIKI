# codemanbilgisayar.js — kargoVer() (satır 999)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kargoVer(p, k) {
    try {
        var st = mappet.createItem(mappet.createCompound(k.nbt));
        if (!st || st.isEmpty()) return false;
        p.giveItem(st, true, true);
        return true;
    } catch (e) { return false; }
}
```
