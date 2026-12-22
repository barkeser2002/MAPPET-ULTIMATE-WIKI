# zumrutpazariv2amasyali.js — returnItem() (satır 282)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Esyayi sahibine iade eder: cevrimiciyse hemen, degilse iade kutusuna.
function returnItem(c, sid, name, nbt, text)
{
    var owner = onlinePlayer(c, sid, name);

    if (owner)
    {
        var it = mappet.createItemNBT(nbt);

        if (!it.isEmpty()) owner.giveItem(it, true, true);

        say(owner, "yellow", text);

        return;
    }

    var st = c.getServer().getStates();
    var arr = getJSON(st, "market.r." + sid, []);

    arr.push(nbt);
    setJSON(st, "market.r." + sid, arr);
}
```
