# athenaarena2.js — viewOf() (satır 444)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function viewOf(item, v)
{
    return item.views[Math.min(item.views.length - 1, Math.max(0, v || 0))];
}
```
