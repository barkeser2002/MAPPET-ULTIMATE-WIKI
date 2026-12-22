# teknolojiamasyali.js — isRobotEntity() (satır 263)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function isRobotEntity(e)
{
    var id = String(e.getEntityId()).toLowerCase();

    for (var i = 0; i < ROBOT_TYPES.length; i++) if (id.indexOf(ROBOT_TYPES[i]) >= 0) return true;

    return false;
}
```
