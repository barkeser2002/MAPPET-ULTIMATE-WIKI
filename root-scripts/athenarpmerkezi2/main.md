# athenarpmerkezi2.js — main() (satır 2305)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = who(c);

    if (!p) return;

    try
    {
        render(c, p);
    }
    catch (err)
    {
        var line = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

        p.send(mappet.style("red") + "[Athena hatas\u0131] " + mappet.style("reset") + String(err && err.message ? err.message : err) + line);
    }
}
```
