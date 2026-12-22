# thanosay.js — act_ay() (satır 1230)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_ay(X, a)
{
    var r;

    if (a[1] === "summon") r = summon(X.c, X.p);
    else if (a[1] === "throw") r = throwMoon(X.c, X.p);
    else if (a[1] === "cancel") r = cancelMoon(X.c, X.p);
    else return false;

    if (r.ok && a[1] !== "cancel")
    {
        try { X.p.closeUI(); } catch (e) {}

        return false;
    }

    return r;
}
```
