# zihingucu.js — intrusion() (satır 450)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](intrusion.md)

```javascript
        if (att > def)
        {
            focusAdd(target, -25);

            if (pcfg(target, "alerts") > 0)
            {
                target.sendTitle("\u00a7cKALKANIN DEL\u0130ND\u0130");
                target.sendSubtitle("\u00a77Birisi zihnine s\u0131zd\u0131!");
            }

            return { ok: true, partial: true, decoy: false };
        }

        blockedFeedback(c, reader, target, 8 + 4 * powerOf(reader), kind, false);

        return { ok: false, partial: false, decoy: false };
    }

    return { ok: true, partial: false, decoy: false };
}
```
