# zumrutpazariv2amasyali.js — liveListings() (satır 389)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function liveListings(st, now)
{
    var all = allListings(st);
    var out = [];

    for (var i = 0; i < all.length; i++)
    {
        if (!isExpired(all[i], now)) out.push(all[i]);
    }

    return out;
}
```
