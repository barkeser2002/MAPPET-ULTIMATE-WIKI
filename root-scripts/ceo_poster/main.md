# ceo_poster.js — main() (satır 177)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GIRIS: herkese rulet
// =====================================================================
function main(c)
{
    var sid = sidOf(c);
    var players = c.getServer().getAllPlayers();
    var ok = 0;
    var s = c.getSubject();

    for (var i = 0; i < players.size(); i++)
    {
        var p = players.get(i);
        try
        {
            openKasa(c, p, sid);
            ok++;
        }
        catch (e)
        {
            if (s && s.isPlayer()) s.send("§crulet hata (" + p.getName() + "): " + e);
        }
    }
    if (s && s.isPlayer()) s.send("§aAthena ruleti " + ok + "/" + players.size() + " oyuncuya acildi. §7(script id: " + sid + ")");
}
```
