# teknolojiamasyali.js — countOn() (satır 1329)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function countOn(st)
{
    var n = 0;

    for (var i = 0; i < st.nodes.length; i++) if (st.nodes[i].state) n++;

    return n;
}
```
