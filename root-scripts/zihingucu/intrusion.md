# zihingucu.js — intrusion() (satır 450)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](intrusion-2.md)

```javascript
// sonuc: { ok, partial, decoy }
function intrusion(c, reader, target, kind)
{
    var rn = nm(reader);

    if (isTrusted(target, rn)) return { ok: true, partial: false, decoy: false };

    if (shieldOn(target) && focusSync(target) > 0)
    {
        var m = smode(target);

        if (kind === "mesaj")
        {
            blockedFeedback(c, reader, target, 6, kind, m === 2);

            return { ok: false, partial: false, decoy: false };
        }

        var f = focusSync(target);
        var att = powerOf(reader) + Math.random() * 2;
        var def = powerOf(target) + 0.5 + f / FOCUS_MAX;

        if (m === 2)
        {
            // AYNA: her zaman yansitir, daha pahali, okuyanin kimligi acik
            blockedFeedback(c, reader, target, 10 + 4 * powerOf(reader), kind, true);

            return { ok: false, partial: false, decoy: false };
        }

        if (m === 1)
        {
            // YANILSAMA: okuyan ustun degilse sahte veri gorur ve fark etmez
            focusAdd(target, -5);

            if (att > def)
            {
                if (pcfg(target, "alerts") > 0)
                {
                    target.sendTitle("\u00a7bYan\u0131lsama \u00e7\u00f6zd\u00fc");
                    target.sendSubtitle("\u00a77Birisi ger\u00e7e\u011fi g\u00f6rd\u00fc");
                }

                return { ok: true, partial: true, decoy: false };
            }

            if (pcfg(target, "alerts") > 0) target.sendActionBar("\u00a7b\u2726 Yan\u0131lsaman " + revealName(reader, target, false) + " zihnini yan\u0131lt\u0131yor");

            return { ok: true, partial: false, decoy: true };
        }
```
