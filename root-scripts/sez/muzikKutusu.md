# sez.js — muzikKutusu() (satır 186)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function muzikKutusu(S, ctx, t, aralik, yavas) {
    if (t % aralik !== 0) return;
    var i = Math.floor(t / aralik) % NINNI.length;
    var n = NINNI[i] - (yavas ? 5 : 0);
    sesH(S, ctx, "block.note.bell", 1.0, Math.pow(2, (n - 12) / 12), "record");
}
```
