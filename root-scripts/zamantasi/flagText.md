# zamantasi.js — flagText() (satır 1562)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function flagText(st)
{
    var p = [];

    if (st.haste) p.push("HIZ");
    if (st.aura) p.push("AURA");

    for (var i = 0; i < loops.length; i++) if (loops[i].owner === st.owner) { p.push("DÖNGÜ"); break; }

    return p.join(" ");
}
```
