# athenaarena.js — sweep() (satır 670)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// zamani gecmis / terk edilmis maclari temizler
function sweep(c)
{
    var st = S(c);
    var now = nowMs();
    var bs = scan(st, NS + "b.");

    challengesAll(st, now);

    for (var i = 0; i < bs.length; i++)
    {
        var B = bs[i];

        if (B.st === "live" && now - B.tl > CFG.voidIdleMinutes * 60000)
        {
            finish(c, B, "", "uzun s\u00fcre hamle yap\u0131lmad\u0131");
        }
        else if (B.st === "done" && now - B.tl > 30 * 60000)
        {
            var ids = [B.a.uid, B.b.uid];

            for (var k = 0; k < 2; k++)
            {
                if (curBattleId(st, ids[k]) === B.id) st.reset(NS + "cur." + ids[k]);
            }

            st.reset(NS + "b." + B.id);
        }
    }
}
```
