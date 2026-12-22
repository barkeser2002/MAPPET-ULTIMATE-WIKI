# amasyalimentalhistory.js — once() (satır 169)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function once(ms)
{
    var s = Math.floor((simdi() - ms) / 1000);

    if (s < 60) return s + " sn önce";
    if (s < 3600) return Math.floor(s / 60) + " dk önce";
    if (s < 86400) return Math.floor(s / 3600) + " sa önce";

    return Math.floor(s / 86400) + " gün önce";
}
```
