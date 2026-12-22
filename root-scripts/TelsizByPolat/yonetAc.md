# TelsizByPolat.js — yonetAc() (satır 1011)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yonetAc(c, p)
{
    var gid = String(p.getStates().getString("wp_karsi"));

    if (grupSahibi(c, gid) !== p.getName())
    {
        p.send("§c[Grup] Sadece grubu kuran kişi yönetebilir.");
        return;
    }

    grupYonetAc(c, p, gid);
}
```
