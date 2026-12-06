# test.js — getOnline() (satır 408)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function getOnline(c, name) {
    try {
        var pl = c.getServer().getPlayer(String(name));
        return pl ? pl : null;
    } catch (e) { return null; }
}
```
