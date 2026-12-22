# mask.js — act_cf() (satır 1271)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](act_cf-2.md)

```javascript
function act_cf(X, a)
{
    if (!X.admin) return res(false, "Bu i\u015flem yaln\u0131zca y\u00f6neticiler i\u00e7indir.");

    var st = X.st;
    var o = jget(st, NS + "cfg", {});
    var cf = cfgGet(st);

    if (a[1] === "add")
    {
        var nm = trim(inp(X, "gmname"));

        if (nm.length < 2) return res(false, "Bir oyuncu ad\u0131 yaz.");
        if (isGM(cf, nm)) return res(false, "Bu oyuncu zaten listede.");

        o.gms = cf.gms.concat([nm]);
        jset(st, NS + "cfg", o);
        clearIn(X, ["gmname"]);

        return res(true, nm + " listeye eklendi.");
    }

    if (a[1] === "rem")
    {
        var idx = parseInt(a[2], 10);

        if (cf.gms.length <= 1) return res(false, "En az bir Grand Master kalmal\u0131.");

        var out = [];

        for (var i = 0; i < cf.gms.length; i++)
        {
            if (i !== idx) out.push(cf.gms[i]);
        }

        o.gms = out;
        jset(st, NS + "cfg", o);

        return res(true, "Listeden kald\u0131r\u0131ld\u0131.");
    }

    if (a[1] === "restart")
    {
        mappet.set(NS + "beat", 0);
        ensureGuard(X.c);

        return res(true, "G\u00f6zc\u00fc d\u00f6ng\u00fc yeniden ba\u015flat\u0131ld\u0131.");
    }
```
