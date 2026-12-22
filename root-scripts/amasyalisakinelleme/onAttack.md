# amasyalisakinelleme.js — onAttack() (satır 1111)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Saldıran (object) donuksa iptal eder; olmadıysa subject'e de bakar
function onAttack(c) {
    try {
        var o = c.getObject();
        var s = c.getSubject();

        if ((o !== null && o !== undefined && isFrozenFlag(o)) || (s !== null && s !== undefined && s.isPlayer() && isFrozenFlag(s))) {
            c.cancel();
        }
    } catch (ex) {
    }
}
```
