# amasyalisakinelleme.js — setOwners() (satır 510)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function setOwners(c, list) {
    c.getServer().getStates().setString("ye_owners", list.join(","));
}
```
