# lokipaket.js — ustSeviyeBol() (satır 178)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ust seviye virgullerden boler (koseli/kume parantez ve tirnak icindekileri bolmez)
function ustSeviyeBol(g)
{
    var out = [];
    var d = 0;
    var tirnak = false;
    var bas = 0;

    for (var i = 0; i < g.length; i++)
    {
        var ch = g.charAt(i);

        if (tirnak)
        {
            if (ch === "\\") i++;
            else if (ch === "\"") tirnak = false;

            continue;
        }

        if (ch === "\"")
        {
            tirnak = true;
            continue;
        }

        if (ch === "[" || ch === "{") d++;
        else if (ch === "]" || ch === "}") d--;
        else if (ch === "," && d === 0)
        {
            out.push(g.substring(bas, i));
            bas = i + 1;
        }
    }

    if (bas < g.length) out.push(g.substring(bas));

    return out;
}
```
