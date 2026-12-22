# teknolojiamasyali.js — doRestart() (satır 810)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doRestart(c, s, st)
{
    var list = robotTargets(st);

    if (list.length === 0) return "Robot ağı boş.";
    if (!spend(st, 3)) return noEnergy(3, st);

    for (var i = 0; i < list.length; i++)
    {
        list[i].mode = "follow";
        list[i].e.setAIEnabled(true);
        pp(s, "fireworksSpark", list[i].e.getPosition().x, list[i].e.getPosition().y + 1, list[i].e.getPosition().z, 0.3, 0.3, 0.3, 0.1, 8);
    }

    return list.length + " robot yeniden başlatıldı.";
}
```
