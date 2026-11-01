# Test (2).js — tellOwner() (satır 627)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function tellOwner(c, text) {
    var owner = c.getServer().getPlayer(OWNER);
    if (owner) owner.send(text);
}
```
