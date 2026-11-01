# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 23/38 · [önceki](transparentOwnerMorphNbt-22.md) · [sonraki](transparentOwnerMorphNbt-24.md)

```javascript
    s.allyHadMorphs = {};
    s.enemyMorphs = {};
    s.enemyHadMorphs = {};
    saveState(s);

    if (owner) owner.send(TAG + "\u00a7fKiril!\u00a77 Sorgu kapandi.");
    if (target) target.send(TAG + "\u00a77Bag koptu. Sorgu kapandi.");

    c.scheduleScript("breakLoop", 1);
}

function sendQuestion(c, owner, question)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eOnce bir hedefe bakip \u00a7fSorgula!\u00a7e yaz.");
        return;
    }

    var target = findPlayer(c, s.targetName);
    if (!target)
    {
        owner.send(TAG + "\u00a7cHedef oyunda degil.");
        return;
    }

    question = trim(question);
    if (question.length === 0)
    {
        owner.send(TAG + "\u00a7eBos soru gonderilmedi.");
        return;
    }

    s.question = question;
    s.waiting = true;
    s.lastAnswer = "";
    s.lastAnswerBy = "";
    saveState(s);

    owner.send(BAR);
    owner.send(TAG + "\u00a7dSoru gonderildi.");
    owner.send("\u00a78» \u00a77Hedef: \u00a7f" + target.getName());
    owner.send("\u00a78» \u00a77Soru: \u00a7f" + question);
    owner.send(BAR);

    target.send(BAR);
    target.send("\u00a75\u00a7lSORGU");
    target.send("\u00a78» \u00a77Sorgucu: \u00a7f" + ownerName());
    target.send("\u00a78» \u00a77Soru: \u00a7f" + question);
    target.send("\u00a74\u00a7lUYARI: \u00a7cYanlis cevapta efsanen cekilecek.");
    target.send("\u00a78» \u00a77Cevabini normal chat'e yaz.");
    target.send(BAR);

    try
    {
        target.getWorld().playSound("minecraft:entity.elder_guardian.curse", target.getPosition().x, target.getPosition().y + 1.0, target.getPosition().z, 1.0, 0.8);
    }
```
