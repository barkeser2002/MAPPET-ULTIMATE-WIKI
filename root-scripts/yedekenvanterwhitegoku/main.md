# yedekenvanterwhitegoku.js — main() (satır 12)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!bagPlayer(player)) return;

    var view = {source: null, fingerprint: "", amount: "all",
        message: "Kaynağı seç, sonra diğer envanterdeki slota tıkla."};
    openBag(c, player, view);
}
```
