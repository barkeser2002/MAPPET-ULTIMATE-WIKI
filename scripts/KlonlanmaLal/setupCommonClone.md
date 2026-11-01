# KlonlanmaLal.js — setupCommonClone() (satır 253)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function setupCommonClone(clone, owner, index) {
    applyHiddenName(clone, owner.getName());
    try { clone.setAIEnabled(false); } catch (e1) {}
    try { clone.setSpeed(jfloat(0.0)); } catch (e2) {}
    try { clone.setMaxHp(jfloat(2048.0)); } catch (e3) {}
    try { clone.setHp(jfloat(2048.0)); } catch (e4) {}

    var data = clone.getEntityData();
    data.setBoolean(CLONE_MARK, true);
    data.setString("clone_owner", owner.getName());
    data.setInt("clone_index", index);
}
```
