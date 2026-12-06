# dovus.js — actionbar() (satır 505)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function actionbar(S, c, metin) {
    runCmd(c, "title " + S.E.ad + " actionbar " + JSON.stringify({ text: metin }));
    runCmd(c, "title " + S.T.ad + " actionbar " + JSON.stringify({ text: metin }));
}
```
