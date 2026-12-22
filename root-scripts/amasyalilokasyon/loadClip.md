# amasyalilokasyon.js — loadClip() (satır 88)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadClip(name)
{
    var raw = mappet.get(metaKey(name));

    if (raw == null) raw = fileRead(jsonPath(name));
    if (raw == null) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}
```
