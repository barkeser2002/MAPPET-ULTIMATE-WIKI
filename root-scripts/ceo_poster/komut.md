# ceo_poster.js — komut() (satır 105)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function komut(c, cmd)
{
    try { c.getServer().executeCommand(cmd); } catch (e) {}
}
```
