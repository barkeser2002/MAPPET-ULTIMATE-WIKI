# zincirkanca.js — main() (satır 7)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](main-2.md)

```javascript
function main(c) {
    var player = c.getPlayer();
    if (!player || player.getHp() <= 0 || player.getMount()) return;

    var casterId = String(player.getUniqueId());
    var cooldownKey = HOOK_PREFIX + "cooldown." + casterId;
    var now = Date.now();
    var remaining = Number(mappet.get(cooldownKey)) - now;

    if (remaining > 0) {
        player.sendActionBar("§7Kanca hazır değil. §f" + Math.ceil(remaining / 1000) + " sn");
        return;
    }

    var hit = player.rayTrace(HOOK_RANGE);
    var target = hit && hit.isEntity() ? hit.getEntity() : null;

    if (!target || !target.isPlayer() ||
        String(target.getUniqueId()) === casterId || target.getHp() <= 0) {
        player.sendActionBar("§eMenzildeki bir oyuncuya nişan al.");
        return;
    }

    if (REQUIRED_FACTION &&
        (!player.getFactions().contains(REQUIRED_FACTION) ||
         !target.getFactions().contains(REQUIRED_FACTION))) {
        player.sendActionBar("§cKancayı sadece ekibindeki oyuncularda kullanabilirsin.");
        return;
    }

    if (target.isSneaking() || target.getMount()) {
        player.sendActionBar("§eHedef şu anda çekilemiyor.");
        return;
    }

    var world = player.getWorld();
    var casterPoint = hookPoint(player);
    var targetPoint = hookPoint(target);

    if (chainBlocked(world, casterPoint, targetPoint)) {
        player.sendActionBar("§eKancanın önünde engel var.");
        return;
    }

    var targetId = String(target.getUniqueId());
    var casterName = String(player.getName());
    var targetName = String(target.getName());
    var dimension = Number(player.getDimension());
    var lockKey = HOOK_PREFIX + "target." + targetId;
    var currentLock = String(mappet.get(lockKey)).split(":");
```
