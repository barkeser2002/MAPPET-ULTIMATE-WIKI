# doom.js — scriptKimlik() (satır 1445)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function scriptKimlik(c)
{
    try
    {
        var id = c.getScript();

        if (id) return String(id);
    }
    catch (err) {}

    return CFG.scriptAdi;
}
```
