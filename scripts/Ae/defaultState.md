# Ae.js — defaultState() (satır 58)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function defaultState()
{
    return {
        active: false,
        breaking: false,
        runId: 0,
        tick: 0,
        breakTick: 0,
        owner: OWNER,
        targetName: "",
        targetUuid: "",
        dimension: 0,
        centerX: 0,
        centerY: 0,
        centerZ: 0,
        radius: RADIUS,
        question: "",
        waiting: false,
        lastAnswer: "",
        lastAnswerBy: "",
        answerCount: 0,
        answers: [],
        ownerHadMorph: false,
        ownerMorphNbt: "",
        ownerMorphPermitUntil: 0,
        ownerVanished: false,
        ownerVanishRunId: 0,
        ownerVanishOriginalMorphNbt: "",
        ownerVanishOriginalHadMorph: false,
        ownerVanishGhostMorphNbt: "",
        ownerVanishTick: 0,
        ownerHp: 0,
        ownerMaxHp: 0,
        targetMorphLocked: false,
        targetMorphNbt: "",
        targetOriginalMorphNbt: "",
        targetOriginalHadMorph: false,
        allyNames: [],
        enemyNames: [],
        allyMorphs: {},
        allyHadMorphs: {},
        enemyMorphs: {},
        enemyHadMorphs: {}
    };
}
```
