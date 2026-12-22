# zihingucu.js — broadcastTrusted() (satır 1294)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function broadcastTrusted(c, p, raw)
{
    var list = trustList(p), n = 0, text = clean(raw).substring(0, MSG_MAX), bn = bondName(p);

    if (text.length === 0) { p.send(CHAT + "\u00a7cBo\u015f mesaj g\u00f6nderilemez."); return 0; }

    if (bn.length > 0 && list.indexOf(bn) < 0) list.push(bn);

    for (var i = 0; i < list.length; i++)
    {
        var t = c.getServer().getPlayer(list[i]);

        if (t && !t.isSame(p)) { deliver(c, p, t, text); n++; }
    }

    p.send(CHAT + (n > 0 ? "\u00a77G\u00fcvenilir " + n + " zihne yay\u0131n yap\u0131ld\u0131." : "\u00a7cG\u00fcvenilir listende \u00e7evrimi\u00e7i kimse yok."));

    return n;
}
```
