# athenarpmerkezi2.js — ticketTitle() (satır 469)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function ticketTitle(t)
{
    var ty = TYPES[t.ty];
    var parts = [];

    if (!ty) return "Talep";

    for (var i = 0; i < ty.fields.length; i++)
    {
        var fd = ty.fields[i];

        if (!fd.title) continue;

        var x = kirp(t.f[fd.k]);

        if (x) parts.push(x);
    }

    return parts.length > 0 ? parts.join(" - ") : ty.name;
}
```
