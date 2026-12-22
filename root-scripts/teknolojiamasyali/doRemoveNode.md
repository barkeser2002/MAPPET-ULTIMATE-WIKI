# teknolojiamasyali.js — doRemoveNode() (satır 708)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doRemoveNode(c, s, st)
{
    var node = selNode(st);

    if (!node) return "Listeden bir sistem seç.";

    setPower(s, node, false);
    st.nodes.splice(st.selNode, 1);
    st.selNode = -1;

    return node.name + " ağdan çıkarıldı.";
}
```
