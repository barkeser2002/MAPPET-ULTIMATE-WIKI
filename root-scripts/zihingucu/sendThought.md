# zihingucu.js — sendThought() (satır 1264)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendThought(c, p, tname, raw)
{
    var text = clean(raw).substring(0, MSG_MAX);

    if (text.length === 0) { p.send(CHAT + "\u00a7cBo\u015f mesaj g\u00f6nderilemez."); return false; }

    var t = c.getServer().getPlayer(tname);

    if (!t || t.isSame(p)) { p.send(CHAT + "\u00a7cAl\u0131c\u0131 bulunamad\u0131."); return false; }

    if (MSG_RANGE > 0 && bondName(p) !== tname)
    {
        if (t.getDimension() !== p.getDimension() || dist3(p.getPosition(), t.getPosition()) > MSG_RANGE)
        {
            p.send(CHAT + "\u00a7cZihin ba\u011flant\u0131s\u0131 i\u00e7in \u00e7ok uzaks\u0131n (" + MSG_RANGE + " blok).");

            return false;
        }
    }

    var res = intrusion(c, p, t, "mesaj");

    if (!res.ok) return false;

    deliver(c, p, t, text);
    p.send(CHAT + "\u00a77\u0130letildi \u2192 \u00a7d" + nm(t) + "\u00a77: \u00a78\u00a7o" + text);

    return true;
}
```
