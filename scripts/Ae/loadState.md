# Ae.js — loadState() (satır 104)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadState()
{
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();

    try
    {
        var s = JSON.parse(String(raw));
        if (!s.owner) s.owner = OWNER;
        if (!s.radius) s.radius = RADIUS;
        if (!s.answers) s.answers = [];
        if (!s.targetName) s.targetName = "";
        if (!s.targetUuid) s.targetUuid = "";
        if (!s.question) s.question = "";
        if (!s.lastAnswer) s.lastAnswer = "";
        if (!s.lastAnswerBy) s.lastAnswerBy = "";
        if (!s.answerCount) s.answerCount = 0;
        if (!s.tick) s.tick = 0;
        if (!s.breakTick) s.breakTick = 0;
        if (!s.ownerMorphNbt) s.ownerMorphNbt = "";
        if (!s.ownerMorphPermitUntil) s.ownerMorphPermitUntil = 0;
        if (!s.ownerVanishRunId) s.ownerVanishRunId = 0;
        if (!s.ownerVanishOriginalMorphNbt) s.ownerVanishOriginalMorphNbt = "";
        if (!s.ownerVanishGhostMorphNbt) s.ownerVanishGhostMorphNbt = "";
        if (!s.ownerVanishTick) s.ownerVanishTick = 0;
        if (!s.ownerHp) s.ownerHp = 0;
        if (!s.ownerMaxHp) s.ownerMaxHp = 0;
        if (!s.targetMorphNbt) s.targetMorphNbt = "";
        if (!s.targetOriginalMorphNbt) s.targetOriginalMorphNbt = "";
        if (!s.allyNames) s.allyNames = [];
        if (!s.enemyNames) s.enemyNames = [];
        if (!s.allyMorphs) s.allyMorphs = {};
        if (!s.allyHadMorphs) s.allyHadMorphs = {};
        if (!s.enemyMorphs) s.enemyMorphs = {};
        if (!s.enemyHadMorphs) s.enemyHadMorphs = {};
        return s;
    }
    catch (e)
    {
        return defaultState();
    }
}
```
