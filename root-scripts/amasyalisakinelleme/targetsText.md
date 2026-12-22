# amasyalisakinelleme.js — targetsText() (satır 371)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function targetsText(c, p) {
    var ids = getTargets(c, p.getName());
    var names = [];

    for (var i = 0; i < ids.length && names.length < 4; i++) {
        try {
            if (c.getServer().entityExists(ids[i])) {
                names.push(String(c.getServer().getEntity(ids[i]).getName()));
            }
        } catch (ex) {
        }
    }

    if (names.length === 0) {
        return "§8(kimse dondurulmadı)";
    }

    var more = ids.length - names.length;
    return "§f" + names.join("§7, §f") + (more > 0 ? " §7+" + more : "");
}
```
