# bariskeser_skills.js — guard() (satır 377)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function guard(p, key) {
    var meta = metaOf(key);
    var now = nowMs();
    var until = p.getStates().getNumber("bk_cd_" + key);
    if (until - now > 0) {
        var s = ((until - now) / 1000).toFixed(1);
        p.sendActionBar("§7[Barış Keser] §c" + meta.f + " §7bekleme §8(" + s + " sn)");
        return true;
    }
    p.getStates().setNumber("bk_cd_" + key, now + meta.cd);
    return false;
}
```
