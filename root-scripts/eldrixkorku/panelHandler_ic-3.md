# eldrixkorku.js — panelHandler_ic() (satır 3652)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](panelHandler_ic-2.md)

```javascript
        mesaj = r.mesaj;
        yeniden = r.yeniden;
    }

    cfgYaz(p, cfg);

    if (yeniden)
    {
        if (mesaj !== null) p.getStates().setString(K_MESAJ, mesaj);

        panelAc(c);
    }
    else if (mesaj !== null)
    {
        var dl = ctx.get("durum");

        if (dl !== null) dl.label(durumSatiri(mesaj));
    }
}
```
