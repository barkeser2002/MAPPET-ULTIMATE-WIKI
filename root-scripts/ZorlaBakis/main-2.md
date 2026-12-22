# ZorlaBakis.js — main() (satır 26)

[← ZorlaBakis.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
        var yeniYaw = yaw + aciFarki(yaw, hedefYaw) * YUMUSAK;
        var yeniPitch = pitch + (hedefPitch - pitch) * YUMUSAK;

        try { oyuncu.setRotations(yeniPitch, yeniYaw, yeniYaw); }
        catch (e) {}

        sayac++;

        if (SURE > 0 && sayac >= SURE)
        {
            s.setNumber(K_AKTIF, 0);
            oyuncu.send("[Bakis] Sure doldu, kilit kaldirildi.");
            return;
        }

        ctx.scheduleScript(1, dongu);
    }

    c.scheduleScript(1, dongu);
}
```
