# zihingucu.js — zihin_yanit() (satır 2142)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function zihin_yanit(c)
{
    var p = c.getSubject();

    if (!p) return;

    var lf = String(mappet.get("mz.last." + nm(p)) || "");

    if (lf.length > 0)
    {
        var lp = c.getServer().getPlayer(lf);

        setSelection(c, p, nm(p), lp ? String(lp.getUniqueId()) : "", lf);
    }

    render(c, p, 1);
}
```
