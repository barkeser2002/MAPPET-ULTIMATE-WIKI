# athenaarena.js — timeoutEligible() (satır 662)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function timeoutEligible(B, uid, now)
{
    var s = sideOf(B, uid);

    return B.st === "live" && s !== "" && B.turn !== s && now - B.tl > CFG.turnSeconds * 1000;
}
```
