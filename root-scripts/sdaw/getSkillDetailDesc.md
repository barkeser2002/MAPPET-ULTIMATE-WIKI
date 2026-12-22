# sdaw.js — getSkillDetailDesc() (satır 481)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function getSkillDetailDesc(skillId) {
    var skill = findSkillById(skillId);
    if (skill === null || skill === undefined) {
        return "§8Bir yetenek seçerek detaylarını gör.";
    }
    return skill.desc;
}
```
