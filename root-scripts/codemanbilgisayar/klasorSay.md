# codemanbilgisayar.js — klasorSay() (satır 915)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function klasorSay(arr, kl) {
    var n = 0, i;
    if (kl === "gelen") { for (i = 0; i < arr.length; i++) if (arr[i].kutu === "gelen" && !arr[i].okundu) n++; return n; }
    if (kl === "yildiz") { for (i = 0; i < arr.length; i++) if (arr[i].yildiz && arr[i].kutu !== "cop") n++; return n; }
    for (i = 0; i < arr.length; i++) if (arr[i].kutu === kl) n++;
    return n;
}
```
