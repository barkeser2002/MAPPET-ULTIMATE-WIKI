# athenaarena.js — athNotify() (satır 197)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// athena_rp.js bildirim kutusuna yazar (varsa orada gorunur)
function athNotify(c, uid, text, color)
{
    var st = S(c);
    var key = ATH + "in." + uid;
    var arr = jget(st, key, []);

    arr.unshift({t: nowMs(), m: text, r: 0});

    if (arr.length > 40) arr = arr.slice(0, 40);

    jset(st, key, arr);

    var pl = onlinePlayer(c, uid);

    if (pl) say(pl, color || "yellow", text);

    bump(uid);
}
```
