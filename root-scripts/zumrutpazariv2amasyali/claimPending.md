# zumrutpazariv2amasyali.js — claimPending() (satır 304)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function claimPending(c, p)
{
    var st = c.getServer().getStates();
    var uid = String(p.getUniqueId());
    var amount = Math.floor(st.getNumber("market.e." + uid));
    var cnt = Math.floor(st.getNumber("market.pc." + uid));
    var back = getJSON(st, "market.r." + uid, []);

    if (amount > 0)
    {
        st.reset("market.e." + uid);
        st.reset("market.pc." + uid);
        giveCurrency(p, amount);
        say(p, "green", "Sen yokken " + Math.max(1, cnt) + " \u00fcr\u00fcn\u00fcn sat\u0131ld\u0131: +" + amount + " " + Z + " kazand\u0131n!");
        sound(p, "minecraft:entity.experience_orb.pickup", 1.0);
    }

    if (back.length > 0)
    {
        st.reset("market.r." + uid);

        for (var i = 0; i < back.length; i++)
        {
            var it = mappet.createItemNBT(back[i]);

            if (!it.isEmpty()) p.giveItem(it, true, true);
        }

        say(p, "yellow", back.length + " e\u015fya iade kutundan envanterine geldi.");
    }
}
```
