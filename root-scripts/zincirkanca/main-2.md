# zincirkanca.js — main() (satır 7)

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
    if (Number(currentLock[0]) > now) {
        player.sendActionBar("§eBu oyuncu zaten bir zincirle çekiliyor.");
        return;
    }

    var lock = (now + 6000) + ":" + casterId;
    var frame = 0;
    var stalled = 0;
    var previous = null;

    mappet.set(lockKey, lock);
    mappet.set(cooldownKey, now + COOLDOWN_SECONDS * 1000);

    player.sendActionBar("§bZincir takıldı §f" + targetName);
    target.sendActionBar("§b" + casterName + " seni çekiyor. §7İptal etmek için Shift.");
    world.playSound("minecraft:block.anvil.land",
        targetPoint.x, targetPoint.y, targetPoint.z, 0.45, 1.65);
    drawChain(world, casterPoint, targetPoint, 0);

    function finish(caster, message) {
        if (String(mappet.get(lockKey)) === lock) {
            mappet.set(lockKey, "");
        }

        if (caster && message) caster.sendActionBar(message);
    }

    function pull(event) {
        if (String(mappet.get(lockKey)) !== lock) return;

        var server = event.getServer();
        var caster = server.getPlayer(casterName);
        var pulled = server.getPlayer(targetName);

        if (!validHookPlayer(caster, casterId, dimension) ||
            !validHookPlayer(pulled, targetId, dimension)) {
            finish(caster, "§7Zincir koptu.");
            return;
        }

        if (pulled.isSneaking()) {
            finish(caster, "§7Oyuncu zinciri bıraktı.");
            return;
        }

        try {
            var scene = caster.getWorld();
            var a = caster.getPosition();
            var b = pulled.getPosition();
            var dx = a.x - b.x;
            var dy = a.y - b.y;
            var dz = a.z - b.z;
            var flat = Math.sqrt(dx * dx + dz * dz);
            var distance = Math.sqrt(flat * flat + dy * dy);
```
