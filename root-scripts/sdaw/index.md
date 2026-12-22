# sdaw.js

[← Master](../../wiki.md) · Ham kod: [sdaw.js](../../raw/sdaw.js)

Mana harcayan yetenek menüsü iskeleti: listedeki her yetenek ayrı bir scripti çağırır, mana yalnızca menü açıkken dolar.

Java.type: `java.util.Timer`, `java.util.TimerTask`
Mappet API: `createUI`, `openUI`, `getUIContext`, `get`, `executeScript`, `closeUI`, `set`

Rehberler: bu scriptin geçtiği tarifler [analiz](_analiz.md) sayfasının sonunda; tümü için [rehber dizini](../../rehberler/index.md)

## Parçalar
- [analiz (ne yapar, nasıl çalışır)](_analiz.md)
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [main()](main.md)
- [openSkillMenu()](openSkillMenu.md) (2 parça)
- [handleMenuEvent()](handleMenuEvent.md)
- [handleSkillSelected()](handleSkillSelected.md)
- [handleUseSkill()](handleUseSkill.md)
- [handleClose()](handleClose.md)
- [getMana()](getMana.md)
- [setMana()](setMana.md)
- [formatManaText()](formatManaText.md)
- [formatManaBar()](formatManaBar.md)
- [refreshManaLabel()](refreshManaLabel.md)
- [startManaRegenLoop()](startManaRegenLoop.md)
- [tickManaRegen()](tickManaRegen.md)
- [applyManaRegenOnMainThread()](applyManaRegenOnMainThread.md)
- [stopManaRegenLoop()](stopManaRegenLoop.md)
- [findSkillById()](findSkillById.md)
- [getSelectedSkillId()](getSelectedSkillId.md)
- [setSelectedSkillId()](setSelectedSkillId.md)
- [getSkillDetailName()](getSkillDetailName.md)
- [getSkillDetailDesc()](getSkillDetailDesc.md)
- [showStatus()](showStatus.md)
- [clearStatus()](clearStatus.md)
- [isValidContext()](isValidContext.md)
