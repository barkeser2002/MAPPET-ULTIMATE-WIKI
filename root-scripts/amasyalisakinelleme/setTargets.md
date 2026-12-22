# amasyalisakinelleme.js — setTargets() (satır 501)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function setTargets(c, owner, list) {
    c.getServer().getStates().setString(ownerKey(owner), list.join(","));
}
```
