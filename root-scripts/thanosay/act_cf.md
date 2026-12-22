# thanosay.js — act_cf() (satır 1256)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](act_cf-2.md)

```javascript
function act_cf(X, a)
{
    if (!isAuth(X.cf, X.name)) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    var st = X.st;
    var o = jget(st, NS + "cfg", {});
    var cf = X.cf;

    if (a[1] === "reset")
    {
        var keep = o.auth;

        o = {};

        if (keep) o.auth = keep;

        jset(st, NS + "cfg", o);
        X.v["in"] = {};

        return res(true, "Ayarlar varsay\u0131lana d\u00f6nd\u00fc.");
    }

    if (a[1] === "add")
    {
        var nm = trim(inp(X, "aname"));

        if (nm.length < 2) return res(false, "Bir oyuncu ad\u0131 yaz.");
        if (cf.auth.length > 0 && isAuth(cf, nm)) return res(false, "Bu oyuncu zaten listede.");

        // liste bos iken ilk ekleme, ekleyeni de listeye alir (kendini kilitlememek icin)
        var list = cf.auth.length === 0 ? [X.name] : cf.auth.slice(0);

        if (!isAuth({auth: list}, nm)) list.push(nm);

        o.auth = list;
        jset(st, NS + "cfg", o);
        clearIn(X, ["aname"]);

        return res(true, nm + " yetkili yap\u0131ld\u0131.");
    }

    if (a[1] === "del")
    {
        var idx = parseInt(a[2], 10);
        var out = [];

        for (var i = 0; i < cf.auth.length; i++)
        {
            if (i !== idx) out.push(cf.auth[i]);
        }

        o.auth = out;
        jset(st, NS + "cfg", o);

        return res(true, "Yetkili kald\u0131r\u0131ld\u0131.");
    }
```
