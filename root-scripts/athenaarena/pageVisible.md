# athenaarena.js — pageVisible() (satır 1030)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageVisible(X, id)
{
    for (var i = 0; i < PAGES.length; i++)
    {
        if (PAGES[i].id !== id) continue;

        return PAGES[i].need === "staff" ? X.staff : true;
    }

    return false;
}
```
