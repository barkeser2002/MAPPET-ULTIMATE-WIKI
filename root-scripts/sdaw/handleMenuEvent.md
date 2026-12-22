# sdaw.js — handleMenuEvent() (satır 158)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleMenuEvent(c) {
    if (!isValidContext(c)) {
        return;
    }

    var p = c.getSubject();
    var uiContext = p.getUIContext();

    if (uiContext === null || uiContext === undefined || uiContext.isClosed()) {
        return;
    }

    var last = uiContext.getLast();
    if (last === null || last === undefined || last === "") {
        return;
    }

    if (last === "btnUse") {
        handleUseSkill(c, uiContext);
    } else if (last === "btnClose") {
        handleClose(c, uiContext);
    } else if (last.indexOf("skill_") === 0) {
        var skillId = last.substring(6);
        handleSkillSelected(c, uiContext, skillId);
    }
}
```
