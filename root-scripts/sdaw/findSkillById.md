# sdaw.js — findSkillById() (satır 433)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function findSkillById(skillId) {
    if (skillId === null || skillId === undefined) {
        return null;
    }

    for (var i = 0; i < CFG.SKILLS.length; i++) {
        if (CFG.SKILLS[i].id === skillId) {
            return CFG.SKILLS[i];
        }
    }

    return null;
}
```
