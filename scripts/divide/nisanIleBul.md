# divide.js — nisanIleBul() (satır 50)

[← divide.js](index.md) · [← Master](../../wiki.md)

```javascript
function nisanIleBul(p) {
    var result = p.rayTrace(CONFIG.MENZIL);

    if (!result || !result.isEntity()) return null;

    var target = result.getEntity();

    if (!target || !target.isPlayer() || target.isSame(p)) return null;

    return target;
}
```
