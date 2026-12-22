# sdaw.js — openSkillMenu() (satır 92)

[← sdaw.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openSkillMenu-2.md)

```javascript
function openSkillMenu(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var ui = mappet.createUI(c, "handleMenuEvent").background();

    ui.label("§8§l▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬").rxy(0.5, 0.02).wh(260, 16).anchor(0.5).labelAnchor(0.5);
    ui.label("§6§l✦ YETENEK KUMANDA MERKEZİ ✦").rxy(0.5, 0.065).wh(320, 20).anchor(0.5).labelAnchor(0.5);
    ui.label("§8§l▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬").rxy(0.5, 0.11).wh(260, 16).anchor(0.5).labelAnchor(0.5);

    var manaLabel = ui.label(formatManaText(c));
    manaLabel.id("lblMana");
    manaLabel.rxy(0.5, 0.165).wh(320, 16).anchor(0.5).labelAnchor(0.5);
    manaLabel.color(CFG.COLOR_MANA);

    var listTitle = ui.label("§6§l⚔ Yetenekler");
    listTitle.rx(CFG.LIST_X, 0).ry(0.22).wh(CFG.LIST_W, 14).anchor(0.5).labelAnchor(0.5);

    var list = ui.column(4, 6);
    list.getCurrent().scroll().rx(CFG.LIST_X, 0).ry(0.58).wh(CFG.LIST_W, CFG.LIST_H).anchor(0.5);

    var selectedId = getSelectedSkillId(c);

    for (var i = 0; i < CFG.SKILLS.length; i++) {
        var skill = CFG.SKILLS[i];
        var isSelected = (skill.id === selectedId);
        var label = isSelected
            ? ("§a▶ " + skill.name + " §7(" + skill.manaCost + " mana)§a ◀")
            : (skill.name + " §7(" + skill.manaCost + " mana)");

        var row = list.button(label);
        row.id("skill_" + skill.id);
        row.wh(CFG.LIST_W - 20, CFG.ROW_H);
    }

    var detailTitle = ui.label("§6§l✦ DETAY ✦");
    detailTitle.rx(CFG.DETAIL_X, 0).ry(0.22).wh(CFG.DETAIL_W, 14).anchor(0.5).labelAnchor(0.5);
```
