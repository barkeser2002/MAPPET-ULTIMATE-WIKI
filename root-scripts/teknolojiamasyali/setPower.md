# teknolojiamasyali.js — setPower() (satır 596)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function setPower(ex, node, on)
{
    var w = ex.getWorld();

    if (on)
    {
        if (node.pcell) { node.state = true; return true; }

        var cell = findPowerCell(w, node);

        if (cell === null) return false;

        ex.executeCommand("setblock " + cell.x + " " + cell.y + " " + cell.z + " minecraft:redstone_block");
        node.pcell = cell;
        node.state = true;
    }
    else
    {
        if (node.pcell)
        {
            var pc0 = node.pcell;

            if (normId(w.getBlock(pc0.x, pc0.y, pc0.z).getBlockId()) === "minecraft:redstone_block")
            {
                ex.executeCommand("setblock " + pc0.x + " " + pc0.y + " " + pc0.z + " minecraft:air");
            }

            node.pcell = null;
        }

        node.state = false;
    }

    return true;
}
```
