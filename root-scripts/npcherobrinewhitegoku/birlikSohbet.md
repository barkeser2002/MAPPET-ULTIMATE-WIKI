# npcherobrinewhitegoku.js — birlikSohbet() (satır 872)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function birlikSohbet(c) {
    var p = c.getPlayer();
    if (!p) return;
    var words = String(c.getValue("message") || "").trim().split(/\s+/);
    var command = words[0].toLowerCase();
    var orders = {"!takip":"follow", "!koru":"guard", "!dur":"hold",
        "!toplan":"rally", "!cekil":"retreat", "!dagil":"recall"};
    if (!Object.prototype.hasOwnProperty.call(orders, command)) return;
    var data = readSquad(p);
    if (!readyCommander(p, data)) return;
    c.cancel();
    var order = orders[command];
    setOrder(p, data, order, order === "guard" || order === "rally" ? position(p) : null, "");
    if (order === "hold") haltSquad(c.getServer(), data);
    startSquad(c, p, data);
    p.sendActionBar("§dBirlik emri: §f" + MODES[order]);
}
```
