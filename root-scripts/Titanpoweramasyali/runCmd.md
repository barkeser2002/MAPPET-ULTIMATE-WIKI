# Titanpoweramasyali.js — runCmd() (satır 164)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function runCmd(c, cf, name, target)
{
    var cmd = String(cf.komut).replace(/^\s*\/+/, "");

    cmd = cmd.split("{oyuncu}").join(name).split("{hedef}").join(target);

    if (cf.runAs) cmd = "execute " + name + " ~ ~ ~ " + cmd;

    var r = 0;

    try { r = c.executeCommand(cmd); }
    catch (e) { r = -1; }

    return {r: r, cmd: cmd};
}
```
