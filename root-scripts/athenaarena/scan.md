# athenaarena.js — scan() (satır 143)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function scan(st, prefix)
{
    var keys = Java.from(st.keys());
    var out = [];

    for (var i = 0; i < keys.length; i++)
    {
        var k = String(keys[i]);

        if (k.indexOf(prefix) !== 0) continue;

        var o = jget(st, k, null);

        if (o) out.push(o);
    }

    return out;
}
```
