# amasyalihile.js — applyChange() (satır 208)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ozellik acma/kapama
function applyChange(c, p, id)
{
    var st = p.getStates();

    if (id === "fly" || id === "flyspeed")
    {
        if (on(st, "fly"))
        {
            p.setFlyingEnabled(true);
            p.setFlySpeed(0.05 * num(st, "flyspeed", 2));
        }
        else if (id === "fly")
        {
            p.resetFlySpeed();
            p.setFallDistance(0);

            // creative / spectator'da ucus zaten dogal, onlari bozma
            if (p.getGameMode() != 1 && p.getGameMode() != 3) p.setFlyingEnabled(false);
        }
    }
    else if (id === "speed" || id === "walkspeed")
    {
        if (on(st, "speed")) p.setWalkSpeed(0.1 * num(st, "walkspeed", 1.5));
        else if (id === "speed") p.resetWalkSpeed();
    }
    else if (id === "nightvision" && !on(st, "nightvision"))
    {
        p.removePotion(mappet.getPotion("night_vision"));
    }
    else if ((id === "glow" || id === "glowmobs") && (!on(st, "glow") || id === "glowmobs"))
    {
        clearGlow(p);
    }

    ensureLoop(c, p);
}
```
