# KlonlanmaLal.js — syncItems() (satır 411)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function syncItems(owner, clone) {
    try { clone.setMainItem(owner.getMainItem()); } catch (e1) {}
    try { clone.setOffItem(owner.getOffItem()); } catch (e2) {}
    try { clone.setHelmet(owner.getHelmet()); } catch (e3) {}
    try { clone.setChestplate(owner.getChestplate()); } catch (e4) {}
    try { clone.setLeggings(owner.getLeggings()); } catch (e5) {}
    try { clone.setBoots(owner.getBoots()); } catch (e6) {}
}
```
