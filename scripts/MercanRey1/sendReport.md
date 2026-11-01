# MercanRey1.js — sendReport() (satır 653)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendReport(player, report)
{
    player.send("Perspectiva de Probabilidad sonucu:");
    player.send("Karar: " + report.bestDecision + " | Genel risk: " + report.averageRisk + "%");

    if (report.rows.length === 0)
    {
        player.send("Cevrede hesaplanacak canli degisken yok.");
        return;
    }

    var limit = Math.min(6, report.rows.length);

    for (var i = 0; i < limit; i++)
    {
        var row = report.rows[i];

        player.send((i + 1) + ". " + row.name + " [" + row.className + "] -> " + row.action + " | " + row.probability + "% | risk " + row.risk + "% | " + row.distance + " blok/" + row.direction);
        player.send("   Rey karari: " + row.counter);
    }
}
```
