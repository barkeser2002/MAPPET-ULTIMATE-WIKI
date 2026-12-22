# cekim_kuyusu.js — secondsLeft() (satır 85)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
function secondsLeft(until)
{
    var ms = until - nowMs();

    return ms > 0 ? Math.ceil(ms / 1000) : 0;
}
```
