# EzoicMask2.js — maskliMi() (satır 123)

[← EzoicMask2.js](index.md) · [← Master](../../wiki.md)

```javascript
function maskliMi(player)
{
    var helmet = player.getHelmet();
    if (!helmet || helmet.isEmpty()) return false;
    var isim = helmet.getDisplayName();
    return isim === "GrandMask";
}
```
