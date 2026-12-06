# dovus.js — baslik() (satır 509)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function baslik(S, c, ust, alt, gi, kal, co) {
    var ad = [S.E.ad, S.T.ad];
    for (var i = 0; i < 2; i++) {
        runCmd(c, "title " + ad[i] + " times " + gi + " " + kal + " " + co);
        runCmd(c, "title " + ad[i] + " subtitle " + JSON.stringify({ text: alt }));
        runCmd(c, "title " + ad[i] + " title " + JSON.stringify({ text: ust }));
    }
}
```
