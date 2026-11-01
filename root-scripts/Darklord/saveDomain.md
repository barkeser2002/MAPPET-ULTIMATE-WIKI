# Darklord.js — saveDomain() (satır 2190)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveDomain(c, domain)
{
    var text = JSON.stringify(domain || { active: false });
    try { mappet.set(DOMAIN_STATE_KEY, text); } catch (e1) {}
    try { c.getServer().getStates().setString(DOMAIN_STATE_KEY, text); } catch (e2) {}
}
```
