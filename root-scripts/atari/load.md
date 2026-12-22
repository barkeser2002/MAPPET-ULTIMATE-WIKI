# atari.js — load() (satır 57)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function load(name)
{
    var raw = mappet.get("br.s." + name);

    if (raw === null || raw === undefined) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}
```
