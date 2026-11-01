# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 24/38 · [önceki](transparentOwnerMorphNbt-23.md) · [sonraki](transparentOwnerMorphNbt-25.md)

```javascript
    catch (e) {}
}

function acceptAnswer(c, target, raw)
{
    var s = loadState();
    if (!s.active) return false;
    if (target.getName() !== s.targetName) return false;
    if (!s.waiting) return false;

    var answer = trim(raw);
    if (answer.length === 0) return false;

    safeCancel(c);

    s.lastAnswer = answer;
    s.lastAnswerBy = target.getName();
    s.waiting = false;
    s.answerCount++;

    s.answers.push({
        by: target.getName(),
        text: answer,
        tick: s.tick
    });

    while (s.answers.length > MAX_ANSWERS)
    {
        s.answers.shift();
    }

    saveState(s);

    var owner = findPlayer(c, OWNER);
    if (owner)
    {
        owner.send(BAR);
        owner.send("\u00a75\u00a7lSORGULANAN CEVAP");
        owner.send("\u00a78» \u00a77Hedef: \u00a7f" + target.getName());
        if (s.question && s.question.length > 0)
        {
            owner.send("\u00a78» \u00a77Soru: \u00a7f" + s.question);
        }
        owner.send("\u00a78» \u00a7dCevap:");
        owner.send("\u00a7f" + answer);
        owner.send("\u00a78» \u00a77Inceledikten sonra \u00a7fKiril!\u00a77 yaz.");
        owner.send(BAR);
    }

    target.send(TAG + "\u00a77Cevabin alindi. \u00a7f" + ownerName() + "\u00a77 inceliyor.");
    return true;
}

function openQuestionMenu(c, owner)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eOnce \u00a7fSorgula!\u00a7e ile sorgu ac.");
        return;
    }

    var ui = mappet.createUI(c, "questionHandler").background();

    ui.label("\u00a75\u00a7lSORGU")
        .rx(0.5).y(22).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xdd77ff);
```
