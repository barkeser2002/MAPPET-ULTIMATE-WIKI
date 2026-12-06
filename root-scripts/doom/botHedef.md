# doom.js — botHedef() (satır 2572)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Botlarin hedefi: once senin son vurdugun, yoksa sana ya da botlara saldiran en yakin varlik
function botHedef(p, r, w, sahip)
{
    var h = r.sonHedef;

    if (h)
    {
        var gecerli = false;

        try { gecerli = hedefMi(p, r, h) && mesafe(sahip, govde(h)) <= 26; } catch (err) { gecerli = false; }

        if (gecerli) return h;

        r.sonHedef = null;
    }

    var L = cevre(p, r, w, sahip, 16);
    var en = null, enU = 999;

    for (var i = 0; i < L.length; i++)
    {
        var bize = false;

        try
        {
            var t = L[i].e.getTarget();

            bize = !!t && (t.isSame(p) || botMu(r, t));
        }
        catch (e2) { bize = false; }

        if (bize && L[i].u < enU)
        {
            en = L[i].e;
            enU = L[i].u;
        }
    }

    return en;
}
```
