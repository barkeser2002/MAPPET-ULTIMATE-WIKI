# teknolojiamasyali.js — doEmp() (satır 1040)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doEmp-2.md)

```javascript
function doEmp(c, s, st)
{
    var R = clamp(st.emr, 3, 14);
    var cost = 30 + R;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var p = s.getPosition();
    var offNodes = 0, lockedBots = 0, hitPlayers = 0;

    // ağdaki sistemler kapanır
    for (var i = 0; i < st.nodes.length; i++)
    {
        var node = st.nodes[i];
        var dx = node.x - p.x, dy = node.y - p.y, dz = node.z - p.z;

        if (node.dim === s.getDimension() && dx * dx + dy * dy + dz * dz <= R * R && node.state)
        {
            node.task = null;
            setPower(s, node, false);
            offNodes++;
        }
    }

    // başkasına ait robotlar geçici olarak kapanır
    var mine = {};

    for (var m = 0; m < st.robots.length; m++) mine[st.robots[m].uid] = true;

    var robots = collectRobots(c, p, R, s.getName());

    for (var r = 0; r < robots.length; r++)
    {
        var e = robots[r];
        var uid = String(e.getUniqueId());

        if (mine[uid]) continue;

        empLocks.push({ e: e, until: gt + st.emd * 20, ai: e.isAIEnabled() });
        e.setAIEnabled(false);
        lockedBots++;
    }

    // oyuncular
    var players = toArr(c.getServer().getEntities("@a[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z) + ",r=" + R + "]"));

    for (var k = 0; k < players.length; k++)
    {
        var pl = players[k];
        var n = pl.getName();

        if (n === s.getName() || st.allies[n] || !st.opts.players) continue;
```
