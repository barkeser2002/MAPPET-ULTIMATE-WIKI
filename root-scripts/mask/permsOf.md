# mask.js — permsOf() (satır 173)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function permsOf(st, p)
{
    var uid = String(p.getUniqueId());
    var name = String(p.getName());
    var roles = athRoles(st, uid);
    var admin = inList(CFG.owners, name) || contains(roles, "admin");
    var forger = admin || inList(CFG.forgers, name) || contains(roles, "yet");

    return {admin: admin, forger: forger};
}
```
