# eldrixkorku.js — yap_etki() (satır 1625)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yap_etki.md)

```javascript
            return true;
        });
    }
    else if (e.ozel === "cevir")
    {
        h.setRotations(Number(h.getPitch()), Number(h.getYaw()) + 180, Number(h.getYawHead()) + 180);
    }
    else if (e.ozel === "it")
    {
        var l = h.getLook();

        h.addMotion(-Number(l.x) * 0.5 * sev, 0.25, -Number(l.z) * 0.5 * sev);
    }
    else if (e.ozel === "panik")
    {
        iksirSurdur(c, h, "speed", sureTick, sev);
        iksirSurdur(c, h, "nausea", sureTick, 0);
    }

    return "Etki (" + e.ad + ") → " + ad;
}
```
