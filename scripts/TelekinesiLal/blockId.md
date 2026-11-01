# TelekinesiLal.js — blockId() (satır 689)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function blockId(state) {
    try { return String(state.getBlockId()); } catch (e1) {}
    try { return String(state.getBlock().getRegistryName()); } catch (e2) {}
    return "";
}
```
