# sdaw.js — handleUseSkill() (satır 207)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleUseSkill(c, uiContext) {
    var p = c.getSubject();
    var skillId = getSelectedSkillId(c);
    var skill = findSkillById(skillId);

    if (skill === null || skill === undefined) {
        showStatus(uiContext, "§cÖnce bir yetenek seç!");
        return;
    }

    var currentMana = getMana(c);

    if (currentMana < skill.manaCost) {
        showStatus(uiContext, "§cYetersiz mana! (" + currentMana + "/" + skill.manaCost + ")");
        return;
    }

    setMana(c, currentMana - skill.manaCost);
    refreshManaLabel(c, uiContext);
    clearStatus(uiContext);

    try {
        p.executeScript(skill.subScript, skill.subFunction);
        p.send("§6§l[YETENEK] §f" + skill.name + " §fkullanıldı!");
    } catch (ex) {
        showStatus(uiContext, "§cYetenek çalıştırılamadı: " + skill.subScript);
        // Mana'yı geri iade et, çünkü yetenek gerçekleşmedi
        setMana(c, getMana(c) + skill.manaCost);
        refreshManaLabel(c, uiContext);
    }
}
```
