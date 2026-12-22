# amasyalisakinelleme.js — getOwners() (satır 505)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function getOwners(c) {
    var gst = c.getServer().getStates();
    return gst.has("ye_owners") ? splitList(gst.getString("ye_owners")) : [];
}
```
