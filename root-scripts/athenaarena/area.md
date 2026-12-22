# athenaarena.js — area() (satır 933)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function area(col, X, id, tip, h)
{
    X.cur.push(id);

    return col.textarea(inp(X, id)).id("in." + id).h(h || 44).tooltip(tip);
}
```
