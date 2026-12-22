# teknolojiamasyali.js — nodeStep() (satır 737)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function nodeStep(me, st)
{
    for (var i = 0; i < st.nodes.length; i++)
    {
        var node = st.nodes[i];

        if (!node.task || node.dim !== me.getDimension()) continue;

        if (node.task.kind === "pulse")
        {
            if (gt >= node.task.off) { setPower(me, node, false); node.task = null; nodeFx(me, node, C_MAG); }
        }
        else if (node.task.kind === "flick")
        {
            if (gt >= node.task.until)
            {
                setPower(me, node, false);
                node.task = null;
            }
            else if (gt >= node.task.next)
            {
                setPower(me, node, !node.state);
                node.task.next = gt + 4;
                nodeFx(me, node, node.state ? C_CYAN : C_MAG);
            }
        }
    }
}
```
