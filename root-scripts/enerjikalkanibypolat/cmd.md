# enerjikalkanibypolat.js — cmd() (satır 23)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function cmd(c, s) {
    try { c.executeCommand(s); }
    catch (e) {
        if (_cmdHata < 3) {
            _cmdHata++;
            try { c.getSubject().send("§c[cmd hata] " + e + " :: " + s.substring(0, 60)); } catch (e2) {}
        }
    }
}
```
