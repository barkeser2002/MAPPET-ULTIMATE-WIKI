# Darklord.js — getDomainRun() (satır 2202)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getDomainRun()
{
    try { return Number(mappet.get(DOMAIN_RUN_KEY) || 0); } catch (e) {}
    return 0;
}
```
