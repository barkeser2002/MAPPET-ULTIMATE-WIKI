# Darklord.js — canControlDomain() (satır 2170)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function canControlDomain(p, domain)
{
    if (!p) return false;
    return isAdmin(p) || equalsName(p.getName(), DOMAIN_OWNER) || equalsName(p.getName(), String(domain.owner || ""));
}
```
