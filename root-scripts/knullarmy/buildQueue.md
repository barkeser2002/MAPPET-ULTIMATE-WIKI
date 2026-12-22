# knullarmy.js — buildQueue() (satır 432)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function buildQueue(n)
{
    var q = [];
    var brutes = Math.max(1, Math.round(n * 0.15));
    var hunters = Math.round(n * 0.25);

    for (var i = 0; i < n; i++)
    {
        q.push(i < brutes ? "brute" : (i < brutes + hunters ? "hunter" : "soldier"));
    }

    for (var k = q.length - 1; k > 0; k--)
    {
        var j = Math.floor(Math.random() * (k + 1));
        var tmp = q[k]; q[k] = q[j]; q[j] = tmp;
    }

    return q;
}
```
