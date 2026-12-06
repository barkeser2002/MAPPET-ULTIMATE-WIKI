# npcherobrinewhitegoku.js — playerAttack() (satır 783)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function playerAttack(c, p, target) {
    var data = readSquad(p);
    if (!readyCommander(p, data)) {
        p.send("§eBu boyutta komuta edebileceğin birliğin yok.");
        return false;
    }
    if (!eligible(p, target)) {
        p.send("§e50 blok içinde Survival veya Adventure oyuncusu seç.");
        return false;
    }

    setOrder(p, data, "attack", position(p), String(target.getUniqueId()), true);
    startSquad(c, p, data);
    p.sendActionBar("§cBirlik hedefi: §f" + target.getName());
    return true;
}
```
