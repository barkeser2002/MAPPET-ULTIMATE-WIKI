# sdaw.js — getSkillDetailName() (satır 473)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function getSkillDetailName(skillId) {
    var skill = findSkillById(skillId);
    if (skill === null || skill === undefined) {
        return "§7(yetenek seçilmedi)";
    }
    return skill.name + " §7(" + skill.manaCost + " mana)";
}
```
