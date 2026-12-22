# asdasdasdad.js — karaEntityTemizleJob() (satır 169)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function karaEntityTemizleJob(c, uid) {
    try { komut(c, "kill @e[type=armor_stand,tag=" + karaTagJob(uid) + "]"); } catch (e) {}
}
```
