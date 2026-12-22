# KezarAda.js — forceLockTarget() (satır 561)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function forceLockTarget(target, state)
{
    try { target.lockPosition(state.targetX, state.targetY, state.targetZ); } catch (e1) {}
    try { target.lockPosition({ x: state.targetX, y: state.targetY, z: state.targetZ }); } catch (e2) {}
    try { target.lockRotation(); } catch (e3) {}
    try { target.setPosition(state.targetX, state.targetY, state.targetZ); } catch (e4) {}
    try { target.setPosition({ x: state.targetX, y: state.targetY, z: state.targetZ }); } catch (e5) {}
    try { target.setMotion(0, 0, 0); } catch (e6) {}
    try { target.setVelocity(0, 0, 0); } catch (e7) {}
    try { target.extinguish(); } catch (e8) {}
}
```
