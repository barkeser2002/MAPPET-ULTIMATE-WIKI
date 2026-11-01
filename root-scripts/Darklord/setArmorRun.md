# Darklord.js — setArmorRun() (satır 2693)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setArmorRun(name, runId)
{
    try { mappet.set(armorKey(ARMOR_RUN_PREFIX, name), Number(runId)); } catch (e) {}
}
```
