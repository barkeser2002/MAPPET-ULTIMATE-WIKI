# Tetris.js — save() (satır 72)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function save(name, s)
{
    mappet.set("tt.s." + name, JSON.stringify(s));
}
```
