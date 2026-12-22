# Tetris.js — load() (satır 62)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function load(name)
{
    var raw = mappet.get("tt.s." + name);

    if (raw === null || raw === undefined) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}
```
