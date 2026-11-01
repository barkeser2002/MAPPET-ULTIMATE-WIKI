# ezoic_radyasyon.js — lanetli_saldir() (satır 185)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function lanetli_saldir(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var ray = player.rayTrace(50);
    if (ray.isEntity() && ray.getEntity().isPlayer()) {
        var target = ray.getEntity();
        var allEntities = c.getServer().getEntities("@e");
        var cursed = [];
        for each (var e in allEntities) {
            if (e.getStates().has("LanetliObje") && e.getStates().getNumber("LanetliObje") === 1) {
                cursed.push(e);
            }
        }
        if (cursed.length === 0) {
            player.send("§cEtrafta uçan lanetli obje yok! Önce 'yüksel' kullan.");
            return;
        }
        player.send("§aLanetli objeler " + target.getName() + " oyuncusuna fırlatılıyor!");
        for each (var obj in cursed) {
            startHoming(c, obj, target);
        }
    } else {
        player.send("§cSaldırı için bir oyuncuya bakmalısın!");
    }
}
```
