# KezarAda.js — playAtState() (satır 630)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function playAtState(c, state, sound, volume, pitch)
{
    var dummy = { getPosition: function(){ return { x: state.targetX, y: state.targetY, z: state.targetZ }; } };
    try
    {
        var world = c.getWorld();
        if (world && typeof world.playSound === "function")
        {
            world.playSound(sound, state.targetX, state.targetY, state.targetZ, volume, pitch);
            return true;
        }
    }
    catch (e1) {}

    return runCommand(c, "/playsound " + sound + " master @a " + fmt(state.targetX) + " " + fmt(state.targetY) + " " + fmt(state.targetZ) + " " + fmt(volume) + " " + fmt(pitch));
}
```
