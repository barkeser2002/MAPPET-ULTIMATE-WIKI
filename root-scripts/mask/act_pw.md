# mask.js — act_pw() (satır 1249)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_pw(X, a)
{
    if (a[1] === "stun") return doStun(X.c, X.p);

    if (a[1] === "cancel")
    {
        if (!X.forger) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

        var gms = onlineGMs(X.c, cfgGet(X.st));
        var n = 0;

        for (var i = 0; i < gms.length; i++)
        {
            if (cancelStun(X.c, String(gms[i].getName()))) n++;
        }

        logAdd(X.st, "unseal", X.name, "", "\u00e7arp\u0131lma kald\u0131r\u0131ld\u0131");

        return res(n > 0, n > 0 ? "\u00c7arp\u0131lma etkisi kald\u0131r\u0131ld\u0131." : "Kald\u0131r\u0131lacak etki yok.");
    }
}
```
