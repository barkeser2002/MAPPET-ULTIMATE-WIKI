# athenarpmerkezi2.js — chipRow() (satır 1113)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Filtre rozet satiri: prefix.<anahtar> kimlikli dugmeler
function chipRow(col, prefix, keys, names, active, rgb)
{
    var row = col.row(3);

    row.getCurrent().h(16);

    for (var i = 0; i < keys.length; i++)
    {
        row.button(names[i]).id(prefix + keys[i]).h(16).background(active === keys[i] ? rgb : 0x1a2447);
    }
}
```
