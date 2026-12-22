# itaatamasyali.js — hedefAdimi() (satır 577)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hedefAdimi.md)

```javascript
            efekt(player, "kalk");

            return false;
        }

        e.adim++;
    }

    egdir(c, player, yaw, pitch);
    states.setNumber(K_PITCH, pitch);
    e.pit = pitch;

    if (HATA_AYIKLA && !e.dbg)
    {
        try { c.getSubject().send(SS + "7[test] " + DURUM); } catch (err) {}

        e.dbg = 1;
    }

    return true;
}
```
