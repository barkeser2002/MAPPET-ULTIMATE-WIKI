# amasyalimentalhistory.js — jparse() (satır 147)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function jparse(s, def)
{
    try
    {
        s = metin(s);

        if (s === "") return def;

        var o = JSON.parse(s);

        return (o === null || o === undefined) ? def : o;
    }
    catch (err) { return def; }
}
```
