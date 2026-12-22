# teknolojiamasyali.js — flagText() (satır 1318)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function flagText(st)
{
    var p = [];

    if (st.hack) p.push("HACK");

    for (var i = 0; i < st.nodes.length; i++) if (st.nodes[i].state) { p.push("AÇIK:" + countOn(st)); break; }

    return p.join(" ");
}
```
