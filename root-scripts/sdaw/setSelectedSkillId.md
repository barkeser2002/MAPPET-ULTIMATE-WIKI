# sdaw.js — setSelectedSkillId() (satır 463)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function setSelectedSkillId(c, skillId) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var key = CFG.STORAGE_SELECTED_PREFIX + p.getName();
    mappet.set(key, skillId);
}
```
