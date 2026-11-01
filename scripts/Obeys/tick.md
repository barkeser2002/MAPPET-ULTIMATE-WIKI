# Obeys.js — tick() (satır 18)

[← Obeys.js](index.md) · [← Master](../../wiki.md)

```javascript
function tick(c)
{
    var s = c.getSubject();
    var states = s.getStates();
    var pitch = parseFloat(states.getString("obey_pitch"));
    var yaw = parseFloat(states.getString("obey_yaw"));

    if (pitch < 90)
    {
        pitch += 5;
        if (pitch > 90) pitch = 90;
        states.setString("obey_pitch", "" + pitch);
        s.setRotations(pitch, yaw, yaw);
        s.lockRotation(yaw, pitch, yaw);


        c.scheduleScript(2, function(c)
        {
            c.getSubject().executeScript("Obey.js", "tick", c);
        });
    }
    else
    {

        s.setRotations(90, yaw, yaw);
        s.lockRotation(yaw, 90, yaw);
        c.executeCommand("mp event trigger " + s.getName() + " obey");
    }
}
```
