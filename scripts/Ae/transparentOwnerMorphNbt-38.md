# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 38/38 · [önceki](transparentOwnerMorphNbt-37.md)

```javascript
            safeCancel(c);
            sendBondManipulation(c, player, args);
            return;
        }

        if (action === "ozelbag")
        {
            safeCancel(c);
            openCustomBondMenu(c, player);
            return;
        }

        if (key === "sorgula")
        {
            safeCancel(c);
            startDomain(c, player);
            return;
        }

        if (key === "cevap" || key === "soru")
        {
            safeCancel(c);
            openQuestionMenu(c, player);
            return;
        }

        if (key === "degisim" || key === "morph")
        {
            safeCancel(c);
            openMorphMenu(c, player);
            return;
        }

        if (key === "cagir")
        {
            safeCancel(c);
            openCallMenu(c, player);
            return;
        }

        if (key === "yok")
        {
            safeCancel(c);
            startOwnerVanish(c, player);
            return;
        }

        if (key === "morphizin" || key === "morphizni" || key === "izin")
        {
            safeCancel(c);
            openOwnerMorphPermit(c, player);
            return;
        }

        if (key === "kiril" || key === "kir" || key === "bitir")
        {
            safeCancel(c);
            stopDomain(c, player, "owner");
            return;
        }
    }

    acceptAnswer(c, player, raw);
}
```
