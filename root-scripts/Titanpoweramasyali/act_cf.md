# Titanpoweramasyali.js — act_cf() (satır 847)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](act_cf-2.md)

```javascript
function act_cf(X, a)
{
    if (!isAuth(X.cf, X.name)) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    var st = X.st;
    var o = jget(st, NS + "cfg", {});
    var i;

    if (a[1] === "reset")
    {
        delete o.komut;
        jset(st, NS + "cfg", o);
        X.v["in"].komut = CFG.komut;

        return res(true, "Komut varsay\u0131lana d\u00f6nd\u00fc.");
    }

    if (a[1] === "add")
    {
        var nm = trim(inp(X, "aname"));

        if (nm.length < 2) return res(false, "Bir oyuncu ad\u0131 yaz.");
        if (isAuth(X.cf, nm)) return res(false, "Bu oyuncu zaten yetkili.");

        o.auth = X.cf.auth.concat([nm]);
        jset(st, NS + "cfg", o);
        clearIn(X, ["aname"]);

        return res(true, nm + " yetkili yap\u0131ld\u0131.");
    }

    if (a[1] === "del")
    {
        var idx = parseInt(a[2], 10);

        if (X.cf.auth.length <= 1) return res(false, "En az bir yetkili kalmal\u0131.");
        if (norm(X.cf.auth[idx]) === norm(X.name)) return res(false, "Kendi yetkini kald\u0131ramazs\u0131n.");

        var out = [];

        for (i = 0; i < X.cf.auth.length; i++)
        {
            if (i !== idx) out.push(X.cf.auth[i]);
        }

        o.auth = out;
        jset(st, NS + "cfg", o);

        return res(true, "Yetkili kald\u0131r\u0131ld\u0131.");
    }

    if (a[1] === "save")
    {
        var k = trim(inp(X, "komut")).replace(/^\s*\/+/, "");

        if (k.length < 2) return res(false, "Komut bo\u015f olamaz.");
```
