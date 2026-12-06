# codemanmarketyonetimpaneli.js — eldekiItem() (satır 145)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function eldekiItem(p) {
    var it = null;
    try { it = p.getMainItem(); } catch (e) {}
    if (!it || it.isEmpty()) return null;
    var id = "";
    try { id = String(it.getItem().getId()); } catch (e1) {}
    if (!id || id === "minecraft:air") return null;
    var adi = id;
    try { var dn = String(it.getDisplayName() || "").replace(/§./g, ""); if (dn.replace(/\s+/g, "")) adi = dn; } catch (e2) {}
    var snbt = "";
    try { snbt = String(it.serialize().stringify()); } catch (e3) {}
    return { id: id, ad: adi, adet: Math.max(1, it.getCount()), meta: Math.max(0, it.getMeta()), snbt: snbt };
}
```
