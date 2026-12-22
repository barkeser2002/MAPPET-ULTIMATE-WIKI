# athenarpmerkezi2.js — athenaHandler() (satır 1842)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function athenaHandler(c)
{
    var p = c.getSubject();

    try
    {
        handlerImpl(c, p);
    }
    catch (err)
    {
        try
        {
            var line = (err && err.lineNumber !== undefined) ? " (sat\u0131r " + err.lineNumber + ")" : "";

            p.send(mappet.style("red") + "[Athena hatas\u0131] " + mappet.style("reset") + String(err && err.message ? err.message : err) + line);
        }
        catch (e2) {}
    }
}
```
