# sez.js — muzikBaslat() (satır 179)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function muzikBaslat(S, ctx) {
    runCmd(ctx, "playsound " + CONFIG.muzik + " record " + S.sel + " ~ ~ ~ " + CONFIG.muzikSes + " " + CONFIG.muzikHiz);
}
```
