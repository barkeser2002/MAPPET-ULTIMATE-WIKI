# Darklord.js — readBloodSpreadConfig() (satır 1058)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function readBloodSpreadConfig(p, data)
{
    saveBloodSpreadMenuData(p, data);

    var states = p.getStates();
    var blockId = BLOOD_SPREAD_DEFAULT_BLOCK;
    var radius = 5;
    var duration = 30;
    var mode = "temporary";

    try { blockId = String(states.getString(BLOOD_SPREAD_BLOCK_KEY) || BLOOD_SPREAD_DEFAULT_BLOCK); } catch (e1) {}
    try { radius = Number(states.getString(BLOOD_SPREAD_RADIUS_KEY) || "5"); } catch (e2) {}
    try { duration = Number(states.getString(BLOOD_SPREAD_DURATION_KEY) || "30"); } catch (e3) {}
    try { mode = String(states.getString(BLOOD_SPREAD_MODE_KEY) || "temporary"); } catch (e4) {}

    blockId = normalizeBlockId(blockId);
    if (blockId.length === 0) return { ok: false, error: "Block ID bos olamaz." };

    if (!isFinite(radius) || radius < 1) radius = 1;
    radius = Math.floor(radius);

    if (!isFinite(duration) || duration < 3) duration = 3;
    if (duration > 600) duration = 600;
    duration = Math.floor(duration);

    var testState = null;
    try { testState = mappet.createBlockState(blockId, 0); }
    catch (e5) {}
    if (!testState) return { ok: false, error: "Block ID gecersiz: " + blockId };

    states.setString(BLOOD_SPREAD_BLOCK_KEY, blockId);
    states.setString(BLOOD_SPREAD_RADIUS_KEY, String(radius));
    states.setString(BLOOD_SPREAD_DURATION_KEY, String(duration));

    return {
        ok: true,
        blockId: blockId,
        radius: radius,
        durationSeconds: duration,
        permanent: mode === "permanent"
    };
}
```
