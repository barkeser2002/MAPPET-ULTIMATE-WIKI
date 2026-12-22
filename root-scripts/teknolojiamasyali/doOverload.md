# teknolojiamasyali.js — doOverload() (satır 693)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doOverload(c, s, st)
{
    var node = selNode(st);
    var err = nodeReady(c, s, st, node);

    if (err !== "") return err;
    if (!spend(st, 10)) return noEnergy(10, st);

    node.task = { kind: "flick", until: gt + 100, next: gt };

    ps(s, "entity.generic.explode", node.x, node.y, node.z, 0.3, 2.0);

    return node.name + ": aşırı yükleme (5 sn).";
}
```
