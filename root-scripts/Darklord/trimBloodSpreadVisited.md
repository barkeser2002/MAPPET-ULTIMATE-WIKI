# Darklord.js — trimBloodSpreadVisited() (satır 1418)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function trimBloodSpreadVisited(pool)
{
    pool.visited = {};
    pool.visitedCount = 0;
    for (var i = 0; i < pool.saved.length; i++)
    {
        var b = pool.saved[i];
        if (!b) continue;
        pool.visited[bloodSpreadVisitKey(b.x, b.z)] = true;
        pool.visitedCount++;
        if (pool.visitedCount > BLOOD_SPREAD_VISITED_LIMIT) break;
    }
}
```
