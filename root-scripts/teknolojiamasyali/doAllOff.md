# teknolojiamasyali.js — doAllOff() (satır 721)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doAllOff(c, s, st)
{
    var n = 0;

    for (var i = 0; i < st.nodes.length; i++)
    {
        var node = st.nodes[i];

        node.task = null;

        if (node.state && node.dim === s.getDimension()) { setPower(s, node, false); n++; }
    }

    return n > 0 ? n + " sistem kapatıldı." : "Açık sistem yok.";
}
```
