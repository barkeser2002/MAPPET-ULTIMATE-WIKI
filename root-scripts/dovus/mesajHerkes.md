# dovus.js — mesajHerkes() (satır 499)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesajHerkes(S, c, kim, metin, renk) {
    if (!CONFIG.konusma) return;
    var o = S.O;
    var obj = { text: "", extra: [{ text: kim, color: renk, bold: true }, { text: " » ", color: "dark_gray" }, { text: metin, color: "white" }] };
    runCmd(c, "tellraw @a[x=" + Math.floor(o.x) + ",y=" + Math.floor(o.y) + ",z=" + Math.floor(o.z) + ",r=40] " + JSON.stringify(obj));
}
```
