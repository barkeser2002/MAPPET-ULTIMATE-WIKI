# codemanskilltree.js — morphHpYaz() (satır 516)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphHpYaz(p, tag, hp) {
    try {
        var se = tag.has("Settings") ? tag.getCompound("Settings") : mappet.createCompound();
        se.setInt("HP", Math.round(hp));
        tag.setCompound("Settings", se);
        tag.setBoolean("ForcedSettings", true);
        var yeni = mappet.createMorph(tag);
        if (!yeni) return false;
        return p.setMorph(yeni) !== false;
    } catch (e) { return false; }
}
```
