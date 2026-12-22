# amasyalimentalhistory.js — mhAni() (satır 2807)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhAni(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!AYAR.anilarHerkes && !operatorMu(c, p)) { bilgi(p, "Anı defteri şu an kapalı."); return; }

        PS(p).setString("mh_mod", "a");
        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "ani", err); }
}
```
