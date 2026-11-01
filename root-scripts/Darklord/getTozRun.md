# Darklord.js — getTozRun() (satır 2808)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getTozRun(name)
{
    try { return Number(mappet.get(tozKey(TOZ_RUN_PREFIX, name)) || 0); } catch (e) {}
    return 0;
}
```
