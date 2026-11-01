# KlonlanmaLal.js — syncEffects() (satır 420)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function syncEffects(owner, clone) {
    try {
        var src = getMcEntity(owner);
        var dst = getMcEntity(clone);
        if (!src || !dst || !src.getActivePotionEffects || !dst.addPotionEffect) return;

        try { dst.clearActivePotions(); } catch (e1) {}

        var it = src.getActivePotionEffects().iterator();
        while (it.hasNext()) {
            var eff = it.next();
            var potion = eff.getPotion();
            var duration = eff.getDuration();
            var amp = eff.getAmplifier();
            var ambient = false;
            var particles = true;

            try { ambient = eff.getIsAmbient(); } catch (e2) {}
            try { particles = eff.doesShowParticles(); } catch (e3) {}

            dst.addPotionEffect(new PotionEffect(potion, duration, amp, ambient, particles));
        }
    } catch (e) {}
}
```
