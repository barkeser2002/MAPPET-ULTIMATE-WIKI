# itaatamasyali.js — mmss() (satır 966)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function mmss(ms)
{
    var s = Math.max(0, Math.floor(ms / 1000));

    return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2);
}
```
