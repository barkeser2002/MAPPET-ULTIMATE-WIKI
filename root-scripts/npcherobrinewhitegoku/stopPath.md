# npcherobrinewhitegoku.js — stopPath() (satır 536)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function stopPath(npc) {
    var path = navigator(npc);
    if (typeof path.clearPath === "function") path.clearPath();
    else path.func_75499_g();
}
```
