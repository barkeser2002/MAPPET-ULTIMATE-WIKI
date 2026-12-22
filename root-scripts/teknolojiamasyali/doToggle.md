# teknolojiamasyali.js — doToggle() (satır 655)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doToggle(c, s, st)
{
    var node = selNode(st);
    var err = nodeReady(c, s, st, node);

    if (err !== "") return err;
    if (!spend(st, 2)) return noEnergy(2, st);

    node.task = null;

    var on = !node.state;

    if (!setPower(s, node, on)) return "Güç verilemedi: cihazın çevresinde boş yer yok.";

    nodeFx(s, node, on ? C_CYAN : C_MAG);
    ps(s, "block.note.bit", node.x, node.y, node.z, 0.6, on ? 1.8 : 0.7);

    return node.name + ": " + (on ? "AÇIK" : "KAPALI");
}
```
