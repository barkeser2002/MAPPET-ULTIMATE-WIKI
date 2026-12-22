# sez.js — sesH() (satır 176)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesH(S, ctx, id, vol, pt, kat) {
    runCmd(ctx, "playsound " + id + " " + (kat || "master") + " " + S.sel + " ~ ~ ~ " + vol + " " + pt);
}
```
