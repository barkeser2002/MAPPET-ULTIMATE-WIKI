# teknolojiamasyali.js — doPulse() (satır 675)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doPulse(c, s, st)
{
    var node = selNode(st);
    var err = nodeReady(c, s, st, node);

    if (err !== "") return err;
    if (!spend(st, 3)) return noEnergy(3, st);

    if (!setPower(s, node, true)) return "Güç verilemedi: cihazın çevresinde boş yer yok.";

    node.task = { kind: "pulse", off: gt + 20 };

    nodeFx(s, node, C_CYAN);
    ps(s, "block.note.bit", node.x, node.y, node.z, 0.6, 1.5);

    return node.name + ": 1 saniyelik darbe.";
}
```
