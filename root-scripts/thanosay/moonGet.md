# thanosay.js — moonGet() (satır 154)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function moonGet(uid)
{
    var m = mappet.get(NS + "m." + uid);

    return (m === null || String(m).length === 0) ? null : JSON.parse(String(m));
}
```
