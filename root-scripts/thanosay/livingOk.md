# thanosay.js — livingOk() (satır 322)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- hasar / carpma
function livingOk(e, cf)
{
    try
    {
        if (e.isLivingBase && !e.isLivingBase()) return false;
        if (!cf.oyuncular && e.isPlayer()) return false;

        return true;
    }
    catch (err) { return false; }
}
```
