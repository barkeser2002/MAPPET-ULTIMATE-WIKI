# sdaw.js — handleSkillSelected() (satır 185)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleSkillSelected(c, uiContext, skillId) {
    setSelectedSkillId(c, skillId);

    var detailName = uiContext.get("lblDetailName");
    if (detailName !== null && detailName !== undefined) {
        detailName.label(getSkillDetailName(skillId));
    }

    var detailDesc = uiContext.get("lblDetailDesc");
    if (detailDesc !== null && detailDesc !== undefined) {
        detailDesc.label(getSkillDetailDesc(skillId));
    }

    clearStatus(uiContext);

    // Listedeki satırların vurgusunu tazelemek için menüyü yeniden aç
    var p = c.getSubject();
    if (p !== null && p !== undefined) {
        openSkillMenu(c);
    }
}
```
