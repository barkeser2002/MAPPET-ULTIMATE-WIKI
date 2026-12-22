# sez.js — baslik() (satır 171)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function baslik(S, ctx, ust, alt, gi, kal, co) {
    runCmd(ctx, "title " + S.sel + " times " + gi + " " + kal + " " + co);
    runCmd(ctx, "title " + S.sel + " subtitle " + JSON.stringify({ text: alt }));
    runCmd(ctx, "title " + S.sel + " title " + JSON.stringify({ text: ust }));
}
```
