# athenaarena.js — liveBattle() (satır 633)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function liveBattle(st, uid)
{
    var B = curBattle(st, uid);

    return (B && B.st === "live") ? B : null;
}
```
