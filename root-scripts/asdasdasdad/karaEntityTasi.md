# asdasdasdad.js — karaEntityTasi() (satır 162)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function karaEntityTasi(c, h, dx, dz, uid) {
    try {
        var po = h.getPosition();
        komut(c, "tp @e[type=armor_stand,tag=" + karaTagJob(uid) + "] " + (po.x + dx) + " " + po.y + " " + (po.z + dz));
    } catch (e) {}
}
```
