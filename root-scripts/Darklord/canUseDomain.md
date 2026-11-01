# Darklord.js — canUseDomain() (satır 2165)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function canUseDomain(p)
{
    return p && (equalsName(p.getName(), DOMAIN_OWNER) || isAdmin(p));
}
```
