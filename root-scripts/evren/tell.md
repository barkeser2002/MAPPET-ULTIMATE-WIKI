# evren.js — tell() (satır 394)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// oyuncuya mesaj: çevrimiçiyse sohbete, değilse bir sonraki girişte iletilir
function tell(c, name, text)
{
    var pl = findOnline(c, name);

    if (pl)
    {
        try { pl.send(SS + "6[EVREN] " + SS + "f" + text); sfx(pl, "minecraft:entity.experience_orb.pickup", 0.6, 1.2); }
        catch (e) { }

        return;
    }

    var key = "ev.msg." + nk(name);
    var list = dget(c, key, []);

    list.push({ ts: now(), t: clean(text, 140) });

    if (list.length > 20) list = list.slice(list.length - 20);

    dset(c, key, list);
}
```
