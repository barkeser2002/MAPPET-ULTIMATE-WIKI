# Darklord.js — handler() (satır 239)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
            return;
        }

        var data = null;
        try { data = ctx.getData(); } catch (e6) {}
        var text = trim(getDataString(data, "telepathy_text", ""));

        if (text.length === 0)
        {
            p.send(TAG + "\u00a7eBos telepati gonderilmedi.");
            return;
        }

        sendTelepathy(c, p, target, text);
        p.closeUI();
    }
}
```
