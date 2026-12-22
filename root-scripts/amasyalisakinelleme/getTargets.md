# amasyalisakinelleme.js — getTargets() (satır 494)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function getTargets(c, owner) {
    var gst = c.getServer().getStates();
    var key = ownerKey(owner);

    return gst.has(key) ? splitList(gst.getString(key)) : [];
}
```
