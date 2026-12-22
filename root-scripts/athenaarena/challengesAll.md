# athenaarena.js — challengesAll() (satır 640)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function challengesAll(st, now)
{
    var all = scan(st, NS + "c.");
    var out = [];

    for (var i = 0; i < all.length; i++)
    {
        if (now - all[i].t > CFG.challengeSeconds * 1000) st.reset(NS + "c." + all[i].id);
        else out.push(all[i]);
    }

    return out;
}
```
