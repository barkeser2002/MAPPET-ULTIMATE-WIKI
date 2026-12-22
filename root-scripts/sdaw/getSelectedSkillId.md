# sdaw.js — getSelectedSkillId() (satır 447)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function getSelectedSkillId(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return null;
    }

    var key = CFG.STORAGE_SELECTED_PREFIX + p.getName();
    var value = mappet.get(key);

    if (value === null || value === undefined) {
        return CFG.SKILLS.length > 0 ? CFG.SKILLS[0].id : null;
    }

    return String(value);
}
```
