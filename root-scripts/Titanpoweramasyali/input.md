# Titanpoweramasyali.js — input() (satır 464)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function input(col, X, id, tip, maxLen)
{
    X.cur.push(id);

    var t = col.textbox(inp(X, id)).id("in." + id).h(16).tooltip(tip);

    if (maxLen) t.maxLength(maxLen);

    return t;
}
```
