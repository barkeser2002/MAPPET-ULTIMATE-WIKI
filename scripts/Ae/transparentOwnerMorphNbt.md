# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 1/38 · [sonraki](transparentOwnerMorphNbt-2.md)

```javascript
function transparentOwnerMorphNbt(owner, baseNbt)
{
    baseNbt = trim(baseNbt);
    if (baseNbt.length === 0) baseNbt = fallbackOwnerMorphNbt(owner);

    var changed = baseNbt.replace(/(\b(?:C|Color|color):)-?\d+/g, "$1" + VANISH_ALPHA_COLOR);
    changed = changed.replace(/(\b(?:C|Color|color):)\[[^\]]+\]/g, "$1" + VANISH_ALPHA_COLOR);
    changed = changed.replace(/(\b(?:C|Color|color):")#?[0-9a-fA-F]{8}(")/g, "$1#a0ffffff$2");

    var parts = [
        "body", "bodywear", "head", "outer", "anchor",
        "left_arm", "right_arm", "left_leg", "right_leg",
        "left_armwear", "right_armwear", "left_legwear", "right_legwear",
        "left_wing", "right_wing", "left_ear", "right_ear"
    ];

    for (var i = 0; i < parts.length; i++)
    {
        var re = new RegExp("(\\b" + parts[i] + ":\\{)(?![^\\}]*\\b(?:C|Color|color):)", "g");
        changed = changed.replace(re, "$1C:" + VANISH_ALPHA_COLOR + ",");
    }

    if (changed.indexOf("CustomPose:") === -1)
    {
        changed = changed.replace(/^\{/, "{CustomPose:{Poses:{" + vanishPosePartsNbt() + "}},");
    }
    else if (changed.indexOf("Poses:{") !== -1 && changed.indexOf("body:{") === -1)
    {
        changed = changed.replace(/Poses:\{/, "Poses:{" + vanishPosePartsNbt() + ",");
    }

    return changed;
}

function setOwnerInvisible(owner, value)
{
    try { owner.setInvisible(Boolean(value)); } catch (e) {}
}

function applyOwnerVanishState(c, owner, state, sendPackets, forceMorph)
{
    if (!owner || !state || !state.ownerVanished) return;

    if (!state.ownerVanishGhostMorphNbt || state.ownerVanishGhostMorphNbt.length === 0)
    {
```
