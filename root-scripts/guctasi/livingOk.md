# guctasi.js — livingOk() (satır 267)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function livingOk(e, cf, uid)
{
    try
    {
        if (String(e.getUniqueId()) === uid) return false;
        if (e.isLivingBase && !e.isLivingBase()) return false;
        if (!cf.oyuncular && e.isPlayer()) return false;

        return true;
    }
    catch (err) { return false; }
}
```
