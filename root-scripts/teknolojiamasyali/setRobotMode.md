# teknolojiamasyali.js — setRobotMode() (satır 776)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function setRobotMode(c, s, st, mode, label)
{
    var list = robotTargets(st);

    if (list.length === 0) return "Robot ağı boş. Önce bir robotu ele geçir.";
    if (!spend(st, 2)) return noEnergy(2, st);

    for (var i = 0; i < list.length; i++)
    {
        var r = list[i];

        r.mode = mode;

        if (mode === "off") { r.e.setAIEnabled(false); r.e.clearEntityPatrols(); }
        else if (mode === "follow" || mode === "attack" || mode === "hold") r.e.setAIEnabled(true);
    }

    return label + " (" + list.length + " robot)";
}
```
