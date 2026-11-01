# bariskeser_skills.js — enemies() (satır 464)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function enemies(w, x, y, z, r, caster) {
    var out = [];
    var list = w.getEntities(x, y, z, r);
    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);
        if (e.isSame(caster)) continue;
        if (!e.isLivingBase()) continue;
        out.push(e);
    }
    return out;
}
```
