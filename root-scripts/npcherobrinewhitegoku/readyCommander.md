# npcherobrinewhitegoku.js — readyCommander() (satır 778)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function readyCommander(p, data) {
    return p.getHp() > 0 && data.units.some(function (unit) { return !!unit; }) &&
        data.mode !== "recall" && data.dim === Number(p.getDimension());
}
```
