# amasyalisakinelleme.js — diagText() (satır 392)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function diagText() {
    var hb = Number(mappet.get(HB_KEY));
    var alive = !isNaN(hb) && (new Date().getTime() - hb) < 2500;

    return "§8Döngü: " + (alive ? "§açalışıyor" : "§cdurdu");
}
```
