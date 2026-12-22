# Titanpoweramasyali.js — absorb() (satır 924)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function absorb(X)
{
    var cur = X.v.cur || [];

    for (var i = 0; i < cur.length; i++)
    {
        var id = cur[i];

        if (!X.data.has("in." + id)) continue;

        if (id.indexOf("n_") === 0) X.v["in"][id] = X.data.getDouble("in." + id);
        else X.v["in"][id] = String(X.data.getString("in." + id));
    }
}
```
