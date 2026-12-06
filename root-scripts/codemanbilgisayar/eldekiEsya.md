# codemanbilgisayar.js — eldekiEsya() (satır 1007)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function eldekiEsya(p) {
    try {
        var st = p.getMainItem();
        if (!st || st.isEmpty()) return "";
        return str(st.getDisplayName()) + " x" + st.getCount();
    } catch (e) { return ""; }
}
```
