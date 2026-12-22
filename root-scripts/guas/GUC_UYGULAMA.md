# guas.js — GUC_UYGULAMA (satır 123)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](GUC_UYGULAMA-2.md)

```javascript
var GUC_UYGULAMA = [

    // 0 - Super Ucus
    {
        basla: function(p) {
            p.setFlyingEnabled(true);
            p.setFlySpeed(0.15);
            p.send("§b[Supermen] §7Ucus aktif - cift ziplayarak yukselebilirsin.");
        },
        tikla: function(p) {
            if (!p.isFlying()) p.setFlyingEnabled(true);
        },
        dur: function(p) {
            p.setFlyingEnabled(false);
            p.resetFlySpeed();
        },
        aralik: 20
    },

    // 1 - Animasyonlu Kalkis (ani firlama + ucusa gecis)
    {
        basla: function(p) {
            p.executeCommand("particle minecraft:explosion_large ~ ~ ~ 0.3 0.3 0.3 0 8");
            p.executeCommand("playsound minecraft:entity.firework_rocket.blast @s ~ ~ ~ 1 1");
            p.addMotion(0, 1.6, 0);
            p.setFlyingEnabled(true);
            p.setFlySpeed(0.15);
        },
        tikla: function(p) {
            if (!p.isFlying()) p.setFlyingEnabled(true);
        },
        dur: function(p) {
            p.setFlyingEnabled(false);
            p.resetFlySpeed();
        },
        aralik: 20
    },

    // 2 - Super Hiz
    {
        tikla: function(p) {
            p.executeCommand("effect @s 1 2 4 true");
            p.executeCommand("effect @s 8 2 1 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 3 - Zaman Algisi (kendine hiz, yakindaki dusmanlara yavaslik)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 1 2 2 true");
```
