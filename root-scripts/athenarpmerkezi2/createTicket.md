# athenarpmerkezi2.js — createTicket() (satır 563)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](createTicket-2.md)

```javascript
// ---------------------------------------------------------------- talep olusturma
function createTicket(c, p, type, form)
{
    var st = states(c);
    var name = String(p.getName());
    var ty = TYPES[type];

    if (!ty) return fail("Ge\u00e7ersiz talep t\u00fcr\u00fc.");

    var wait = CFG.cooldownSec * 1000 - (nowMs() - st.getNumber("athena.cd." + lower(name)));

    if (wait > 0) return fail("Yeni talep i\u00e7in " + Math.ceil(wait / 1000) + " sn beklemelisin.");

    var all = allTickets(st);
    var open = 0;
    var i;

    for (i = 0; i < all.length; i++)
    {
        if (isCreator(name, all[i]) && all[i].ty === type && !isClosedT(all[i])) open++;
    }

    if (open >= CFG.maxOpenPerType) return fail("Bu t\u00fcrde en fazla " + CFG.maxOpenPerType + " a\u00e7\u0131k talebin olabilir.");

    var f = {};

    for (i = 0; i < ty.fields.length; i++)
    {
        var fd = ty.fields[i];
        var raw = form[fd.k];
        var v;

        if (fd.t === "pick")
        {
            v = fd.o[clamp(Math.floor(Number(raw) || 0), 0, fd.o.length - 1)];
        }
        else if (fd.t === "coords")
        {
            v = kirp(raw) === "" ? "" : normCoords(raw);

            if (v === null) return fail(fd.l + " ge\u00e7ersiz. \u00d6rnek: 120 64 -300");
        }
        else if (fd.t === "player")
        {
            v = clean(raw, fd.max).replace(/\s+/g, "");
        }
        else
        {
            v = clean(raw, fd.max);
        }

        if (fd.req && v.length === 0) return fail(fd.l + " alan\u0131 bo\u015f b\u0131rak\u0131lamaz.");

        f[fd.k] = v;
    }
```
