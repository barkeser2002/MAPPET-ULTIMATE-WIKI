# mask.js — tabOk() (satır 717)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function tabOk(X, id)
{
    for (var i = 0; i < TABS.length; i++)
    {
        if (TABS[i].id !== id) continue;

        if (TABS[i].need === "forger") return X.forger;
        if (TABS[i].need === "admin") return X.admin;

        return true;
    }

    return false;
}
```
