# amasyalimentalhistory.js — denekEfektleri() (satır 829)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function denekEfektleri(h, taraniyor)
{
    efektVer(h, "slowness", 60, 10);
    efektVer(h, "jump_boost", 60, 130);
    efektVer(h, "weakness", 60, 10);

    if (taraniyor) efektVer(h, "nausea", 80, 0);
}
```
